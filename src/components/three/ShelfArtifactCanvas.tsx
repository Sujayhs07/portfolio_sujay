import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createManagedRenderer } from './threeUtils';

interface ShelfArtifactCanvasProps {
  mode: 'marvel' | 'ps5';
  activeBoost: boolean;
  reducedMotion: boolean;
  onArtifactTrigger: () => void;
}

/**
 * Interactive 3D collectibles inside the Infinite Universes shelf:
 * - "marvel": Palladium Arc Reactor Core with interactive surge boost
 * - "ps5": PlayStation DualSense-inspired Controller & ejectable Blu-ray Disc
 */
export function ShelfArtifactCanvas({
  mode,
  activeBoost,
  reducedMotion,
  onArtifactTrigger,
}: ShelfArtifactCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const boostRef = useRef(activeBoost);
  const reducedRef = useRef(reducedMotion);

  useEffect(() => {
    boostRef.current = activeBoost;
  }, [activeBoost]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const bundle = createManagedRenderer(container, 38, [0, 0.1, 5.8]);
    if (!bundle) return;

    const { renderer, scene, camera, dispose } = bundle;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.85;
    pmrem.dispose();

    scene.add(new THREE.AmbientLight('#ffffff', 0.9));
    const key = new THREE.DirectionalLight('#ffffff', 2.6);
    key.position.set(2.8, 3.4, 3.8);
    scene.add(key);

    const rim = new THREE.DirectionalLight(mode === 'marvel' ? '#ffd166' : '#60a5fa', 2.4);
    rim.position.set(-3, -1, -2);
    scene.add(rim);

    const root = new THREE.Group();
    scene.add(root);

    let spinTarget: THREE.Object3D | null = null;
    let glowMat: THREE.MeshStandardMaterial | null = null;
    let discMesh: THREE.Object3D | null = null;

    if (mode === 'marvel') {
      const titaniumMat = new THREE.MeshStandardMaterial({
        color: '#8a9bb0',
        metalness: 0.78,
        roughness: 0.24,
      });
      const copperMat = new THREE.MeshStandardMaterial({
        color: '#e6ae53',
        metalness: 0.86,
        roughness: 0.22,
      });
      glowMat = new THREE.MeshStandardMaterial({
        color: '#e0faff',
        emissive: '#38bdf8',
        emissiveIntensity: 3.0,
        roughness: 0.1,
      });

      const chassis = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.1, 0.2, 32), titaniumMat);
      chassis.rotation.x = Math.PI / 2;
      root.add(chassis);

      // Build glowing core & copper coils symmetrically on both sides so 360 rotation always shines
      for (const zSign of [-1, 1] as const) {
        const outerBezel = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.08, 14, 40), copperMat);
        outerBezel.position.z = zSign * 0.1;
        root.add(outerBezel);

        const plasmaRing = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.08, 14, 40), glowMat);
        plasmaRing.position.z = zSign * 0.12;
        root.add(plasmaRing);

        for (let i = 0; i < 10; i++) {
          const angle = (i / 10) * Math.PI * 2;
          const coil = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.22, 0.08), copperMat);
          coil.position.set(Math.cos(angle) * 0.7, Math.sin(angle) * 0.7, zSign * 0.14);
          coil.rotation.z = angle + Math.PI / 2;
          root.add(coil);
        }
      }

      const innerCore = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.32, 3), glowMat);
      innerCore.rotation.x = Math.PI / 2;
      root.add(innerCore);
      spinTarget = innerCore;

      root.rotation.x = -0.15;
      root.rotation.y = 0.25;
    } else {
      // PS5 DualSense-inspired Controller + Floating Reflective Game Disc
      const whiteShell = new THREE.MeshStandardMaterial({
        color: '#f1f5f9',
        metalness: 0.22,
        roughness: 0.32,
      });
      const obsidianTrim = new THREE.MeshStandardMaterial({
        color: '#0f172a',
        metalness: 0.45,
        roughness: 0.38,
      });
      glowMat = new THREE.MeshStandardMaterial({
        color: '#dbeafe',
        emissive: '#3b82f6',
        emissiveIntensity: 2.0,
        roughness: 0.15,
      });

      const controllerGroup = new THREE.Group();
      controllerGroup.position.y = -0.18;
      root.add(controllerGroup);

      // Center body
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.56, 0.32), whiteShell);
      controllerGroup.add(body);

      // Touchpad + blue light bar
      const touchpad = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.36, 0.08), obsidianTrim);
      touchpad.position.set(0, 0.1, 0.15);
      controllerGroup.add(touchpad);

      const lightBar = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.035, 0.06), glowMat);
      lightBar.position.set(0, 0.27, 0.17);
      controllerGroup.add(lightBar);

      // Dual angled grips
      const gripGeo = new THREE.CylinderGeometry(0.2, 0.15, 0.88, 16);
      const leftGrip = new THREE.Mesh(gripGeo, whiteShell);
      leftGrip.position.set(-0.74, -0.34, 0.04);
      leftGrip.rotation.set(0.25, 0, -0.38);
      controllerGroup.add(leftGrip);

      const rightGrip = new THREE.Mesh(gripGeo, whiteShell);
      rightGrip.position.set(0.74, -0.34, 0.04);
      rightGrip.rotation.set(0.25, 0, 0.38);
      controllerGroup.add(rightGrip);

      // Dual analog sticks
      const stickGeo = new THREE.CylinderGeometry(0.11, 0.13, 0.12, 16);
      const leftStick = new THREE.Mesh(stickGeo, obsidianTrim);
      leftStick.rotation.x = Math.PI / 2;
      leftStick.position.set(-0.34, -0.14, 0.2);
      controllerGroup.add(leftStick);

      const rightStick = new THREE.Mesh(stickGeo, obsidianTrim);
      rightStick.rotation.x = Math.PI / 2;
      rightStick.position.set(0.34, -0.14, 0.2);
      controllerGroup.add(rightStick);

      // Face buttons
      const btnGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.05, 12);
      const btnOffsets: [number, number][] = [
        [0.56, 0.18],
        [0.56, 0.02],
        [0.48, 0.1],
        [0.64, 0.1],
      ];
      for (const [bx, by] of btnOffsets) {
        const btn = new THREE.Mesh(btnGeo, glowMat);
        btn.rotation.x = Math.PI / 2;
        btn.position.set(bx, by, 0.18);
        controllerGroup.add(btn);
      }

      // Floating Blu-ray Disc hovering above controller
      const discMat = new THREE.MeshStandardMaterial({
        color: '#cbd5e1',
        metalness: 0.96,
        roughness: 0.12,
      });
      const discGroup = new THREE.Group();
      discGroup.position.set(0, 0.72, -0.12);
      discGroup.rotation.x = 0.45;
      root.add(discGroup);

      const discOuter = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.68, 36), discMat);
      discOuter.material.side = THREE.DoubleSide;
      discGroup.add(discOuter);

      const discRing = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.018, 8, 40), glowMat);
      discGroup.add(discRing);

      discMesh = discGroup;
      spinTarget = discGroup;
      root.rotation.x = 0.18;
      root.rotation.y = -0.22;
    }

    let dragging = false;
    let downPos = { x: 0, y: 0 };
    let last = { x: 0, y: 0 };
    const domEl = renderer.domElement;
    domEl.style.cursor = 'grab';

    const onDown = (e: PointerEvent) => {
      dragging = true;
      downPos = { x: e.clientX, y: e.clientY };
      last = { x: e.clientX, y: e.clientY };
      domEl.style.cursor = 'grabbing';
      domEl.setPointerCapture(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      last = { x: e.clientX, y: e.clientY };
      root.rotation.y += dx * 0.013;
      root.rotation.x = THREE.MathUtils.clamp(root.rotation.x + dy * 0.01, -0.7, 0.7);
    };

    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      domEl.style.cursor = 'grab';
      if (domEl.hasPointerCapture(e.pointerId)) {
        domEl.releasePointerCapture(e.pointerId);
      }
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) < 6) {
        onArtifactTrigger();
      }
    };

    domEl.addEventListener('pointerdown', onDown);
    domEl.addEventListener('pointermove', onMove);
    domEl.addEventListener('pointerup', onUp);
    domEl.addEventListener('pointercancel', onUp);

    let frameId = 0;
    let boostProgress = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.elapsedTime;
      const reduced = reducedRef.current;
      const targetBoost = boostRef.current ? 1 : 0;
      boostProgress += (targetBoost - boostProgress) * 0.1;

      if (!dragging && !reduced) {
        root.rotation.y += 0.004 + boostProgress * 0.015;
      }
      if (spinTarget && !reduced) {
        spinTarget.rotation.z = t * (mode === 'marvel' ? 0.5 + boostProgress * 2.5 : 1.1 + boostProgress * 4.2);
      }
      if (discMesh) {
        discMesh.position.y = 0.68 + boostProgress * 0.36;
      }
      if (glowMat) {
        glowMat.emissiveIntensity = 1.9 + boostProgress * 2.6;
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
      envRT.dispose();
      dispose();
    };
  }, [mode, onArtifactTrigger]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={
        mode === 'marvel'
          ? 'Interactive 3D Arc Core collectible'
          : 'Interactive 3D PlayStation DualSense controller and Blu-ray disc'
      }
      className="h-full w-full select-none"
    />
  );
}
