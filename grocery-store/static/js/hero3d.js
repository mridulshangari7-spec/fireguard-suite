// Procedural 3D grocery "figurines" rendered with three.js (no external model files needed).
import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';

const glossy = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .35, clearcoat: .8, clearcoatRoughness: .2, ...o });
const matte = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .8, ...o });

// Cute face: two eyes with highlights, rosy cheeks and a smile. (x,y) offset, z = front surface, s = size.
function face(parent, { x = .3, y = 0, z = 1, s = 1 }) {
  const dark = new THREE.MeshStandardMaterial({ color: 0x1b1b1b, roughness: .15 });
  const white = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const pink = new THREE.MeshStandardMaterial({ color: 0xff8fa3, roughness: .9, transparent: true, opacity: .75 });
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(.1 * s, 24, 24), dark);
    eye.position.set(side * x, y, z - .02); eye.scale.z = .55;
    const glint = new THREE.Mesh(new THREE.SphereGeometry(.032 * s, 12, 12), white);
    glint.position.set(.035 * s, .04 * s, .09 * s); eye.add(glint);
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(.1 * s, 16, 16), pink);
    cheek.position.set(side * x * 1.75, y - .13 * s, z - .07); cheek.scale.set(1, .6, .25);
    parent.add(eye, cheek);
  }
  const smile = new THREE.Mesh(new THREE.TorusGeometry(.15 * s, .02 * s, 10, 28, Math.PI), dark);
  smile.rotation.z = Math.PI; smile.position.set(0, y - .07 * s, z + .015);
  parent.add(smile);
}

const builders = {
  apple() {
    const g = new THREE.Group();
    const geo = new THREE.SphereGeometry(1, 64, 64), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const k = 1 + .1 * y; x *= k; z *= k;                                   // wider shoulders
      if (y > 0) y -= .3 * Math.exp(-(x * x + z * z) / .14);                  // dimple on top
      p.setXYZ(i, x, y, z);
    }
    geo.computeVertexNormals();
    g.add(new THREE.Mesh(geo, glossy(0xc9121e, { roughness: .32, clearcoat: .7, clearcoatRoughness: .25 })));
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(.04, .065, .4, 12), matte(0x5a3519));
    stem.position.set(.04, .92, 0); stem.rotation.z = -.25; g.add(stem);
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(.3, 24, 12), glossy(0x49a83c, { roughness: .5 }));
    leaf.scale.set(1, .1, .5); leaf.position.set(.3, 1.02, 0); leaf.rotation.z = .35; g.add(leaf);
    face(g, { x: .3, y: .1, z: 1.0, s: 1 });
    return g;
  },
  broccoli() {
    const g = new THREE.Group();
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(.3, .4, 1, 32), glossy(0x9ccc4f, { roughness: .55, clearcoat: .2 }));
    stem.position.y = -.55; g.add(stem);
    const dark = matte(0x2f7d32, { roughness: .7 });
    const floret = (r, x, y, z) => {
      const geo = new THREE.SphereGeometry(r, 64, 48), p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const v = new THREE.Vector3().fromBufferAttribute(p, i);
        const n = 1 + .07 * Math.sin(v.x * 14) * Math.sin(v.y * 14 + 1) * Math.sin(v.z * 14 + 2);
        p.setXYZ(i, v.x * n, v.y * n, v.z * n);
      }
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, dark); m.position.set(x, y, z); g.add(m);
    };
    floret(.62, 0, .55, 0);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; floret(.46, Math.cos(a) * .68, .2, Math.sin(a) * .68); }
    face(g, { x: .15, y: -.35, z: .38, s: .55 });
    return g;
  },
  bread() {
    const g = new THREE.Group();
    const loaf = new THREE.Mesh(new THREE.CapsuleGeometry(.6, 1.3, 24, 48), glossy(0xd9923b, { roughness: .55, clearcoat: .25 }));
    loaf.rotation.z = Math.PI / 2; loaf.scale.set(1, 1, .85); g.add(loaf);
    const cut = glossy(0xf3c982, { roughness: .6, clearcoat: .1 });
    for (const x of [-.55, 0, .55]) {
      const geo = new THREE.CapsuleGeometry(.05, .5, 8, 16); geo.rotateX(Math.PI / 2);   // lay along the loaf's width
      const c = new THREE.Mesh(geo, cut);
      c.position.set(x, .56, 0); c.rotation.y = .55; g.add(c);
    }
    face(g, { x: .28, y: .02, z: .5, s: .75 });
    g.rotation.x = -.05;
    return g;
  },
  milk() {
    const g = new THREE.Group();
    const pts = [[0, -1], [.52, -1], [.62, -.92], [.62, .25], [.55, .5], [.3, .72], [.26, .95], [0, .95]].map(([r, y]) => new THREE.Vector2(r, y));
    g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 64), glossy(0xffffff, { roughness: .12, clearcoat: 1, clearcoatRoughness: .05 })));
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .24, 40), glossy(0x2f86eb));
    cap.position.y = 1.03; g.add(cap);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(.635, .635, .62, 64, 1, true), glossy(0x9ccfff, { roughness: .3 }));
    band.position.y = -.42; g.add(band);
    face(g, { x: .22, y: -.36, z: .64, s: .62 });
    return g;
  },
};

function fit(model, size = 3.3) {                      // centre the model and scale to a common size
  const box = new THREE.Box3().setFromObject(model), c = box.getCenter(new THREE.Vector3()), d = box.getSize(new THREE.Vector3());
  const holder = new THREE.Group();
  model.position.sub(c);
  holder.add(model);
  holder.scale.setScalar(size / Math.max(d.x, d.y, d.z));
  const pivot = new THREE.Group(); pivot.add(holder);
  return pivot;
}

export function mount3D(items, names) {
  const pointer = { x: 0, y: 0 };
  window.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  });

  let visible = true;
  const hero = document.getElementById('hero');
  if (hero && 'IntersectionObserver' in window) new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(hero);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const entries = items.map((el, i) => {
    if (!names[i]) return null;                      // real photo: keep the <img>
    const canvas = document.createElement('canvas');
    el.querySelector('.hero-tilt').appendChild(canvas);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
    scene.environmentIntensity = .5;
    const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-3, 4, 5); scene.add(key);
    const camera = new THREE.PerspectiveCamera(30, 1, .1, 50); camera.position.set(0, 0, 8);
    const pivot = fit(builders[names[i]]());
    scene.add(pivot);
    el.classList.add('has-3d');
    return { el, renderer, scene, camera, pivot, phase: i * 1.7, w: 0 };
  }).filter(Boolean);
  if (!entries.length) return false;

  (function loop(now) {
    requestAnimationFrame(loop);
    if (document.hidden || !visible) return;
    const t = now / 1000;
    for (const e of entries) {
      const w = Math.round(e.el.clientWidth);
      if (w && w !== e.w) { e.w = w; e.renderer.setSize(w, w, false); }
      if (!e.w) continue;
      const center = e.el.classList.contains('is-center');
      const tx = center ? pointer.x * .7 : 0, ty = center ? pointer.y * .35 : 0;
      e.pivot.rotation.y += (Math.sin(t * .8 + e.phase) * .35 + tx - e.pivot.rotation.y) * .08;
      e.pivot.rotation.x += (ty - e.pivot.rotation.x) * .08;
      e.pivot.position.y = Math.sin(t * 1.6 + e.phase) * .08;
      e.renderer.render(e.scene, e.camera);
    }
  })(performance.now());
  return true;
}
