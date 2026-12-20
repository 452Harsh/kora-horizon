// Node-only regression test. Real Three.js geometry and materials, no DOM or GPU required.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
const read = name => readFile(new URL('../assets/'+name,import.meta.url),'utf8');
const three = await import('data:text/javascript;base64,'+Buffer.from(await read('kora-three.js')).toString('base64'));
const source = await read('kora-hero.js');
for (const [,name] of source.matchAll(/\bT\.(\w+)/g)) assert.ok(name in three,name);
for (const compact of [true,false]) {
  let disposed=false, frames=0, visibility, clock=0;
  const tasks = new Set(), requests=[], elements=new Map();
  const node = () => ({style:{},dataset:{intro:'original'},clientWidth:500,clientHeight:440,
    append(){},remove(){},addEventListener(){},setAttribute(){}});
  const root = {
    querySelector(key) {
      if (!elements.has(key)) elements.set(key,node());
      return elements.get(key);
    },
    querySelectorAll:key=>[0,1,2,3].map(i=>root.querySelector(key+i))
  };
  const host = {...node(),getAttribute:key=>key};
  const context = {
    customElements:{get:()=>true},innerWidth:compact?390:1440,navigator:{},devicePixelRatio:3,
    matchMedia:()=>({matches:false}),performance:{now:()=>clock},
    document:{...node(),createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>{}})})},
    ResizeObserver:class {observe(){} disconnect(){}},
    IntersectionObserver:class {constructor(fn){visibility=fn}observe(){} disconnect(){}},
    requestAnimationFrame:fn=>{tasks.add(fn);return fn},cancelAnimationFrame:fn=>tasks.delete(fn),
    T:{...three,WebGLRenderer:class {
      domElement=node();
      setPixelRatio(n){assert.ok(n<=(compact?1.5:2))}
      setSize(w,h){this.domElement.height=h}
      render(scene){frames++;assert.ok(scene.children.length>2)}
      dispose(){disposed=true}
    },TextureLoader:class {
      async loadAsync(key){
        requests.push(key);
        return {repeat:{set(){}},offset:{set(){}},dispose(){}};
      }
    }}
  };
  const start=runInNewContext(source.replace(/const T = await import.*?;/,'')+'\nrenderHero',context);
  const controller=new AbortController();
  await start(host,root,controller.signal);
  assert.deepEqual(requests,['data-ingredient-0']);
  function tick(count) {
    for(let i=0;i<count;i++){
      clock+=50;
      const work=[...tasks];tasks.clear();
      work.forEach(fn=>fn(clock));
    }
  }
  tick(325);
  await Promise.resolve();
  assert.equal(requests.length,4);
  assert.equal(root.querySelector('#count').textContent,'01  /  04');
  visibility([{isIntersecting:false}]);
  const frozen=frames;tick(10);assert.equal(frames,frozen);
  visibility([{isIntersecting:true}]);tick(3);assert.ok(frames>frozen);
  root.querySelector('#pause').onclick();tick(2);assert.equal(tasks.size,0);
  root.querySelector('#prev').onclick();tick(25);
  assert.equal(root.querySelector('#count').textContent,'04  /  04');
  root.querySelector('#next').onclick();tick(25);
  assert.equal(root.querySelector('#count').textContent,'01  /  04');
  assert.equal(requests.length,4);
  controller.abort();
  assert.ok(disposed);assert.equal(tasks.size,0);
  console.log(compact?'Compact':'Desktop','hero logic passed');
}
