import { CartLinesUpdateEvent } from '@shopify/events';

const base = window.Shopify.routes.root;
const list = (root, selector) => Array.from(root.querySelectorAll(selector));
function record(name) {
  const shop = window.Shopify;
  if (shop.customerPrivacy?.analyticsProcessingAllowed?.() === true) {
    shop.analytics?.publish?.(name, {})?.catch?.(()=>{});
  }
}
const storageKey = 'kora.saved';
function saved(key = storageKey) {
  try {
    const entries = JSON.parse(localStorage.getItem(key) || '[]');
    return entries.filter(handle => typeof handle === 'string' && /^[a-z0-9-]+$/.test(handle));
  } catch { return []; }
}

async function add(button, ids) {
  if (button.disabled || !ids.length) return;
  button.disabled = true;
  const status = button.nextElementSibling;
  status.textContent = 'Adding…';
  const sections = [...new Set(list(document,'cart-items-component').map(el => el.dataset.sectionId).filter(Boolean))].slice(0,5);
  const items = ids.map(id => ({ id, quantity: 1 }));
  let added = false;
  try {
    const response = await fetch(base+'cart/add.js', {
      method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({items,sections,sections_url:location.pathname})
    });
    const result = await response.json();
    if (!response.ok || result.status >= 400) throw new Error(result.description || 'Check availability in your bag.');
    added = true;
    const cart = await (await fetch(base+'cart.js')).json();
    const deferred = CartLinesUpdateEvent.createPromise();
    button.closest('dialog#kr-preview')?.close();
    button.dispatchEvent(new CartLinesUpdateEvent({
      action:'add',context:'product',promise:deferred.promise,
      lines:ids.map(merchandiseId => ({merchandiseId,quantity:1}))
    }));
    deferred.resolve({
      cart:CartLinesUpdateEvent.createCartFromAjaxResponse(cart),
      detail:{items:cart.items,source:'product-form-component',sourceId:'kora',itemCount:ids.length,sections:result.sections,didError:false}
    });
    status.textContent = 'Added to your bag.';
    if(ids.length > 1) record('kora_bundle_added');
  } catch(error) {
    status.textContent = added ? 'Added. Reload your bag to see changes.' : error.message;
    const link = document.createElement('a');
    link.href = base+'cart';
    link.textContent = ' Check bag';
    status.append(link);
  } finally { button.disabled = false; }
}

class RitualBuilder extends HTMLElement {
  connectedCallback() {
    this.step = 0;
    this.picks = [];
    this.panels = list(this,'[data-step]');
    this.onclick = event => {
      if (this.querySelector('[data-order]').disabled) return;
      const choice = event.target.closest('[data-id]');
      if (choice) {
        this.picks[this.step] = choice;
        if(this.step === 1){
          list(this.panels[2],'[data-id]').forEach(option=>option.hidden=option.dataset.id===choice.dataset.id);
        }
        list(this.panels[this.step],'[data-id]').forEach(b=>b.setAttribute('aria-pressed',String(b===choice)));
        this.step++;
      } else if (event.target.closest('[data-back]')) {
        this.step = Math.max(0,this.step-1);
      } else if (event.target.closest('[data-order]')) {
        add(this.querySelector('[data-order]'),this.picks.map(b=>b.dataset.id));
        return;
      } else return;
      this.update();
      this.panels[this.step].querySelector('h3').focus();
    };
    this.update();
  }
  update() {
    this.panels.forEach((el,i)=>el.hidden=i!==this.step);
    this.querySelector('progress').value=this.step+1;
    this.querySelector('[data-back]').hidden=this.step===0;
    const total = this.picks.reduce((sum,b)=>sum+Number(b.dataset.cost),0);
    this.querySelector('output').textContent = new Intl.NumberFormat(document.documentElement.lang || 'en-GB',{
      style:'currency',currency:this.dataset.currency
    }).format(total/100);
    this.querySelector('[data-summary]').replaceChildren(...this.picks.map(b=>{
      const row=document.createElement('div');
      row.className='kr-pick';
      row.append(...Array.from(b.children,el=>el.cloneNode(true)));
      return row;
    }));
    this.querySelector('[role=status]').textContent='';
  }
}

class MatchaFinder extends HTMLElement {
  connectedCallback(){
    const panels=list(this,'[data-question]');
    const answers=[];
    let index=0;
    const result=this.querySelector('[data-results]');
    const show=()=>{
      panels.forEach((p,i)=>p.hidden=index!==i);
      this.querySelector('progress').value=Math.min(index+1,panels.length);
      this.querySelector('[data-back]').hidden=!index;
      result.hidden=index!==panels.length;
      if(!result.hidden){
        const products=list(result,'[data-profile]');
        const prices = products.map(product => Number(product.dataset.price)).sort((a,b)=>a-b);
        const score = product => {
          const tags = product.dataset.profile.split(' ');
          if(answers[0] === 'in-bakes' && tags.includes('in-bakes')) return 20;
          const preference = answers.slice(0,4).reduce((sum,answer,i)=>
            sum + (tags.includes(answer) ? [4,5,1,2][i] : 0),0);
          const rank = prices.indexOf(Number(product.dataset.price));
          return preference - (answers[4] === 'value' ? rank : 0);
        };
        result.querySelector('h3').textContent = products.length ? 'Your match' : 'Explore the full collection';
        products.sort((a,b)=>score(b)-score(a));
        record('kora_quiz_completed');
        products.forEach((el,i)=>el.hidden=i!==0);
      }
      (panels[index] || result).querySelector('h3').focus();
    };
    this.onclick=e=>{
      const b=e.target.closest('button');
      if(!b)return;
      if(b.dataset.answer){answers[index++]=b.dataset.answer;}
      else if(b.hasAttribute('data-back'))index=Math.max(0,index-1);
      else if(b.hasAttribute('data-reset'))index=0;
      else return;
      show();
    };
  }
}

function hearts(root = document){
  const handles=saved();
  list(root,'[data-save]').forEach(b=>{
    const active=handles.includes(b.dataset.save);
    if (b.getAttribute('aria-pressed') === String(active) && b.textContent === (active?'♥':'♡')) return;
    b.textContent=active?'♥':'♡';
    b.setAttribute('aria-pressed',String(active));
  });
}

// Coalesce overlapping requests, without persisting prices or availability.
const pendingCards = new Map();
async function fetchCard(handle) {
  if (!pendingCards.has(handle)) {
    pendingCards.set(handle, requestCard(handle).finally(() => pendingCards.delete(handle)));
  }
  return (await pendingCards.get(handle))?.cloneNode(true);
}

async function requestCard(handle) {
  const response = await fetch(base+'products/'+encodeURIComponent(handle)+'?section_id=kora-saved-card');
  if (!response.ok) throw new Error('Unavailable');
  const fragment = document.createElement('template');
  fragment.innerHTML = await response.text();
  const doc = fragment.content;
  return doc.querySelector('[data-saved-card]');
}

async function preview(handle){
  const dialog = document.getElementById('kr-preview');
  const content = dialog.querySelector('[data-preview-content]');
  dialog.dataset.handle = handle;
  content.textContent = 'Loading…';
  dialog.showModal();
  const card = await fetchCard(handle).catch(()=>null);
  if(dialog.dataset.handle !== handle)return;
  if(card)content.replaceChildren(card);
  else content.textContent = 'Quick view unavailable. Open the product for details.';
  hearts();
}

class LocalProducts extends HTMLElement {
  disconnectedCallback(){
    this.observer?.disconnect();
    this.token = null;
  }
  connectedCallback(){
    this.observer?.disconnect();
    if(this.closest('dialog:not([open])'))return;
    const token=this.token=Symbol();
    const recent=this.hasAttribute('data-recent');
    const key=recent?'kora.recent':storageKey;
    const handles=saved(key).filter(h=>h!==this.dataset.current).slice(0,recent?4:24);
    if(recent && this.dataset.current){
      try{localStorage.setItem(key,JSON.stringify([this.dataset.current,...handles]));}catch{}
    }
    this.hidden=recent&&!handles.length;
    const grid=this.querySelector('.kr-grid');
    grid.textContent=handles.length?'Loading…':'Your wishlist is empty. Tap a heart to save a favourite.';
    if(!handles.length)return;
    if (!recent || !('IntersectionObserver' in window)) {
      this.load(handles, grid, token);
      return;
    }
    this.observer = new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      this.load(handles, grid, token);
    }, {rootMargin:'500px'});
    this.observer.observe(this);
  }
  async load(handles, grid, token) {
    // Bound concurrency even when a wishlist contains 24 products.
    let shown = false;
    for (let i=0; i<handles.length; i+=4) {
      const batch = handles.slice(i,i+4);
      const cards = await Promise.all(batch.map(handle => fetchCard(handle).catch(()=>null)));
      if (token !== this.token || this.closest('dialog:not([open])')) return;
      const available = cards.filter(Boolean);
      if (!available.length) continue;
      if (!shown) grid.replaceChildren();
      grid.append(...available);
      shown = true;
      hearts(grid);
    }
    if (!shown) grid.textContent='Products unavailable. Please try again later.';
  }
}

for(const [tag,component] of [['ritual-builder',RitualBuilder],['matcha-finder',MatchaFinder],['local-products',LocalProducts]]){
  if(!customElements.get(tag))customElements.define(tag,component);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.dataset.preview)preview(b.dataset.preview);
  if(b.dataset.buy)add(b,[b.dataset.buy]);
  if(b.hasAttribute('data-wishlist')){
    const dialog=document.getElementById('kr-wishlist');
    dialog.showModal();
    dialog.querySelector('local-products').connectedCallback();
  }
  if(b.dataset.save){
    const current=saved(),handle=b.dataset.save;
    if(!current.includes(handle) && current.length >= 24){
      window.alert('Your wishlist holds 24 products. Remove one to save another.');
      return;
    }
    const updated=current.includes(handle)?current.filter(h=>h!==handle):[handle,...current];
    try{localStorage.setItem(storageKey,JSON.stringify(updated));}catch{b.textContent='!';return;}
    hearts();
    if(b.closest('#kr-wishlist'))b.closest('local-products').connectedCallback();
  }
  if(b.dataset.flavour){
    const area=b.closest('[data-flavours]');
    list(area,'[data-panel]').forEach(el=>el.hidden=el.dataset.panel!==b.dataset.flavour);
    list(area,'[data-flavour]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
    area.style.setProperty('--tone',b.style.getPropertyValue('--chip'));
  }
  if(b.hasAttribute('data-roll')){
    b.textContent=b.parentElement.toggleAttribute('data-paused')?'▶':'Ⅱ';
    b.setAttribute('aria-label',b.parentElement.hasAttribute('data-paused')?'Play':'Pause');
  }
});
function requestHoverImage(event) {
  const template = event.target.closest?.('.kora-best-link')?.querySelector('template[data-hover-image]');
  if (template) template.replaceWith(template.content);
}
document.addEventListener('pointerover', requestHoverImage, { passive:true });
document.addEventListener('focusin', requestHoverImage);

const motion=new IntersectionObserver(entries=>entries.forEach(e=>e.target.toggleAttribute('data-running',e.isIntersecting)));
function initialise(root){
  hearts(root);
  list(root,'.kr-marquee').forEach(el=>motion.observe(el));
}
initialise(document);
document.addEventListener('shopify:section:load',e=>initialise(e.target));
document.addEventListener('shopify:section:unload',e=>list(e.target,'.kr-marquee').forEach(el=>motion.unobserve(el)));
window.addEventListener('storage',event=>{ if (!event.key || event.key === storageKey) hearts(); });

document.addEventListener('submit',event=>{
  if(!event.target.matches('.email-signup__form'))return;
  const button = event.target.querySelector('button[type="submit"]');
  if(!button)return;
  button.setAttribute('aria-busy','true');
  window.setTimeout(()=>button.removeAttribute('aria-busy'),8000);
});
