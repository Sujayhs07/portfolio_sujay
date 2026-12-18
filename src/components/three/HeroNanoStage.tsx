import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createManagedRenderer } from './threeUtils';

interface HeroNanoStageProps {
  faceRevealed: boolean;
  surgeCount: number;
  reducedMotion: boolean;
}

/**
 * Interactive 3D WebGL holographic field, subtle orbital HUD rings,
 * nanotech particles, and click-triggered Arc Reactor shockwave rings
 * layered behind and around the Mark 50 Nano Suit centerpiece.
 */
export function HeroNanoStage({
  faceRevealed,
  surgeCount,
  reducedMotion,
}: HeroNanoStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const faceRef = useRef(faceRevealed);
  const reducedRef = useRef(reducedMotion);
  const surgeRef = useRef(0);

  useEffect(() => {
    faceRef.current = faceRevealed;
  }, [faceRevealed]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    if (surgeCount > 0) {
      surgeRef.current = 1.0;
    }
  }, [surgeCount]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const bundle = createManagedRenderer(container, 40, [0, 0, 5.2]);
    if (!bundle) return;

    const { renderer, scene, camera, dispose } = bundle;

    const root = new THREE.Group();
    scene.add(root);

    // Subtle concentric orbital HUD rings behind the chest & shoulders
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: '#34d399',
      transparent: true,
      opacity: 0.16,
    });
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.006, 8, 96), outerRingMat);
    outerRing.position.set(0, -0.1, -0.45);
    root.add(outerRing);

    const midRingMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.22,
    });
    const midRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, 0.007, 8, 80, Math.PI * 1.45),
      midRingMat,
    );
    midRing.position.set(0, -0.1, -0.25);
    root.add(midRing);

    // Arc Reactor shockwave pulse ring
    const waveMat = new THREE.MeshBasicMaterial({
      color: '#67e8f9',
      transparent: true,
      opacity: 0,
    });
    const waveRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.022, 10, 48), waveMat);
    waveRing.position.set(-0.04, -0.2, 0.35);
    root.add(waveRing);

    // Floating nanotech particles
    const count = 72;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 6.4;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 4.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2.2 - 0.4;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({
        color: '#6ee7b7',
        size: 0.032,
        transparent: true,
        opacity: 0.45,
      }),
    );
    scene.add(particles);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let frameId = 0;
    let faceBlend = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const reduced = reducedRef.current;

      if (!reduced) {
        root.rotation.y += (pointerX * 0.12 - root.rotation.y) * 0.07;
        root.rotation.x += (pointerY * 0.07 - root.rotation.x) * 0.07;
        outerRing.rotation.z = t * 0.14;
        midRing.rotation.z = -t * 0.28;
        particles.rotation.y = t * 0.03;
      }

      const targetFace = faceRef.current ? 1 : 0;
      faceBlend += (targetFace - faceBlend) * 0.12;
      outerRingMat.opacity = 0.16 + faceBlend * 0.12;

      if (surgeRef.current > 0) {
        surgeRef.current = Math.max(0, surgeRef.current - dt * 1.35);
        const progress = 1 - surgeRef.current;
        waveRing.scale.setScalar(1 + progress * 5.2);
        waveMat.opacity = surgeRef.current * 0.85;
        midRingMat.opacity = 0.22 + surgeRef.current * 0.55;
      } else {
        waveMat.opacity = 0;
        midRingMat.opacity = 0.22 + faceBlend * 0.22;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none h-full w-full"
    />
  );
}
