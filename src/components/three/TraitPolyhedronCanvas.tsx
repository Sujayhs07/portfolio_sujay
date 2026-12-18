import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { TraitItem } from '../../data/portfolioData';
import { createManagedRenderer } from './threeUtils';

interface TraitPolyhedronCanvasProps {
  geometry: TraitItem['geometry'];
  accentHex: string;
  reducedMotion: boolean;
}

/**
 * Interactive 3D creative trait sculpture in the About section.
 * Morphs shape & accent color when the visitor toggles traits; drag to spin.
 */
export function TraitPolyhedronCanvas({
  geometry,
  accentHex,
  reducedMotion,
}: TraitPolyhedronCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const bundle = createManagedRenderer(container, 38, [0, 0, 3.8]);
    if (!bundle) return;

    const { renderer, scene, camera, dispose } = bundle;

    scene.add(new THREE.AmbientLight('#ffffff', 0.85));
    const dir = new THREE.DirectionalLight('#ffffff', 2.2);
    dir.position.set(2.5, 3, 4);
    scene.add(dir);

    const accentLight = new THREE.PointLight(accentHex, 2.5, 6);
    accentLight.position.set(-2, -1.5, 2);
    scene.add(accentLight);

    const group = new THREE.Group();
    scene.add(group);

    let meshGeo: THREE.BufferGeometry;
    if (geometry === 'octahedron') {
      meshGeo = new THREE.OctahedronGeometry(1.02, 0);
    } else if (geometry === 'torusKnot') {
      meshGeo = new THREE.TorusKnotGeometry(0.68, 0.22, 80, 14);
    } else {
      meshGeo = new THREE.IcosahedronGeometry(0.98, 0);
    }

    const solidMat = new THREE.MeshStandardMaterial({
      color: '#0b101a',
      metalness: 0.78,
      roughness: 0.25,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: accentHex,
      wireframe: true,
      transparent: true,
      opacity: 0.82,
    });

    const solidMesh = new THREE.Mesh(meshGeo, solidMat);
    const wireMesh = new THREE.Mesh(meshGeo.clone(), wireMat);
    wireMesh.scale.setScalar(1.06);
    group.add(solidMesh, wireMesh);

    const orbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.36, 0.018, 8, 48),
      new THREE.MeshBasicMaterial({ color: accentHex, transparent: true, opacity: 0.45 }),
    );
    orbitRing.rotation.x = Math.PI / 2.6;
    group.add(orbitRing);

    let dragging = false;
    let last = { x: 0, y: 0 };
    const domEl = renderer.domElement;
    domEl.style.cursor = 'grab';

    const onDown = (e: PointerEvent) => {
      dragging = true;
      last = { x: e.clientX, y: e.clientY };
      domEl.style.cursor = 'grabbing';
      domEl.setPointerCapture(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      last = { x: e.clientX, y: e.clientY };
      group.rotation.y += dx * 0.014;
      group.rotation.x += dy * 0.014;
    };

    const onUp = (e: PointerEvent) => {
      dragging = false;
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
      if (!dragging && !reducedMotion) {
        group.rotation.y += 0.008;
        group.rotation.x = Math.sin(t * 0.9) * 0.22;
        orbitRing.rotation.z = t * 0.6;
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
  }, [geometry, accentHex, reducedMotion]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={`Interactive 3D ${geometry} sculpture`}
      className="h-full w-full select-none"
    />
  );
}
