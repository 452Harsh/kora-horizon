async function renderHero(host, root) {
  const T = await import(new URL(host.dataset.library, document.baseURI).href);
  const instance = root.querySelector("main");
  let visible = true;
  const visibility = new IntersectionObserver((entries) => visible = entries[0].isIntersecting);
  visibility.observe(host);
  const $ = (q) => root.querySelector(q), F = [["Original", "#bbd339", "#d6e9a8", "Ceremonial Matcha"], ["Strawberry", "#ff9ca9", "#ffd1cf", "Strawberry Cloud"], ["Vanilla", "#ffdc59", "#ffebaa", "Vanilla Dream"], ["Coconut", "#fff6de", "#bde4dd", "Coconut Bliss"]], stage = $("#stage"), scene = new T.Scene(), cam = new T.OrthographicCamera(-4, 4, 3, -3, 0.1, 50), r = new T.WebGLRenderer({ alpha: true, antialias: true });
  r.domElement.hidden = true;
  stage.append(r.domElement);
  cam.position.z = 10;
  function size() {
    if (!stage.clientHeight) return;
    let w = stage.clientWidth, h = stage.clientHeight, a = w / h, y = Math.max(3.25, 3.39 / a);
    cam.top = y;
    cam.bottom = -y;
    cam.right = y * a;
    cam.left = -y * a;
    cam.updateProjectionMatrix();
    r.setPixelRatio(Math.min(devicePixelRatio, 2));
    r.setSize(w, h, false);
  }
  const observer = new ResizeObserver(size);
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
    c.width = 2048;
    c.height = 768;
    let a = c.getContext("2d");
    a.scale(0.5, 0.5);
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
  let labels = F.map((_, k) => print(k)), body = mat(16777215, 20), cap = mat(16777215, 45), gold = mat(14863751, 70), green = mat(7576590);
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
  let mound = new T.PlaneGeometry(2.39, 2.39, 150, 150), pos = mound.attributes.position;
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
  const orbit = group(), dust = [], cols = [], sizes = [];
  for (let i = 0; i < (innerWidth < 760 ? 16000 : 48000); i++) {
    let a = rand() * tau, w = 0.125 + 0.65 * rand() ** 5, d = 2.79 + (rand() + rand() - 1) * w * 1.4, cs = Math.cos(a), sn = Math.sin(a);
    let x = d * cs, y = 1.42 * cs + 0.77 * sn + (rand() + rand() - 1) * w + 0.055 * Math.sin(11 * a), z = 2.3 * sn - 1.4;
    if (sn > 0) z -= 2.4 * sn;
    dust.push(x, y, z);
    let b = 0.13 + rand() ** 2 * 1.17;
    cols.push(b, b, b);
    sizes.push(5e-3 + 0.016 * rand() + 0.035 * rand() ** 30);
  }
  let geo = new T.BufferGeometry();
  for (let [key, data, n] of [["position", dust, 3], ["color", cols, 3], ["radius", sizes, 1]]) geo.setAttribute(key, new T.Float32BufferAttribute(data, n));
  let pm = new T.ShaderMaterial({ uniforms: { t: { value: 0 }, tone: { value: new T.Color() }, scale: { value: 90 } }, transparent: true, depthWrite: false, vertexShader: `attribute float radius;attribute vec3 color;varying vec3 c;uniform float t,scale;
void main(){vec3 p=position;float a=p.z*2.+p.x*3.+radius*65.+t;c=color;p.y+=.09*sin(a);p.x+=.1*cos(a);p.z+=.12*sin(a*2.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=max(1.,scale*radius);}`, fragmentShader: `varying vec3 c;uniform vec3 tone;
void main(){vec2 q=gl_PointCoord-.5;float d=length(q);if(d>.5)discard;gl_FragColor=vec4(tone*c*(1.-q.x-q.y),.85*(1.-smoothstep(.24,.51,d)));
#include <colorspace_fragment>
}` });
  orbit.add(new T.Points(geo, pm));
  const atlas = await new T.TextureLoader().loadAsync(host.dataset.ingredients).catch(error => {
    observer.disconnect();
    visibility.disconnect();
    labels.forEach(texture => texture.dispose());
    scene.traverse(object => {object.geometry?.dispose();object.material?.dispose();});
    r.dispose();
    throw error;
  });
  atlas.colorSpace = T.SRGBColorSpace;
  let sets = F.map((_, k) => [0, 1].map((j) => {
    let tex = atlas.clone();
    tex.repeat.set(0.488, 0.488);
    tex.offset.set(5e-3 + 0.5 * (k % 2), k < 2 ? 0.506 : 5e-3);
    tex.needsUpdate = true;
    let geom = new T.PlaneGeometry(1, 1, 40, 40), p = geom.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i);
      p.setZ(i, k === 0 ? 0.16 * Math.sin(x * 4 + y * 3) : Math.sqrt(Math.max(0, 0.25 - x * x - y * y)) * (k === 1 ? 0.68 : 0.24));
    }
    geom.computeVertexNormals();
    return mesh(scene, geom, new T.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.15, side: T.DoubleSide }));
  }));
  let active = -1, phase = 0, playing = !matchMedia("(prefers-reduced-motion: reduce)").matches, px = 0, py = 0, manual = null;
  const ease = (x) => x * x * (3 - 2 * x), mix = (a, b, x) => a + (b - a) * x;
  function draw(t) {
    let u = manual ? manual.u : t % 4, from = manual ? manual.from : Math.floor(t / 4) % 4, to = manual ? manual.to : (from + 1) % 4, q = manual ? u : Math.max(0, u - 2.8) / 1.2, s = ease(q), k = s < 0.5 ? from : to, v = t * tau / 4, pulse = Math.sin(Math.PI * s);
    if (k !== active) {
      active = k;
      body.map = labels[k];
      cap.color.set(F[k][1]);
      pm.uniforms.tone.value.set([8494597, 14108486, 12814884, 16775391][k]);
      $("#count").textContent = "0" + (k + 1) + "  /  04";
      const intro = $("article p");
      intro.textContent = [intro.dataset.intro, "Crushed strawberries, cool milk and a swirl of green. Try this one over ice.", "A soft vanilla finish for slow mornings. Whisk into warm, foamed milk.", "A hint of coconut in every sip. Pour over ice and finish with coconut milk."][k];
      root.querySelectorAll(".offer").forEach((a, i) => a.hidden = i !== k);
      root.querySelectorAll("nav button").forEach((b, i) => b.setAttribute("aria-pressed", i === k));
    }
    $("main").style.backgroundColor = new T.Color(F[from][2]).lerp(new T.Color(F[to][2]), s).getStyle();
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
    $("#shadow").style.transform = "scale(" + (1 - 0.12 * Math.sin(v)) + ")";
    $("#fill").style.transform = "scaleX(" + (manual ? s : u / 4) + ")";
    r.render(scene, cam);
  }
  function state() {
    $("#pause").textContent = playing ? "\u2161" : "\u25B6";
    $("#pause").ariaLabel = playing ? "Pause" : "Play";
  }
  function choose(k) {
    if (k === active) return;
    manual = { from: active, to: k, u: 0 };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      manual = null;
      phase = k * 4;
      draw(phase);
    }
  }
  F.forEach(([n, c], k) => {
    let b = document.createElement("button");
    b.innerHTML = '<i style="background:' + c + '"></i>' + n;
    b.onclick = () => choose(k);
    $("nav").append(b);
  });
  $("#prev").onclick = () => choose((active + 3) % 4);
  $("#next").onclick = () => choose((active + 1) % 4);
  $("#pause").onclick = () => {
    playing = !playing;
    state();
  };
  $("main").onpointermove = (e) => {
    if (playing && e.pointerType === "mouse") {
      px = e.clientX / innerWidth - 0.5;
      py = e.clientY / innerHeight - 0.5;
    }
  };
  let last = performance.now();
  function loop(now) {
    if (!host.isConnected || !instance.isConnected || host.failed) {
      observer.disconnect();
      visibility.disconnect();
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.map?.dispose();
        o.material?.dispose();
      });
      labels.forEach((t) => t.dispose());
      atlas.dispose();
      r.dispose();
      return;
    }
    if (!visible) {
      requestAnimationFrame(loop);
      return;
    }
    let dt = Math.max(0, Math.min(0.1, (now - last) / 1e3));
    last = now;
    if (manual) {
      manual.u += dt / 1.05;
      if (manual.u >= 1) {
        phase = manual.to * 4;
        manual = null;
      }
      draw(phase);
    } else if (playing) {
      phase = (phase + dt) % 16;
      draw(phase);
    }
    requestAnimationFrame(loop);
  }
  size();
  state();
  draw(0);
  $("#poster").hidden = true;
  r.domElement.hidden = false;
  $("footer").hidden = false;
  r.domElement.addEventListener("webglcontextlost", () => {
    host.failed = true;
    showPoster(root);
  }, { once:true });
  requestAnimationFrame(loop);
}
function showPoster(root) {
  root.querySelector("#poster").hidden = false;
  root.querySelector("footer").hidden = true;
  root.querySelector("nav").hidden = true;
  root.querySelector("small").hidden = true;
  root.querySelectorAll(".offer").forEach((link,index) => link.hidden = index !== 0);
  const intro = root.querySelector("article p");
  intro.textContent = intro.dataset.intro;
  root.querySelector("canvas")?.remove();
}
if (!customElements.get("kora-hero")) {
  customElements.define("kora-hero", class extends HTMLElement {
    connectedCallback() {
      const root = this.shadowRoot || this.attachShadow({mode:"open"});
      root.replaceChildren(this.querySelector("template").content.cloneNode(true));
      showPoster(root);
      if (this.dataset.motion === 'false' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.loader = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        this.loader.disconnect();
        renderHero(this,root).then(()=>{
          if(!this.failed) {
            root.querySelector("nav").hidden = false;
            root.querySelector("small").hidden = false;
          }
        }).catch(()=>showPoster(root));
      });
      this.loader.observe(this);
    }
    disconnectedCallback() {this.loader?.disconnect();}
  });
}
