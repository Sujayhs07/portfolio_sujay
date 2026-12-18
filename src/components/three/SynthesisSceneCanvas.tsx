import { useEffect, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { portfolioData, type ProjectItem } from '../../data/portfolioData';
import { createManagedRenderer } from './threeUtils';

interface SynthesisSceneCanvasProps {
  replayKey: number;
  resetViewKey: number;
  reducedMotion: boolean;
  labelRefs: MutableRefObject<(HTMLButtonElement | null)[]>;
  onPhaseChange?: (phase: 1 | 2 | 3) => void;
  onSelectProject: (project: ProjectItem) => void;
}

function createGlowSpriteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.22, 'rgba(125, 249, 255, 0.92)');
    grad.addColorStop(0.5, 'rgba(14, 165, 233, 0.36)');
    grad.addColorStop(1.0, 'rgba(14, 165, 233, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface AtomOrb {
  group: THREE.Group;
  ringA: THREE.Mesh;
  ringB: THREE.Mesh;
  targetPos: THREE.Vector3;
  baseScale: number;
  speedA: number;
  speedB: number;
  floatPhase: number;
}

/**
 * Recreates the Iron Man 2 holographic atom-burst hand-gesture sequence in 360-degree 3D:
 * 1) Hands raised inward holding/compressing the glowing holographic blueprint wheel.
 * 2) Hands fling wide open as 48 cyan atom-ring orbs and 3 clickable project satellite
 *    points burst outward into 360-degree 3D space around the creator.
 * 3) Floating project point badges track their 3D satellite orbs in real time and open
 *    the clicked project's detail page.
 */
export function SynthesisSceneCanvas({
  replayKey,
  resetViewKey,
  reducedMotion,
  labelRefs,
  onPhaseChange,
  onSelectProject,
}: SynthesisSceneCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const phaseCallbackRef = useRef(onPhaseChange);
  const selectProjectRef = useRef(onSelectProject);
  const resetViewRef = useRef({ needsReset: false });

  useEffect(() => {
    phaseCallbackRef.current = onPhaseChange;
  }, [onPhaseChange]);

  useEffect(() => {
    selectProjectRef.current = onSelectProject;
  }, [onSelectProject]);

  useEffect(() => {
    if (resetViewKey > 0) {
      resetViewRef.current.needsReset = true;
    }
  }, [resetViewKey]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const bundle = createManagedRenderer(container, 45, [0, 0.35, 6.4]);
    if (!bundle) return;

    const { renderer, scene, camera, dispose } = bundle;
    const glowTex = createGlowSpriteTexture();

    // --- 1. 3D STARK HOLO-PROJECTOR PEDESTAL & POLAR GRID ---
    const floorGroup = new THREE.Group();
    floorGroup.position.set(0, -2.05, 0);
    scene.add(floorGroup);

    const polarGrid = new THREE.PolarGridHelper(6.5, 16, 8, 64, '#0ea5e9', '#164e63');
    if (Array.isArray(polarGrid.material)) {
      polarGrid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.28;
      });
    } else {
      polarGrid.material.transparent = true;
      polarGrid.material.opacity = 0.28;
    }
    floorGroup.add(polarGrid);

    const padRingOuter = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.025, 12, 80),
      new THREE.MeshBasicMaterial({
        color: '#38bdf8',
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
      }),
    );
    padRingOuter.rotation.x = Math.PI / 2;
    floorGroup.add(padRingOuter);

    const padRingInner = new THREE.Mesh(
      new THREE.TorusGeometry(1.45, 0.018, 10, 64),
      new THREE.MeshBasicMaterial({
        color: '#fbbf24',
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
      }),
    );
    padRingInner.rotation.x = Math.PI / 2;
    padRingInner.position.y = 0.04;
    floorGroup.add(padRingInner);

    const holoCone = new THREE.Mesh(
      new THREE.CylinderGeometry(2.35, 1.45, 2.2, 48, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#0ea5e9',
        transparent: true,
        opacity: 0.08,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    holoCone.position.y = 1.1;
    floorGroup.add(holoCone);

    // --- 2. TWO-STAGE GESTURE PORTRAIT AT CENTER (REACH INWARD -> FLING WIDE OPEN) ---
    const portraitGroup = new THREE.Group();
    portraitGroup.position.set(0, -0.32, 0);
    scene.add(portraitGroup);

    const reachMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: reducedMotion ? 0 : 1,
      alphaTest: 0.08,
      side: THREE.DoubleSide,
    });
    const openMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: reducedMotion ? 1 : 0,
      alphaTest: 0.08,
      side: THREE.DoubleSide,
    });

    const planeGeo = new THREE.PlaneGeometry(6.18, 3.45);
    const reachMesh = new THREE.Mesh(planeGeo, reachMat);
    const openMesh = new THREE.Mesh(planeGeo, openMat);
    reachMesh.visible = !reducedMotion;
    openMesh.visible = reducedMotion;
    openMesh.position.z = 0.005;
    portraitGroup.add(reachMesh, openMesh);

    const loader = new THREE.TextureLoader();
    const reachTex = loader.load(portfolioData.brand.synthesisReachPortraitSrc, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      reachMat.map = tex;
      reachMat.needsUpdate = true;
    });
    const openTex = loader.load(portfolioData.brand.synthesisPortraitSrc, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      openMat.map = tex;
      openMat.needsUpdate = true;
    });

    const backHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        color: '#0ea5e9',
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    backHalo.scale.set(6.5, 5.0, 1);
    backHalo.position.set(0, 0.25, -0.4);
    portraitGroup.add(backHalo);

    // --- 3. 3D CHAMBER GYRO RINGS ---
    const chamberGroup = new THREE.Group();
    scene.add(chamberGroup);
    const chamberRingSpecs = [
      { r: 4.1, tube: 0.015, color: '#38bdf8', opacity: 0.38, tilt: [0.25, 0.4, 0], speed: 0.18 },
      { r: 3.55, tube: 0.012, color: '#fbbf24', opacity: 0.32, tilt: [-0.5, 0.2, 0.3], speed: -0.24 },
      { r: 4.65, tube: 0.01, color: '#67e8f9', opacity: 0.24, tilt: [1.15, -0.3, 0], speed: 0.12 },
    ];
    const chamberRings: { mesh: THREE.Mesh; speed: number }[] = [];
    for (const spec of chamberRingSpecs) {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry(spec.r, spec.tube, 10, 120),
        new THREE.MeshBasicMaterial({
          color: spec.color,
          transparent: true,
          opacity: spec.opacity,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      m.rotation.set(spec.tilt[0], spec.tilt[1], spec.tilt[2]);
      chamberGroup.add(m);
      chamberRings.push({ mesh: m, speed: spec.speed });
    }

    // --- 4. PHASE-1 CENTRAL STARK BLUEPRINT WHEEL & PLASMA CORE (BETWEEN REACHING HANDS) ---
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(0, -0.1, 0.65);
    scene.add(wheelGroup);

    const wheelOuterMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const wheelOuter = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.018, 10, 96), wheelOuterMat);
    wheelGroup.add(wheelOuter);

    const wheelGoldMat = new THREE.MeshBasicMaterial({
      color: '#fbbf24',
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const wheelGold = new THREE.Mesh(
      new THREE.TorusGeometry(0.86, 0.016, 10, 72, Math.PI * 1.45),
      wheelGoldMat,
    );
    wheelGroup.add(wheelGold);

    const coreOrbMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: '#e0faff',
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coreOrbSprite = new THREE.Sprite(coreOrbMat);
    coreOrbSprite.scale.set(1.5, 1.5, 1);
    wheelGroup.add(coreOrbSprite);

    const flashMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: '#e0faff',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const flashSprite = new THREE.Sprite(flashMat);
    scene.add(flashSprite);

    const shockMat = new THREE.MeshBasicMaterial({
      color: '#7dd3fc',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const shockRing = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.035, 12, 72), shockMat);
    scene.add(shockRing);

    // --- 5. 44 FLOATING 3D ATOM-RING ORBS IN A FULL 360° SPHERICAL SHELL ---
    const orbGroupRoot = new THREE.Group();
    scene.add(orbGroupRoot);

    const orbCount = 44;
    const atomOrbs: AtomOrb[] = [];
    const ringGeoA = new THREE.TorusGeometry(0.32, 0.014, 10, 48);
    const ringGeoB = new THREE.TorusGeometry(0.42, 0.01, 8, 56, Math.PI * 1.65);
    const coreGeo = new THREE.SphereGeometry(0.11, 16, 14);

    for (let i = 0; i < orbCount; i++) {
      const g = new THREE.Group();
      const goldenRatio = (1 + Math.sqrt(5)) / 2;
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / orbCount);
      const r = 2.25 + (i % 5) * 0.55;

      const tx = r * Math.sin(phi) * Math.cos(theta) * 1.25;
      const ty = r * Math.cos(phi) * 0.85 + 0.1;
      const tz = r * Math.sin(phi) * Math.sin(theta) * 1.25;

      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: '#38bdf8',
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      glow.scale.set(0.95, 0.95, 1);
      g.add(glow);

      const core = new THREE.Mesh(
        coreGeo,
        new THREE.MeshBasicMaterial({ color: '#e0faff', transparent: true, opacity: 0.95 }),
      );
      g.add(core);

      const ringA = new THREE.Mesh(
        ringGeoA,
        new THREE.MeshBasicMaterial({
          color: '#7dd3fc',
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      ringA.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      g.add(ringA);

      const ringB = new THREE.Mesh(
        ringGeoB,
        new THREE.MeshBasicMaterial({
          color: i % 4 === 0 ? '#fbbf24' : '#38bdf8',
          transparent: true,
          opacity: 0.65,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      ringB.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      g.add(ringB);

      const baseScale = 0.5 + (i % 4) * 0.17;
      g.scale.setScalar(0.01);
      orbGroupRoot.add(g);

      atomOrbs.push({
        group: g,
        ringA,
        ringB,
        targetPos: new THREE.Vector3(tx, ty, tz),
        baseScale,
        speedA: (i % 2 === 0 ? 1 : -1) * (0.9 + (i % 5) * 0.3),
        speedB: (i % 3 === 0 ? 1 : -1) * (0.65 + (i % 4) * 0.28),
        floatPhase: i * 0.55,
      });
    }

    // --- 6. 3 CLICKABLE 3D PROJECT POINT SATELLITES (ORIGIN STORIES, NEXT-GEN PLAYGROUND, AFTER HOURS) ---
    const satGroup = new THREE.Group();
    scene.add(satGroup);
    const satColors = ['#ed3d43', '#315dff', '#fbbf24'];
    const satGeos = [
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.IcosahedronGeometry(0.32, 0),
      new THREE.TetrahedronGeometry(0.36, 0),
    ];
    const satellites: THREE.Group[] = [];
    const hitMeshes: THREE.Mesh[] = [];
    // Place the 3 project points prominently in front/left/right arc initially, then orbit smoothly
    const satAngles = [-0.85, 0.72, 2.35];
    const satHeights = [0.68, 0.42, 0.85];

    for (let s = 0; s < portfolioData.projects.length; s++) {
      const sg = new THREE.Group();
      const angle = satAngles[s];
      sg.position.set(Math.sin(angle) * 2.85, satHeights[s], Math.cos(angle) * 2.45);
      sg.userData = { projectIndex: s };

      const hitSphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.62, 12, 12),
        new THREE.MeshBasicMaterial({ visible: false }),
      );
      hitSphere.userData = { projectIndex: s };
      hitMeshes.push(hitSphere);

      const coreGlow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: satColors[s],
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      coreGlow.scale.set(1.45, 1.45, 1);

      const poly = new THREE.Mesh(
        satGeos[s],
        new THREE.MeshBasicMaterial({
          color: '#ffffff',
          wireframe: true,
          transparent: true,
          opacity: 0.95,
        }),
      );
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.55, 0.022, 10, 48),
        new THREE.MeshBasicMaterial({
          color: satColors[s],
          transparent: true,
          opacity: 0.92,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      halo.rotation.x = Math.PI / 3;
      sg.add(hitSphere, coreGlow, poly, halo);
      satGroup.add(sg);
      satellites.push(sg);
    }

    // --- 7. AMBIENT 360° STAR PARTICLES ---
    const dustCount = 150;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 14;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        color: '#7dd3fc',
        size: 0.042,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    scene.add(dust);

    // --- FULL 360° SPHERICAL ORBIT + RAYCAST PROJECT POINT CLICK ---
    let dragging = false;
    let pointerDownPos = { x: 0, y: 0 };
    let last = { x: 0, y: 0 };
    let targetTheta = 0;
    let targetPhi = 1.46;
    let targetRadius = 6.4;
    let currentTheta = 0;
    let currentPhi = 1.46;
    let currentRadius = 6.4;
    let velTheta = 0;
    let velPhi = 0;
    let userHasOrbited = false;
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();

    const domEl = renderer.domElement;
    domEl.style.cursor = 'grab';

    const onDown = (e: PointerEvent) => {
      dragging = true;
      pointerDownPos = { x: e.clientX, y: e.clientY };
      last = { x: e.clientX, y: e.clientY };
      velTheta = 0;
      velPhi = 0;
      domEl.style.cursor = 'grabbing';
      domEl.setPointerCapture(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) {
        const rect = domEl.getBoundingClientRect();
        ndc.set(
          ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1,
          -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1,
        );
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(hitMeshes, false);
        domEl.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
        return;
      }
      userHasOrbited = true;
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      last = { x: e.clientX, y: e.clientY };
      velTheta = -dx * 0.0085;
      velPhi = -dy * 0.0065;
      targetTheta += velTheta;
      targetPhi = THREE.MathUtils.clamp(targetPhi + velPhi, 0.78, 2.02);
    };

    const onUp = (e: PointerEvent) => {
      dragging = false;
      domEl.style.cursor = 'grab';
      if (domEl.hasPointerCapture(e.pointerId)) {
        domEl.releasePointerCapture(e.pointerId);
      }
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist < 6) {
        const rect = domEl.getBoundingClientRect();
        ndc.set(
          ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1,
          -((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 + 1,
        );
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(hitMeshes, false);
        if (hits.length > 0) {
          const idx = hits[0].object.userData.projectIndex as number;
          const project = portfolioData.projects[idx];
          if (project) selectProjectRef.current(project);
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      targetRadius = THREE.MathUtils.clamp(targetRadius + e.deltaY * 0.004, 3.2, 11.2);
    };

    domEl.addEventListener('pointerdown', onDown);
    domEl.addEventListener('pointermove', onMove);
    domEl.addEventListener('pointerup', onUp);
    domEl.addEventListener('pointercancel', onUp);
    domEl.addEventListener('wheel', onWheel, { passive: false });

    let frameId = 0;
    let lastReportedPhase: 0 | 1 | 2 | 3 = 0;
    const startMs = performance.now();
    const burstTime = 0.88;
    const projVec = new THREE.Vector3();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = (performance.now() - startMs) / 1000;

      const phase: 1 | 2 | 3 = t < burstTime ? 1 : t < 1.95 ? 2 : 3;
      if (phase !== lastReportedPhase) {
        lastReportedPhase = phase;
        phaseCallbackRef.current?.(phase);
      }

      if (resetViewRef.current.needsReset) {
        targetTheta = 0;
        targetPhi = 1.46;
        targetRadius = 6.4;
        velTheta = 0;
        velPhi = 0;
        userHasOrbited = false;
        resetViewRef.current.needsReset = false;
      }

      if (!dragging) {
        targetTheta += velTheta;
        targetPhi = THREE.MathUtils.clamp(targetPhi + velPhi, 0.78, 2.02);
        velTheta *= 0.92;
        velPhi *= 0.92;
        if (!reducedMotion && !userHasOrbited && t > burstTime + 0.6) {
          targetTheta += 0.002;
        }
      }

      currentTheta += (targetTheta - currentTheta) * 0.1;
      currentPhi += (targetPhi - currentPhi) * 0.1;
      currentRadius += (targetRadius - currentRadius) * 0.1;

      camera.position.set(
        currentRadius * Math.sin(currentPhi) * Math.sin(currentTheta),
        currentRadius * Math.cos(currentPhi),
        currentRadius * Math.sin(currentPhi) * Math.cos(currentTheta),
      );
      camera.lookAt(0, -0.1, 0);

      // Cylindrical Y-axis billboarding keeps creator facing camera cleanly across 360°
      portraitGroup.rotation.y = Math.atan2(camera.position.x, camera.position.z);
      portraitGroup.rotation.x = (1.46 - currentPhi) * 0.35;

      // Hand Gesture Transition:
      // 0..0.88s: Hands inward holding/compressing sphere (reachMat)
      // 0.78..1.05s: Rapid hand-fling transition -> hands wide open (openMat) + kinetic lunge
      if (!reducedMotion) {
        const gestureBlend = Math.min(1, Math.max(0, (t - burstTime) / 0.1));
        reachMat.opacity = 1 - gestureBlend;
        openMat.opacity = gestureBlend;
        reachMesh.visible = reachMat.opacity > 0.01;
        openMesh.visible = openMat.opacity > 0.01;

        const flingPop =
          t >= burstTime && t < burstTime + 0.45
            ? 1 + Math.sin(((t - burstTime) / 0.45) * Math.PI) * 0.045
            : 1;
        portraitGroup.scale.setScalar(flingPop);
      } else {
        reachMat.opacity = 0;
        openMat.opacity = 1;
        reachMesh.visible = false;
        openMesh.visible = true;
      }

      // Phase-1 Stark Blueprint Wheel between inward-reaching hands
      if (t < burstTime && !reducedMotion) {
        const p1 = t / burstTime;
        wheelGroup.scale.setScalar(1.12 - p1 * 0.38);
        wheelGroup.rotation.z = t * 1.6;
        wheelGold.rotation.z = -t * 2.4;
        coreOrbSprite.scale.setScalar(1.35 + Math.sin(t * 16) * 0.24 + p1 * 0.9);
        wheelOuterMat.opacity = 0.88;
        wheelGoldMat.opacity = 0.78;
        coreOrbMat.opacity = 0.96;
      } else {
        const fadeOut = reducedMotion ? 0 : Math.max(0, 1 - (t - burstTime) / 0.45);
        wheelGroup.scale.setScalar(0.75 + (1 - fadeOut) * 1.9);
        wheelOuterMat.opacity = fadeOut * 0.75;
        wheelGoldMat.opacity = fadeOut * 0.65;
        coreOrbMat.opacity = fadeOut * 0.9;
      }

      // Burst flash & shockwave right as hands fling open
      if (t >= burstTime && t < burstTime + 0.85 && !reducedMotion) {
        const bp = (t - burstTime) / 0.85;
        flashMat.opacity = Math.pow(1 - bp, 2) * 0.92;
        flashSprite.scale.setScalar(2.6 + bp * 9.5);
        shockMat.opacity = (1 - bp) * 0.85;
        shockRing.scale.setScalar(1 + bp * 7.5);
      } else {
        flashMat.opacity = 0;
        shockMat.opacity = 0;
      }

      const burstElapsed = reducedMotion ? 2.0 : Math.max(0, t - burstTime);
      const spreadT = Math.min(1, burstElapsed / 0.82);
      const easeBurst = 1 - Math.pow(1 - spreadT, 4);

      for (const orb of atomOrbs) {
        if (burstElapsed <= 0) {
          orb.group.scale.setScalar(0.001);
          continue;
        }
        const floatX = reducedMotion ? 0 : Math.sin(t * 0.7 + orb.floatPhase) * 0.14;
        const floatY = reducedMotion ? 0 : Math.cos(t * 0.6 + orb.floatPhase) * 0.16;
        const floatZ = reducedMotion ? 0 : Math.sin(t * 0.5 + orb.floatPhase) * 0.14;

        orb.group.position.set(
          orb.targetPos.x * easeBurst + floatX * spreadT,
          orb.targetPos.y * easeBurst + floatY * spreadT,
          orb.targetPos.z * easeBurst + floatZ * spreadT,
        );
        orb.group.scale.setScalar(orb.baseScale * (0.25 + 0.75 * easeBurst));

        if (!reducedMotion) {
          orb.ringA.rotation.z += orb.speedA * 0.022;
          orb.ringA.rotation.x += orb.speedA * 0.008;
          orb.ringB.rotation.z += orb.speedB * 0.018;
          orb.ringB.rotation.y += orb.speedB * 0.01;
        }
      }

      // Spin 3D Project Satellites & project their 3D coords onto floating clickable HTML labels
      satGroup.scale.setScalar(easeBurst);
      if (!reducedMotion) {
        satGroup.rotation.y = t * 0.16;
        for (const cr of chamberRings) {
          cr.mesh.rotation.z += cr.speed * 0.01;
        }
        dust.rotation.y = t * 0.025;
      }

      const rectWidth = container.clientWidth;
      const rectHeight = container.clientHeight;
      satellites.forEach((sat, idx) => {
        if (!reducedMotion) {
          sat.children[2].rotation.y = t * 1.1;
          sat.children[2].rotation.x = t * 0.6;
          sat.children[3].rotation.z = -t * 1.3;
        }
        const el = labelRefs.current[idx];
        if (!el) return;
        if (burstElapsed < 0.25) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          return;
        }
        sat.getWorldPosition(projVec);
        projVec.project(camera);
        const visible = projVec.z < 1 && projVec.z > -1;
        if (!visible) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          return;
        }
        const sx = (projVec.x * 0.5 + 0.5) * rectWidth;
        const sy = (-projVec.y * 0.5 + 0.5) * rectHeight;
        el.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -140%)`;
        el.style.opacity = String(Math.min(1, spreadT * 1.3));
        el.style.pointerEvents = 'auto';
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      domEl.removeEventListener('pointerdown', onDown);
      domEl.removeEventListener('pointermove', onMove);
      domEl.removeEventListener('pointerup', onUp);
      domEl.removeEventListener('pointercancel', onUp);
      domEl.removeEventListener('wheel', onWheel);
      glowTex.dispose();
      reachTex.dispose();
      openTex.dispose();
      ringGeoA.dispose();
      ringGeoB.dispose();
      coreGeo.dispose();
      satGeos.forEach((g) => g.dispose());
      dispose();
    };
  }, [replayKey, reducedMotion, labelRefs]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Interactive 360-degree Iron Man 2 hologram stage with clickable 3D project nodes"
      className="h-full w-full select-none"
    />
  );
}
