import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface ToothSceneProps {
  className?: string;
  /** Gem accent colour. */
  accent?: 'gold' | 'pink';
  /** Rotation speed multiplier. */
  speed?: number;
}

/**
 * Procedural 3D emblem: an enamel tooth with subtle gold detailing,
 * a thin orbital ring and a floating gem. Pauses off-screen, renders
 * one static frame for reduced-motion users, and hides on WebGL failure.
 */
export default function ToothScene({ className = '', accent = 'gold', speed = 1 }: ToothSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const smallScreen = window.matchMedia('(max-width: 768px)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, smallScreen ? 1.5 : 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 0.2, 7.4);

    /* ------------------------------- Lights ------------------------------ */
    scene.add(new THREE.AmbientLight(0xfff6ea, 0.55));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 6, 6);
    scene.add(key);
    const goldKick = new THREE.PointLight(0xd6ad63, 26, 24, 1.8);
    goldKick.position.set(-4, -1, 4);
    scene.add(goldKick);
    const blushFill = new THREE.PointLight(0xef80ad, 9, 20, 1.8);
    blushFill.position.set(4, -3, 2);
    scene.add(blushFill);

    /* -------------------------------- Tooth ------------------------------ */
    const tooth = new THREE.Group();
    const enamel = new THREE.MeshPhysicalMaterial({
      color: 0xfff6ea,
      roughness: 0.16,
      metalness: 0.04,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      sheen: 0.4,
      sheenColor: new THREE.Color(0xe7c17c),
    });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd6ad63, metalness: 1, roughness: 0.28 });

    const crown = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 48), enamel);
    crown.scale.set(1.15, 0.62, 0.66);
    crown.position.y = 0.5;
    tooth.add(crown);

    const rootGeo = new THREE.CylinderGeometry(0.34, 0.12, 1.15, 32);
    const rootL = new THREE.Mesh(rootGeo, enamel);
    rootL.position.set(-0.48, -0.32, 0);
    rootL.rotation.z = 0.18;
    const rootR = new THREE.Mesh(rootGeo, enamel);
    rootR.position.set(0.48, -0.32, 0);
    rootR.rotation.z = -0.18;
    tooth.add(rootL, rootR);

    // Subtle gold collar where crown meets roots.
    const collar = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.02, 24, 96), goldMat);
    collar.position.y = 0.08;
    collar.rotation.x = Math.PI / 2 - 0.12;
    collar.scale.set(1, 0.82, 1);
    tooth.add(collar);
    scene.add(tooth);

    /* ------------------------- Orbit ring + gem -------------------------- */
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.014, 16, 160), goldMat.clone());
    (ring.material as THREE.MeshStandardMaterial).transparent = true;
    (ring.material as THREE.MeshStandardMaterial).opacity = 0.85;
    ring.rotation.x = Math.PI / 2.35;
    ring.rotation.y = 0.35;
    scene.add(ring);

    const gemMat = new THREE.MeshPhysicalMaterial({
      color: accent === 'pink' ? 0xef80ad : 0xe7c17c,
      roughness: 0.05,
      metalness: 0.15,
      clearcoat: 1,
      clearcoatRoughness: 0,
    });
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.17), gemMat);
    scene.add(gem);

    const sparkles = new THREE.Group();
    const sparkGeo = new THREE.SphereGeometry(0.035, 12, 12);
    const sparkPositions: [number, number, number][] = [
      [1.9, 1.15, -0.6],
      [-2.05, -0.7, 0.4],
      [1.4, -1.5, 0.9],
    ];
    for (const [x, y, z] of sparkPositions) {
      const s = new THREE.Mesh(sparkGeo, goldMat);
      s.position.set(x, y, z);
      sparkles.add(s);
    }
    scene.add(sparkles);

    /* ------------------------------ Sizing ------------------------------- */
    const resize = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    /* --------------------------- Pointer / motion ------------------------ */
    const pointer = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    if (!reduceMotion) window.addEventListener('pointermove', onPointer, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(host);

    const clock = new THREE.Clock();
    let raf = 0;

    const renderFrame = (t: number) => {
      tooth.rotation.y = t * 0.22 * speed;
      tooth.position.y = Math.sin(t * 0.8) * 0.14;
      ring.rotation.z = t * 0.08 * speed;
      const a = t * 0.45 * speed;
      gem.position.set(Math.cos(a) * 2.35, Math.sin(a * 1.3) * 0.7, Math.sin(a) * 2.35 * 0.4 - 0.4);
      gem.rotation.y = t * 1.2;
      sparkles.rotation.y = -t * 0.05 * speed;
      camera.position.x += (pointer.x * 0.5 - camera.position.x) * 0.04;
      camera.position.y += (-pointer.y * 0.35 + 0.2 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    if (reduceMotion) {
      tooth.rotation.y = 0.5;
      renderFrame(0.6);
    } else {
      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (!visible) return;
        renderFrame(clock.getElapsedTime());
      };
      loop();
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
      host.removeChild(renderer.domElement);
    };
  }, [accent, speed]);

  if (failed) {
    return (
      <div aria-hidden className={`relative flex items-center justify-center ${className}`}>
        <div className="absolute inset-[8%] rounded-full bg-champagne/25 blur-3xl" />
        <div className="absolute inset-[14%] rounded-full border border-champagne/50" />
        <div className="absolute inset-[22%] animate-spin-slow rounded-full border border-dashed border-champagne/40" />
        <img
          src="/logos/logo-circle-dark.png"
          alt=""
          className="relative h-[52%] w-[52%] rounded-full border border-champagne/60 object-cover shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
        />
      </div>
    );
  }
  return (
    <div ref={hostRef} aria-hidden className={`relative ${className}`}>
      <div className="pointer-events-none absolute inset-[10%] rounded-full bg-champagne/15 blur-3xl" />
    </div>
  );
}
