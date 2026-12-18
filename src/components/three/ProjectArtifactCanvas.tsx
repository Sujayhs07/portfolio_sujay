import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { ProjectItem } from '../../data/portfolioData';
import { createManagedRenderer } from './threeUtils';

interface ProjectArtifactCanvasProps {
  mode: ProjectItem['artifactMode'];
  accentHex: string;
  reducedMotion: boolean;
}

/**
 * Interactive 3D artifact inside the Project Inspector modal.
 * Supports drag-to-orbit inspection and mode-specific procedural 3D geometry.
 */
export function ProjectArtifactCanvas({
  mode,
  accentHex,
  reducedMotion,
}: ProjectArtifactCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const bundle = createManagedRenderer(container, 40, [0, 0, 4.3]);
    if (!bundle) return;

    const { renderer, scene, camera, dispose } = bundle;

    scene.add(new THREE.AmbientLight('#ffffff', 0.7));
    const key = new THREE.DirectionalLight('#ffffff', 2.4);
    key.position.set(3, 4, 4);
    scene.add(key);

    const rim = new THREE.DirectionalLight(accentHex, 2.5);
    rim.position.set(-3, -2, -2);
    scene.add(rim);

    const root = new THREE.Group();
    scene.add(root);

    const primaryMat = new THREE.MeshStandardMaterial({
      color: '#151c2c',
      metalness: 0.85,
      roughness: 0.22,
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: 0.65,
      metalness: 0.65,
      roughness: 0.25,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });

    let secondarySpin: THREE.Object3D | null = null;

    if (mode === 'monolith') {
      const slab = new THREE.Mesh(new THREE.BoxGeometry(1.3, 2.0, 0.28), primaryMat);
      root.add(slab);

      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.38, 2.08, 0.2), wireMat);
      root.add(frame);

      const coreRing = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.04, 12, 48), accentMat);
      coreRing.rotation.x = Math.PI / 3;
      root.add(coreRing);
      secondarySpin = coreRing;
    } else if (mode === 'portal') {
      const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.11, 16, 56), primaryMat);
      root.add(outerRing);

      const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.06, 14, 48), accentMat);
      innerRing.rotation.y = Math.PI / 3;
      root.add(innerRing);
      secondarySpin = innerRing;

      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), accentMat);
      root.add(core);
    } else {
      const prism = new THREE.Mesh(new THREE.OctahedronGeometry(1.05, 0), accentMat);
      prism.scale.set(0.86, 1.32, 0.86);
      root.add(prism);

      const cage = new THREE.Mesh(new THREE.OctahedronGeometry(1.22, 1), wireMat);
      root.add(cage);
      secondarySpin = cage;
    }

    let isDragging = false;
    let lastPos = { x: 0, y: 0 };
    let vel = { x: 0.008, y: 0.002 };

    const domEl = renderer.domElement;
    domEl.style.cursor = 'grab';

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      lastPos = { x: e.clientX, y: e.clientY };
      domEl.style.cursor = 'grabbing';
      domEl.setPointerCapture(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastPos.x;
      const dy = e.clientY - lastPos.y;
      lastPos = { x: e.clientX, y: e.clientY };
      root.rotation.y += dx * 0.012;
      root.rotation.x += dy * 0.012;
      vel = { x: dx * 0.004, y: dy * 0.004 };
    };

    const onUp = (e: PointerEvent) => {
      isDragging = false;
      domEl.style.cursor = 'grab';
      if (domEl.hasPointerCapture(e.pointerId)) {
        domEl.releasePointerCapture(e.pointerId);
      }
    };

    domEl.addEventListener('pointerdown', onDown);
    domEl.addEventListener('pointermove', onMove);
    domEl.addEventListener('pointerup', onUp);
    domEl.addEventListener('pointercancel', onUp);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.elapsedTime;
      if (!isDragging && !reducedMotion) {
        root.rotation.y += vel.x * 0.25 + 0.006;
        root.rotation.x += (Math.sin(t * 0.8) * 0.12 - root.rotation.x) * 0.04;
        vel.x *= 0.95;
        vel.y *= 0.95;
      }
      if (secondarySpin && !reducedMotion) {
        secondarySpin.rotation.z = t * 0.55;
        secondarySpin.rotation.x = Math.sin(t * 0.6) * 0.5;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      domEl.removeEventListener('pointerdown', onDown);
      domEl.removeEventListener('pointermove', onMove);
      domEl.removeEventListener('pointerup', onUp);
      domEl.removeEventListener('pointercancel', onUp);
      dispose();
    };
  }, [mode, accentHex, reducedMotion]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={`Interactive 3D artifact preview for ${mode}`}
      className="h-full w-full select-none"
    />
  );
}
