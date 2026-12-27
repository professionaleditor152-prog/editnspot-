import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { ensureFontsLoaded } from '../lib/fonts';
import { renderTestimonialLabelCanvas } from '../lib/labelCanvas';
import type { FlyerRect, Testimonial } from '../types/testimonial';

const PW = 1.36;
const PH = 1.83;
const PY = 1.95;
const OUTER_SLOTS = 36;
const INNER_SLOTS = 24;
const WALK_D = 0.14;
const SLOT_STEP = (Math.PI * 2) / OUTER_SLOTS;

interface Pose {
  th: number;
  r: number;
  yaw: number;
  y: number;
  pitch: number;
}

interface FrameSlot {
  key: string;
  testimonialIndex: number;
  testimonial: Testimonial;
  wall: 'outer' | 'inner';
  angle: number;
  thumbMesh: THREE.Mesh;
  group: THREE.Group;
}

export interface CorridorRoomHandle {
  stepSlot: (delta: number) => void;
  getFrameScreenRect: (slotKey: string) => FlyerRect | null;
}

interface CorridorRoomProps {
  testimonials: Testimonial[];
  accentColor?: string;
  isCompact: boolean;
  activeView: 'gallery' | 'list' | 'player';
  initialFocusKey: string | null;
  onFocusChange: (slotKey: string | null, testimonial: Testimonial | null) => void;
  onOpenPlayer: (testimonial: Testimonial, slotKey: string, flyerRect: FlyerRect | null) => void;
  onReady: () => void;
}

function makeOuterWallTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#1C1A21');
  grad.addColorStop(0.2, '#2A2730');
  grad.addColorStop(0.6, '#2A2730');
  grad.addColorStop(0.86, '#25222B');
  grad.addColorStop(1, '#18161C');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeInnerPillarTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#1E1C23');
  grad.addColorStop(0.3, '#2E2B35');
  grad.addColorStop(0.8, '#2A2730');
  grad.addColorStop(1, '#1A181F');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const innerR = (12.2 / 18) * 256;
  const grad = ctx.createRadialGradient(256, 256, innerR * 0.4, 256, 256, 256);
  grad.addColorStop(0, '#16141A');
  grad.addColorStop(0.55, '#1F1D24');
  grad.addColorStop(1, '#18161C');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePictureGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.save();
  ctx.translate(128, 186);
  ctx.scale(1, 1.3);
  const rad = ctx.createRadialGradient(0, 0, 0, 0, 0, 175);
  rad.addColorStop(0, 'rgba(255, 196, 120, 0.95)');
  rad.addColorStop(0.32, 'rgba(255, 196, 120, 0.59)');
  rad.addColorStop(0.66, 'rgba(255, 196, 120, 0.19)');
  rad.addColorStop(1, 'rgba(255, 196, 120, 0)');
  ctx.fillStyle = rad;
  ctx.fillRect(-200, -250, 400, 500);
  ctx.restore();

  ctx.globalCompositeOperation = 'destination-in';
  const vMask = ctx.createLinearGradient(0, 0, 0, 512);
  vMask.addColorStop(0, 'rgba(255, 255, 255, 1)');
  vMask.addColorStop(0.4, 'rgba(255, 255, 255, 1)');
  vMask.addColorStop(0.7, 'rgba(255, 255, 255, 0.16)');
  vMask.addColorStop(0.9, 'rgba(255, 255, 255, 0)');
  vMask.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = vMask;
  ctx.fillRect(0, 0, 256, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 128 * 0.25, 128, 128, 128);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.5)');
  grad.addColorStop(0.65, 'rgba(0, 0, 0, 0.22)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePlayBadgeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 128, 128);

  ctx.fillStyle = 'rgba(242, 236, 226, 0.94)';
  ctx.beginPath();
  ctx.arc(64, 64, 54, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1F1D24';
  ctx.beginPath();
  ctx.moveTo(52, 40);
  ctx.lineTo(52, 88);
  ctx.lineTo(90, 64);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function bendGeometryToWall(
  geometry: THREE.PlaneGeometry,
  radius: number,
  sign: 1 | -1
): void {
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = sign * (radius - Math.sqrt(Math.max(0, radius * radius - x * x)));
    pos.setZ(i, z);
  }
  pos.needsUpdate = true;
}

function loadCoverCroppedTexture(
  url: string,
  maxDim: number,
  maxAnisotropy: number
): Promise<THREE.CanvasTexture> {
  return new Promise((resolve) => {
    const w = Math.min(maxDim, 768);
    const h = Math.round((w * 4) / 3);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#1D1A22';
    ctx.fillRect(0, 0, w, h);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAnisotropy;

    if (!url) {
      resolve(tex);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const iw = img.naturalWidth || w;
      const ih = img.naturalHeight || h;
      const targetRatio = 3 / 4;
      const imgRatio = iw / ih;
      let sx = 0;
      let sy = 0;
      let sw = iw;
      let sh = ih;
      if (imgRatio > targetRatio) {
        sw = ih * targetRatio;
        sx = (iw - sw) / 2;
      } else {
        sh = iw / targetRatio;
        sy = (ih - sh) / 2;
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
      tex.needsUpdate = true;
      resolve(tex);
    };
    img.onerror = () => resolve(tex);
    img.src = url;
  });
}

function nearestAngleCopy(targetAngle: number, refAngle: number): number {
  let diff = targetAngle - refAngle;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return refAngle + diff;
}

const CorridorRoom = React.forwardRef<CorridorRoomHandle, CorridorRoomProps>(
  (
    {
      testimonials,
      accentColor = '#B8893E',
      isCompact,
      activeView,
      initialFocusKey,
      onFocusChange,
      onOpenPlayer,
      onReady,
    },
    ref
  ) => {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const [pillState, setPillState] = useState<{
      visible: boolean;
      x: number;
      y: number;
    }>({ visible: false, x: 0, y: 0 });

    const callbacksRef = useRef({ onFocusChange, onOpenPlayer, onReady });
    callbacksRef.current = { onFocusChange, onOpenPlayer, onReady };

    const activeViewRef = useRef(activeView);
    activeViewRef.current = activeView;

    const isCompactRef = useRef(isCompact);
    isCompactRef.current = isCompact;

    const runtimeRef = useRef<{
      stepSlot: (delta: number) => void;
      getFrameScreenRect: (slotKey: string) => FlyerRect | null;
      stepBack: () => void;
    } | null>(null);

    useImperativeHandle(ref, () => ({
      stepSlot: (delta: number) => runtimeRef.current?.stepSlot(delta),
      getFrameScreenRect: (slotKey: string) =>
        runtimeRef.current?.getFrameScreenRect(slotKey) ?? null,
    }));

    useEffect(() => {
      const container = mountRef.current;
      if (!container || testimonials.length === 0) return undefined;

      let disposed = false;
      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NoToneMapping;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#26232C');
      scene.fog = new THREE.Fog('#26232C', 10, 46);

      const rect0 = container.getBoundingClientRect();
      const initW = Math.max(1, rect0.width || 800);
      const initH = Math.max(1, rect0.height || 600);
      const isPortrait = () => {
        const r = container.getBoundingClientRect();
        return r.height > r.width;
      };

      const camera = new THREE.PerspectiveCamera(
        initH > initW ? 70 : 56,
        initW / initH,
        0.05,
        100
      );
      renderer.setSize(initW, initH, false);

      // Shared geometries and textures for disposal tracking
      const disposableGeos: THREE.BufferGeometry[] = [];
      const disposableMats: THREE.Material[] = [];
      const disposableTexs: THREE.Texture[] = [];

      // Room architecture
      const outerTex = makeOuterWallTexture();
      const innerTex = makeInnerPillarTexture();
      const floorTex = makeFloorTexture();
      const glowTex = makePictureGlowTexture();
      const shadowTex = makeShadowTexture();
      const playTex = makePlayBadgeTexture();
      disposableTexs.push(outerTex, innerTex, floorTex, glowTex, shadowTex, playTex);

      const outerGeo = new THREE.CylinderGeometry(18, 18, 6.2, 160, 1, true);
      const outerMat = new THREE.MeshBasicMaterial({ map: outerTex, side: THREE.BackSide });
      const outerWall = new THREE.Mesh(outerGeo, outerMat);
      outerWall.position.y = 3.1;
      scene.add(outerWall);

      const innerGeo = new THREE.CylinderGeometry(12.2, 12.2, 6.2, 120, 1, true);
      const innerMat = new THREE.MeshBasicMaterial({ map: innerTex, side: THREE.FrontSide });
      const innerWall = new THREE.Mesh(innerGeo, innerMat);
      innerWall.position.y = 3.1;
      scene.add(innerWall);

      const floorGeo = new THREE.CircleGeometry(18, 160);
      const floorMat = new THREE.MeshBasicMaterial({ map: floorTex });
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = 0;
      scene.add(floor);

      const ceilGeo = new THREE.CircleGeometry(18, 160);
      const ceilMat = new THREE.MeshBasicMaterial({ color: '#211E26', side: THREE.BackSide });
      const ceiling = new THREE.Mesh(ceilGeo, ceilMat);
      ceiling.rotation.x = -Math.PI / 2;
      ceiling.position.y = 6.2;
      scene.add(ceiling);

      disposableGeos.push(outerGeo, innerGeo, floorGeo, ceilGeo);
      disposableMats.push(outerMat, innerMat, floorMat, ceilMat);

      // Shared frame sub-geometries/materials
      const outerGlowGeo = new THREE.PlaneGeometry(1.75 * PW, 1.6 * PH, 32, 1);
      bendGeometryToWall(outerGlowGeo, 17.98, 1);
      const innerGlowGeo = new THREE.PlaneGeometry(1.75 * PW, 1.6 * PH, 32, 1);
      bendGeometryToWall(innerGlowGeo, 12.22, -1);

      const glowMat = new THREE.MeshBasicMaterial({
        map: glowTex,
        transparent: true,
        depthWrite: false,
        fog: true,
      });

      const shadowGeo = new THREE.PlaneGeometry(1.25 * PW, 1.18 * PH);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        fog: true,
      });

      const frameGeo = new THREE.BoxGeometry(PW + 0.07, PH + 0.07, 0.06);
      const frameMat = new THREE.MeshBasicMaterial({ color: accentColor || '#B8893E' });

      const thumbGeo = new THREE.PlaneGeometry(PW, PH);
      const playGeo = new THREE.PlaneGeometry(0.34, 0.34);
      const playMat = new THREE.MeshBasicMaterial({
        map: playTex,
        transparent: true,
        depthWrite: false,
      });

      const labelW = 0.92;
      const labelH = (0.92 * 260) / 640;
      const labelGeo = new THREE.PlaneGeometry(labelW, labelH);

      disposableGeos.push(outerGlowGeo, innerGlowGeo, shadowGeo, frameGeo, thumbGeo, playGeo, labelGeo);
      disposableMats.push(glowMat, shadowMat, frameMat, playMat);

      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      const maxTexSize = isCompactRef.current || initW < 820 ? 1024 : 1024;

      // Build unique thumbnail textures and label textures per testimonial
      const thumbPromises = testimonials.map((t) =>
        loadCoverCroppedTexture(t.thumbnail_url, maxTexSize, maxAniso)
      );

      const labelTextures: THREE.CanvasTexture[] = testimonials.map((t) => {
        const c = renderTestimonialLabelCanvas(t);
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        disposableTexs.push(tex);
        return tex;
      });

      const thumbMats: THREE.MeshBasicMaterial[] = [];
      const labelMats: THREE.MeshBasicMaterial[] = [];

      const slots: FrameSlot[] = [];
      const thumbMeshes: THREE.Mesh[] = [];

      const addSlot = (
        key: string,
        wall: 'outer' | 'inner',
        angle: number,
        radius: number,
        tIndex: number
      ) => {
        const testimonial = testimonials[tIndex];
        const group = new THREE.Group();
        const x = radius * Math.cos(angle);
        const z = radius * Math.sin(angle);
        group.position.set(x, 0, z);
        if (wall === 'outer') {
          group.lookAt(0, 0, 0);
        } else {
          group.lookAt(x * 2, 0, z * 2);
        }

        // 1. Picture-light glow
        const glow = new THREE.Mesh(wall === 'outer' ? outerGlowGeo : innerGlowGeo, glowMat);
        glow.position.set(0, PY + 0.276 * PH, 0.005);
        group.add(glow);

        // 2. Shadow plane
        const shadow = new THREE.Mesh(shadowGeo, shadowMat);
        shadow.position.set(0.05, PY - 0.06, 0.01);
        group.add(shadow);

        // 3. Frame box
        const frame = new THREE.Mesh(frameGeo, frameMat);
        frame.position.set(0, PY, 0.045);
        group.add(frame);

        // 4. Thumbnail plane
        if (!thumbMats[tIndex]) {
          thumbMats[tIndex] = new THREE.MeshBasicMaterial({ color: '#ffffff' });
          disposableMats.push(thumbMats[tIndex]);
        }
        const thumbMesh = new THREE.Mesh(thumbGeo, thumbMats[tIndex]);
        thumbMesh.position.set(0, PY, 0.077);
        thumbMesh.userData = { slotKey: key };
        group.add(thumbMesh);
        thumbMeshes.push(thumbMesh);

        // 5. PLAY badge
        const playMesh = new THREE.Mesh(playGeo, playMat);
        playMesh.position.set(0, PY, 0.08);
        group.add(playMesh);

        // 6. Label plane
        if (!labelMats[tIndex]) {
          labelMats[tIndex] = new THREE.MeshBasicMaterial({
            map: labelTextures[tIndex],
            transparent: true,
            depthWrite: false,
          });
          disposableMats.push(labelMats[tIndex]);
        }
        const labelMesh = new THREE.Mesh(labelGeo, labelMats[tIndex]);
        labelMesh.position.set(-PW / 2 + 0.46, PY - PH / 2 - 0.42, 0.02);
        group.add(labelMesh);

        scene.add(group);
        slots.push({
          key,
          testimonialIndex: tIndex,
          testimonial,
          wall,
          angle,
          thumbMesh,
          group,
        });
      };

      const count = testimonials.length;
      for (let s = 0; s < OUTER_SLOTS; s++) {
        addSlot(`outer-${s}`, 'outer', (s * Math.PI * 2) / OUTER_SLOTS, 17.98, s % count);
      }
      for (let k = 0; k < INNER_SLOTS; k++) {
        addSlot(
          `inner-${k}`,
          'inner',
          ((k + 0.5) * Math.PI * 2) / INNER_SLOTS,
          12.22,
          (k + 4) % count
        );
      }

      // Camera state
      const getWalkPose = (th: number): Pose => {
        const port = isPortrait();
        return port
          ? { th, r: 15.4, yaw: -0.42, y: 1.9, pitch: -0.1 }
          : { th, r: 15.6, yaw: -0.3, y: 1.92, pitch: -0.12 };
      };

      const getFocusPose = (slot: FrameSlot): Pose => {
        const port = isPortrait();
        const th = nearestAngleCopy(slot.angle, currentPose.th);
        const y = port ? PY - 1.05 : PY - 0.52;
        if (slot.wall === 'outer') {
          return { th, r: port ? 18 - 5.2 : 18 - 4.26, yaw: Math.PI / 2, y, pitch: 0 };
        }
        return { th, r: port ? 12.2 + 5.2 : 12.2 + 4.26, yaw: -Math.PI / 2, y, pitch: 0 };
      };

      const initSmallPort = isPortrait() && initW < 820;
      const startTh = initSmallPort ? WALK_D + 0.9 * SLOT_STEP : WALK_D;
      const targetWalk = { th: startTh };

      const currentPose: Pose = reducedMotion
        ? getWalkPose(startTh)
        : {
            ...getWalkPose(startTh),
            th: startTh + 0.16,
            r: getWalkPose(startTh).r - 0.35,
          };

      let focusedSlot: FrameSlot | null = null;
      let hoveredSlot: FrameSlot | null = null;
      let glide: {
        from: Pose;
        to: Pose;
        start: number;
        duration: number;
        targetSlot: FrameSlot | null;
      } | null = null;

      let introAnim: {
        from: Pose;
        to: Pose;
        start: number;
        duration: number;
      } | null = null;

      // Apply initialFocusKey if returning from List view after viewing a specific frame
      if (initialFocusKey) {
        const found = slots.find((s) => s.key === initialFocusKey);
        if (found) {
          targetWalk.th = found.angle + WALK_D;
          const focusPose = getFocusPose(found);
          Object.assign(currentPose, focusPose);
          focusedSlot = found;
          callbacksRef.current.onFocusChange(found.key, found.testimonial);
        }
      }

      const applyCameraPose = (p: Pose) => {
        const cosT = Math.cos(p.th);
        const sinT = Math.sin(p.th);
        const px = p.r * cosT;
        const pz = p.r * sinT;
        camera.position.set(px, p.y, pz);

        const tx = sinT;
        const tz = -cosT;
        const nx = cosT;
        const nz = sinT;
        const dx = Math.cos(p.yaw) * tx + Math.sin(p.yaw) * nx;
        const dz = Math.cos(p.yaw) * tz + Math.sin(p.yaw) * nz;
        camera.lookAt(px + dx, p.y + p.pitch, pz + dz);
      };

      applyCameraPose(currentPose);

      const startFocusGlide = (slot: FrameSlot) => {
        const to = getFocusPose(slot);
        focusedSlot = slot;
        callbacksRef.current.onFocusChange(slot.key, slot.testimonial);
        if (reducedMotion) {
          Object.assign(currentPose, to);
          targetWalk.th = to.th + WALK_D;
          glide = null;
          return;
        }
        glide = {
          from: { ...currentPose },
          to,
          start: performance.now(),
          duration: 950,
          targetSlot: slot,
        };
      };

      const stepBackToWalk = () => {
        if (!focusedSlot && !glide) return;
        const walkTh = (focusedSlot ? currentPose.th : targetWalk.th) + WALK_D;
        targetWalk.th = walkTh;
        focusedSlot = null;
        callbacksRef.current.onFocusChange(null, null);
        setPillState((p) => (p.visible ? { ...p, visible: false } : p));
        const to = getWalkPose(walkTh);
        if (reducedMotion) {
          Object.assign(currentPose, to);
          glide = null;
          return;
        }
        glide = {
          from: { ...currentPose },
          to,
          start: performance.now(),
          duration: 950,
          targetSlot: null,
        };
      };

      const stepSlot = (delta: number) => {
        if (focusedSlot) stepBackToWalk();
        targetWalk.th += delta * SLOT_STEP;
      };

      const getFrameScreenRect = (slotKey: string): FlyerRect | null => {
        const slot = slots.find((s) => s.key === slotKey);
        if (!slot) return null;
        const cRect = container.getBoundingClientRect();
        camera.updateMatrixWorld();
        slot.thumbMesh.updateWorldMatrix(true, false);

        const corners = [
          new THREE.Vector3(-PW / 2, -PH / 2, 0),
          new THREE.Vector3(PW / 2, -PH / 2, 0),
          new THREE.Vector3(-PW / 2, PH / 2, 0),
          new THREE.Vector3(PW / 2, PH / 2, 0),
        ];

        let minX = Infinity;
        let minY = Infinity;
        let maxX = -Infinity;
        let maxY = -Infinity;

        for (const pt of corners) {
          pt.applyMatrix4(slot.thumbMesh.matrixWorld).project(camera);
          const sx = cRect.left + ((pt.x + 1) / 2) * cRect.width;
          const sy = cRect.top + ((1 - pt.y) / 2) * cRect.height;
          minX = Math.min(minX, sx);
          maxX = Math.max(maxX, sx);
          minY = Math.min(minY, sy);
          maxY = Math.max(maxY, sy);
        }

        return {
          left: minX,
          top: minY,
          width: Math.max(10, maxX - minX),
          height: Math.max(10, maxY - minY),
        };
      };

      runtimeRef.current = { stepSlot, getFrameScreenRect, stepBack: stepBackToWalk };

      // Pointer & wheel interaction
      const raycaster = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      let pointerInside = false;
      let dragState: {
        active: boolean;
        moved: boolean;
        startX: number;
        startY: number;
        angleAtDown: number;
      } | null = null;

      const pickSlot = (clientX: number, clientY: number): FrameSlot | null => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return null;
        ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(thumbMeshes, false);
        if (!hits.length) return null;
        const key = hits[0].object.userData?.slotKey as string | undefined;
        return slots.find((s) => s.key === key) || null;
      };

      const onPointerEnter = () => {
        pointerInside = true;
      };

      const onPointerLeave = () => {
        pointerInside = false;
        hoveredSlot = null;
        container.style.cursor = 'grab';
        setPillState((p) => (p.visible ? { ...p, visible: false } : p));
      };

      const onPointerDown = (e: PointerEvent) => {
        if (activeViewRef.current !== 'gallery' || e.button !== 0) return;
        dragState = {
          active: true,
          moved: false,
          startX: e.clientX,
          startY: e.clientY,
          angleAtDown: focusedSlot ? currentPose.th : targetWalk.th,
        };
      };

      const onPointerMove = (e: PointerEvent) => {
        if (activeViewRef.current !== 'gallery') return;
        const rect = container.getBoundingClientRect();

        if (dragState?.active) {
          const dx = e.clientX - dragState.startX;
          const dy = e.clientY - dragState.startY;
          if (!dragState.moved && Math.hypot(dx, dy) > 6) {
            dragState.moved = true;
            container.style.cursor = 'grabbing';
            if (focusedSlot) stepBackToWalk();
          }
          if (dragState.moved) {
            const sensitivity = isCompactRef.current ? 0.0042 : 0.0022;
            const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
            targetWalk.th = dragState.angleAtDown + delta * sensitivity;
            return;
          }
        }

        const hit = pickSlot(e.clientX, e.clientY);
        hoveredSlot = hit;
        container.style.cursor = hit ? 'pointer' : 'grab';

        if (focusedSlot && hit && hit.key === focusedSlot.key && e.pointerType !== 'touch') {
          setPillState({
            visible: true,
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
          });
        } else if (focusedSlot && e.pointerType === 'touch') {
          const fr = getFrameScreenRect(focusedSlot.key);
          if (fr) {
            setPillState({
              visible: true,
              x: fr.left - rect.left + fr.width / 2,
              y: fr.top - rect.top + fr.height / 2,
            });
          }
        } else {
          setPillState((p) => (p.visible ? { ...p, visible: false } : p));
        }
      };

      const onPointerUp = (e: PointerEvent) => {
        const wasMoved = dragState?.moved;
        dragState = null;
        container.style.cursor = hoveredSlot ? 'pointer' : 'grab';
        if (wasMoved || activeViewRef.current !== 'gallery') return;

        const hit = pickSlot(e.clientX, e.clientY);
        if (!hit) {
          if (focusedSlot) stepBackToWalk();
          return;
        }

        if (focusedSlot && hit.key === focusedSlot.key) {
          const rect = getFrameScreenRect(hit.key);
          callbacksRef.current.onOpenPlayer(hit.testimonial, hit.key, rect);
        } else {
          startFocusGlide(hit);
        }
      };

      const onWheel = (e: WheelEvent) => {
        if (activeViewRef.current !== 'gallery' || !pointerInside) return;
        e.preventDefault();
        if (focusedSlot) stepBackToWalk();
        const factor = e.deltaMode === 1 ? 33 : 1;
        targetWalk.th += -e.deltaY * factor * 0.0016;
      };

      const onKeyDown = (e: KeyboardEvent) => {
        if (activeViewRef.current !== 'gallery') return;
        if (e.key === 'Escape' && focusedSlot) {
          e.preventDefault();
          stepBackToWalk();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepSlot(-1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepSlot(1);
        }
      };

      container.style.cursor = 'grab';
      container.addEventListener('pointerenter', onPointerEnter);
      container.addEventListener('pointerleave', onPointerLeave);
      container.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerup', onPointerUp);
      container.addEventListener('wheel', onWheel, { passive: false });
      window.addEventListener('keydown', onKeyDown);

      // ResizeObserver
      const updateSize = () => {
        const r = container.getBoundingClientRect();
        const w = Math.max(1, r.width);
        const h = Math.max(1, r.height);
        camera.fov = h > w ? 70 : 56;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };
      const ro = new ResizeObserver(updateSize);
      ro.observe(container);

      // Visibility & IntersectionObserver pause
      let isVisible = true;
      const io = new IntersectionObserver(
        ([entry]) => {
          isVisible = Boolean(entry?.isIntersecting);
        },
        { threshold: 0.01 }
      );
      io.observe(container);

      // Animation loop
      let rafId = 0;
      let lastTime = performance.now();

      const animate = (now: number) => {
        if (disposed) return;
        rafId = requestAnimationFrame(animate);
        if (!isVisible || document.hidden || activeViewRef.current !== 'gallery') {
          lastTime = now;
          return;
        }

        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        if (introAnim) {
          const t = Math.min(1, (now - introAnim.start) / introAnim.duration);
          const ease = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
          currentPose.th = introAnim.from.th + (introAnim.to.th - introAnim.from.th) * ease;
          currentPose.r = introAnim.from.r + (introAnim.to.r - introAnim.from.r) * ease;
          currentPose.yaw = introAnim.to.yaw;
          currentPose.y = introAnim.to.y;
          currentPose.pitch = introAnim.to.pitch;
          if (t >= 1) introAnim = null;
        } else if (glide) {
          const t = Math.min(1, (now - glide.start) / glide.duration);
          const easeTh = 1 - Math.pow(1 - t, 4);
          const easeYaw = 1 - Math.pow(1 - t, 2);
          const easeCubic = 1 - Math.pow(1 - t, 3);
          currentPose.th = glide.from.th + (glide.to.th - glide.from.th) * easeTh;
          currentPose.yaw = glide.from.yaw + (glide.to.yaw - glide.from.yaw) * easeYaw;
          currentPose.r = glide.from.r + (glide.to.r - glide.from.r) * easeCubic;
          currentPose.y = glide.from.y + (glide.to.y - glide.from.y) * easeCubic;
          currentPose.pitch = glide.from.pitch + (glide.to.pitch - glide.from.pitch) * easeCubic;
          if (t >= 1) {
            if (!glide.targetSlot) {
              targetWalk.th = currentPose.th;
            }
            glide = null;
          }
        } else if (!focusedSlot) {
          const walkPose = getWalkPose(targetWalk.th);
          const alpha = reducedMotion ? 1 : 1 - Math.exp(-dt / 0.36);
          currentPose.th += (walkPose.th - currentPose.th) * alpha;
          currentPose.r += (walkPose.r - currentPose.r) * alpha;
          currentPose.yaw += (walkPose.yaw - currentPose.yaw) * alpha;
          currentPose.y += (walkPose.y - currentPose.y) * alpha;
          currentPose.pitch += (walkPose.pitch - currentPose.pitch) * alpha;
        }

        applyCameraPose(currentPose);

        if (focusedSlot && isCompactRef.current) {
          const fr = getFrameScreenRect(focusedSlot.key);
          const cRect = container.getBoundingClientRect();
          if (fr) {
            setPillState({
              visible: true,
              x: fr.left - cRect.left + fr.width / 2,
              y: fr.top - cRect.top + fr.height / 2,
            });
          }
        }

        renderer.render(scene, camera);
      };

      rafId = requestAnimationFrame(animate);

      // Load textures + fonts with 4s failsafe before firing opening animation
      let readyFired = false;
      const fireReady = () => {
        if (readyFired || disposed) return;
        readyFired = true;

        // Re-render labels after fonts settle
        testimonials.forEach((t, idx) => {
          const canvas = labelTextures[idx].image as HTMLCanvasElement;
          renderTestimonialLabelCanvas(t, canvas);
          labelTextures[idx].needsUpdate = true;
        });

        if (!reducedMotion && !initialFocusKey) {
          const walkTo = getWalkPose(startTh);
          introAnim = {
            from: { ...currentPose },
            to: walkTo,
            start: performance.now(),
            duration: 1400,
          };
        }
        callbacksRef.current.onReady();
      };

      const failsafeTimer = window.setTimeout(fireReady, 4000);

      Promise.all([Promise.all(thumbPromises), ensureFontsLoaded()]).then(([textures]) => {
        if (disposed) {
          textures.forEach((tx) => tx.dispose());
          return;
        }
        textures.forEach((tx, idx) => {
          disposableTexs.push(tx);
          if (thumbMats[idx]) {
            thumbMats[idx].map = tx;
            thumbMats[idx].needsUpdate = true;
          }
        });
        window.clearTimeout(failsafeTimer);
        fireReady();
      });

      return () => {
        disposed = true;
        window.clearTimeout(failsafeTimer);
        cancelAnimationFrame(rafId);
        ro.disconnect();
        io.disconnect();
        container.removeEventListener('pointerenter', onPointerEnter);
        container.removeEventListener('pointerleave', onPointerLeave);
        container.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        container.removeEventListener('wheel', onWheel);
        window.removeEventListener('keydown', onKeyDown);

        disposableGeos.forEach((g) => g.dispose());
        disposableMats.forEach((m) => m.dispose());
        disposableTexs.forEach((t) => t.dispose());
        renderer.dispose();
        container.innerHTML = '';
      };
    }, [testimonials, accentColor, initialFocusKey]);

    return (
      <>
        <div ref={mountRef} className="ne-hall-canvas-wrap" />
        {pillState.visible && activeView === 'gallery' && (
          <div
            className="ne-watch-pill"
            style={{ left: `${pillState.x}px`, top: `${pillState.y}px` }}
          >
            WATCH TESTIMONIAL
          </div>
        )}
      </>
    );
  }
);

CorridorRoom.displayName = 'CorridorRoom';

export default CorridorRoom;
