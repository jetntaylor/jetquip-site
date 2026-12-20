// The 3D lighthouse: circle Gannet Point as you scroll. Colours come from the CSS tokens.
import * as THREE from '../lib/three.module.min.js';
{
  const canvas = document.getElementById('c3d'), stage = document.getElementById('stage3d'), track = document.getElementById('track3d');
  const css = getComputedStyle(document.documentElement), tok = (n) => new THREE.Color(css.getPropertyValue(n).trim());
  let renderer = null;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); } catch (e) { renderer = null; }
  if (!renderer) {
    document.documentElement.classList.add('no-gl');
  } else {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    const night = tok('--color-night-4');
    const scene = new THREE.Scene(); scene.background = night; scene.fog = new THREE.FogExp2(night, .013);
    const cam = new THREE.PerspectiveCamera(38, 1, .1, 200);
    scene.add(new THREE.HemisphereLight(tok('--color-muted'), tok('--color-night-2'), 1.1));
    const moon = new THREE.DirectionalLight(tok('--color-fog'), 1.5); moon.position.set(-20, 30, -10); scene.add(moon);

    const seaG = new THREE.PlaneGeometry(160, 160, 72, 72); seaG.rotateX(-Math.PI / 2);
    scene.add(new THREE.Mesh(seaG, new THREE.MeshStandardMaterial({ color: tok('--color-sea'), roughness: .35, metalness: .2, flatShading: true })));
    const base = seaG.attributes.position.array.slice();

    const rockM = new THREE.MeshStandardMaterial({ color: tok('--color-night-3'), roughness: 1, flatShading: true });
    const isl = new THREE.Mesh(new THREE.CylinderGeometry(7, 9.5, 2.2, 9), rockM); isl.position.y = .6; scene.add(isl);
    [[5, -3, 1.6], [-6, 4, 1.3], [3, 6, 1.1], [-4, -6, 1.5], [8, 3, .9]].forEach(([x, z, s]) => { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), rockM); r.position.set(x, .6, z); r.rotation.set(x, z, s); scene.add(r); });

    const white = new THREE.MeshStandardMaterial({ color: tok('--color-tower'), roughness: .8 });
    const red = new THREE.MeshStandardMaterial({ color: tok('--color-tower-band'), roughness: .8 });
    const dark = new THREE.MeshStandardMaterial({ color: night, roughness: .6 });
    const H = 11, bands = 6, lh = new THREE.Group(); lh.position.y = 1.7; scene.add(lh);
    for (let i = 0; i < bands; i++) { const r0 = 1.6 - i * (.55 / bands), r1 = 1.6 - (i + 1) * (.55 / bands); const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, H / bands, 24), i % 2 ? red : white); m.position.y = (i + .5) * H / bands; lh.add(m); }
    const gal = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, .18, 24), dark); gal.position.y = H + .09; lh.add(gal);
    const beamC = tok('--color-beam');
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(.75, .75, 1.3, 16), new THREE.MeshStandardMaterial({ color: beamC, emissive: beamC, emissiveIntensity: 1.6 })); lamp.position.y = H + .85; lh.add(lamp);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(1.05, 1, 16), dark); cap.position.y = H + 2; lh.add(cap);
    const pl = new THREE.PointLight(beamC, 30, 30, 1.6); pl.position.y = H + .9; lh.add(pl);
    const beamM = new THREE.MeshBasicMaterial({ color: beamC, transparent: true, opacity: .13, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const beam = new THREE.Group(); beam.position.y = H + .85; lh.add(beam);
    [0, Math.PI].forEach((a) => { const g = new THREE.ConeGeometry(2.6, 34, 24, 1, true); g.translate(0, -17, 0); g.rotateZ(Math.PI / 2); const m = new THREE.Mesh(g, beamM); m.rotation.y = a; beam.add(m); });

    const cot = new THREE.Group(); cot.position.set(-4.2, 1.7, 2.6); cot.rotation.y = .5; scene.add(cot);
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.5, 1.8), new THREE.MeshStandardMaterial({ color: tok('--color-line'), roughness: .9 })); body.position.y = .75; cot.add(body);
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 2.8, 3), dark); roof.rotation.z = Math.PI / 2; roof.position.y = 1.85; cot.add(roof);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.45, .45), new THREE.MeshBasicMaterial({ color: tok('--color-mark') })); win.position.set(.6, .8, .91); cot.add(win);

    const sg = new THREE.BufferGeometry(), sp = [];
    for (let i = 0; i < 500; i++) { const t = Math.random() * Math.PI * 2, p = Math.random() * .45; sp.push(Math.cos(t) * 90 * Math.cos(p), 8 + Math.sin(p) * 70, Math.sin(t) * 90 * Math.cos(p)); }
    sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: tok('--color-star'), size: .18, fog: false })));

    const pins = { lamp: new THREE.Vector3(0, H + 3.4, 0), rocks: new THREE.Vector3(5, 2.6, -3), cottage: new THREE.Vector3(-4.2, 4.6, 2.6) };
    const pinEls = [...stage.querySelectorAll('.pin')], chaps = [...stage.querySelectorAll('.chap')], dots = [...stage.querySelectorAll('.prog i')];
    const show = [[], [], ['lamp'], ['rocks'], ['cottage']], N = chaps.length;
    let p = 0, chap = 0, mx = 0, my = 0, w = 1, h = 1;
    const size = () => {
      w = stage.clientWidth; h = stage.clientHeight; renderer.setSize(w, h, false);
      cam.aspect = w / h; cam.fov = w < 640 ? 46 : 38;
      if (w >= 900) cam.setViewOffset(w, h, -w * .2, 0, w, h); else cam.setViewOffset(w, h, 0, h * .2, w, h);
      cam.updateProjectionMatrix();
    };
    const setChap = (c) => {
      if (c === chap) return; chap = c;
      chaps.forEach((el, i) => { const on = i === c; el.classList.toggle('on', on); el.toggleAttribute('inert', !on); });
      dots.forEach((d, i) => d.classList.toggle('on', i <= c));
      pinEls.forEach((el) => el.classList.toggle('on', show[c].includes(el.dataset.pin)));
    };
    chaps.forEach((el, i) => el.toggleAttribute('inert', i !== 0));
    const readScroll = () => { const r = track.getBoundingClientRect(), max = track.offsetHeight - innerHeight; p = Math.min(1, Math.max(0, -r.top / max)); setChap(Math.min(N - 1, Math.floor(p * N))); };
    addEventListener('scroll', readScroll, { passive: true });
    addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
    const stageRO = new ResizeObserver(size); stageRO.observe(stage); size(); readScroll();

    let visible = true;
    const stageIO = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) requestAnimationFrame(frame); }); stageIO.observe(stage);
    const v = new THREE.Vector3(), t0 = performance.now(); let cp = 0;
    function frame(now) {
      if (!visible) return;
      const t = (now - t0) / 1000; cp += (p - cp) * .08;
      const ang = .9 + cp * 4.2, rad = (w < 640 ? 38 : 34) - cp * 10, hgt = 5 + Math.sin(cp * Math.PI) * 6;
      cam.position.set(Math.cos(ang) * rad + mx * 2, hgt - my * 1.5, Math.sin(ang) * rad); cam.lookAt(0, 7.5 - cp * 2, 0);
      if (!reduce) {
        beam.rotation.y = t * .6;
        const a = seaG.attributes.position.array;
        for (let i = 0; i < a.length; i += 3) a[i + 1] = Math.sin(base[i] * .35 + t * .9) * .18 + Math.cos(base[i + 2] * .3 + t * .7) * .16;
        seaG.attributes.position.needsUpdate = true; seaG.computeVertexNormals();
      }
      renderer.render(scene, cam);
      pinEls.forEach((el) => { v.copy(pins[el.dataset.pin]).project(cam); const half = el.offsetWidth / 2, px = Math.min(w - half - 12, Math.max(half + 12, (v.x * .5 + .5) * w)); el.style.transform = `translate(${px - half}px, ${(-v.y * .5 + .5) * h - 46}px)`; });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
}
