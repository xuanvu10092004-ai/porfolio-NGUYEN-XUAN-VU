import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BrainCircuit, ChevronLeft, ChevronRight, Code2, Database, Sigma } from 'lucide-react';
import { KNOWLEDGE_GROUPS, UI_COPY, type KnowledgeGroup, type Language } from '../data/portfolioData';

interface Knowledge3DProps {
  lang: Language;
}

const CARD_TAGS: Record<KnowledgeGroup['icon'], { vi: string; en: string }> = {
  brain: { vi: 'Search · ML · DL', en: 'Search · ML · DL' },
  database: { vi: 'EDA · Big Data · SQL', en: 'EDA · Big Data · SQL' },
  sigma: { vi: 'Linear · Calculus', en: 'Linear · Calculus' },
  code: { vi: 'Python · Algorithms', en: 'Python · Algorithms' }
};

function getIcon(icon: KnowledgeGroup['icon']) {
  switch (icon) {
    case 'brain':
      return <BrainCircuit className="h-6 w-6" />;
    case 'database':
      return <Database className="h-6 w-6" />;
    case 'sigma':
      return <Sigma className="h-6 w-6" />;
    case 'code':
      return <Code2 className="h-6 w-6" />;
  }
}

export const Knowledge3D: React.FC<Knowledge3DProps> = ({ lang }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Continuous 360deg orbital angle state (mutated directly in rAF — zero setState per frame)
  const currentAngleRef = useRef(0);
  const targetAngleRef = useRef<number | null>(null);
  const holdTimerRef = useRef(0);
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    startAngle: 0,
    moved: false
  });
  const hoverRef = useRef(false);
  const visibleRef = useRef(true);
  const frontIndexRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const groupCount = KNOWLEDGE_GROUPS.length;
  const stepDeg = 360 / groupCount;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Helper to paint all 4 cards around the fingertip orbit at a given angle & clock time
  const positionCards = useCallback((angleDeg: number, timeSec: number) => {
    const stageWidth = stageRef.current?.clientWidth ?? 520;
    const isSmall = stageWidth < 440;
    const isMedium = stageWidth >= 440 && stageWidth < 520;
    // Keep horizontal radius comfortably inside the left/right arrow controls (135-150px on desktop)
    const radiusX = Math.max(88, Math.min(148, stageWidth / 2 - 118));
    const radiusY = isSmall ? 38 : isMedium ? 46 : 48;

    let frontIdx = 0;
    let maxCos = -Infinity;

    KNOWLEDGE_GROUPS.forEach((_group, i) => {
      const rad = ((i * stepDeg + angleDeg) * Math.PI) / 180;
      const sin = Math.sin(rad);
      const cos = Math.cos(rad);
      const depth = (cos + 1) / 2; // 0 (back) -> 1 (front)

      // Horizontal ellipse around fingertip: front cards sit slightly lower & closer, back cards higher & behind hand
      const x = sin * radiusX;
      const y = cos * radiusY + Math.sin(timeSec * 1.45 + i * 1.3) * 3.5;

      // Clear front/back layering relative to the 3D crystal hand (zIndex: 20)
      const scale = 0.76 + depth * 0.32; // 0.76 (back) -> 1.08 (front)
      const opacity = 0.48 + depth * 0.52; // 0.48 (back) -> 1.00 (front)
      const zIndex = cos > 0 ? Math.round(30 + cos * 10) : Math.round(5 + (cos + 1) * 10);

      if (cos > maxCos) {
        maxCos = cos;
        frontIdx = i;
      }

      const card = cardRefs.current[i];
      if (card) {
        card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(zIndex);
      }
    });

    return frontIdx;
  }, [stepDeg]);

  // Single 60fps requestAnimationFrame loop (no React re-renders per frame)
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      positionCards(0, 0);
      return undefined;
    }

    let rafId = 0;
    let last = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;

      if (visibleRef.current) {
        if (!dragRef.current.active) {
          if (targetAngleRef.current !== null) {
            // Shortest-arc damped snap to clicked card / arrow target
            const diff = ((targetAngleRef.current - currentAngleRef.current + 540) % 360) - 180;
            currentAngleRef.current += diff * (1 - Math.exp(-7.5 * dt));

            if (Math.abs(diff) < 0.12) {
              currentAngleRef.current = targetAngleRef.current;
              targetAngleRef.current = null;
              holdTimerRef.current = 4.0; // Pause 4s so user can read comfortably
            }
          } else if (holdTimerRef.current > 0) {
            if (!hoverRef.current) {
              holdTimerRef.current = Math.max(0, holdTimerRef.current - dt);
            }
          } else if (!hoverRef.current) {
            // Smooth continuous 360deg idle auto-orbit (~14 deg/sec, never stutters or resets)
            currentAngleRef.current -= 14 * dt;
          }
        }

        const frontIdx = positionCards(currentAngleRef.current, elapsed);
        if (frontIdx !== frontIndexRef.current) {
          frontIndexRef.current = frontIdx;
          // Update active editorial content smoothly when rotating (pause during hover unless explicitly clicked)
          if (!hoverRef.current || dragRef.current.active || targetAngleRef.current !== null) {
            setActiveIndex(frontIdx);
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [positionCards]);

  // Smoothly snap a specific group index to the front along the shortest arc
  const selectGroup = useCallback(
    (index: number) => {
      const normalized = ((index % groupCount) + groupCount) % groupCount;
      const desiredAngle = -normalized * stepDeg;
      const shortestDiff = ((desiredAngle - currentAngleRef.current + 540) % 360) - 180;
      targetAngleRef.current = currentAngleRef.current + shortestDiff;
      holdTimerRef.current = 4.0;
      frontIndexRef.current = normalized;
      setActiveIndex(normalized);

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        currentAngleRef.current = desiredAngle;
        positionCards(desiredAngle, 0);
      }
    },
    [groupCount, stepDeg, positionCards]
  );

  const handlePrev = () => {
    selectGroup((activeIndex - 1 + groupCount) % groupCount);
  };

  const handleNext = () => {
    selectGroup((activeIndex + 1) % groupCount);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('button[data-nav-arrow="true"]')) return;

    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startAngle: currentAngleRef.current,
      moved: false
    };
    targetAngleRef.current = null;
    holdTimerRef.current = 0;
    setIsDragging(true);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* Ignore pointer capture errors */
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || dragRef.current.pointerId !== event.pointerId) return;
    const dx = event.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 4) {
      dragRef.current.moved = true;
    }
    currentAngleRef.current = dragRef.current.startAngle + dx * 0.42;
  };

  const finishPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || dragRef.current.pointerId !== event.pointerId) return;
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      /* Ignore */
    }

    const wasDragged = dragRef.current.moved;
    dragRef.current.active = false;
    setIsDragging(false);

    if (wasDragged) {
      // Snap neatly to the nearest front card and hold 4s
      const snappedSteps = Math.round(-currentAngleRef.current / stepDeg);
      const nearestIndex = ((snappedSteps % groupCount) + groupCount) % groupCount;
      targetAngleRef.current = -snappedSteps * stepDeg;
      holdTimerRef.current = 4.0;
      frontIndexRef.current = nearestIndex;
      setActiveIndex(nearestIndex);
    }
  };

  const setSectionHover = (hovered: boolean) => {
    hoverRef.current = hovered;
  };

  const active = KNOWLEDGE_GROUPS[activeIndex];

  return (
    <div
      ref={sectionRef}
      className="mx-auto max-w-[1180px] px-4 sm:px-6"
      style={{ overflowAnchor: 'none' }}
    >
      {/* Centered Header with generous top clearance below Navbar */}
      <div className="reveal mb-10 flex flex-col items-center text-center sm:mb-12">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/85 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#4338CA] shadow-sm backdrop-blur-md dark:border-indigo-400/30 dark:bg-[#151829]/85 dark:text-indigo-300">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4338CA] dark:bg-indigo-400" />
          <span>{UI_COPY.knowledge.eyebrow[lang]}</span>
        </div>

        <h2 className="mt-2 text-3xl font-extrabold leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-[42px]">
          {UI_COPY.knowledge.title[lang]}
        </h2>
      </div>

      {/* Split-Screen Content + 3D Orbital Stage */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[52%_48%] lg:gap-6">
        {/* Left Editorial Column (Enlarged, High-Contrast Typography, Fixed Desktop Min-Height) */}
        <div
          className="order-2 min-w-0 lg:order-1"
          onMouseEnter={() => setSectionHover(true)}
          onMouseLeave={() => setSectionHover(false)}
        >
          <div
            key={active.id}
            className="knowledge-fade-in flex flex-col justify-between lg:min-h-[600px]"
          >
            <div>
              <div className="font-mono text-xs font-semibold tracking-wider text-[#4338CA] md:text-sm dark:text-indigo-300">
                {active.label[lang]}
              </div>

              <h3 className="mt-2.5 text-2xl font-bold leading-tight text-[var(--text-primary)] md:text-[32px]">
                {active.title[lang]}
              </h3>

              <p className="mt-3 max-w-[650px] text-base leading-relaxed text-[#475569] md:text-[17px] dark:text-[#CBD5E1]">
                {active.subtitle[lang]}
              </p>

              {/* 2-Column Academic Course Grid */}
              <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                {active.items.map((item) => (
                  <div
                    key={item.name.en}
                    className="flex gap-3 border-t border-slate-200/80 pt-4 dark:border-indigo-400/15"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#4338CA] shadow-[0_0_8px_rgba(67,56,202,0.55)] dark:bg-indigo-400 dark:shadow-[0_0_10px_rgba(129,140,248,0.75)]" />
                    <div>
                      <h4 className="text-base font-bold leading-snug text-[var(--text-primary)] md:text-[17px]">
                        {item.name[lang]}
                      </h4>
                      <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#334155] md:text-[15.5px] dark:text-[#CBD5E1]">
                        {item.description[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary Footer Badge (pinned to bottom of fixed-height block) */}
            <div className="mb-2 mt-7 inline-flex w-fit max-w-full rounded-full border border-indigo-200/90 bg-indigo-50/80 px-4 py-2 font-mono text-xs font-semibold leading-relaxed text-[#4338CA] md:text-sm dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-200">
              {active.footerBadge[lang]}
            </div>
          </div>

          {/* 4-Step Quick Switcher Bar */}
          <div
            className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
            role="tablist"
            aria-label={lang === 'vi' ? 'Nhóm kiến thức' : 'Knowledge groups'}
          >
            {KNOWLEDGE_GROUPS.map((group, index) => {
              const isSelected = activeIndex === index;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => selectGroup(index)}
                  className={`group min-w-0 border-b-2 px-2 pb-3 pt-2 text-left transition-all ${
                    isSelected
                      ? 'border-[#4338CA] dark:border-indigo-400'
                      : 'border-slate-300/70 hover:border-indigo-400/60 dark:border-indigo-400/15 dark:hover:border-indigo-400/40'
                  }`}
                >
                  <span
                    className={`block font-mono text-xs font-bold ${
                      isSelected
                        ? 'text-[#4338CA] dark:text-indigo-300'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`mt-1 block truncate text-xs font-semibold ${
                      isSelected
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {group.shortTab[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 3D Orbital Stage with Enlarged Crystal AI Hand + Left/Right Controls */}
        <div className="order-1 min-w-0 lg:order-2">
          <div
            ref={stageRef}
            className={`relative mx-auto h-[510px] w-full max-w-[560px] cursor-grab touch-pan-y select-none md:h-[580px] lg:h-[620px] ${
              isDragging ? 'cursor-grabbing' : ''
            }`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishPointer}
            onPointerCancel={finishPointer}
            onMouseEnter={() => setSectionHover(true)}
            onMouseLeave={() => setSectionHover(false)}
          >
            {/* Ultra-clean soft radial glow (<= 25% opacity in Light Mode, zero box edge) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[26%] z-[1] h-[260px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl dark:opacity-55"
              style={{
                background:
                  'radial-gradient(circle, rgba(129, 140, 248, 0.55) 0%, rgba(224, 122, 95, 0.18) 48%, transparent 72%)'
              }}
            />

            {/* Thin Concentric Orbital Ellipses passing smoothly through the cards & fingertip */}
            <svg
              viewBox="0 0 520 240"
              className="pointer-events-none absolute left-1/2 top-[22%] z-[8] w-[86%] -translate-x-1/2 -translate-y-1/2 overflow-visible"
              aria-hidden="true"
            >
              {/* Main orbital track */}
              <ellipse
                cx="260"
                cy="120"
                rx="186"
                ry="54"
                fill="none"
                strokeWidth="1.2"
                className="stroke-[rgba(67,56,202,0.25)] dark:stroke-[rgba(129,140,248,0.35)]"
              />
              {/* Outer subtle dashed ring grazing the index fingertip */}
              <ellipse
                cx="260"
                cy="120"
                rx="216"
                ry="82"
                fill="none"
                strokeWidth="1"
                strokeDasharray="4 7"
                className="stroke-[rgba(67,56,202,0.18)] dark:stroke-[rgba(129,140,248,0.28)]"
              />
            </svg>

            {/* Enlarged 3D Translucent Crystal Glass AI Hand — anchored flush to bottom-0, fingertip kissing front card */}
            <div
              className="pointer-events-none absolute bottom-0 left-1/2 z-[20] flex -translate-x-1/2 justify-center"
              style={{
                maskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)'
              }}
            >
              {/* Fingertip contact glow node connecting index finger to orbit */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-[50.5%] top-[1.5%] z-[22] h-5 w-5 -translate-x-1/2 rounded-full bg-indigo-400/75 blur-md dark:bg-indigo-300/90"
              />
              <img
                src="/images/ai-hand.png"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="no-user-drag h-[320px] w-auto select-none object-contain drop-shadow-[0_12px_24px_rgba(67,56,202,0.14)] md:h-[360px] lg:h-[390px] dark:drop-shadow-[0_0_26px_rgba(129,140,248,0.36)]"
              />
            </div>

            {/* 4 Glassmorphic Orbital Cards — centered at top-[22%] so front card bottom gently touches fingertip */}
            {KNOWLEDGE_GROUPS.map((group, index) => {
              const isFront = activeIndex === index;
              return (
                <button
                  key={group.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    selectGroup(index);
                  }}
                  className={`absolute left-1/2 top-[22%] flex w-[136px] flex-col items-start justify-between rounded-2xl border p-3 text-left backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-300 sm:w-[148px] sm:p-3.5 lg:w-[152px] ${
                    isFront
                      ? 'border-[#4338CA]/45 bg-white/95 shadow-[0_16px_36px_-10px_rgba(67,56,202,0.24)] dark:border-indigo-400/60 dark:bg-[#151829]/95 dark:shadow-[0_0_32px_rgba(99,102,241,0.34)]'
                      : 'border-slate-200/80 bg-white/88 shadow-[0_10px_24px_-12px_rgba(15,23,42,0.12)] hover:border-indigo-300 dark:border-indigo-400/25 dark:bg-[#151829]/85 dark:hover:border-indigo-400/45'
                  }`}
                  style={{ transform: 'translate(-50%, -50%)', zIndex: 10 }}
                  aria-label={`${String(index + 1).padStart(2, '0')} ${group.shortTab[lang]}`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${
                        isFront
                          ? 'border-indigo-200 bg-indigo-50 text-[#4338CA] dark:border-indigo-400/35 dark:bg-indigo-500/20 dark:text-indigo-300'
                          : 'border-slate-200/80 bg-slate-50/90 text-[#4338CA]/80 dark:border-indigo-400/20 dark:bg-indigo-500/10 dark:text-indigo-300/80'
                      }`}
                    >
                      {getIcon(group.icon)}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#4338CA] dark:text-indigo-300">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="mt-2.5 w-full">
                    <div className="truncate text-[11px] font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-xs">
                      {group.shortTab[lang]}
                    </div>
                    <div className="mt-1 inline-block max-w-full truncate rounded-md bg-indigo-50 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#4338CA] dark:bg-indigo-500/20 dark:text-indigo-200">
                      {CARD_TAGS[group.icon][lang]}
                    </div>
                  </div>
                </button>
              );
            })}

            {/* Left / Right Circular Glass Navigation Arrows — flush at outer edges (left-0 / right-0), zero overlap */}
            <button
              type="button"
              data-nav-arrow="true"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label={UI_COPY.knowledge.prevAria[lang]}
              className="absolute left-0 top-[22%] z-[45] inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-indigo-200/80 bg-white/92 text-[#4338CA] shadow-md backdrop-blur-md transition-all duration-200 hover:-translate-y-[54%] hover:border-indigo-400 hover:bg-white hover:shadow-lg sm:h-11 sm:w-11 dark:border-indigo-400/30 dark:bg-[#151829]/90 dark:text-[#A5B4FC] dark:hover:border-indigo-300/60 dark:hover:bg-[#1C2038]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              data-nav-arrow="true"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label={UI_COPY.knowledge.nextAria[lang]}
              className="absolute right-0 top-[22%] z-[45] inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-indigo-200/80 bg-white/92 text-[#4338CA] shadow-md backdrop-blur-md transition-all duration-200 hover:-translate-y-[54%] hover:border-indigo-400 hover:bg-white hover:shadow-lg sm:h-11 sm:w-11 dark:border-indigo-400/30 dark:bg-[#151829]/90 dark:text-[#A5B4FC] dark:hover:border-indigo-300/60 dark:hover:bg-[#1C2038]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Compact spacing below bottom-anchored wrist fade */}
          <p className="mt-2.5 text-center font-mono text-xs text-[var(--text-muted)]">
            {UI_COPY.knowledge.dragHint[lang]}
          </p>
        </div>
      </div>
    </div>
  );
};
