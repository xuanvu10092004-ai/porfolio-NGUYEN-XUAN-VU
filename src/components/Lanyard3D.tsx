import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox } from '@react-three/drei';
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody
} from '@react-three/rapier';
import { Move } from 'lucide-react';
import { PROFILE_INFO, UI_COPY, type Language } from '../data/portfolioData';

/* ============================================================================
   Canvas Texture Helpers (Fast GPU Upload & Razor-Sharp Text)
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
    // Vertical ribbon texture (runs top -> bottom along the lanyard strap)
    const grad = ctx.createLinearGradient(0, 0, 128, 0);
    grad.addColorStop(0, '#073B31');
    grad.addColorStop(0.5, '#087F68');
    grad.addColorStop(1, '#073B31');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle woven stitched edges along left & right sides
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

    // Vertical crisp text running along the strap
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
  texture.repeat.set(1, 2.5);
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

  ctx.fillStyle = 'rgba(8, 127, 104, 0.07)';
  for (let gx = 42; gx < W; gx += 40) {
    for (let gy = 42; gy < H; gy += 40) {
      ctx.beginPath();
      ctx.arc(gx, gy, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const topGrad = ctx.createLinearGradient(0, 0, W, 0);
  topGrad.addColorStop(0, '#0F2E27');
  topGrad.addColorStop(0.55, '#087F68');
  topGrad.addColorStop(1, '#10B981');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, W, 40);

  ctx.strokeStyle = 'rgba(8, 127, 104, 0.32)';
  ctx.lineWidth = 5;
  drawRoundedRect(ctx, 20, 20, W - 40, H - 40, 44);
  ctx.stroke();

  ctx.fillStyle = '#CBD5D0';
  drawRoundedRect(ctx, W / 2 - 74, 62, 148, 22, 11);
  ctx.fill();

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = '800 54px "JetBrains Mono", "Be Vietnam Pro", sans-serif';
  ctx.fillStyle = '#0B241E';
  ctx.fillText('VUXN', 66, 150);
  const brandWidth = ctx.measureText('VUXN').width;
  ctx.fillStyle = '#066553';
  ctx.fillText('.AI', 66 + brandWidth, 150);

  ctx.fillStyle = '#D1FAE8';
  ctx.strokeStyle = '#087F68';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, W - 440, 118, 374, 62, 31);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#064E3B';
  ctx.font = '700 26px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('CREATOR PASS // 2026', W - 253, 150);

  const frameX = 118;
  const frameY = 214;
  const frameW = W - 236;
  const frameH = 700;
  const frameR = 42;

  ctx.save();
  ctx.fillStyle = '#E7EFEA';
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
    phGrad.addColorStop(0, '#ECFDF7');
    phGrad.addColorStop(1, '#D1FAE8');
    ctx.fillStyle = phGrad;
    ctx.fillRect(frameX, frameY, frameW, frameH);

    ctx.fillStyle = '#087F68';
    ctx.font = '800 130px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('NXV', W / 2, frameY + frameH / 2);
  }
  ctx.restore();

  ctx.strokeStyle = 'rgba(8, 127, 104, 0.35)';
  ctx.lineWidth = 5;
  drawRoundedRect(ctx, frameX, frameY, frameW, frameH, frameR);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#0B241E';
  ctx.font = '800 70px "Be Vietnam Pro", sans-serif';
  ctx.fillText(PROFILE_INFO.cardName[lang], 66, 1022);

  ctx.fillStyle = '#066553';
  ctx.font = '700 40px "Be Vietnam Pro", sans-serif';
  ctx.fillText(
    lang === 'vi' ? 'AI & Web Application Developer' : 'AI & Web Application Developer',
    66,
    1086
  );

  ctx.fillStyle = '#059669';
  ctx.beginPath();
  ctx.arc(80, 1144, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#173A32';
  ctx.font = '700 29px "JetBrains Mono", monospace';
  ctx.fillText('AI ENGINEERING · RAG · PGVECTOR', 108, 1154);

  ctx.strokeStyle = 'rgba(8, 127, 104, 0.3)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(66, 1206);
  ctx.lineTo(W - 66, 1206);
  ctx.stroke();

  const barWidths = [8, 4, 12, 5, 4, 10, 6, 4, 14, 5, 8, 4, 11, 5, 4, 9, 6, 12, 4, 8, 5, 10];
  let bx = 66;
  const by = 1248;
  const bh = 90;
  ctx.fillStyle = '#0B241E';
  for (let i = 0; i < barWidths.length; i++) {
    const bw = barWidths[i];
    if (i % 2 === 0) {
      ctx.fillRect(bx, by, bw, bh);
    }
    bx += bw + 6;
  }

  ctx.textAlign = 'right';
  ctx.fillStyle = '#0B241E';
  ctx.font = '800 34px "JetBrains Mono", monospace';
  ctx.fillText('NHA TRANG · VN', W - 66, 1290);

  ctx.fillStyle = '#2B4C43';
  ctx.font = '700 27px "JetBrains Mono", monospace';
  ctx.fillText('ID // VUXN-AI-2026', W - 66, 1336);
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

    ctx.fillStyle = '#0E2923';
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W * 0.78, H * 0.22, 20, W * 0.78, H * 0.22, 620);
    glow.addColorStop(0, 'rgba(8, 127, 104, 0.42)');
    glow.addColorStop(1, 'rgba(14, 41, 35, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#087F68';
    ctx.fillRect(0, 0, W, 36);

    ctx.strokeStyle = 'rgba(167, 243, 212, 0.22)';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 20, 20, W - 40, H - 40, 44);
    ctx.stroke();

    ctx.fillStyle = 'rgba(167, 243, 212, 0.24)';
    drawRoundedRect(ctx, W / 2 - 74, 58, 148, 24, 12);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 92px "JetBrains Mono", sans-serif';
    ctx.fillStyle = '#F1F5F2';
    ctx.fillText('VUXN.AI', W / 2, 340);

    ctx.fillStyle = '#34D399';
    ctx.font = '600 26px "JetBrains Mono", monospace';
    ctx.fillText('PERSONAL SHOWCASE & COLLABORATION', W / 2, 420);

    ctx.strokeStyle = 'rgba(16, 185, 129, 0.38)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(220, 495);
    ctx.lineTo(W - 220, 495);
    ctx.stroke();

    ctx.fillStyle = 'rgba(23, 58, 50, 0.72)';
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.32)';
    ctx.lineWidth = 2.5;
    drawRoundedRect(ctx, 96, 560, W - 192, 330, 32);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#A3B8B1';
    ctx.font = '600 24px "JetBrains Mono", monospace';
    ctx.fillText('CORE CAPABILITIES', W / 2, 628);

    ctx.fillStyle = '#F1F5F2';
    ctx.font = '700 34px "Be Vietnam Pro", sans-serif';
    ctx.fillText('RAG · LLM · Computer Vision', W / 2, 718);

    ctx.fillStyle = '#6EE7BC';
    ctx.font = '600 32px "Be Vietnam Pro", sans-serif';
    ctx.fillText('Full-stack Web Applications', W / 2, 796);

    ctx.fillStyle = '#A3B8B1';
    ctx.font = '500 24px "JetBrains Mono", monospace';
    ctx.fillText('GITHUB', W / 2, 1020);

    ctx.fillStyle = '#F1F5F2';
    ctx.font = '600 31px "JetBrains Mono", monospace';
    ctx.fillText('github.com/xuanvu10092004-ai', W / 2, 1074);

    ctx.fillStyle = '#A3B8B1';
    ctx.font = '500 24px "JetBrains Mono", monospace';
    ctx.fillText('CONTACT', W / 2, 1170);

    ctx.fillStyle = '#D1FAE8';
    ctx.font = '500 28px "JetBrains Mono", monospace';
    ctx.fillText('xuanvu10092004@gmail.com', W / 2, 1222);

    ctx.fillStyle = '#769188';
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
   Zero-Allocation In-Place 3D Ribbon Geometry Builder
   ============================================================================ */

const RIBBON_SEGMENTS = 24;
const RIBBON_HALF_WIDTH = 0.115;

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
   3D Physics Band + Card Assembly (Zero-Jitter, Zero-Allocation)
   ============================================================================ */

interface BandProps {
  lang: Language;
  onFirstInteract: () => void;
  portraitUrl: string;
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

function Band({ lang, onFirstInteract, portraitUrl }: BandProps) {
  const fixedRef = useRef<RapierRigidBody>(null);
  const j1Ref = useRef<RapierRigidBody>(null);
  const j2Ref = useRef<RapierRigidBody>(null);
  const j3Ref = useRef<RapierRigidBody>(null);
  const cardRef = useRef<RapierRigidBody>(null);

  const portraitImgRef = useRef<HTMLImageElement | null>(null);
  const langRef = useRef<Language>(lang);
  langRef.current = lang;

  // All positions in ONE unified world coordinate space (no offset group mismatch)
  const lerpedJ1 = useRef(new THREE.Vector3(0.08, 3.35, 0));
  const lerpedJ2 = useRef(new THREE.Vector3(0.16, 2.5, 0));
  const lerpedBottom = useRef(new THREE.Vector3(0.24, 1.65, 0));

  const tmpPos = useMemo(() => new THREE.Vector3(), []);
  const tmpTan = useMemo(() => new THREE.Vector3(), []);
  const tmpSide = useMemo(() => new THREE.Vector3(), []);
  const tmpCamDir = useMemo(() => new THREE.Vector3(0, 0, 1), []);
  const tmpTarget1 = useMemo(() => new THREE.Vector3(), []);
  const tmpTarget2 = useMemo(() => new THREE.Vector3(), []);
  const tmpAttach = useMemo(() => new THREE.Vector3(), []);
  const tmpQuat = useMemo(() => new THREE.Quaternion(), []);
  const vec = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);

  const [hovered, setHovered] = useState(false);
  const [dragged, setDragged] = useState<THREE.Vector3 | false>(false);

  const curve = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 4.2, 0),
      new THREE.Vector3(0.08, 3.35, 0),
      new THREE.Vector3(0.16, 2.5, 0),
      new THREE.Vector3(0.24, 1.65, 0)
    ]);
    c.curveType = 'centripetal';
    return c;
  }, []);

  const ribbonGeometry = useMemo(() => createRibbonGeometry(), []);
  const strapTexture = useMemo(() => createStrapTexture(), []);
  const backTexture = useMemo(() => createCardBackTexture(), []);

  const [frontTexture, setFrontTexture] = useState<THREE.CanvasTexture>(() =>
    createFrontTextureFromCanvas(null, lang)
  );
  const activeFrontTexRef = useRef<THREE.CanvasTexture>(frontTexture);

  const swapFrontTexture = (nextTexture: THREE.CanvasTexture) => {
    const prev = activeFrontTexRef.current;
    activeFrontTexRef.current = nextTexture;
    setFrontTexture(nextTexture);
    if (prev && prev !== nextTexture) {
      prev.dispose();
    }
  };

  // Load portrait & fonts once, then paint crisp texture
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
  }, [portraitUrl]);

  // Redraw and dispose old CanvasTexture smoothly whenever VIE <-> ENG toggles (zero physics reset!)
  const isFirstLangRender = useRef(true);
  useEffect(() => {
    if (isFirstLangRender.current) {
      isFirstLangRender.current = false;
      return;
    }
    swapFrontTexture(createFrontTextureFromCanvas(portraitImgRef.current, lang));
  }, [lang]);

  useEffect(() => {
    return () => {
      ribbonGeometry.dispose();
      strapTexture.dispose();
      backTexture.dispose();
      activeFrontTexRef.current.dispose();
    };
  }, [ribbonGeometry, strapTexture, backTexture]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab';
      return () => {
        document.body.style.cursor = 'auto';
      };
    }
    return undefined;
  }, [hovered, dragged]);

  // Joints — exact spacing matches spawn positions so there is zero initial snap/jolt
  useRopeJoint(fixedRef, j1Ref, [[0, 0, 0], [0, 0, 0], 0.86]);
  useRopeJoint(j1Ref, j2Ref, [[0, 0, 0], [0, 0, 0], 0.86]);
  useRopeJoint(j2Ref, j3Ref, [[0, 0, 0], [0, 0, 0], 0.86]);
  useSphericalJoint(j3Ref, cardRef, [[0, 0, 0], [0, 1.56, 0]]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.033);

    if (dragged && cardRef.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));

      fixedRef.current?.wakeUp();
      j1Ref.current?.wakeUp();
      j2Ref.current?.wakeUp();
      j3Ref.current?.wakeUp();
      cardRef.current.wakeUp();

      cardRef.current.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z
      });
    }

    if (fixedRef.current && j1Ref.current && j2Ref.current && j3Ref.current && cardRef.current) {
      const pFixed = fixedRef.current.translation();
      const p1 = j1Ref.current.translation();
      const p2 = j2Ref.current.translation();
      const pCard = cardRef.current.translation();
      const rCard = cardRef.current.rotation();

      // Compute exact world position of the card's strap fold tab (local 0, 1.60, 0)
      tmpQuat.set(rCard.x, rCard.y, rCard.z, rCard.w);
      tmpAttach.set(0, 1.6, 0).applyQuaternion(tmpQuat).add(tmpPos.set(pCard.x, pCard.y, pCard.z));

      // Frame-rate independent exponential smoothing (never overshoots at 60/120/144Hz!)
      const smooth = 1 - Math.exp(-22 * dt);
      tmpTarget1.set(p1.x, p1.y, p1.z);
      tmpTarget2.set(p2.x, p2.y, p2.z);

      lerpedJ1.current.lerp(tmpTarget1, smooth);
      lerpedJ2.current.lerp(tmpTarget2, smooth);
      lerpedBottom.current.lerp(tmpAttach, 1 - Math.exp(-38 * dt));

      // Update CatmullRom curve from top anchor -> bottom strap fold tab
      curve.points[0].set(pFixed.x, pFixed.y, pFixed.z);
      curve.points[1].copy(lerpedJ1.current);
      curve.points[2].copy(lerpedJ2.current);
      curve.points[3].copy(lerpedBottom.current);

      // Update ribbon BufferGeometry IN-PLACE (zero memory allocation, zero pinch)
      const posAttr = ribbonGeometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      tmpCamDir.copy(state.camera.position).normalize();

      for (let i = 0; i <= RIBBON_SEGMENTS; i++) {
        const t = i / RIBBON_SEGMENTS;
        curve.getPoint(t, tmpPos);
        curve.getTangent(t, tmpTan);

        // Compute flat strap width perpendicular to both tangent and camera direction
        tmpSide.crossVectors(tmpTan, tmpCamDir);
        if (tmpSide.lengthSq() < 0.0001) {
          tmpSide.set(1, 0, 0);
        } else {
          tmpSide.normalize();
        }
        tmpSide.multiplyScalar(RIBBON_HALF_WIDTH);

        const idx = i * 6;
        arr[idx + 0] = tmpPos.x - tmpSide.x;
        arr[idx + 1] = tmpPos.y - tmpSide.y;
        arr[idx + 2] = tmpPos.z - tmpSide.z;
        arr[idx + 3] = tmpPos.x + tmpSide.x;
        arr[idx + 4] = tmpPos.y + tmpSide.y;
        arr[idx + 5] = tmpPos.z + tmpSide.z;
      }
      posAttr.needsUpdate = true;

      // Smoothly return card to face forward without waking sleeping solver or fighting joints
      if (!dragged && !cardRef.current.isSleeping()) {
        const av = cardRef.current.angvel();
        if (Math.abs(rCard.y) > 0.005 || Math.abs(av.y) > 0.005) {
          cardRef.current.setAngvel(
            {
              x: av.x * (1 - 2.5 * dt),
              y: av.y - rCard.y * 4.2 * dt,
              z: av.z * (1 - 2.5 * dt)
            },
            false
          );
        }
      }
    }
  });

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const target = e.target as HTMLElement | null;
    if (target && typeof target.setPointerCapture === 'function') {
      target.setPointerCapture(e.pointerId);
    }
    if (cardRef.current) {
      const pos = cardRef.current.translation();
      setDragged(new THREE.Vector3().copy(e.point).sub(new THREE.Vector3(pos.x, pos.y, pos.z)));
    }
    onFirstInteract();
  };

  const handlePointerUp = (e: ThreeEvent<PointerEvent>) => {
    const target = e.target as HTMLElement | null;
    if (target && typeof target.releasePointerCapture === 'function') {
      try {
        target.releasePointerCapture(e.pointerId);
      } catch {
        /* Pointer already released */
      }
    }
    setDragged(false);
  };

  const segmentProps = {
    canSleep: true,
    colliders: false as const,
    angularDamping: 3.2,
    linearDamping: 2.8
  };

  return (
    <>
      <RigidBody ref={fixedRef} type="fixed" position={[0, 4.2, 0]} {...segmentProps} />

      {/* Sensor=true eliminates collider-vs-collider contact bouncing/jitter */}
      <RigidBody ref={j1Ref} type="dynamic" position={[0.08, 3.35, 0]} {...segmentProps}>
        <BallCollider args={[0.08]} sensor />
      </RigidBody>

      <RigidBody ref={j2Ref} type="dynamic" position={[0.16, 2.5, 0]} {...segmentProps}>
        <BallCollider args={[0.08]} sensor />
      </RigidBody>

      <RigidBody ref={j3Ref} type="dynamic" position={[0.24, 1.65, 0]} {...segmentProps}>
        <BallCollider args={[0.08]} sensor />
      </RigidBody>

      <RigidBody
        ref={cardRef}
        position={[0.28, 0.08, 0]}
        type={dragged ? 'kinematicPosition' : 'dynamic'}
        canSleep={true}
        colliders={false}
        angularDamping={3.4}
        linearDamping={2.8}
      >
        <CuboidCollider args={[0.92, 1.3, 0.05]} sensor />

        <group
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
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

            {/* Emerald Strap Fold Tab */}
            <RoundedBox args={[0.25, 0.15, 0.068]} radius={0.02} smoothness={2} position={[0, 0.31, 0]}>
              <meshStandardMaterial color="#0A4F42" roughness={0.55} metalness={0.05} />
            </RoundedBox>
          </group>
        </group>
      </RigidBody>

      {/* Smooth Zero-Allocation 3D Ribbon Strap */}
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

      <div className="group relative -mt-1 w-[276px] rotate-[2deg] rounded-2xl border border-brand-500/25 bg-[#FBFDFB] p-4 shadow-xl transition-transform duration-500 hover:rotate-0">
        <div className="mb-3 h-1.5 w-full rounded-full bg-gradient-to-r from-brand-900 via-brand-600 to-brand-500" />
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-xs font-bold tracking-tight text-[#173A32]">
            VUXN<span className="text-brand-600">.AI</span>
          </span>
          <span className="rounded-full border border-brand-200 bg-brand-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-700">
            CREATOR PASS // 2026
          </span>
        </div>

        <div className="mb-3.5 aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-brand-600/20 bg-[#E7EFEA]">
          <img
            src={PROFILE_INFO.portraitPath}
            alt={PROFILE_INFO.name[lang]}
            className="h-full w-full object-cover object-[50%_15%]"
          />
        </div>

        <p className="text-base font-extrabold text-[#173A32]">{PROFILE_INFO.cardName[lang]}</p>
        <p className="text-xs font-semibold text-brand-700">{PROFILE_INFO.role}</p>

        <div className="mt-3 flex items-center justify-between border-t border-brand-600/15 pt-2.5 font-mono text-[10px] text-[#60736C]">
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
  const [webglSupported, setWebglSupported] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    setWebglSupported(detectWebGLSupport());
  }, []);

  if (!webglSupported) {
    return (
      <div className="relative h-[440px] w-full sm:h-[520px] lg:h-[600px]">
        <FallbackCard2D lang={lang} />
      </div>
    );
  }

  return (
    <div
      className={`relative h-[440px] w-full select-none transition-opacity duration-500 sm:h-[520px] lg:h-[600px] ${
        sceneReady ? 'opacity-100' : 'opacity-0'
      }`}
      aria-label={
        lang === 'vi'
          ? 'Thẻ định danh 3D tương tác của Nguyễn Xuân Vũ'
          : 'Interactive 3D ID Lanyard of NGUYEN XUAN VU'
      }
    >
      <LanyardErrorBoundary lang={lang}>
        <Canvas
          camera={{ position: [0, 0.25, 10.2], fov: 25 }}
          dpr={[1, 1.5]}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.NoToneMapping
          }}
          onCreated={() => {
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                setSceneReady(true);
              });
            });
          }}
          style={{ width: '100%', height: '100%', touchAction: 'none' }}
        >
          <ambientLight intensity={0.82} />
          <directionalLight position={[3, 5, 6]} intensity={0.42} />

          {/* timeStep="vary" syncs physics 1:1 to 60Hz/120Hz/144Hz monitors with zero beat jitter */}
          <Physics paused={!sceneReady} gravity={[0, -24, 0]} timeStep="vary">
            <Band
              lang={lang}
              onFirstInteract={() => setHasInteracted(true)}
              portraitUrl={PROFILE_INFO.portraitPath}
            />
          </Physics>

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
              color="#ECFDF7"
              position={[-3, 1, 3]}
              rotation={[0, 0, Math.PI / 3]}
              scale={[100, 0.15, 1]}
            />
            <Lightformer
              intensity={1.6}
              color="#D1FAE8"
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
          hasInteracted || !sceneReady ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/25 bg-[#122420]/90 px-3.5 py-1.5 text-xs font-medium text-[#A3B8B1] shadow-sm backdrop-blur-md">
          <Move className="h-3.5 w-3.5 text-brand-400" />
          <span>{UI_COPY.hero.lanyardHint[lang]}</span>
        </div>
      </div>
    </div>
  );
};
