import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Layers,
  Lock,
  Star
} from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  UI_COPY,
  type Language,
  type ProjectCategoryId,
  type ProjectItem
} from '../data/portfolioData';
import { RobotMascot } from './RobotMascot';

interface ProjectCarousel3DProps {
  lang: Language;
  isModalOpen: boolean;
  onSelectProject: (project: ProjectItem) => void;
}

type ViewportTier = 'mobile' | 'tablet' | 'desktop';

function getViewportTier(width: number): ViewportTier {
  if (width < 768) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

function normalizeDeg(deg: number): number {
  let d = ((deg + 180) % 360 + 360) % 360 - 180;
  if (d === -180) d = 180;
  return d;
}

function getShortestStepDelta(fromIdx: number, toIdx: number, count: number): number {
  if (count <= 1) return 0;
  let diff = ((toIdx - fromIdx) % count + count) % count;
  if (diff > count / 2) {
    diff -= count;
  }
  return diff;
}

/* ============================================================================
   SVG Orbital Floor Ring (3D-tilted technical degree gauge, ultra-lightweight)
   ============================================================================ */

const OrbitalFloorRing: React.FC<{
  rotationDeg: number;
  svgRef?: React.RefObject<SVGSVGElement>;
  smoothCss?: boolean;
}> = ({ rotationDeg, svgRef, smoothCss = true }) => {
  const ticks = useMemo(() => {
    return Array.from({ length: 72 }, (_, idx) => {
      const deg = idx * 5;
      const isMajor = deg % 30 === 0;
      const isMid = deg % 15 === 0 && !isMajor;
      const rad = (deg * Math.PI) / 180;
      const outerR = 236;
      const innerR = isMajor ? 220 : isMid ? 226 : 230;
      return {
        deg,
        isMajor,
        x1: 250 + Math.cos(rad) * innerR,
        y1: 250 + Math.sin(rad) * innerR,
        x2: 250 + Math.cos(rad) * outerR,
        y2: 250 + Math.sin(rad) * outerR
      };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-20 left-1/2 z-[4] h-[280px] w-[280px] sm:bottom-24 sm:h-[400px] sm:w-[400px] lg:bottom-28 lg:h-[500px] lg:w-[500px]"
      style={{ perspective: '1000px' }}
    >
      <div
        className="orbital-floor-plane relative h-full w-full"
        style={{
          transform: 'translateX(-50%) rotateX(75deg)'
        }}
      >
        <svg
          ref={svgRef}
          viewBox="0 0 500 500"
          className={`h-full w-full ${
            smoothCss ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]' : ''
          }`}
          style={{ transform: `rotate(${rotationDeg}deg)` }}
        >
          <defs>
            <radialGradient id="orbital-fade" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#4338CA" stopOpacity="0.16" />
              <stop offset="65%" stopColor="#4338CA" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#4338CA" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="250" cy="250" r="236" fill="url(#orbital-fade)" />
          <circle
            cx="250"
            cy="250"
            r="236"
            fill="none"
            stroke="rgba(67, 56, 202, 0.32)"
            strokeWidth="1.2"
          />
          <circle
            cx="250"
            cy="250"
            r="192"
            fill="none"
            stroke="rgba(129, 140, 248, 0.24)"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle
            cx="250"
            cy="250"
            r="134"
            fill="none"
            stroke="rgba(67, 56, 202, 0.16)"
            strokeWidth="1"
          />

          <line x1="250" y1="30" x2="250" y2="470" stroke="rgba(67, 56, 202, 0.1)" strokeWidth="1" />
          <line x1="30" y1="250" x2="470" y2="250" stroke="rgba(67, 56, 202, 0.1)" strokeWidth="1" />

          {ticks.map((t) => (
            <line
              key={t.deg}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.isMajor ? 'rgba(129, 140, 248, 0.65)' : 'rgba(67, 56, 202, 0.28)'}
              strokeWidth={t.isMajor ? '1.8' : '1'}
            />
          ))}
        </svg>
      </div>
    </div>
  );
};

/* ============================================================================
   Main 3D Circular Project Carousel Component (with 16:10 Project Previews)
   ============================================================================ */

export const ProjectCarousel3D: React.FC<ProjectCarousel3DProps> = ({
  lang,
  isModalOpen,
  onSelectProject
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const floorSvgRef = useRef<SVGSVGElement>(null);
  const handTiltRef = useRef<HTMLDivElement>(null);
  const cardElsRef = useRef<(HTMLElement | null)[]>([]);

  const [activeFilter, setActiveFilter] = useState<ProjectCategoryId>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );
  const [viewportTier, setViewportTier] = useState<ViewportTier>(() =>
    typeof window !== 'undefined' ? getViewportTier(window.innerWidth) : 'desktop'
  );

  // Continuous 60fps 360deg rotation refs (zero React re-renders per frame)
  const currentAngleRef = useRef(0);
  const targetAngleRef = useRef<number | null>(null);
  const holdTimerRef = useRef(0);
  const activeIdxRef = useRef(0);
  const hoverRef = useRef(false);
  const inViewRef = useRef(false);
  const modalOpenRef = useRef(isModalOpen);
  const reducedMotionRef = useRef(false);

  hoverRef.current = isHovered;
  inViewRef.current = isInView;
  modalOpenRef.current = isModalOpen;
  reducedMotionRef.current = prefersReducedMotion;

  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    startAngle: 0,
    lastDx: 0,
    axisLock: null as null | 'x' | 'y',
    didDrag: false
  });
  const suppressNextClickRef = useRef(false);
  const detailPressRef = useRef({
    pointerId: -1,
    startX: 0,
    startY: 0,
    didDrag: false
  });

  const categoryCounts = useMemo(() => {
    const map: Record<ProjectCategoryId, number> = {
      all: PROJECTS.length,
      'ai-chatbot': 0,
      'cv-ml': 0,
      web: 0,
      software: 0
    };
    PROJECTS.forEach((p) => {
      map[p.category] += 1;
    });
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const count = filteredProjects.length;
  const isCoverflowMode = count <= 3;
  const safeActiveIndex = count > 0 ? ((activeIndex % count) + count) % count : 0;

  // Responsive card dimensions accommodating the 16:10 preview banner cleanly
  const layoutConfig = useMemo(() => {
    if (viewportTier === 'mobile') {
      return {
        cardWidth: 'min(84vw, 308px)',
        cardHeight: 458,
        radius: 265,
        angleStep: 36,
        perspective: 980
      };
    }
    if (viewportTier === 'tablet') {
      return {
        cardWidth: '332px',
        cardHeight: 472,
        radius: count <= 3 ? 355 : count >= 7 ? 450 : 370,
        angleStep: count <= 3 ? 40 : 360 / Math.max(count, 1),
        perspective: 1220
      };
    }
    return {
      cardWidth: '368px',
      cardHeight: 488,
      radius: count <= 3 ? 430 : count >= 7 ? 560 : 458,
      angleStep: count <= 3 ? 42 : 360 / Math.max(count, 1),
      perspective: 1460
    };
  }, [viewportTier, count]);

  useEffect(() => {
    const onResize = () => setViewportTier(getViewportTier(window.innerWidth));
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);

    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    const onDesktopChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(desktopQuery.matches);
    window.addEventListener('resize', onResize);
    mq.addEventListener('change', onMotionChange);
    desktopQuery.addEventListener('change', onDesktopChange);

    return () => {
      window.removeEventListener('resize', onResize);
      mq.removeEventListener('change', onMotionChange);
      desktopQuery.removeEventListener('change', onDesktopChange);
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setIsInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.22 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pure visual pose calculator shared by 60fps rAF & React initial render (zero flicker)
  const computeCardVisual = useCallback(
    (idx: number, angleDeg: number) => {
      if (!isDesktop) {
        return {
          score: 1,
          transform: 'none',
          opacity: 1,
          filter: 'none',
          zIndex: 1,
          pointerEvents: 'auto' as React.CSSProperties['pointerEvents']
        };
      }

      if (!isCoverflowMode) {
        const cardAngle = idx * layoutConfig.angleStep;
        const relDeg = normalizeDeg(cardAngle + angleDeg);
        const cos = Math.cos((relDeg * Math.PI) / 180);
        const depth = (cos + 1) / 2;
        const scale = 0.84 + depth * 0.16;
        const opacity = 0.3 + Math.pow(depth, 1.35) * 0.7;
        const brightness = 0.62 + depth * 0.38;
        const blurPx = depth < 0.35 ? ((0.35 - depth) / 0.35) * 1.1 : 0;
        const zIndex = Math.round(10 + depth * 30);

        return {
          score: cos,
          transform: `rotateY(${cardAngle}deg) translateZ(${layoutConfig.radius}px) scale(${scale.toFixed(3)})`,
          opacity: Number(opacity.toFixed(3)),
          filter:
            depth > 0.96
              ? 'none'
              : `brightness(${brightness.toFixed(3)})${blurPx > 0.05 ? ` blur(${blurPx.toFixed(2)}px)` : ''}`,
          zIndex,
          pointerEvents: 'auto' as React.CSSProperties['pointerEvents']
        };
      }

      if (count <= 1) {
        return {
          score: 1,
          transform: 'translateX(0%) translateZ(0px) rotateY(0deg) scale(1)',
          opacity: 1,
          filter: 'none',
          zIndex: 30,
          pointerEvents: 'auto' as React.CSSProperties['pointerEvents']
        };
      }

      if (count === 2) {
        // Continuous smooth 3D elliptical glide for desktop 2-project tabs
        const rad = idx * Math.PI + ((angleDeg / Math.max(layoutConfig.angleStep, 1)) * Math.PI);
        const sin = Math.sin(rad);
        const cos = Math.cos(rad);
        const depth = (cos + 1) / 2;
        const tx = sin * (viewportTier === 'mobile' ? 46 : 64);
        const tz = -(1 - depth) * (viewportTier === 'mobile' ? 120 : 160);
        const ry = -sin * 26;
        const scale = 0.84 + depth * 0.16;
        const opacity = 0.48 + depth * 0.52;
        const brightness = 0.74 + depth * 0.26;
        const zIndex = Math.round(10 + depth * 30);

        return {
          score: cos,
          transform: `translateX(${tx.toFixed(2)}%) translateZ(${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
          opacity: Number(opacity.toFixed(3)),
          filter: depth > 0.95 ? 'none' : `brightness(${brightness.toFixed(3)})`,
          zIndex,
          pointerEvents: 'auto' as React.CSSProperties['pointerEvents']
        };
      }

      // Smooth continuous cyclic coverflow glide for desktop 3-project tabs
      const continuousPos = -angleDeg / Math.max(layoutConfig.angleStep, 1);
      const rawDiff = idx - continuousPos;
      const relOffset = (((rawDiff % count) + count + count / 2) % count) - count / 2;
      const absOffset = Math.abs(relOffset);
      const spreadX = viewportTier === 'mobile' ? 66 : viewportTier === 'tablet' ? 76 : 86;
      const tx = relOffset * spreadX;
      const tz = -absOffset * (viewportTier === 'mobile' ? 115 : 145);
      const ry = Math.max(-46, Math.min(46, -relOffset * layoutConfig.angleStep));
      const scale = Math.max(0.76, 1 - absOffset * 0.11);

      let opacity = 0;
      if (absOffset <= 1.75) {
        const t = Math.min(absOffset / 1.75, 1);
        opacity = Math.max(0, 1 - Math.pow(t, 1.45));
      }
      const brightness = Math.max(0.58, 1 - absOffset * 0.22);
      const blurPx = absOffset > 1.15 ? Math.min(1.2, (absOffset - 1.15) * 1.8) : 0;
      const zIndex = Math.max(5, Math.round(35 - absOffset * 14));

      return {
        score: -absOffset,
        transform: `translateX(${tx.toFixed(2)}%) translateZ(${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
        opacity: Number(opacity.toFixed(3)),
        filter:
          absOffset < 0.08
            ? 'none'
            : `brightness(${brightness.toFixed(3)})${blurPx > 0.05 ? ` blur(${blurPx.toFixed(2)}px)` : ''}`,
        zIndex,
        pointerEvents: (absOffset > 1.35 ? 'none' : 'auto') as React.CSSProperties['pointerEvents']
      };
    },
    [count, isCoverflowMode, isDesktop, layoutConfig.angleStep, layoutConfig.radius, viewportTier]
  );

  // Paint smooth continuous 60fps pose directly to DOM (Desktop only)
  const applyPose = useCallback(
    (angleDeg: number) => {
      if (ringRef.current) {
        ringRef.current.style.transform = !isDesktop
          ? 'none'
          : isCoverflowMode
            ? 'translateZ(0px)'
            : `translateZ(-${layoutConfig.radius}px) rotateY(${angleDeg.toFixed(3)}deg)`;
      }
      if (floorSvgRef.current) {
        floorSvgRef.current.style.transform = `rotate(${angleDeg.toFixed(3)}deg)`;
      }
      if (handTiltRef.current && !reducedMotionRef.current) {
        const tilt = Math.sin((angleDeg * Math.PI) / 180) * 2.2;
        handTiltRef.current.style.transform = `rotate(${tilt.toFixed(2)}deg)`;
      }

      let frontIdx = 0;
      let bestScore = -Infinity;

      for (let idx = 0; idx < count; idx += 1) {
        const visual = computeCardVisual(idx, angleDeg);
        if (visual.score > bestScore) {
          bestScore = visual.score;
          frontIdx = idx;
        }

        const el = cardElsRef.current[idx];
        if (el) {
          el.style.transform = visual.transform;
          el.style.opacity = String(visual.opacity);
          el.style.filter = visual.filter;
          el.style.zIndex = String(visual.zIndex);
          el.style.pointerEvents = visual.pointerEvents ?? 'auto';
        }
      }

      return frontIdx;
    },
    [count, isCoverflowMode, isDesktop, layoutConfig.radius, computeCardVisual]
  );

  // Continuous 360deg rAF orbit loop on desktop only
  useEffect(() => {
    if (!isDesktop || count <= 1) {
      applyPose(0);
      return undefined;
    }

    if (prefersReducedMotion) {
      applyPose(currentAngleRef.current);
      return undefined;
    }

    let rafId = 0;
    let last = performance.now();
    const idleDegPerSec = 10.5;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (inViewRef.current && !modalOpenRef.current) {
        if (!dragRef.current.active) {
          if (targetAngleRef.current !== null) {
            const diff = targetAngleRef.current - currentAngleRef.current;
            currentAngleRef.current += diff * (1 - Math.exp(-7.5 * dt));

            if (Math.abs(diff) < 0.12) {
              currentAngleRef.current = targetAngleRef.current;
              targetAngleRef.current = null;
              holdTimerRef.current = 3.0; // Pause 3s after explicit tap/arrow/swipe
            }
          } else if (holdTimerRef.current > 0) {
            if (!hoverRef.current) {
              holdTimerRef.current = Math.max(0, holdTimerRef.current - dt);
            }
          } else if (!hoverRef.current) {
            // Smooth continuous 360deg idle glide (zero stepped pausing)
            currentAngleRef.current -= idleDegPerSec * dt;
          }
        }

        const frontIdx = applyPose(currentAngleRef.current);
        if (frontIdx !== activeIdxRef.current) {
          activeIdxRef.current = frontIdx;
          setActiveIndex(frontIdx);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    applyPose(currentAngleRef.current);
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [count, isDesktop, prefersReducedMotion, applyPose]);

  const handleFilterChange = (filterId: ProjectCategoryId) => {
    if (filterId === activeFilter) return;
    setActiveFilter(filterId);
    setActiveIndex(0);
    currentAngleRef.current = 0;
    targetAngleRef.current = null;
    holdTimerRef.current = 0;
    activeIdxRef.current = 0;
  };

  const rotateBy = useCallback(
    (deltaSteps: number) => {
      if (!isDesktop || count <= 1) return;
      const baseAngle =
        targetAngleRef.current !== null ? targetAngleRef.current : currentAngleRef.current;
      const baseStep = Math.round(-baseAngle / layoutConfig.angleStep);
      const nextStep = baseStep + deltaSteps;
      targetAngleRef.current = -nextStep * layoutConfig.angleStep;
      holdTimerRef.current = 3.0;
      const nextReal = ((nextStep % count) + count) % count;
      activeIdxRef.current = nextReal;
      setActiveIndex(nextReal);
      if (reducedMotionRef.current) {
        currentAngleRef.current = targetAngleRef.current;
        targetAngleRef.current = null;
        applyPose(currentAngleRef.current);
      }
    },
    [count, isDesktop, layoutConfig.angleStep, applyPose]
  );

  const rotateToRealIndex = useCallback(
    (targetIdx: number) => {
      if (!isDesktop || count <= 1) return;
      const baseAngle =
        targetAngleRef.current !== null ? targetAngleRef.current : currentAngleRef.current;
      const currentStep = Math.round(-baseAngle / layoutConfig.angleStep);
      const currentReal = ((currentStep % count) + count) % count;
      const diffSteps = getShortestStepDelta(currentReal, targetIdx, count);
      const nextStep = currentStep + diffSteps;
      targetAngleRef.current = -nextStep * layoutConfig.angleStep;
      holdTimerRef.current = 3.0;
      activeIdxRef.current = targetIdx;
      setActiveIndex(targetIdx);
      if (reducedMotionRef.current) {
        currentAngleRef.current = targetAngleRef.current;
        targetAngleRef.current = null;
        applyPose(currentAngleRef.current);
      }
    },
    [count, isDesktop, layoutConfig.angleStep, applyPose]
  );

  useEffect(() => {
    if (!isDesktop || !isInView || isModalOpen || count <= 1) return undefined;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setHasInteracted(true);
        rotateBy(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setHasInteracted(true);
        rotateBy(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDesktop, isInView, isModalOpen, count, rotateBy]);

  const finishDrag = useCallback(() => {
    const d = dragRef.current;
    if (!d.active) return;

    const wasHorizontalDrag = d.didDrag;
    const finalDx = d.lastDx;

    d.active = false;
    d.pointerId = -1;
    d.axisLock = null;
    d.didDrag = false;
    d.lastDx = 0;

    setIsDragging(false);

    if (wasHorizontalDrag && count > 1) {
      suppressNextClickRef.current = true;
      window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 120);

      // Snap smoothly to nearest front card and hold 3s before resuming glide
      let snappedStep = Math.round(-currentAngleRef.current / layoutConfig.angleStep);
      const startStep = Math.round(-dragRef.current.startAngle / layoutConfig.angleStep);
      if (snappedStep === startStep && Math.abs(finalDx) > 42) {
        snappedStep = startStep + (finalDx < 0 ? 1 : -1);
      }
      targetAngleRef.current = -snappedStep * layoutConfig.angleStep;
      holdTimerRef.current = 3.0;
      const nearestReal = ((snappedStep % count) + count) % count;
      activeIdxRef.current = nearestReal;
      setActiveIndex(nearestReal);
    }
  }, [count, layoutConfig.angleStep]);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const targetEl = e.target as HTMLElement | null;
    if (targetEl?.closest('a, button')) return;

    const d = dragRef.current;
    d.active = true;
    d.pointerId = e.pointerId;
    d.startX = e.clientX;
    d.startY = e.clientY;
    d.startAngle = currentAngleRef.current;
    d.lastDx = 0;
    d.axisLock = null;
    d.didDrag = false;
    targetAngleRef.current = null;
    holdTimerRef.current = 0;
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop) return;
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;

    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;

    if (d.axisLock === null) {
      if (Math.hypot(dx, dy) < 8) return;
      if (Math.abs(dx) > Math.abs(dy)) {
        d.axisLock = 'x';
        d.didDrag = true;
        setIsDragging(true);
        setHasInteracted(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          /* Ignore capture error on detached pointer */
        }
      } else {
        d.axisLock = 'y';
        d.active = false;
        return;
      }
    }

    if (d.axisLock === 'x') {
      d.lastDx = dx;
      const sensitivity = viewportTier === 'mobile' ? 0.34 : 0.28;
      currentAngleRef.current = d.startAngle + dx * sensitivity;
    }
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current.pointerId === e.pointerId) {
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        /* Ignore */
      }
      finishDrag();
    }
  };

  useEffect(() => {
    if (!isDragging) return undefined;
    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);
    window.addEventListener('blur', finishDrag);
    return () => {
      window.removeEventListener('pointerup', finishDrag);
      window.removeEventListener('pointercancel', finishDrag);
      window.removeEventListener('blur', finishDrag);
    };
  }, [isDragging, finishDrag]);

  return (
    <div ref={sectionRef} className="mx-auto max-w-[1180px] px-4 sm:px-6">
      {/* ==================================================================
          1. Section Header + Showcase Robot Mascot
          ================================================================== */}
      <div className="reveal mb-8 flex flex-col items-start justify-between gap-6 md:mb-10 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            <span>{UI_COPY.projects.eyebrow[lang]}</span>
            <span className="h-px w-9 bg-brand-500/30" />
          </div>

          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[var(--text-primary)] sm:text-4xl">
            {UI_COPY.projects.title[lang]}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {UI_COPY.projects.subtitle[lang]}
          </p>
        </div>

        <RobotMascot
          src="/images/robot-drone.png"
          alt={lang === 'vi' ? 'Robot giới thiệu dự án 3D' : '3D Project Showcase Robot'}
          floatVariant="delayed"
          size="md"
          className="self-end md:self-auto"
        />
      </div>

      {/* ==================================================================
          2. Glassmorphism Category Filter Pill Tabs
          ================================================================== */}
      <div className="reveal mb-6 flex justify-center sm:mb-8">
        <div
          role="tablist"
          aria-label={lang === 'vi' ? 'Lọc dự án theo danh mục' : 'Filter projects by category'}
          className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-brand-500/25 bg-[var(--bg-surface)] p-1.5 shadow-lg shadow-black/10 backdrop-blur-md"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            const filterCount = String(categoryCounts[filter.id]).padStart(2, '0');
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterChange(filter.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                    : 'text-[var(--text-secondary)] hover:bg-brand-500/10 hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{filter.label[lang]}</span>
                <span
                  className={`font-mono text-[11px] ${
                    isActive ? 'text-brand-100' : 'text-[var(--text-muted)]'
                  }`}
                >
                  ({filterCount})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================================================================
          3. 3D Carousel Stage + Orbital Floor Ring + Cradling Crystal Hand
          ================================================================== */}
      <div
        className="relative mx-auto overflow-x-clip pb-2 pt-4 sm:pt-6"
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') setIsHovered(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') setIsHovered(false);
        }}
      >
        {isDesktop && (
          <OrbitalFloorRing
            rotationDeg={currentAngleRef.current}
            svgRef={floorSvgRef}
            smoothCss={false}
          />
        )}

        {isDesktop && count > 1 && (
          <>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                setHasInteracted(true);
                rotateBy(-1);
              }}
              aria-label={UI_COPY.projects.prevAria[lang]}
              className="absolute left-1 top-[39%] z-40 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-brand-500/30 bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-brand-400 hover:bg-brand-600 hover:text-white sm:inline-flex md:left-3"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                setHasInteracted(true);
                rotateBy(1);
              }}
              aria-label={UI_COPY.projects.nextAria[lang]}
              className="absolute right-1 top-[39%] z-40 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-brand-500/30 bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-brand-400 hover:bg-brand-600 hover:text-white sm:inline-flex md:right-3"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        <div
          onPointerDown={isDesktop ? handleStagePointerDown : undefined}
          onPointerMove={isDesktop ? handleStagePointerMove : undefined}
          onPointerUp={isDesktop ? handleStagePointerUp : undefined}
          onPointerCancel={isDesktop ? handleStagePointerUp : undefined}
          style={{
            perspective: isDesktop ? `${layoutConfig.perspective}px` : 'none',
            height: isDesktop ? `${layoutConfig.cardHeight + 48}px` : 'auto',
            touchAction: isDesktop ? 'pan-y' : 'auto'
          }}
          className={`relative z-10 w-full ${
            isDesktop
              ? `carousel-3d-stage flex select-none items-center justify-center ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`
              : 'overflow-x-auto snap-x snap-mandatory'
          }`}
        >
          <div
            ref={ringRef}
            className={`relative ${
              isDesktop
                ? 'carousel-3d-ring flex items-center justify-center'
                : 'flex w-max items-stretch gap-4 px-4 pb-4'
            }`}
            style={{
              width: isDesktop ? layoutConfig.cardWidth : undefined,
              height: isDesktop ? `${layoutConfig.cardHeight}px` : 'auto',
              transform: isDesktop
                ? isCoverflowMode
                  ? 'translateZ(0px)'
                  : `translateZ(-${layoutConfig.radius}px) rotateY(${currentAngleRef.current}deg)`
                : 'none',
              transition: isDesktop ? 'none' : undefined
            }}
          >
            {filteredProjects.map((project, idx) => {
              const isActive = !isDesktop || idx === safeActiveIndex;
              const isSelected = idx === safeActiveIndex;
              const visibleTech = project.tech.slice(0, 4);
              const extraTechCount = Math.max(0, project.tech.length - visibleTech.length);
              const imgFailed = Boolean(failedImages[project.id]);
              const visual = computeCardVisual(idx, currentAngleRef.current);

              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    cardElsRef.current[idx] = el;
                  }}
                  onClick={() => {
                    if (!isDesktop) return;
                    if (suppressNextClickRef.current) return;
                    if (!isActive) {
                      setHasInteracted(true);
                      rotateToRealIndex(idx);
                    }
                  }}
                  style={{
                    width: isDesktop ? layoutConfig.cardWidth : 'min(84vw, 368px)',
                    height: `${layoutConfig.cardHeight}px`,
                    transform: isDesktop ? visual.transform : 'none',
                    opacity: isDesktop ? visual.opacity : 1,
                    filter: isDesktop ? visual.filter : 'none',
                    zIndex: isDesktop ? visual.zIndex : 1,
                    pointerEvents: isDesktop ? visual.pointerEvents : 'auto',
                    transition: 'border-color 0.3s ease, box-shadow 0.3s ease'
                  }}
                  className={`carousel-3d-card ${
                    isDesktop ? 'absolute left-0 top-0' : 'relative snap-center'
                  } flex shrink-0 flex-col overflow-hidden rounded-2xl border ${
                    isSelected
                      ? 'border-brand-400/75 bg-gradient-to-b from-[var(--bg-surface-solid)] via-[var(--bg-surface)] to-[var(--bg-secondary)] shadow-[0_0_48px_-10px_rgba(67,56,202,0.42),0_20px_42px_-16px_rgba(0,0,0,0.75)]'
                      : 'cursor-pointer border-brand-500/20 bg-[var(--bg-surface-solid)] shadow-[0_14px_32px_-12px_rgba(0,0,0,0.18)] hover:border-brand-400/45'
                  }`}
                >
                  {/* Top 16:10 Project UI Preview Banner (Pointer-transparent for seamless 3D drag) */}
                  <div className="relative aspect-[16/10] max-h-[148px] w-full shrink-0 overflow-hidden border-b border-brand-500/20 bg-[var(--bg-primary)] sm:max-h-[168px]">
                    {!imgFailed ? (
                      <img
                        src={project.image}
                        alt={project.title[lang]}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="no-user-drag pointer-events-none h-full w-full select-none object-cover object-top"
                      />
                    ) : (
                      <div className="pointer-events-none flex h-full w-full select-none flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-[var(--bg-secondary)] via-[var(--bg-surface)] to-[var(--bg-primary)] p-4 text-center">
                        <Layers className="h-7 w-7 text-brand-400/70" />
                        <span className="font-mono text-[11px] font-medium text-brand-300/80">
                          {project.categoryLabel[lang]}
                        </span>
                      </div>
                    )}

                    {/* Smooth Gradient Transition Overlay into Card Content */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[var(--bg-surface-solid)] via-[var(--bg-surface-solid)] to-transparent"
                    />

                    {/* Subtle top accent line on the selected card */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-6 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-brand-400 to-transparent transition-opacity duration-300 ${
                        isSelected ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    {/* Floating Glassmorphism Category & Featured Badges */}
                    <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full border border-brand-200 bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700 shadow-sm backdrop-blur-md dark:border-brand-400/35 dark:bg-indigo-950/60 dark:text-brand-300">
                        {project.categoryLabel[lang]}
                      </span>
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-brand-600/95 px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm backdrop-blur-md">
                          <Star className="h-3 w-3 fill-current" />
                          <span>{UI_COPY.projects.featuredBadge[lang]}</span>
                        </span>
                      )}
                    </div>

                    {/* Floating Index Tag Top Right */}
                    <span className="pointer-events-none absolute right-3 top-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-secondary)] backdrop-blur-md">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Card Text Content + Actions */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div className="flex flex-col gap-2.5">
                      <h3 className="line-clamp-2 text-[16.5px] font-extrabold leading-snug text-[var(--text-primary)] sm:text-[18px]">
                        {project.title[lang]}
                      </h3>

                      <p className="line-clamp-2 text-[13px] leading-[1.6] text-[var(--text-secondary)] sm:text-[13.5px]">
                        {project.summary[lang]}
                      </p>

                      {/* Monospace Tech Pills */}
                      <ul className="mt-0.5 flex flex-wrap gap-1.5">
                        {visibleTech.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-brand-500/20 bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[var(--text-secondary)]"
                          >
                            {tech}
                          </li>
                        ))}
                        {extraTechCount > 0 && (
                          <li className="rounded-md border border-brand-500/20 bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[10.5px] font-medium text-brand-400">
                            +{extraTechCount}
                          </li>
                        )}
                      </ul>
                    </div>

                    {/* Bottom Action Bar */}
                    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-brand-500/20 pt-3.5">
                      <button
                        type="button"
                        tabIndex={isActive ? 0 : -1}
                        onPointerDown={(e) => {
                          e.currentTarget.setPointerCapture(e.pointerId);
                          detailPressRef.current = {
                            pointerId: e.pointerId,
                            startX: e.clientX,
                            startY: e.clientY,
                            didDrag: false
                          };
                        }}
                        onPointerMove={(e) => {
                          const press = detailPressRef.current;
                          if (
                            press.pointerId === e.pointerId &&
                            Math.hypot(e.clientX - press.startX, e.clientY - press.startY) >= 6
                          ) {
                            press.didDrag = true;
                          }
                        }}
                        onPointerUp={(e) => {
                          const press = detailPressRef.current;
                          if (
                            press.pointerId === e.pointerId &&
                            Math.hypot(e.clientX - press.startX, e.clientY - press.startY) >= 6
                          ) {
                            press.didDrag = true;
                          }
                          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                            e.currentTarget.releasePointerCapture(e.pointerId);
                          }
                        }}
                        onPointerCancel={() => {
                          detailPressRef.current.pointerId = -1;
                          detailPressRef.current.didDrag = false;
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (detailPressRef.current.didDrag) {
                            e.preventDefault();
                            detailPressRef.current.pointerId = -1;
                            detailPressRef.current.didDrag = false;
                            return;
                          }
                          detailPressRef.current.pointerId = -1;
                          if (isActive) {
                            onSelectProject(project);
                          } else {
                            setHasInteracted(true);
                            rotateToRealIndex(idx);
                          }
                        }}
                        className="group inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgba(67,56,202,0.35)] transition-all hover:from-brand-700 hover:to-brand-700 sm:text-[13px]"
                      >
                        <span>{UI_COPY.projects.viewDetails[lang]}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isActive ? 0 : -1}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (!isActive) {
                              e.preventDefault();
                              setHasInteracted(true);
                              rotateToRealIndex(idx);
                            }
                          }}
                          title={UI_COPY.projects.liveSite[lang]}
                          className="inline-flex items-center justify-center gap-1 rounded-xl border border-brand-300 bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-700 backdrop-blur-md transition-colors hover:border-brand-500 hover:bg-brand-100 hover:text-brand-800 dark:border-indigo-300/70 dark:bg-indigo-950/70 dark:text-indigo-100 dark:hover:border-indigo-200 dark:hover:bg-indigo-900"
                        >
                          <span>{UI_COPY.projects.liveSite[lang]}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isActive ? 0 : -1}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (!isActive) {
                              e.preventDefault();
                              setHasInteracted(true);
                              rotateToRealIndex(idx);
                            }
                          }}
                          title="GitHub"
                          aria-label={`GitHub — ${project.title[lang]}`}
                          className="inline-flex items-center justify-center gap-1 rounded-xl border border-brand-500/25 bg-[var(--bg-secondary)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] backdrop-blur-md transition-colors hover:border-brand-400/50 hover:text-brand-300"
                        >
                          {project.liveDemoUrl ? (
                            <Github className="h-4 w-4" />
                          ) : (
                            <>
                              <span>{UI_COPY.projects.github[lang]}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </>
                          )}
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-xl border border-brand-500/20 bg-[var(--bg-secondary)] px-2.5 py-2 font-mono text-[11px] font-medium text-[var(--text-muted)]">
                          <Lock className="h-3 w-3 text-brand-400" />
                          <span>{UI_COPY.projects.privateBadge[lang]}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* 3D Open-Palm Crystal AI Hand cradling the 3D Project Carousel (clean silhouette, zero outer glow halo) */}
        {isDesktop && (
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-[6] -mt-6 flex flex-col items-center justify-center select-none sm:-mt-8 lg:-mt-10"
          >
            {/* Translucent Crystalline Glass Cupped Hand with smooth wrist fade */}
            <div
              ref={handTiltRef}
              className="relative flex justify-center"
              style={{
                maskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)'
              }}
            >
              <img
                src="/images/ai-hand-palm.png"
                alt=""
                draggable={false}
                loading="lazy"
                decoding="async"
                className="no-user-drag h-auto w-[215px] select-none object-contain sm:w-[270px] lg:w-[315px]"
              />
            </div>
          </div>
        )}
      </div>

      {/* ==================================================================
          4. Bottom Controls: Hint + Monospace Counter + Pagination Dots
          ================================================================== */}
      <div className="mt-2 hidden flex-col items-center gap-3.5 sm:mt-3 lg:flex">
        <p
          className={`font-mono text-xs text-[var(--text-muted)] transition-opacity duration-500 ${
            hasInteracted ? 'opacity-50' : 'opacity-90'
          }`}
        >
          {UI_COPY.projects.dragHint[lang]}
        </p>

        <div className="flex items-center gap-4">
          {count > 1 && (
            <button
              type="button"
              onClick={() => {
                setHasInteracted(true);
                rotateBy(-1);
              }}
              aria-label={UI_COPY.projects.prevAria[lang]}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-500/25 bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-brand-400 hover:text-brand-300 sm:hidden"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}

          <span className="min-w-[66px] text-center font-mono text-xs font-bold tracking-wider text-brand-700 dark:text-brand-300">
            {String(safeActiveIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>

          <div className="flex items-center gap-2" role="tablist" aria-label="Project pagination">
            {filteredProjects.map((project, idx) => {
              const isCurrent = idx === safeActiveIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`${String(idx + 1).padStart(2, '0')} — ${project.title[lang]}`}
                  onClick={() => {
                    setHasInteracted(true);
                    rotateToRealIndex(idx);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? 'w-7 bg-brand-400 shadow-[0_0_12px_rgba(129,140,248,0.65)]'
                      : 'w-2.5 bg-brand-500/30 hover:bg-brand-400/60'
                  }`}
                />
              );
            })}
          </div>

          {count > 1 && (
            <button
              type="button"
              onClick={() => {
                setHasInteracted(true);
                rotateBy(1);
              }}
              aria-label={UI_COPY.projects.nextAria[lang]}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-500/25 bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-brand-400 hover:text-brand-300 sm:hidden"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
