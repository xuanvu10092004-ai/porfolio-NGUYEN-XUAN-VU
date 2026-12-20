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
  const [virtualIndex, setVirtualIndex] = useState(0);
  const [circularActiveIndex, setCircularActiveIndex] = useState(0);
  const [dragAngleOffset, setDragAngleOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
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
  const isCoverflowMode = viewportTier === 'mobile' || count <= 3;
  const coverflowActiveIndex = count > 0 ? ((virtualIndex % count) + count) % count : 0;
  const activeIndex = isCoverflowMode
    ? coverflowActiveIndex
    : count > 0
      ? ((circularActiveIndex % count) + count) % count
      : 0;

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
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);

    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    window.addEventListener('resize', onResize);
    mq.addEventListener('change', onMotionChange);

    return () => {
      window.removeEventListener('resize', onResize);
      mq.removeEventListener('change', onMotionChange);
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

  // Paint smooth continuous 360deg circular pose directly to DOM at 60fps
  const applyCircularPose = useCallback(
    (angleDeg: number) => {
      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(-${layoutConfig.radius}px) rotateY(${angleDeg.toFixed(3)}deg)`;
      }
      if (floorSvgRef.current) {
        floorSvgRef.current.style.transform = `rotate(${angleDeg.toFixed(3)}deg)`;
      }
      if (handTiltRef.current && !reducedMotionRef.current) {
        const tilt = Math.sin((angleDeg * Math.PI) / 180) * 2.2;
        handTiltRef.current.style.transform = `rotate(${tilt.toFixed(2)}deg)`;
      }

      let frontIdx = 0;
      let maxCos = -Infinity;

      for (let idx = 0; idx < count; idx += 1) {
        const cardAngle = idx * layoutConfig.angleStep;
        const relDeg = normalizeDeg(cardAngle + angleDeg);
        const cos = Math.cos((relDeg * Math.PI) / 180);
        const depth = (cos + 1) / 2; // 0 (back) -> 1 (front)

        if (cos > maxCos) {
          maxCos = cos;
          frontIdx = idx;
        }

        const el = cardElsRef.current[idx];
        if (el) {
          const scale = 0.84 + depth * 0.16;
          const opacity = 0.3 + Math.pow(depth, 1.35) * 0.7;
          const brightness = 0.62 + depth * 0.38;
          const blurPx = depth < 0.35 ? ((0.35 - depth) / 0.35) * 1.1 : 0;
          const zIndex = Math.round(10 + depth * 30);

          el.style.transform = `rotateY(${cardAngle}deg) translateZ(${layoutConfig.radius}px) scale(${scale.toFixed(3)})`;
          el.style.opacity = opacity.toFixed(3);
          el.style.filter =
            depth > 0.96
              ? 'none'
              : `brightness(${brightness.toFixed(3)})${blurPx > 0.05 ? ` blur(${blurPx.toFixed(2)}px)` : ''}`;
          el.style.zIndex = String(zIndex);
        }
      }

      return frontIdx;
    },
    [count, layoutConfig.angleStep, layoutConfig.radius]
  );

  // Continuous 60fps 360deg rAF orbit loop in circular mode (matches Knowledge3D smoothness)
  useEffect(() => {
    if (isCoverflowMode || count <= 1) return undefined;

    if (prefersReducedMotion) {
      applyCircularPose(currentAngleRef.current);
      return undefined;
    }

    let rafId = 0;
    let last = performance.now();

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
              holdTimerRef.current = 3.0; // Pause 3s after explicit click/snap
            }
          } else if (holdTimerRef.current > 0) {
            if (!hoverRef.current) {
              holdTimerRef.current = Math.max(0, holdTimerRef.current - dt);
            }
          } else if (!hoverRef.current) {
            // Smooth continuous 360deg idle spin (~10.5 deg/sec, zero stutter)
            currentAngleRef.current -= 10.5 * dt;
          }
        }

        const frontIdx = applyCircularPose(currentAngleRef.current);
        if (frontIdx !== activeIdxRef.current) {
          activeIdxRef.current = frontIdx;
          setCircularActiveIndex(frontIdx);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    applyCircularPose(currentAngleRef.current);
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isCoverflowMode, count, prefersReducedMotion, applyCircularPose]);

  const handleFilterChange = (filterId: ProjectCategoryId) => {
    if (filterId === activeFilter) return;
    setActiveFilter(filterId);
    setVirtualIndex(0);
    setCircularActiveIndex(0);
    setDragAngleOffset(0);
    currentAngleRef.current = 0;
    targetAngleRef.current = null;
    holdTimerRef.current = 0;
    activeIdxRef.current = 0;
  };

  const rotateBy = useCallback(
    (deltaSteps: number) => {
      if (count <= 1) return;
      if (!isCoverflowMode) {
        const baseAngle =
          targetAngleRef.current !== null ? targetAngleRef.current : currentAngleRef.current;
        const baseStep = Math.round(-baseAngle / layoutConfig.angleStep);
        const nextStep = baseStep + deltaSteps;
        targetAngleRef.current = -nextStep * layoutConfig.angleStep;
        holdTimerRef.current = 3.0;
        const nextReal = ((nextStep % count) + count) % count;
        activeIdxRef.current = nextReal;
        setCircularActiveIndex(nextReal);
        if (reducedMotionRef.current) {
          currentAngleRef.current = targetAngleRef.current;
          targetAngleRef.current = null;
          applyCircularPose(currentAngleRef.current);
        }
      } else {
        setVirtualIndex((prev) => prev + deltaSteps);
      }
    },
    [count, isCoverflowMode, layoutConfig.angleStep, applyCircularPose]
  );

  const rotateToRealIndex = useCallback(
    (targetIdx: number) => {
      if (count <= 1) return;
      if (!isCoverflowMode) {
        const baseAngle =
          targetAngleRef.current !== null ? targetAngleRef.current : currentAngleRef.current;
        const currentStep = Math.round(-baseAngle / layoutConfig.angleStep);
        const currentReal = ((currentStep % count) + count) % count;
        const diffSteps = getShortestStepDelta(currentReal, targetIdx, count);
        const nextStep = currentStep + diffSteps;
        targetAngleRef.current = -nextStep * layoutConfig.angleStep;
        holdTimerRef.current = 3.0;
        activeIdxRef.current = targetIdx;
        setCircularActiveIndex(targetIdx);
        if (reducedMotionRef.current) {
          currentAngleRef.current = targetAngleRef.current;
          targetAngleRef.current = null;
          applyCircularPose(currentAngleRef.current);
        }
      } else {
        setVirtualIndex((prev) => {
          const currentReal = ((prev % count) + count) % count;
          const diff = getShortestStepDelta(currentReal, targetIdx, count);
          return prev + diff;
        });
      }
    },
    [count, isCoverflowMode, layoutConfig.angleStep, applyCircularPose]
  );

  // Auto-advance timer only for coverflow mode (mobile / <= 3 filtered projects)
  useEffect(() => {
    if (
      !isCoverflowMode ||
      count <= 1 ||
      isHovered ||
      isDragging ||
      isModalOpen ||
      !isInView ||
      prefersReducedMotion
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setVirtualIndex((prev) => prev + 1);
    }, 3800);

    return () => window.clearInterval(timer);
  }, [isCoverflowMode, count, isHovered, isDragging, isModalOpen, isInView, prefersReducedMotion]);

  useEffect(() => {
    if (!isInView || isModalOpen || count <= 1) return undefined;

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
  }, [isInView, isModalOpen, count, rotateBy]);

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

      if (!isCoverflowMode) {
        // Snap smoothly to nearest front card and hold 3s before resuming continuous spin
        const snappedStep = Math.round(-currentAngleRef.current / layoutConfig.angleStep);
        targetAngleRef.current = -snappedStep * layoutConfig.angleStep;
        holdTimerRef.current = 3.0;
        const nearestReal = ((snappedStep % count) + count) % count;
        activeIdxRef.current = nearestReal;
        setCircularActiveIndex(nearestReal);
      } else {
        const dragDeg = finalDx * 0.24;
        let steps = Math.round(-dragDeg / layoutConfig.angleStep);
        if (steps === 0 && Math.abs(finalDx) > 42) {
          steps = finalDx < 0 ? 1 : -1;
        }
        if (steps !== 0) {
          setVirtualIndex((prev) => prev + steps);
        }
      }
    }

    setDragAngleOffset(0);
  }, [count, isCoverflowMode, layoutConfig.angleStep]);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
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
    if (!isCoverflowMode) {
      targetAngleRef.current = null;
      holdTimerRef.current = 0;
    }
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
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
      if (!isCoverflowMode) {
        currentAngleRef.current = d.startAngle + dx * 0.28;
      } else {
        const maxOffset = layoutConfig.angleStep * 1.45;
        const clampedOffset = Math.max(-maxOffset, Math.min(maxOffset, dx * 0.24));
        setDragAngleOffset(clampedOffset);
      }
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

  const stageAngle = -virtualIndex * layoutConfig.angleStep + dragAngleOffset;
  const continuousIndex = virtualIndex - dragAngleOffset / Math.max(layoutConfig.angleStep, 1);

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
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <OrbitalFloorRing
          rotationDeg={isCoverflowMode ? stageAngle : currentAngleRef.current}
          svgRef={!isCoverflowMode ? floorSvgRef : undefined}
          smoothCss={isCoverflowMode}
        />

        {count > 1 && (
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
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={handleStagePointerUp}
          onPointerCancel={handleStagePointerUp}
          style={{
            perspective: `${layoutConfig.perspective}px`,
            height: `${layoutConfig.cardHeight + 48}px`,
            touchAction: 'pan-y'
          }}
          className={`carousel-3d-stage relative z-10 flex w-full select-none items-center justify-center ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <div
            ref={ringRef}
            className="carousel-3d-ring relative flex items-center justify-center"
            style={{
              width: layoutConfig.cardWidth,
              height: `${layoutConfig.cardHeight}px`,
              transform: isCoverflowMode
                ? 'translateZ(0px)'
                : `translateZ(-${layoutConfig.radius}px) rotateY(${currentAngleRef.current}deg)`,
              transition:
                !isCoverflowMode || isDragging
                  ? 'none'
                  : 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
          >
            {filteredProjects.map((project, idx) => {
              const isActive = idx === activeIndex;
              const visibleTech = project.tech.slice(0, 4);
              const extraTechCount = Math.max(0, project.tech.length - visibleTech.length);
              const imgFailed = Boolean(failedImages[project.id]);

              let cardTransform = '';
              let opacity = 1;
              let filterCss = 'none';
              let zIndex = 30;
              let pointerEvents: React.CSSProperties['pointerEvents'] = 'auto';

              if (!isCoverflowMode) {
                const cardAngle = idx * layoutConfig.angleStep;
                const relDeg = normalizeDeg(cardAngle + currentAngleRef.current);
                const cos = Math.cos((relDeg * Math.PI) / 180);
                const depth = (cos + 1) / 2;
                const scale = 0.84 + depth * 0.16;
                opacity = Number((0.3 + Math.pow(depth, 1.35) * 0.7).toFixed(3));
                const brightness = 0.62 + depth * 0.38;
                const blurPx = depth < 0.35 ? ((0.35 - depth) / 0.35) * 1.1 : 0;
                filterCss =
                  depth > 0.96
                    ? 'none'
                    : `brightness(${brightness.toFixed(3)})${blurPx > 0.05 ? ` blur(${blurPx.toFixed(2)}px)` : ''}`;
                zIndex = Math.round(10 + depth * 30);
                cardTransform = `rotateY(${cardAngle}deg) translateZ(${layoutConfig.radius}px) scale(${scale.toFixed(3)})`;
              } else {
                let relOffset = 0;
                if (count === 2) {
                  const baseSlot = idx === activeIndex ? 0 : idx === 0 ? -1 : 1;
                  relOffset = baseSlot + dragAngleOffset / Math.max(layoutConfig.angleStep, 1);
                } else {
                  const rawDiff = idx - continuousIndex;
                  relOffset =
                    (((rawDiff + count * 100 + count / 2) % count) + count) % count - count / 2;
                }

                const absOffset = Math.abs(relOffset);
                const spreadX =
                  viewportTier === 'mobile' ? 62 : viewportTier === 'tablet' ? 76 : 86;
                const translateXPercent = relOffset * spreadX;
                const translateZPx = -absOffset * (viewportTier === 'mobile' ? 110 : 145);
                const rotateYDeg = Math.max(-44, Math.min(44, -relOffset * layoutConfig.angleStep));
                const scale = Math.max(0.78, 1 - absOffset * 0.11);

                if (absOffset <= 0.35) {
                  opacity = 1;
                  filterCss = 'none';
                  zIndex = 30;
                } else if (absOffset <= 1.35) {
                  opacity = viewportTier === 'mobile' ? 0.62 : 0.75;
                  filterCss = 'brightness(0.82)';
                  zIndex = 20;
                } else {
                  opacity = 0;
                  filterCss = 'brightness(0.55) blur(1px)';
                  zIndex = 5;
                  pointerEvents = 'none';
                }

                cardTransform = `translateX(${translateXPercent}%) translateZ(${translateZPx}px) rotateY(${rotateYDeg}deg) scale(${scale})`;
              }

              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    cardElsRef.current[idx] = el;
                  }}
                  onClick={() => {
                    if (suppressNextClickRef.current) return;
                    if (!isActive) {
                      setHasInteracted(true);
                      rotateToRealIndex(idx);
                    }
                  }}
                  style={{
                    width: layoutConfig.cardWidth,
                    height: `${layoutConfig.cardHeight}px`,
                    transform: cardTransform,
                    opacity,
                    filter: filterCss,
                    zIndex,
                    pointerEvents,
                    transition: !isCoverflowMode
                      ? 'border-color 0.3s ease, box-shadow 0.3s ease'
                      : isDragging
                        ? 'opacity 0.2s ease, border-color 0.25s ease, box-shadow 0.25s ease'
                        : 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease, filter 0.45s ease, border-color 0.3s ease, box-shadow 0.3s ease'
                  }}
                  className={`carousel-3d-card absolute left-0 top-0 flex flex-col overflow-hidden rounded-2xl border ${
                    isActive
                      ? 'border-brand-400/75 bg-gradient-to-b from-[var(--bg-surface-solid)] via-[var(--bg-surface)] to-[var(--bg-secondary)] shadow-[0_0_48px_-10px_rgba(67,56,202,0.42),0_20px_42px_-16px_rgba(0,0,0,0.75)]'
                      : 'cursor-pointer border-brand-500/20 bg-[var(--bg-surface-solid)] shadow-[0_14px_32px_-12px_rgba(0,0,0,0.6)] hover:border-brand-400/45'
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

                    {/* Subtle top accent line on the active card */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-6 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-brand-400 to-transparent transition-opacity duration-300 ${
                        isActive ? 'opacity-100' : 'opacity-0'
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
                        onClick={(e) => {
                          e.stopPropagation();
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
                          className="inline-flex items-center justify-center gap-1 rounded-xl border border-brand-400/35 bg-brand-500/15 px-3 py-2 text-xs font-semibold text-brand-200 backdrop-blur-md transition-colors hover:border-brand-300 hover:bg-brand-500/25 hover:text-white"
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
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-[6] -mt-6 flex flex-col items-center justify-center select-none sm:-mt-8 lg:-mt-10"
        >
          {/* Translucent Crystalline Glass Cupped Hand with smooth wrist fade */}
          <div
            ref={handTiltRef}
            className={`relative flex justify-center ${
              isCoverflowMode ? 'transition-transform duration-700 ease-out' : ''
            }`}
            style={{
              transform:
                prefersReducedMotion || !isCoverflowMode
                  ? undefined
                  : `rotate(${(Math.sin((stageAngle * Math.PI) / 180) * 2.2).toFixed(2)}deg)`,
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
      </div>

      {/* ==================================================================
          4. Bottom Controls: Hint + Monospace Counter + Pagination Dots
          ================================================================== */}
      <div className="mt-2 flex flex-col items-center gap-3.5 sm:mt-3">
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
            {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>

          <div className="flex items-center gap-2" role="tablist" aria-label="Project pagination">
            {filteredProjects.map((project, idx) => {
              const isCurrent = idx === activeIndex;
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
