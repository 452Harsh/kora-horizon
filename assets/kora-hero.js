async function renderHero(host, root, signal) {
  const T = await import(new URL(host.dataset.library, document.baseURI).href);
  if (signal.aborted) return;
  const compact = innerWidth < 760 || navigator.deviceMemory <= 4 || navigator.hardwareConcurrency <= 4;
  let visible = true, frame = 0, dirty = true, last = 0;
  const $ = (q) => root.querySelector(q), F = [["Original", "#bbd339", "#d6e9a8", "Ceremonial Matcha"], ["Strawberry", "#ff9ca9", "#ffd1cf", "Strawberry Cloud"], ["Vanilla", "#ffdc59", "#ffebaa", "Vanilla Dream"], ["Coconut", "#fff6de", "#bde4dd", "Coconut Bliss"]], stage = $("#stage"), scene = new T.Scene(), cam = new T.OrthographicCamera(-4, 4, 3, -3, 0.1, 50), r = new T.WebGLRenderer({ alpha: true, antialias: true });
  r.domElement.hidden = true;
  stage.append(r.domElement);
  cam.position.z = 10;
  function size() {
    if (!stage.clientHeight) return;
    dirty = true;
    let w = stage.clientWidth, h = stage.clientHeight, a = w / h, y = Math.max(3.25, 3.39 / a);
    cam.top = y;
    cam.bottom = -y;
    cam.right = y * a;
    cam.left = -y * a;
    cam.updateProjectionMatrix();
    r.setPixelRatio(Math.min(devicePixelRatio, compact ? 1.5 : 2, 1600 / Math.max(w, h)));
    r.setSize(w, h, false);
  }
  const observer = new ResizeObserver(() => { size(); schedule(); });
  observer.observe(stage);
  size();
  const group = (p = scene) => {
    let g = new T.Group();
    p.add(g);
    return g;
  }, tin = group(), lid = group(tin), mat = (color, s = 25) => new T.MeshPhongMaterial({ color, shininess: s, specular: 3355435 }), mesh = (p, g, m, x = 0, y = 0, z = 0) => {
    let o = new T.Mesh(g, m);
    o.position.set(x, y, z);
    p.add(o);
    return o;
  }, cyl = (p, rad, h, y, m) => mesh(p, new T.CylinderGeometry(rad, rad, h, 112), m, 0, y), ring = (p, a, b, y, m) => {
    let o = mesh(p, new T.TorusGeometry(a, b, 12, 112), m, 0, y);
    o.rotation.x = Math.PI / 2;
    return o;
  };
  scene.add(new T.HemisphereLight(16776952, 16375739, 0.83));
  for (let [x, y, z, i] of [[-4, 6, 4, 2.15], [4, 3, -3, 2.4]]) {
    let l = new T.DirectionalLight(16776693, i);
    l.position.set(x, y, z);
    scene.add(l);
  }
  let seed = 777, rand = () => (seed = seed * 16807 % 2147483647) / 2147483647, tau = Math.PI * 2;
  function print(k) {
    let c = document.createElement("canvas");
    c.width = compact ? 1536 : 2048;
    c.height = c.width * 3 / 8;
    let a = c.getContext("2d");
    a.scale(c.width / 4096, c.width / 4096);
    a.fillStyle = F[k][1];
    a.fillRect(0, 0, 4096, 1536);
    a.translate(2048, 0);
    a.fillStyle = a.strokeStyle = "#102909";
    a.textAlign = "center";
    a.font = "1000 368px Arial";
    a.lineWidth = 24;
    a.strokeText("KORA", 0, 480);
    a.fillText("KORA", 0, 480);
    a.fillRect(-250, 150, 206, 28);
    a.lineWidth = 8;
    a.lineCap = "round";
    for (let j = 0; j < 6; j++) {
      a.beginPath();
      a.moveTo(-580 + j * 85, 975 + j * 17);
      a.bezierCurveTo(-290, 720 + j * 34, 30, 750 + j * 48, 390 - j * 55, 1060);
      a.stroke();
    }
    for (let j = 0; j < 4; j++) {
      a.beginPath();
      a.moveTo(40 + j * 90, 855 + j * 41);
      a.quadraticCurveTo(300 + j * 45, 740 + j * 65, 570, 880 + j * 42);
      a.stroke();
    }
    for (let [x, y] of [[268, 790], [365, 776]]) {
      a.beginPath();
      a.moveTo(x, y);
      a.lineTo(x, y - 92);
      a.stroke();
      a.beginPath();
      a.ellipse(x, y - 114, 36, 62, 0, 0, tau);
      a.stroke();
    }
    a.font = "bold 88px Arial";
    a.fillText(F[k][3], 0, 1240);
    a.font = "bold 64px Arial";
    a.fillText(k ? "50 g" : "30 g", 0, 1380);
    let t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }
  let labels = [print(0)], body = mat(16777215, 20), cap = mat(16777215, 45), gold = mat(14863751, 70), green = mat(7576590);
  body.map = labels[0];
  cyl(tin, 1.24, 2.52, 0, body).rotation.y = Math.PI;
  for (let y of [-1.26, 1.26]) ring(tin, 1.224, 0.028, y, gold);
  cyl(tin, 1.21, 0.08, 1.274, green);
  cyl(lid, 1.274, 0.38, 0, cap);
  for (let y of [-0.19, 0.19]) ring(lid, 1.25, 0.025, y, cap);
  cyl(lid, 1.205, 0.013, -0.196, gold);
  ring(lid, 1.14, 0.017, 0.19, cap);
  function satin(m, metal = false) {
    m.onBeforeCompile = (shader) => {
      shader.vertexShader = "varying vec3 loc;\n" + shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n loc=position;");
      shader.fragmentShader = "varying vec3 loc;\n" + shader.fragmentShader.replace("#include <opaque_fragment>", `
vec3 nn=normalize(normal);
float hash=fract(52.982*fract(dot(floor(loc*500.),vec3(.06711056,.00583715,.033425))));
float x=nn.x+0.18*nn.y+.025*(hash-.5);
float strip=exp(-pow(abs(x+.68)*6.,2.))*.55+exp(-pow(abs(x+.63)*32.,2.))*.19+exp(-pow(abs(x-.86)*13.,2.))*.45;
float edge=pow(1.-abs(nn.z),3.);
float soft=1.02-.51*smoothstep(-.43,.82,x)+.20*nn.y;
float rim=1.-smoothstep(.0,.07,abs(abs(loc.y)-1.25));
outgoingLight=diffuseColor.rgb*(soft+strip+.24*edge-.18*rim)+vec3(1.,.98,.84)*(.20*strip+.17*edge);
outgoingLight*=.91+.18*hash;
${metal ? "outgoingLight*=.48+1.6*pow(abs(nn.y+.18),4.)+2.*strip;" : ""}
#include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => String(metal);
    return m;
  }
  satin(body);
  satin(cap);
  satin(gold, true);
  ring(tin, 1.214, 0.047, 1.274, gold);
  ring(tin, 1.216, 0.037, -1.275, gold);
  ring(lid, 1.234, 0.031, -0.185, gold);
  ring(lid, 1.12, 0.022, -0.2, gold);
  const segments = compact ? 100 : 150;
  let mound = new T.PlaneGeometry(2.39, 2.39, segments, segments), pos = mound.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i), y = pos.getY(i), d = Math.hypot(x, y), v = Math.max(1, d / 1.184);
    x /= v;
    y /= v;
    let h = Math.max(0, 1 - Math.hypot(x + 0.12, y - 0.05) / 1.06);
    pos.setXYZ(i, x, y, 0.39 * h ** 1.45 + (0.04 * Math.sin(14 * x) * Math.cos(18 * y) + 0.07 * rand()) * h + 0.027 * rand());
  }
  mound.computeVertexNormals();
  let tea = mesh(tin, mound, new T.MeshLambertMaterial({ color: 7378435, flatShading: true }), 0, 1.31);
  tea.rotation.x = -Math.PI / 2;
  const count = compact ? 16000 : 48000;
  const orbit = group(), dust = new Float32Array(count * 3), brightness = new Float32Array(count), sizes = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    let a = rand() * tau, w = 0.125 + 0.65 * rand() ** 5, d = 2.79 + (rand() + rand() - 1) * w * 1.4, cs = Math.cos(a), sn = Math.sin(a);
    let x = d * cs, y = 1.42 * cs + 0.77 * sn + (rand() + rand() - 1) * w + 0.055 * Math.sin(11 * a), z = 2.3 * sn - 1.4;
    if (sn > 0) z -= 2.4 * sn;
    dust[i*3] = x;
    dust[i*3+1] = y;
    dust[i*3+2] = z;
    brightness[i] = 0.13 + rand() ** 2 * 1.17;
    sizes[i] = 5e-3 + 0.016 * rand() + 0.035 * rand() ** 30;
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.BufferAttribute(dust, 3));
  geo.setAttribute("brightness", new T.BufferAttribute(brightness, 1));
  geo.setAttribute("radius", new T.BufferAttribute(sizes, 1));
  let pm = new T.ShaderMaterial({ uniforms: { t: { value: 0 }, tone: { value: new T.Color() }, scale: { value: 90 } }, transparent: true, depthWrite: false, vertexShader: `attribute float radius;attribute float brightness;varying float c;uniform float t,scale;
void main(){vec3 p=position;float a=p.z*2.+p.x*3.+radius*65.+t;c=brightness;p.y+=.09*sin(a);p.x+=.1*cos(a);p.z+=.12*sin(a*2.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=max(1.,scale*radius);}`, fragmentShader: `varying float c;uniform vec3 tone;
void main(){vec2 q=gl_PointCoord-.5;float d=length(q);if(d>.5)discard;gl_FragColor=vec4(tone*c*(1.-q.x-q.y),.85*(1.-smoothstep(.24,.51,d)));
#include <colorspace_fragment>
}` });
  orbit.add(new T.Points(geo, pm));
  // Each flavour owns one shared pair of ingredient meshes, created on demand.
  const sets = new Map(), pending = new Map();
  const loader = new T.TextureLoader();
  function prepare(k) {
    if (sets.has(k) || pending.has(k) || signal.aborted) return;
    const task = loader.loadAsync(host.getAttribute('data-ingredient-' + k)).then(tex => {
      if (signal.aborted) { tex.dispose(); return; }
      tex.colorSpace = T.SRGBColorSpace;
      tex.repeat.set(0.976, 0.976);
      tex.offset.set(0.01, k < 2 ? 0.012 : 0.01);
      sets.set(k, createPair(k, tex));
      dirty = true;
      schedule();
    }).catch(() => {
      // A missing garnish must not disable the tin or shopping controls.
    });
    pending.set(k, task);
  }
  function createPair(k, tex) {
    let geom = new T.PlaneGeometry(1, 1, 40, 40), p = geom.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i);
      p.setZ(i, k === 0 ? 0.16 * Math.sin(x * 4 + y * 3) : Math.sqrt(Math.max(0, 0.25 - x * x - y * y)) * (k === 1 ? 0.68 : 0.24));
    }
    const material = new T.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.15, side: T.DoubleSide });
    material.forceSinglePass = true;
    return [mesh(scene, geom, material), mesh(scene, geom, material)];
  }
  const backgrounds = F.map(f => new T.Color(f[2])), mixed = new T.Color();
  const main = $("main"), shadow = $("#shadow"), fill = $("#fill");
  let previous = -1, active = -1, phase = 0, playing = !matchMedia("(prefers-reduced-motion: reduce)").matches, px = 0, py = 0, manual = null;
  const ease = (x) => x * x * (3 - 2 * x);
  function draw(t) {
    let u = manual ? manual.u : t % 4, from = manual ? manual.from : Math.floor(t / 4) % 4, to = manual ? manual.to : (from + 1) % 4, q = manual ? u : Math.max(0, u - 2.8) / 1.2, s = ease(q), k = s < 0.5 ? from : to, v = t * tau / 4, pulse = Math.sin(Math.PI * s);
    if (!manual && playing && u > 2) prepare(to);
    if (k !== active) {
      prepare(k);
      active = k;
      body.map = labels[k] ??= print(k);
      cap.color.set(F[k][1]);
      pm.uniforms.tone.value.set([8494597, 14108486, 12814884, 16775391][k]);
      $("#count").textContent = "0" + (k + 1) + "  /  04";
      const intro = $("article p");
      intro.textContent = [intro.dataset.intro, "Crushed strawberries, cool milk and a swirl of green. Try this one over ice.", "A soft vanilla finish for slow mornings. Whisk into warm, foamed milk.", "A hint of coconut in every sip. Pour over ice and finish with coconut milk."][k];
      root.querySelectorAll(".offer").forEach((a, i) => a.hidden = i !== k);
      root.querySelectorAll("nav button").forEach((b, i) => b.setAttribute("aria-pressed", i === k));
    }
    if (s || k !== previous) main.style.backgroundColor = mixed.copy(backgrounds[from]).lerp(backgrounds[to], s).getStyle();
    previous = s ? -1 : k;
    tin.position.y = -0.29 + 0.05 * Math.sin(v);
    tin.rotation.set(0.18 + 0.045 * Math.cos(v) + py * 0.12, tau * s + 0.09 * Math.sin(v) + px * 0.42, -0.21 + 0.055 * Math.sin(v) + 0.38 * pulse, "ZXY");
    lid.position.set(0.06, 2.32 + 0.06 * Math.sin(v + 0.4) - 0.81 * pulse, 0);
    lid.rotation.x = -0.46 * (1 - pulse);
    lid.rotation.z = -0.045 * (1 - pulse);
    tin.scale.setScalar(0.98 - 0.17 * pulse);
    orbit.rotation.z = 0.085 * Math.sin(v) + s * tau;
    orbit.scale.setScalar(1 - 0.27 * pulse);
    pm.uniforms.scale.value = r.domElement.height / (2 * cam.top);
    pm.uniforms.t.value = v;
    tea.scale.z = 1 - 0.99 * pulse;
    sets.forEach((set, i) => set.forEach((g, j) => {
      g.visible = i === k;
      if (!g.visible) return;
      let [x, y] = [[-2.01, 1.48], [2.14, -1.18], [-1.94, -1.62]][j];
      g.position.set(x + 0.12 * Math.cos(v + j), y + 0.17 * Math.sin(v + j), 2.9);
      g.rotation.set(0.24 * Math.sin(v + j), 0.36 * Math.cos(v + j), [k === 0 ? 1.45 : 0.45, -0.38, -0.91][j] + 0.26 * Math.sin(v + j) + tau * s);
      g.scale.setScalar([1.1, 0.93, 0.51][j] * (1 - pulse));
    }));
    shadow.style.transform = "scale(" + (1 - 0.12 * Math.sin(v)) + ")";
    fill.style.transform = "scaleX(" + (manual ? s : u / 4) + ")";
    r.render(scene, cam);
  }
  function state() {
    $("#pause").textContent = playing ? "\u2161" : "\u25B6";
    $("#pause").ariaLabel = playing ? "Pause" : "Play";
  }
  function choose(k) {
    if (k === active) return;
    prepare(k);
    manual = { from: active, to: k, u: 0 };
    schedule();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      manual = null;
      phase = k * 4;
      draw(phase);
    }
  }
  root.querySelectorAll("nav button").forEach((button, k) => button.onclick = () => choose(k));
  $("#prev").onclick = () => choose((active + 3) % 4);
  $("#next").onclick = () => choose((active + 1) % 4);
  $("#pause").onclick = () => {
    playing = !playing;
    schedule();
    state();
  };
  $("main").onpointermove = (e) => {
    if (playing && e.pointerType === "mouse") {
      px = e.clientX / innerWidth - 0.5;
      py = e.clientY / innerHeight - 0.5;
    }
  };
  function schedule() {
    if (!frame && visible && !document.hidden && !signal.aborted && (playing || manual || dirty)) {
      frame = requestAnimationFrame(loop);
    }
  }
  function loop(now) {
    frame = 0;
    if (!visible || document.hidden || signal.aborted) return;
    if (now - last < (compact ? 31 : 15)) { schedule(); return; }
    dirty = false;
    let dt = Math.max(0, Math.min(0.1, (now - last) / 1e3));
    last = now;
    if (manual) {
      manual.u += dt / 1.05;
      if (manual.u >= 1) {
        phase = manual.to * 4;
        manual = null;
      }
      draw(phase);
    } else {
      if (playing) phase = (phase + dt) % 16;
      draw(phase);
    }
    schedule();
  }
  function resume() {
    last = performance.now();
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    schedule();
  }
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    resume();
  });
  visibility.observe(host);
  document.addEventListener('visibilitychange', resume, { signal });
  signal.addEventListener('abort', () => {
    visibility.disconnect();
    observer.disconnect();
    cancelAnimationFrame(frame);
    main.onpointermove = null;
    root.querySelectorAll('button').forEach(button => button.onclick = null);
    const resources = new Set(labels);
    scene.traverse(o => {
      resources.add(o.geometry);
      resources.add(o.material);
      resources.add(o.material?.map);
    });
    resources.forEach(resource => resource?.dispose());
    r.dispose();
    r.domElement.remove();
  }, { once: true });
  r.domElement.addEventListener('webglcontextlost', () => host.fallback(), { once: true, signal });
  state();
  draw(0);
  $("#poster").hidden = true;
  r.domElement.hidden = false;
  host.setAttribute('data-ready', '');
  resume();
}

if (!customElements.get("kora-hero")) {
  customElements.define("kora-hero", class extends HTMLElement {
    connectedCallback() {
      // Shopify theme-editor fragments may not have parsed declarative shadow DOM.
      if (!this.shadowRoot) {
        const template = this.querySelector('template');
        if (!template) {
          if (document.readyState === 'loading') this.retry = requestAnimationFrame(() => this.connectedCallback());
          return;
        }
        this.attachShadow({mode:"open"}).append(template.content.cloneNode(true));
      }
      const root = this.shadowRoot;
      this.removeAttribute('data-static');
      this.removeAttribute('data-ready');
      root.querySelector('#poster').hidden = false;
      if (this.dataset.motion === 'false' || matchMedia('(prefers-reduced-motion: reduce)').matches ||
          navigator.connection?.saveData || navigator.deviceMemory <= 1) {
        this.fallback();
        return;
      }
      this.started = false;
      const {signal} = this.controller = new AbortController();
      this.loader = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting || document.hidden || signal.aborted || this.started) return;
        this.started = true;
        this.loader.disconnect();
        const start = () => {
          if (signal.aborted) return;
          const rect = this.getBoundingClientRect();
          if (document.hidden || rect.bottom <= 0 || rect.top >= innerHeight) {
            this.started = false;
            this.loader.observe(this);
            return;
          }
          renderHero(this, root, signal).catch(() => { if (!signal.aborted) this.fallback(); });
        };
        const poster = root.querySelector('#poster img');
        const loaded = poster?.decode?.().catch(() => {});
        Promise.race([loaded, new Promise(resolve => setTimeout(resolve, 850))]).then(() => {
          if (signal.aborted) return;
          if ('requestIdleCallback' in window) requestIdleCallback(start, {timeout: 500});
          else requestAnimationFrame(start);
        });
      });
      this.loader.observe(this);
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && !this.hasAttribute('data-ready') && !this.started) {
          this.loader.unobserve(this);
          this.loader.observe(this);
        }
      }, {signal});
    }
    fallback() {
      this.controller?.abort();
      this.removeAttribute('data-ready');
      this.setAttribute('data-static','');
      const root = this.shadowRoot;
      root.querySelector('#poster').hidden = false;
      root.querySelectorAll('.offer').forEach((link,index) => link.hidden = index !== 0);
      const intro = root.querySelector('article p');
      intro.textContent = intro.dataset.intro;
      root.querySelector('main').style.removeProperty('background-color');
    }
    disconnectedCallback() {
      cancelAnimationFrame(this.retry);
      this.loader?.disconnect();
      this.controller?.abort();
    }
  });
}
