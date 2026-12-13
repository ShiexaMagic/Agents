'use client';

import { useEffect, useRef } from 'react';
import { Corners, Rec } from './Viewfinder';

type Figure = { value: string; label: string };

/**
 * The PTZ camera truck in 3D (public/live/mgi-truck.glb, made with Higgsfield from a photo).
 * The section is several screens tall; while it scrolls past, the stage sticks and the truck
 * turns one full circle. three.js loads only when the section gets near the screen.
 */
export function TruckSpin({ figures, hint, poster }: { figures: Figure[]; hint: string; poster: string }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const degrees = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = section.current!;
    const cv = canvas.current!;
    let stop = () => {};
    let started = false;

    const progress = () => {
      const r = el.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      return run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0;
    };
    const figs = [...el.querySelectorAll<HTMLElement>('[data-at]')];
    const onScroll = () => {
      const p = progress();
      if (degrees.current) degrees.current.textContent = String(Math.round(p * 360)).padStart(3, '0');
      for (const f of figs) f.toggleAttribute('data-on', p >= Number(f.dataset.at));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const start = async () => {
      started = true;
      const THREE = await import('three');
      const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
      const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');

      const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      const key = new THREE.DirectionalLight(0xffffff, 1.6);
      key.position.set(4, 6, 5);
      const rim = new THREE.DirectionalLight(0xe3201b, 3);
      rim.position.set(-6, 2, -5);
      scene.add(key, rim, new THREE.AmbientLight(0xffffff, 0.25));

      // Soft shadow under the truck: a radial gradient on a flat plane.
      const g = document.createElement('canvas');
      g.width = g.height = 256;
      const ctx = g.getContext('2d')!;
      const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
      grad.addColorStop(0, 'rgba(0,0,0,0.75)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(g), transparent: true, depthWrite: false }),
      );
      shadow.rotation.x = -Math.PI / 2;
      scene.add(shadow);

      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      const pivot = new THREE.Group();
      scene.add(pivot);

      const gltf = await new GLTFLoader().loadAsync('/live/mgi-truck.glb');
      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const scale = 4 / Math.max(size.x, size.y, size.z);
      model.scale.setScalar(scale);
      const center = box.getCenter(new THREE.Vector3()).multiplyScalar(scale);
      model.position.set(-center.x, -box.min.y * scale, -center.z);
      pivot.add(model);
      const height = size.y * scale;
      shadow.scale.set(size.x * scale * 1.5, size.z * scale * 1.5, 1);
      shadow.position.y = 0.002;
      el.dataset.ready = '';

      const resize = () => {
        const w = cv.clientWidth;
        const h = cv.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // Pull back on narrow screens so the whole truck stays in frame while it turns.
        const dist = 9.5 * Math.max(1, 0.85 / camera.aspect);
        camera.position.set(0, height * 0.9 + 1.2, dist);
        camera.lookAt(0, height * 0.42, 0);
        camera.updateProjectionMatrix();
      };
      resize();
      window.addEventListener('resize', resize);

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const base = -0.75; // start on a three-quarter view
      let angle = base + progress() * Math.PI * 2;
      let frame = 0;
      let visible = true;
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !frame) frame = requestAnimationFrame(tick);
      });
      io.observe(el);
      function tick() {
        frame = 0;
        const target = base + progress() * Math.PI * 2;
        angle += reduce ? target - angle : (target - angle) * 0.12;
        pivot.rotation.y = angle;
        renderer.render(scene, camera);
        if (visible) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);

      stop = () => {
        cancelAnimationFrame(frame);
        io.disconnect();
        window.removeEventListener('resize', resize);
        renderer.dispose();
        pmrem.dispose();
      };
    };

    // Load three.js and the model only when the section is about to be seen.
    const near = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) {
        near.disconnect();
        start().catch(() => el.setAttribute('data-failed', ''));
      }
    }, { rootMargin: '600px 0px' });
    near.observe(el);

    return () => {
      near.disconnect();
      window.removeEventListener('scroll', onScroll);
      stop();
    };
  }, []);

  return (
    <section ref={section} className="spin" aria-label={hint}>
      <div className="spin-stage">
        <img className="spin-poster" src={poster} alt="" />
        <canvas ref={canvas} className="spin-canvas" aria-hidden="true" />
        <Corners />
        <div className="hud hud-top" aria-hidden="true">
          <Rec />
          <span className="spin-deg"><span ref={degrees}>000</span>°</span>
        </div>
        <ul className="spin-figs">
          {figures.map((f, i) => (
            <li key={f.value} data-at={(0.08 + i * 0.22).toFixed(2)}>
              <b className="display">{f.value}</b>
              <span>{f.label}</span>
            </li>
          ))}
        </ul>
        <p className="spin-hint" aria-hidden="true">{hint} ↓</p>
      </div>
    </section>
  );
}
