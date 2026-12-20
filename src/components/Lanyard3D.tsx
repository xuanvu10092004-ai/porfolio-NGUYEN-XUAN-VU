import React, { Component, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox } from '@react-three/drei';
import { Move } from 'lucide-react';
import { PROFILE_INFO, UI_COPY, type Language } from '../data/portfolioData';

/* ============================================================================
   Canvas Texture Helpers (Keep existing crisp Front/Back & Bilingual Swapping)
   ============================================================================ */

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function createStrapTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 128, 0);
    grad.addColorStop(0, '#312E81');
    grad.addColorStop(0.5, '#3730A3');
    grad.addColorStop(1, '#312E81');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(12, 512);
    ctx.moveTo(116, 0);
    ctx.lineTo(116, 512);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.save();
    ctx.translate(64, 256);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = '#F1F5F2';
    ctx.font = '700 22px "JetBrains Mono", "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('VUXN.AI  •  AI & WEB', 0, 0);
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 3.2);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function paintCardFront(
  canvas: HTMLCanvasElement,
  portraitImg: HTMLImageElement | null,
  lang: Language
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const scaleFactor = canvas.width / 1024;
  ctx.setTransform(scaleFactor, 0, 0, scaleFactor, 0, 0);

  const W = 1024;
  const H = 1440;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(67, 56, 202, 0.07)';
  for (let gx = 42; gx < W; gx += 40) {
    for (let gy = 42; gy < H; gy += 40) {
      ctx.beginPath();
      ctx.arc(gx, gy, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const topGrad = ctx.createLinearGradient(0, 0, W, 0);
  topGrad.addColorStop(0, '#312E81');
  topGrad.addColorStop(0.55, '#3730A3');
  topGrad.addColorStop(1, '#4338CA');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, W, 40);

  ctx.strokeStyle = 'rgba(67, 56, 202, 0.32)';
  ctx.lineWidth = 5;
  drawRoundedRect(ctx, 20, 20, W - 40, H - 40, 44);
  ctx.stroke();

  ctx.fillStyle = '#CBD5E1';
  drawRoundedRect(ctx, W / 2 - 74, 62, 148, 22, 11);
  ctx.fill();

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = '800 54px "JetBrains Mono", "Be Vietnam Pro", sans-serif';
  ctx.fillStyle = '#111528';
  ctx.fillText('VUXN', 66, 150);
  const brandWidth = ctx.measureText('VUXN').width;
  ctx.fillStyle = '#312E81';
  ctx.fillText('.AI', 66 + brandWidth, 150);

  ctx.fillStyle = '#E0E7FF';
  ctx.strokeStyle = '#3730A3';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, W - 440, 118, 374, 62, 31);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#312E81';
  ctx.font = '700 26px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('CREATOR PASS // 2026', W - 253, 150);

  const frameX = 118;
  const frameY = 214;
  const frameW = W - 236;
  const frameH = 700;
  const frameR = 42;

  ctx.save();
  ctx.fillStyle = '#F7F4EE';
  drawRoundedRect(ctx, frameX, frameY, frameW, frameH, frameR);
  ctx.fill();
  ctx.restore();

  ctx.save();
  drawRoundedRect(ctx, frameX, frameY, frameW, frameH, frameR);
  ctx.clip();

  if (portraitImg && portraitImg.naturalWidth > 0 && portraitImg.naturalHeight > 0) {
    const imgW = portraitImg.naturalWidth;
    const imgH = portraitImg.naturalHeight;
    const scale = Math.max(frameW / imgW, frameH / imgH);
    const drawW = imgW * scale;
    const drawH = imgH * scale;
    const drawX = frameX + (frameW - drawW) / 2;
    const drawY = frameY + (frameH - drawH) * 0.14;
    ctx.drawImage(portraitImg, drawX, drawY, drawW, drawH);
  } else {
    const phGrad = ctx.createLinearGradient(frameX, frameY, frameX + frameW, frameY + frameH);
    phGrad.addColorStop(0, '#EEF2FF');
    phGrad.addColorStop(1, '#E0E7FF');
    ctx.fillStyle = phGrad;
    ctx.fillRect(frameX, frameY, frameW, frameH);

    ctx.fillStyle = '#3730A3';
    ctx.font = '800 130px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('NXV', W / 2, frameY + frameH / 2);
  }
  ctx.restore();

  ctx.strokeStyle = 'rgba(67, 56, 202, 0.35)';
  ctx.lineWidth = 5;
  drawRoundedRect(ctx, frameX, frameY, frameW, frameH, frameR);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#111528';
  ctx.font = '800 70px "Be Vietnam Pro", sans-serif';
  ctx.fillText(PROFILE_INFO.cardName[lang], 66, 1022);

  ctx.fillStyle = '#312E81';
  ctx.font = '700 40px "Be Vietnam Pro", sans-serif';
  ctx.fillText(PROFILE_INFO.role, 66, 1086);

  ctx.fillStyle = '#E07A5F';
  ctx.beginPath();
  ctx.arc(80, 1144, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#111528';
  ctx.font = '700 29px "JetBrains Mono", monospace';
  ctx.fillText('AI ENGINEERING · RAG · PGVECTOR', 108, 1154);

  ctx.strokeStyle = 'rgba(67, 56, 202, 0.3)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(66, 1206);
  ctx.lineTo(W - 66, 1206);
  ctx.stroke();

  const barWidths = [8, 4, 12, 5, 4, 10, 6, 4, 14, 5, 8, 4, 11, 5, 4, 9, 6, 12, 4, 8, 5, 10];
  let bx = 66;
  const by = 1248;
  const bh = 90;
  ctx.fillStyle = '#111528';
  for (let i = 0; i < barWidths.length; i++) {
    const bw = barWidths[i];
    if (i % 2 === 0) {
      ctx.fillRect(bx, by, bw, bh);
    }
    bx += bw + 6;
  }

  ctx.textAlign = 'right';
  ctx.fillStyle = '#111528';
  ctx.font = '800 34px "JetBrains Mono", monospace';
  ctx.fillText('NHA TRANG · VN', W - 66, 1290);

  ctx.fillStyle = '#4B5563';
  ctx.font = '700 27px "JetBrains Mono", monospace';
  ctx.fillText('ID // VUXN-AI-2026', W - 66, 1336);
}

function createFrontTextureFromCanvas(
  portraitImg: HTMLImageElement | null,
  lang: Language
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1440;
  paintCardFront(c, portraitImg, lang);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

function createCardBackTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const scaleFactor = canvas.width / 1024;
    ctx.setTransform(scaleFactor, 0, 0, scaleFactor, 0, 0);

    const W = 1024;
    const H = 1440;

    ctx.fillStyle = '#151829';
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W * 0.78, H * 0.22, 20, W * 0.78, H * 0.22, 620);
    glow.addColorStop(0, 'rgba(67, 56, 202, 0.42)');
    glow.addColorStop(1, 'rgba(21, 24, 41, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#3730A3';
    ctx.fillRect(0, 0, W, 36);

    ctx.strokeStyle = 'rgba(165, 180, 252, 0.22)';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 20, 20, W - 40, H - 40, 44);
    ctx.stroke();

    ctx.fillStyle = 'rgba(165, 180, 252, 0.24)';
    drawRoundedRect(ctx, W / 2 - 74, 58, 148, 24, 12);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 92px "JetBrains Mono", sans-serif';
    ctx.fillStyle = '#F1F5F2';
    ctx.fillText('VUXN.AI', W / 2, 340);

    ctx.fillStyle = '#818CF8';
    ctx.font = '600 26px "JetBrains Mono", monospace';
    ctx.fillText('PERSONAL SHOWCASE & COLLABORATION', W / 2, 420);

    ctx.strokeStyle = 'rgba(67, 56, 202, 0.38)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(220, 495);
    ctx.lineTo(W - 220, 495);
    ctx.stroke();

    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.strokeStyle = 'rgba(67, 56, 202, 0.32)';
    ctx.lineWidth = 2.5;
    drawRoundedRect(ctx, 96, 560, W - 192, 330, 32);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '600 24px "JetBrains Mono", monospace';
    ctx.fillText('CORE CAPABILITIES', W / 2, 628);

    ctx.fillStyle = '#F1F5F2';
    ctx.font = '700 34px "Be Vietnam Pro", sans-serif';
    ctx.fillText('RAG · LLM · Computer Vision', W / 2, 718);

    ctx.fillStyle = '#F28482';
    ctx.font = '600 32px "Be Vietnam Pro", sans-serif';
    ctx.fillText('Full-stack Web Applications', W / 2, 796);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '500 24px "JetBrains Mono", monospace';
    ctx.fillText('GITHUB', W / 2, 1020);

    ctx.fillStyle = '#F1F5F2';
    ctx.font = '600 31px "JetBrains Mono", monospace';
    ctx.fillText('github.com/xuanvu10092004-ai', W / 2, 1074);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '500 24px "JetBrains Mono", monospace';
    ctx.fillText('CONTACT', W / 2, 1170);

    ctx.fillStyle = '#E0E7FF';
    ctx.font = '500 28px "JetBrains Mono", monospace';
    ctx.fillText('xuanvu10092004@gmail.com', W / 2, 1222);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 22px "JetBrains Mono", monospace';
    ctx.fillText('NHA TRANG · VIETNAM · 2026', W / 2, 1338);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

/* ============================================================================
   Zero-Allocation QuadraticBezier 3D Fabric Ribbon Geometry
   ============================================================================ */

const RIBBON_SEGMENTS = 24;
const RIBBON_HALF_WIDTH = 0.118;

// Anchor strictly ABOVE the top camera frustum (frustum top at z=0 is ~2.55)
const ANCHOR_TOP = new THREE.Vector3(0, 4.8, 0);
const CARD_REST_Y = -0.34;
const CLIP_LOCAL_OFFSET = new THREE.Vector3(0, 1.61, 0);

function createRibbonGeometry(): THREE.BufferGeometry {
  const vertexCount = (RIBBON_SEGMENTS + 1) * 2;
  const positions = new Float32Array(vertexCount * 3);
  const uvs = new Float32Array(vertexCount * 2);
  const indices: number[] = [];

  for (let i = 0; i <= RIBBON_SEGMENTS; i++) {
    const v = i / RIBBON_SEGMENTS;
    uvs[i * 4 + 0] = 0;
    uvs[i * 4 + 1] = v;
    uvs[i * 4 + 2] = 1;
    uvs[i * 4 + 3] = v;

    if (i < RIBBON_SEGMENTS) {
      const a = i * 2;
      const b = i * 2 + 1;
      const c = (i + 1) * 2;
      const d = (i + 1) * 2 + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/* ============================================================================
   Pure Damped Spring-Pendulum Lanyard (100% Jitter-Free on Desktop & Mobile)
   ============================================================================ */

interface LanyardRigProps {
  lang: Language;
  onFirstInteract: () => void;
  portraitUrl: string;
}

function LanyardRig({ lang, onFirstInteract, portraitUrl }: LanyardRigProps) {
  const cardGroupRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  const portraitImgRef = useRef<HTMLImageElement | null>(null);
  const langRef = useRef<Language>(lang);
  langRef.current = lang;

  const [hovered, setHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Physics state kept purely in refs (zero React re-renders per frame)
  const phys = useRef({
    // Initial gentle sway on mount (1-2 calm arcs, then settles naturally to rest)
    x: 0.42,
    y: 0.04,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    rotX: 0,
    rotY: -0.14,
    rotZ: 0.07,
    vRotX: 0,
    vRotY: 0,
    vRotZ: 0,
    dragging: false,
    grabOffsetX: 0,
    grabOffsetY: 0
  });

  // Pre-allocated math objects (ZERO GC allocations inside useFrame)
  const bezier = useMemo(
    () =>
      new THREE.QuadraticBezierCurve3(
        ANCHOR_TOP.clone(),
        new THREE.Vector3(0, 2.5, 0),
        new THREE.Vector3(0, CARD_REST_Y + CLIP_LOCAL_OFFSET.y, 0)
      ),
    []
  );
  const tmpClipWorld = useMemo(() => new THREE.Vector3(), []);
  const tmpPt = useMemo(() => new THREE.Vector3(), []);
  const tmpTan = useMemo(() => new THREE.Vector3(), []);
  const tmpSide = useMemo(() => new THREE.Vector3(), []);
  const tmpCamDir = useMemo(() => new THREE.Vector3(0, 0, 1), []);
  const tmpRayVec = useMemo(() => new THREE.Vector3(), []);
  const tmpRayDir = useMemo(() => new THREE.Vector3(), []);

  const ribbonGeometry = useMemo(() => createRibbonGeometry(), []);
  const strapTexture = useMemo(() => createStrapTexture(), []);
  const backTexture = useMemo(() => createCardBackTexture(), []);

  const [frontTexture, setFrontTexture] = useState<THREE.CanvasTexture>(() =>
    createFrontTextureFromCanvas(null, lang)
  );
  const activeFrontTexRef = useRef<THREE.CanvasTexture>(frontTexture);

  const swapFrontTexture = useCallback((nextTexture: THREE.CanvasTexture) => {
    const prev = activeFrontTexRef.current;
    activeFrontTexRef.current = nextTexture;
    setFrontTexture(nextTexture);
    if (prev && prev !== nextTexture) {
      prev.dispose();
    }
  }, []);

  // Load portrait & fonts once, paint crisp front card
  useEffect(() => {
    let active = true;

    const imgPromise = new Promise<HTMLImageElement | null>((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = portraitUrl;
    });

    const fontPromise =
      document.fonts && document.fonts.ready ? document.fonts.ready.catch(() => undefined) : Promise.resolve();

    Promise.all([imgPromise, fontPromise]).then(([img]) => {
      if (!active) return;
      portraitImgRef.current = img;
      swapFrontTexture(createFrontTextureFromCanvas(img, langRef.current));
    });

    return () => {
      active = false;
    };
  }, [portraitUrl, swapFrontTexture]);

  // Live redraw & dispose old CanvasTexture when switching VIE <-> ENG (no physics reset)
  const isFirstLangRender = useRef(true);
  useEffect(() => {
    if (isFirstLangRender.current) {
      isFirstLangRender.current = false;
      return;
    }
    swapFrontTexture(createFrontTextureFromCanvas(portraitImgRef.current, lang));
  }, [lang, swapFrontTexture]);

  useEffect(() => {
    return () => {
      ribbonGeometry.dispose();
      strapTexture.dispose();
      backTexture.dispose();
      activeFrontTexRef.current.dispose();
    };
  }, [ribbonGeometry, strapTexture, backTexture]);

  // Cursor state
  useEffect(() => {
    if (isDragging) {
      document.body.style.cursor = 'grabbing';
      return () => {
        document.body.style.cursor = 'auto';
      };
    }
    if (hovered) {
      document.body.style.cursor = 'grab';
      return () => {
        document.body.style.cursor = 'auto';
      };
    }
    return undefined;
  }, [hovered, isDragging]);

  // Guarantee drag always releases on window pointerup / pointercancel (iOS/Android/Desktop safe)
  useEffect(() => {
    if (!isDragging) return undefined;

    const releaseDrag = () => {
      phys.current.dragging = false;
      setIsDragging(false);
    };

    window.addEventListener('pointerup', releaseDrag);
    window.addEventListener('pointercancel', releaseDrag);
    window.addEventListener('blur', releaseDrag);

    return () => {
      window.removeEventListener('pointerup', releaseDrag);
      window.removeEventListener('pointercancel', releaseDrag);
      window.removeEventListener('blur', releaseDrag);
    };
  }, [isDragging]);

  // Project normalized pointer coordinates onto z = 0 plane
  const projectPointerToZ0 = useCallback(
    (ndcX: number, ndcY: number) => {
      tmpRayVec.set(ndcX, ndcY, 0.5).unproject(camera);
      tmpRayDir.copy(tmpRayVec).sub(camera.position).normalize();
      const distance = -camera.position.z / tmpRayDir.z;
      return tmpRayVec.copy(camera.position).add(tmpRayDir.multiplyScalar(distance));
    },
    [camera, tmpRayDir, tmpRayVec]
  );

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const p = phys.current;
    const hitWorld = projectPointerToZ0(e.pointer.x, e.pointer.y);

    p.dragging = true;
    p.grabOffsetX = hitWorld.x - p.x;
    p.grabOffsetY = hitWorld.y - (CARD_REST_Y + p.y);
    setIsDragging(true);
    onFirstInteract();
  };

  useFrame((state, delta) => {
    // Clamp delta strictly to 1/30s so tab switches or iOS scroll stalls never cause spikes
    const dt = Math.min(delta, 1 / 30);
    const p = phys.current;

    if (p.dragging) {
      const worldPt = projectPointerToZ0(state.pointer.x, state.pointer.y);

      // Clamp drag bounds cleanly inside viewport
      const targetX = THREE.MathUtils.clamp(worldPt.x - p.grabOffsetX, -1.55, 1.55);
      const targetY = THREE.MathUtils.clamp(worldPt.y - p.grabOffsetY - CARD_REST_Y, -0.75, 0.85);
      const targetZ = 0.24;

      const follow = 1 - Math.exp(-18 * dt);
      const prevX = p.x;
      const prevY = p.y;

      p.x += (targetX - p.x) * follow;
      p.y += (targetY - p.y) * follow;
      p.z += (targetZ - p.z) * follow;

      // Capture flick velocity for natural release momentum
      const instVx = (p.x - prevX) / Math.max(dt, 0.004);
      const instVy = (p.y - prevY) / Math.max(dt, 0.004);
      p.vx = THREE.MathUtils.clamp(THREE.MathUtils.lerp(p.vx, instVx, 0.45), -7, 7);
      p.vy = THREE.MathUtils.clamp(THREE.MathUtils.lerp(p.vy, instVy, 0.45), -5, 5);
      p.vz = 0;

      // Responsive 3D tilt following drag direction to reveal clearcoat light reflection
      const targetRotY = THREE.MathUtils.clamp(p.x * 0.45 + p.vx * 0.035, -0.72, 0.72);
      const targetRotX = THREE.MathUtils.clamp(-p.y * 0.24 - p.vy * 0.02, -0.35, 0.35);
      const targetRotZ = THREE.MathUtils.clamp(p.x * 0.16, -0.28, 0.28);

      const rotFollow = 1 - Math.exp(-14 * dt);
      p.rotX += (targetRotX - p.rotX) * rotFollow;
      p.rotY += (targetRotY - p.rotY) * rotFollow;
      p.rotZ += (targetRotZ - p.rotZ) * rotFollow;
      p.vRotX = 0;
      p.vRotY = 0;
      p.vRotZ = 0;
    } else {
      // Damped spring-pendulum integration (2-3 smooth swings, settles cleanly to zero)
      const stiffnessX = 36;
      const dampingX = 4.5;
      const stiffnessY = 48;
      const dampingY = 6.2;
      const stiffnessZ = 42;
      const dampingZ = 7.0;

      const ax = -stiffnessX * p.x - dampingX * p.vx;
      const ay = -stiffnessY * p.y - dampingY * p.vy;
      const az = -stiffnessZ * p.z - dampingZ * p.vz;

      p.vx += ax * dt;
      p.vy += ay * dt;
      p.vz += az * dt;

      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;

      // Coupled natural pendulum rotation (zero jitter)
      const desiredRotZ = THREE.MathUtils.clamp(p.x * 0.14 - p.vx * 0.018, -0.32, 0.32);
      const desiredRotY = THREE.MathUtils.clamp(p.vx * 0.12, -0.55, 0.55);
      const desiredRotX = THREE.MathUtils.clamp(-p.vy * 0.05, -0.25, 0.25);

      const rStiff = 28;
      const rDamp = 5.4;

      p.vRotX += (rStiff * (desiredRotX - p.rotX) - rDamp * p.vRotX) * dt;
      p.vRotY += (rStiff * (desiredRotY - p.rotY) - rDamp * p.vRotY) * dt;
      p.vRotZ += (rStiff * (desiredRotZ - p.rotZ) - rDamp * p.vRotZ) * dt;

      p.rotX += p.vRotX * dt;
      p.rotY += p.vRotY * dt;
      p.rotZ += p.vRotZ * dt;

      // Clean rest snap below micro-epsilon so resting card is 100% calm
      if (
        Math.abs(p.x) < 0.0005 &&
        Math.abs(p.vx) < 0.0005 &&
        Math.abs(p.y) < 0.0005 &&
        Math.abs(p.vy) < 0.0005 &&
        Math.abs(p.rotY) < 0.0005 &&
        Math.abs(p.vRotY) < 0.0005
      ) {
        p.x = 0;
        p.y = 0;
        p.z = 0;
        p.vx = 0;
        p.vy = 0;
        p.vz = 0;
        p.rotX = 0;
        p.rotY = 0;
        p.rotZ = 0;
        p.vRotX = 0;
        p.vRotY = 0;
        p.vRotZ = 0;
      }
    }

    // Apply transform to 3D Card Group (includes realistic upward pendulum arc lift)
    const cardGroup = cardGroupRef.current;
    if (!cardGroup) return;

    const pendulumArcLift = Math.min(p.x * p.x * 0.055, 0.18);
    cardGroup.position.set(p.x, CARD_REST_Y + p.y + pendulumArcLift, p.z);
    cardGroup.rotation.set(p.rotX, p.rotY, p.rotZ);
    cardGroup.updateMatrixWorld();

    // Compute EXACT world position of the top strap-fold clip on the card
    tmpClipWorld.copy(CLIP_LOCAL_OFFSET);
    cardGroup.localToWorld(tmpClipWorld);

    // Update QuadraticBezierCurve3: Fixed Top Anchor -> Soft Inertia Midpoint -> Exact Clip Point
    bezier.v0.copy(ANCHOR_TOP);
    bezier.v1.set(
      (ANCHOR_TOP.x + tmpClipWorld.x) * 0.42 - p.vx * 0.032,
      (ANCHOR_TOP.y + tmpClipWorld.y) * 0.5,
      tmpClipWorld.z * 0.42
    );
    bezier.v2.copy(tmpClipWorld);

    // Update flat fabric ribbon vertices IN-PLACE (zero allocations, straight when idle, curved when dragged)
    const posAttr = ribbonGeometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    tmpCamDir.copy(state.camera.position).normalize();

    for (let i = 0; i <= RIBBON_SEGMENTS; i++) {
      const t = i / RIBBON_SEGMENTS;
      bezier.getPoint(t, tmpPt);
      bezier.getTangent(t, tmpTan);

      tmpSide.crossVectors(tmpTan, tmpCamDir);
      if (tmpSide.lengthSq() < 0.0001) {
        tmpSide.set(1, 0, 0);
      } else {
        tmpSide.normalize();
      }
      tmpSide.multiplyScalar(RIBBON_HALF_WIDTH);

      const idx = i * 6;
      arr[idx + 0] = tmpPt.x - tmpSide.x;
      arr[idx + 1] = tmpPt.y - tmpSide.y;
      arr[idx + 2] = tmpPt.z - tmpSide.z;
      arr[idx + 3] = tmpPt.x + tmpSide.x;
      arr[idx + 4] = tmpPt.y + tmpSide.y;
      arr[idx + 5] = tmpPt.z + tmpSide.z;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <>
      {/* Interactive 3D ID Card + Brushed Metal Hardware */}
      <group
        ref={cardGroupRef}
        position={[0.42, CARD_REST_Y + 0.04, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onPointerDown={handlePointerDown}
      >
        {/* Card Rigid Core */}
        <RoundedBox args={[1.82, 2.56, 0.052]} radius={0.09} smoothness={3}>
          <meshPhysicalMaterial
            color="#E2E8F0"
            roughness={0.34}
            metalness={0.08}
            clearcoat={0.5}
            clearcoatRoughness={0.28}
          />
        </RoundedBox>

        {/* Card Front Surface */}
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[1.76, 2.5]} />
          <meshPhysicalMaterial
            map={frontTexture}
            clearcoat={0.35}
            clearcoatRoughness={0.32}
            roughness={0.5}
            metalness={0.02}
            envMapIntensity={0.35}
          />
        </mesh>

        {/* Card Back Surface */}
        <mesh position={[0, 0, -0.03]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[1.76, 2.5]} />
          <meshPhysicalMaterial
            map={backTexture}
            clearcoat={0.45}
            clearcoatRoughness={0.28}
            roughness={0.45}
            metalness={0.04}
            envMapIntensity={0.45}
          />
        </mesh>

        {/* Brushed Metal Clip & Swivel Ring Hardware */}
        <group position={[0, 1.32, 0]}>
          <RoundedBox args={[0.38, 0.22, 0.11]} radius={0.025} smoothness={2} position={[0, -0.04, 0]}>
            <meshStandardMaterial color="#CBD5E1" metalness={0.85} roughness={0.25} />
          </RoundedBox>

          <mesh position={[0, 0.09, 0]}>
            <cylinderGeometry args={[0.045, 0.055, 0.14, 16]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.88} roughness={0.22} />
          </mesh>

          <mesh position={[0, 0.2, 0]}>
            <torusGeometry args={[0.11, 0.024, 12, 24]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.88} roughness={0.2} />
          </mesh>

          {/* Indigo strap fold tab */}
          <RoundedBox args={[0.25, 0.15, 0.068]} radius={0.02} smoothness={2} position={[0, 0.31, 0]}>
            <meshStandardMaterial color="#312E81" roughness={0.55} metalness={0.05} />
          </RoundedBox>
        </group>
      </group>

      {/* Smooth QuadraticBezier Fabric Strap (Top anchored outside viewport frustum) */}
      <mesh geometry={ribbonGeometry} frustumCulled={false}>
        <meshStandardMaterial
          map={strapTexture}
          side={THREE.DoubleSide}
          roughness={0.62}
          metalness={0.04}
        />
      </mesh>
    </>
  );
}

/* ============================================================================
   2D Fallback Card (Non-WebGL / Error Boundary)
   ============================================================================ */

function FallbackCard2D({ lang }: { lang: Language }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center py-6">
      <div className="h-16 w-7 rounded-t-sm bg-gradient-to-b from-brand-800 to-brand-600 shadow-sm" />
      <div className="h-4 w-9 rounded-md border border-brand-500/30 bg-slate-700" />

      <div className="group relative -mt-1 w-[276px] rotate-[2deg] rounded-2xl border border-brand-500/25 bg-[var(--bg-surface-solid)] p-4 shadow-xl transition-transform duration-500 hover:rotate-0">
        <div className="mb-3 h-1.5 w-full rounded-full bg-gradient-to-r from-brand-900 via-brand-600 to-brand-500" />
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-xs font-bold tracking-tight text-[var(--text-primary)]">
            VUXN<span className="text-brand-600">.AI</span>
          </span>
          <span className="rounded-full border border-brand-200 bg-brand-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-700">
            CREATOR PASS // 2026
          </span>
        </div>

        <div className="mb-3.5 aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-brand-600/20 bg-[var(--bg-secondary)]">
          <img
            src={PROFILE_INFO.portraitPath}
            alt={PROFILE_INFO.name[lang]}
            className="h-full w-full object-cover object-[50%_15%]"
          />
        </div>

        <p className="text-base font-extrabold text-[var(--text-primary)]">{PROFILE_INFO.cardName[lang]}</p>
        <p className="text-xs font-semibold text-brand-700">{PROFILE_INFO.role}</p>

        <div className="mt-3 flex items-center justify-between border-t border-brand-600/15 pt-2.5 font-mono text-[10px] text-[var(--text-secondary)]">
          <span>ID // VUXN-AI-2026</span>
          <span>NHA TRANG · VN</span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   Error Boundary for 3D Canvas
   ============================================================================ */

interface BoundaryState {
  hasError: boolean;
}

class LanyardErrorBoundary extends Component<
  { lang: Language; children: React.ReactNode },
  BoundaryState
> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <FallbackCard2D lang={this.props.lang} />;
    }
    return this.props.children;
  }
}

/* ============================================================================
   Main Exported Component
   ============================================================================ */

function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

interface Lanyard3DProps {
  lang: Language;
}

export const Lanyard3D: React.FC<Lanyard3DProps> = ({ lang }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setWebglSupported(detectWebGLSupport());

    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Pause WebGL render loop automatically when Hero scrolls out of viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!webglSupported) {
    return (
      <div className="relative h-[440px] w-full sm:h-[520px] lg:h-[640px]">
        <FallbackCard2D lang={lang} />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative h-[440px] w-full select-none [mask-image:linear-gradient(to_bottom,transparent_0%,black_9%,black_100%)] sm:h-[520px] lg:h-[650px] lg:[mask-image:none]"
      aria-label={
        lang === 'vi'
          ? 'Thẻ định danh 3D tương tác của Nguyễn Xuân Vũ'
          : 'Interactive 3D ID Lanyard of NGUYEN XUAN VU'
      }
    >
      <LanyardErrorBoundary lang={lang}>
        <Canvas
          frameloop={isInView ? 'always' : 'never'}
          camera={{ position: [0, 0.25, 10.2], fov: 25 }}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.NoToneMapping
          }}
          style={{ width: '100%', height: '100%', touchAction: 'pan-y' }}
        >
          <ambientLight intensity={1.05} />
          <directionalLight position={[3, 5, 6]} intensity={0.62} color="#C7D2FE" />

          <LanyardRig
            lang={lang}
            onFirstInteract={() => setHasInteracted(true)}
            portraitUrl={PROFILE_INFO.portraitPath}
          />

          <Environment resolution={64}>
            <Lightformer
              intensity={1.2}
              color="#FFFFFF"
              position={[0, -1, 5]}
              rotation={[0, 0, Math.PI / 3]}
              scale={[100, 0.15, 1]}
            />
            <Lightformer
              intensity={1.4}
              color="#EEF2FF"
              position={[-3, 1, 3]}
              rotation={[0, 0, Math.PI / 3]}
              scale={[100, 0.15, 1]}
            />
            <Lightformer
              intensity={1.6}
              color="#E0E7FF"
              position={[3, 2, 3]}
              rotation={[0, 0, Math.PI / 3]}
              scale={[100, 0.15, 1]}
            />
            <Lightformer
              intensity={2.2}
              color="#FFFFFF"
              position={[-10, 4, 12]}
              rotation={[0, Math.PI / 2, Math.PI / 3]}
              scale={[100, 8, 1]}
            />
          </Environment>
        </Canvas>
      </LanyardErrorBoundary>

      <div
        className={`pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 transition-opacity duration-500 ${
          hasInteracted ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/25 bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-sm backdrop-blur-md">
          <Move className="h-3.5 w-3.5 text-brand-400" />
          <span>{UI_COPY.hero.lanyardHint[lang]}</span>
        </div>
      </div>
    </div>
  );
};
