import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  Bot,
  Briefcase,
  Calendar,
  Check,
  Compass,
  Copy,
  Cpu,
  Database,
  Eye,
  Facebook,
  Github,
  Globe,
  GraduationCap,
  Layout,
  Mail,
  Phone,
  Terminal
} from 'lucide-react';
import {
  CONTACT_CHANNELS,
  EXPERIENCES,
  NAV_ITEMS,
  PROFILE_INFO,
  SERVICES,
  SKILL_GROUPS,
  UI_COPY,
  WORKFLOW_STEPS,
  type Language,
  type ProjectItem
} from './data/portfolioData';
import { Lanyard3D } from './components/Lanyard3D';
import { Knowledge3D } from './components/Knowledge3D';
import { Navbar } from './components/Navbar';
import { ProjectCarousel3D } from './components/ProjectCarousel3D';
import { ProjectModal } from './components/ProjectModal';
import { RobotMascot } from './components/RobotMascot';
import { SpotlightCard } from './components/SpotlightCard';
import { useTheme } from './useTheme';

function getServiceIcon(icon: 'bot' | 'globe' | 'eye') {
  switch (icon) {
    case 'bot':
      return <Bot className="h-5 w-5" />;
    case 'globe':
      return <Globe className="h-5 w-5" />;
    case 'eye':
      return <Eye className="h-5 w-5" />;
  }
}

function getSkillIcon(icon: 'cpu' | 'database' | 'layout') {
  switch (icon) {
    case 'cpu':
      return <Cpu className="h-5 w-5" />;
    case 'database':
      return <Database className="h-5 w-5" />;
    case 'layout':
      return <Layout className="h-5 w-5" />;
  }
}

function getContactIcon(icon: 'phone' | 'mail' | 'facebook' | 'github') {
  switch (icon) {
    case 'phone':
      return <Phone className="h-5 w-5" />;
    case 'mail':
      return <Mail className="h-5 w-5" />;
    case 'facebook':
      return <Facebook className="h-5 w-5" />;
    case 'github':
      return <Github className="h-5 w-5" />;
  }
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('vuxn-lang');
      if (saved === 'en' || saved === 'vi') return saved;
    } catch {
      /* Ignore storage restrictions */
    }
    return 'vi';
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [projectCountDisplay, setProjectCountDisplay] = useState(6);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = PROFILE_INFO.pageTitle[lang];
    try {
      localStorage.setItem('vuxn-lang', lang);
    } catch {
      /* Ignore storage restrictions */
    }
  }, [lang]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setProjectCountDisplay(6);
      return undefined;
    }

    const target = 6;
    const duration = 900;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setProjectCountDisplay(Math.max(1, Math.round(eased * target)));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    let ticking = false;

    const updateOnScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;

      setScrollProgress(progress);
      setIsScrolled(scrollY > 16);
      setShowBackToTop(scrollY > 480);

      const probeY = scrollY + Math.min(window.innerHeight * 0.35, 220);
      let currentId = NAV_ITEMS[0].id;

      if (maxScroll > 0 && scrollY >= maxScroll - 24) {
        currentId = NAV_ITEMS[NAV_ITEMS.length - 1].id;
      } else {
        for (const item of NAV_ITEMS) {
          const el = document.getElementById(item.id);
          if (el && el.offsetTop <= probeY) {
            currentId = item.id;
          }
        }
      }

      setActiveSection(currentId);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const groups = document.querySelectorAll('[data-stagger-group]');
    groups.forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>('.reveal');
      items.forEach((el, idx) => {
        el.style.setProperty('--reveal-delay', `${Math.min(idx * 70, 320)}ms`);
      });
    });

    const elements = document.querySelectorAll<HTMLElement>('.reveal');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setToastVisible(true);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2600);
  };

  const handleCopy = async (id: string, value: string, label: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedId(id);
      showToast(`${UI_COPY.contact.copiedToastPrefix[lang]} ${label}`);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      showToast(UI_COPY.contact.copyError[lang]);
    }
  };

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="theme-transition min-h-screen text-[var(--text-primary)]">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        activeSection={activeSection}
        isScrolled={isScrolled}
        scrollProgress={scrollProgress}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        {/* ================================================================
            HERO SECTION (2 Columns: Intro Left + 3D Interactive Lanyard Right)
            ================================================================ */}
        <section
          id="hero"
          className="relative flex min-h-[min(100svh,860px)] items-center overflow-x-clip pb-16 pt-[96px] lg:items-stretch lg:pb-20 lg:pt-0"
        >
          {/* Soft warm and indigo ambient glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 h-[460px] w-[460px] rounded-full bg-amber-200/35 blur-[100px] dark:bg-brand-500/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-[380px] w-[380px] rounded-full bg-rose-200/35 blur-[100px] dark:bg-rose-300/10"
          />

          <div className="relative z-10 mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Left Content Column */}
            <div className="flex flex-col items-start lg:col-span-7 lg:pt-[136px]">
              <div className="reveal is-visible mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--status-border)] bg-[var(--status-bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--status-text)] shadow-sm sm:text-[13px]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-status-pulse absolute inline-flex h-full w-full rounded-full bg-[var(--status-dot)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--status-dot)]" />
                </span>
                <span>{UI_COPY.hero.status[lang]}</span>
              </div>

              <h1 className="reveal is-visible font-display text-4xl font-bold leading-[1.15] text-[var(--text-primary)] sm:text-5xl lg:text-[3.65rem]">
                {PROFILE_INFO.name[lang]}
              </h1>

              <p className="hero-role-gradient reveal is-visible mt-3 bg-clip-text text-lg font-bold text-transparent sm:text-2xl">
                {PROFILE_INFO.role}
              </p>

              <p className="reveal is-visible mt-5 max-w-[560px] text-[15px] leading-[1.75] text-[var(--text-secondary)] sm:text-[16.5px]">
                {UI_COPY.hero.description[lang]}
              </p>

              <div className="reveal is-visible mt-8 flex w-full flex-wrap gap-3 sm:w-auto">
                <a
                  href="#projects"
                  className="group inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(67,56,202,0.45)] transition-all hover:-translate-y-0.5 hover:from-brand-700 hover:to-brand-700 hover:shadow-lg sm:flex-initial"
                >
                  <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-brand-500/25 bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-400/50 hover:bg-brand-500/15 hover:text-brand-300 sm:flex-initial"
                >
                  <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
                </a>
              </div>

              {/* 3 Quick Metrics */}
              <div
                aria-label={lang === 'vi' ? 'Chỉ số nổi bật' : 'Key highlights'}
                className="reveal is-visible mt-8 grid w-full max-w-[640px] grid-cols-1 gap-3 sm:grid-cols-3"
              >
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 shadow-[var(--surface-shadow)] backdrop-blur-md sm:flex-col sm:items-start">
                  <span className="font-mono text-lg font-bold text-brand-600">
                    {String(projectCountDisplay).padStart(2, '0')}+
                  </span>
                  <span className="text-xs text-[var(--text-secondary)]">{UI_COPY.hero.metrics.projectsLabel[lang]}</span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 shadow-[var(--surface-shadow)] backdrop-blur-md sm:flex-col sm:items-start">
                  <span className="text-lg font-bold text-[var(--accent-secondary)]">
                    {UI_COPY.hero.metrics.solutionsValue[lang]}
                  </span>
                  <span className="text-xs text-[var(--text-secondary)]">{UI_COPY.hero.metrics.solutionsLabel[lang]}</span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 shadow-[var(--surface-shadow)] backdrop-blur-md sm:flex-col sm:items-start">
                  <span className="text-lg font-bold text-[var(--text-primary)]">{PROFILE_INFO.location}</span>
                  <span className="text-xs text-[var(--text-secondary)]">{UI_COPY.hero.metrics.locationLabel[lang]}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive 3D Lanyard */}
            <div className="relative lg:col-span-5">
              <Lanyard3D lang={lang} />
            </div>
          </div>
        </section>

        {/* ================================================================
            01. ABOUT SECTION (Bento Grid 3 Blocks + Career Focus + Drone Mascot)
            ================================================================ */}
        <section id="about" className="scroll-mt-20 py-20 lg:py-24">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="reveal mb-10 flex flex-col items-start justify-between gap-6 md:mb-12 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-brand-400">
                  <span>{UI_COPY.about.eyebrow[lang]}</span>
                  <span className="h-px w-9 bg-brand-500/30" />
                </div>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[var(--text-primary)] sm:text-4xl">
                  {UI_COPY.about.title[lang]}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                  {UI_COPY.about.subtitle[lang]}
                </p>
              </div>

              <RobotMascot
                src="/images/robot-drone.png"
                alt="AI Assistant Drone Robot"
                badgeText="AI · SYSTEMS"
                floatVariant="slow"
                size="md"
                className="self-end md:self-auto"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12" data-stagger-group>
              {/* Main Large Bento Block */}
              <SpotlightCard className="reveal flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-7 lg:row-span-2">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/15 px-3 py-1 text-xs font-semibold text-brand-300">
                    <Terminal className="h-3.5 w-3.5" />
                    {UI_COPY.about.mainTag[lang]}
                  </span>

                  <h3 className="mt-4 text-xl font-bold leading-snug text-[var(--text-primary)] sm:text-2xl">
                    {UI_COPY.about.mainTitle[lang]}
                  </h3>

                  <p className="mt-4 text-[15px] leading-[1.75] text-[var(--text-secondary)]">
                    {UI_COPY.about.mainP1[lang]}
                  </p>

                  <p className="mt-3 text-[15px] leading-[1.75] text-[var(--text-secondary)]">
                    {UI_COPY.about.mainP2[lang]}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 border-t border-brand-500/20 pt-5 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                    <span>{UI_COPY.about.highlight1[lang]}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                    <span>{UI_COPY.about.highlight2[lang]}</span>
                  </div>
                </div>
              </SpotlightCard>

              {/* Side Bento Block 2: Career Focus */}
              <SpotlightCard className="reveal flex flex-col gap-4 rounded-2xl p-6 sm:p-7 lg:col-span-5">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/15 px-3 py-1 text-xs font-semibold text-brand-300">
                  <Compass className="h-3.5 w-3.5" />
                  {UI_COPY.about.careerTag[lang]}
                </span>
                <h3 className="text-lg font-bold leading-snug text-[var(--text-primary)] sm:text-xl">
                  {UI_COPY.about.careerTitle[lang]}
                </h3>
                <p className="text-sm leading-[1.75] text-[var(--text-secondary)] sm:text-[15px]">
                  {UI_COPY.about.careerDesc[lang]}
                </p>
              </SpotlightCard>

              {/* Side Bento Block 3: Recognition & Gemini Certificate */}
              <SpotlightCard className="reveal flex flex-col gap-4 rounded-2xl p-6 sm:p-7 lg:col-span-5">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/15 px-3 py-1 text-xs font-semibold text-brand-300">
                  <Award className="h-3.5 w-3.5" />
                  {UI_COPY.about.styleTag[lang]}
                </span>

                <div className="flex items-center gap-3 rounded-xl border border-brand-500/20 bg-[var(--bg-secondary)] p-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-400">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[var(--text-primary)]">{UI_COPY.about.certTitle[lang]}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{UI_COPY.about.certSub[lang]}</p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm dark:border-indigo-400/20">
                  <img
                    src="/images/gemini-certificate.jpg"
                    alt={`${UI_COPY.about.certTitle[lang]} — ${PROFILE_INFO.name[lang]}`}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </SpotlightCard>
            </div>
          </div>
        </section>

        {/* ================================================================
            02. WORK EXPERIENCE SECTION (Vertical Timeline: Oldest -> Newest)
            ================================================================ */}
        <section id="experience" className="scroll-mt-20 py-20 lg:py-24">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="reveal mb-12 max-w-2xl">
              <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-brand-400">
                <span>{UI_COPY.experience.eyebrow[lang]}</span>
                <span className="h-px w-9 bg-brand-500/30" />
              </div>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[var(--text-primary)] sm:text-4xl">
                {UI_COPY.experience.title[lang]}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {UI_COPY.experience.subtitle[lang]}
              </p>
            </div>

            {/* Vertical Timeline */}
            <div className="relative pl-7 sm:pl-10" data-stagger-group>
              {/* Timeline Spine */}
              <div
                aria-hidden="true"
                className="absolute bottom-3 left-[11px] top-3 w-[2px] bg-gradient-to-b from-brand-500/60 via-brand-500/35 to-brand-500/10 sm:left-[15px]"
              />

              <div className="space-y-6">
                {EXPERIENCES.map((exp, idx) => (
                  <div key={exp.id} className="reveal relative">
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-7 top-7 flex h-6 w-6 items-center justify-center rounded-full border-2 sm:-left-10 sm:h-8 sm:w-8 ${
                        idx === EXPERIENCES.length - 1
                          ? 'border-brand-400 bg-[var(--bg-primary)] shadow-[0_0_16px_rgba(67,56,202,0.5)]'
                          : 'border-brand-500/60 bg-[var(--bg-primary)]'
                      }`}
                    >
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          idx === EXPERIENCES.length - 1 ? 'bg-brand-400' : 'bg-brand-500/80'
                        }`}
                      />
                    </span>

                    <SpotlightCard className="rounded-2xl p-6 sm:p-7">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div>
                          <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand-300">
                            <Briefcase className="h-3.5 w-3.5 text-brand-400" />
                            <span>{exp.company[lang]}</span>
                          </div>
                          <h3 className="mt-1.5 text-lg font-bold leading-snug text-[var(--text-primary)] sm:text-xl">
                            {exp.role[lang]}
                          </h3>
                        </div>

                        <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-brand-500/30 bg-brand-500/15 px-3 py-1 font-mono text-xs font-semibold text-brand-300">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>{exp.duration[lang]}</span>
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2.5">
                        {exp.highlights[lang].map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-[1.7] text-[var(--text-secondary)] sm:text-[15px]"
                          >
                            <Check className="mt-1 h-4 w-4 shrink-0 text-brand-400" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-2 border-t border-brand-500/20 pt-4">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-brand-500/20 bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            03. ACADEMIC KNOWLEDGE HUB (CSS 3D Orbital Curriculum)
            ================================================================ */}
        <section id="knowledge" className="scroll-mt-28 overflow-x-clip pb-20 pt-28 md:pt-32 lg:pb-24">
          <Knowledge3D lang={lang} />
        </section>

        {/* ================================================================
            04. SERVICES & WORKFLOW SECTION (+ Vision AI Mascot)
            ================================================================ */}
        <section id="services" className="scroll-mt-20 py-20 lg:py-24">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="reveal mb-10 flex flex-col items-start justify-between gap-6 md:mb-12 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-brand-400">
                  <span>{UI_COPY.services.eyebrow[lang]}</span>
                  <span className="h-px w-9 bg-brand-500/30" />
                </div>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[var(--text-primary)] sm:text-4xl">
                  {UI_COPY.services.title[lang]}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                  {UI_COPY.services.subtitle[lang]}
                </p>
              </div>

              <RobotMascot
                src="/images/robot-vision.png"
                alt="Computer Vision AI Robot"
                badgeText="VISION · ML"
                floatVariant="delayed"
                size="md"
                className="self-end md:self-auto"
              />
            </div>

            {/* 3 Service Cards */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3" data-stagger-group>
              {SERVICES.map((service) => (
                <SpotlightCard key={service.id} className="reveal flex flex-col gap-4 rounded-2xl p-6 sm:p-7">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-500/30 bg-brand-500/15 text-brand-400">
                    {getServiceIcon(service.icon)}
                  </div>

                  <h3 className="text-lg font-bold leading-snug text-[var(--text-primary)]">
                    {service.title[lang]}
                  </h3>

                  <p className="flex-grow text-sm leading-[1.75] text-[var(--text-secondary)] sm:text-[15px]">
                    {service.description[lang]}
                  </p>

                  <div className="flex flex-wrap gap-2 border-t border-brand-500/20 pt-4">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              ))}
            </div>

            {/* 4-Step Horizontal Workflow Bar */}
            <div className="reveal mt-6 rounded-2xl border border-brand-500/20 bg-[var(--bg-surface)] p-6 shadow-sm sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  {UI_COPY.services.workflowLabel[lang]}
                </span>
                <span className="text-xs font-semibold text-brand-400">
                  {UI_COPY.services.workflowCount[lang]}
                </span>
              </div>

              <ol className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {WORKFLOW_STEPS.map((step) => (
                  <li
                    key={step.number}
                    className="flex items-center gap-3 rounded-xl border border-transparent bg-[var(--bg-secondary)] px-4 py-3.5 transition-colors hover:border-brand-500/35 hover:bg-brand-500/10"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand-500/25 bg-[var(--bg-surface)] font-mono text-xs font-bold text-brand-400">
                      {step.number}
                    </span>
                    <span className="text-sm font-semibold text-[var(--text-primary)]">{step.title[lang]}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ================================================================
            04. SKILLS ECOSYSTEM SECTION (3 Core Capability Groups + AI Core Robot)
            ================================================================ */}
        <section id="skills" className="scroll-mt-20 py-20 lg:py-24">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="reveal mb-10 flex flex-col items-start justify-between gap-6 md:mb-12 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-brand-400">
                  <span>{UI_COPY.skills.eyebrow[lang]}</span>
                  <span className="h-px w-9 bg-brand-500/30" />
                </div>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[var(--text-primary)] sm:text-4xl">
                  {UI_COPY.skills.title[lang]}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                  {UI_COPY.skills.subtitle[lang]}
                </p>
              </div>

              <RobotMascot
                src="/images/robot2-cutout.png"
                alt="AI Core Assistant Robot"
                badgeText="AI · CORE"
                floatVariant="default"
                size="md"
                className="self-end md:self-auto"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3" data-stagger-group>
              {SKILL_GROUPS.map((group) => (
                <SpotlightCard key={group.id} className="reveal flex flex-col gap-5 rounded-2xl p-6 sm:p-7">
                  <div className="flex items-start gap-3.5">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-500/30 bg-brand-500/15 text-brand-400">
                      {getSkillIcon(group.icon)}
                    </div>
                    <div>
                      <h3 className="text-base font-bold leading-snug text-[var(--text-primary)] sm:text-lg">
                        {group.title[lang]}
                      </h3>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {String(group.skills.length).padStart(2, '0')} {UI_COPY.skills.countSuffix[lang]}
                      </p>
                    </div>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-brand-500/20 bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-all hover:-translate-y-0.5 hover:border-brand-400/50 hover:bg-brand-500/15 hover:text-brand-300"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            05. PROJECTS SECTION (3D Circular Interactive Project Carousel)
            ================================================================ */}
        <section id="projects" className="scroll-mt-20 overflow-x-clip py-20 lg:py-24">
          <ProjectCarousel3D
            lang={lang}
            isModalOpen={selectedProject !== null}
            onSelectProject={setSelectedProject}
          />
        </section>

        {/* ================================================================
            06. CONTACT & COLLABORATION SECTION (+ Waving Robot Mascot)
            ================================================================ */}
        <section id="contact" className="scroll-mt-20 py-20 lg:py-24">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="reveal rounded-3xl border border-brand-500/20 bg-[var(--bg-surface)] p-6 shadow-sm sm:p-10 lg:p-12">
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-brand-400">
                    <span>{UI_COPY.contact.eyebrow[lang]}</span>
                    <span className="h-px w-9 bg-brand-500/30" />
                  </div>

                  <h2 className="mt-3 text-2xl font-extrabold leading-snug text-[var(--text-primary)] sm:text-4xl">
                    {UI_COPY.contact.heading[lang]}
                  </h2>

                  <p className="mt-3 text-sm leading-[1.75] text-[var(--text-secondary)] sm:text-base">
                    {UI_COPY.contact.subtitle[lang]}
                  </p>
                </div>

                <RobotMascot
                  src="/images/robot-wave.png"
                  alt="Friendly Collaboration AI Robot"
                  badgeText="LET'S TALK"
                  floatVariant="slow"
                  size="lg"
                  className="self-end md:self-auto"
                />
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2" data-stagger-group>
                {CONTACT_CHANNELS.map((channel) => {
                  const isCopied = copiedId === channel.id;
                  return (
                    <SpotlightCard
                      key={channel.id}
                      className="reveal flex flex-col items-start justify-between gap-4 rounded-xl p-5 sm:flex-row sm:items-center"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-500/30 bg-brand-500/15 text-brand-400">
                          {getContactIcon(channel.icon)}
                        </div>
                        <div className="min-w-0">
                          <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                            {channel.label[lang]}
                          </span>
                          <a
                            href={channel.href}
                            target={channel.external ? '_blank' : undefined}
                            rel={channel.external ? 'noopener noreferrer' : undefined}
                            className="mt-0.5 block truncate text-[15px] font-bold text-[var(--text-primary)] transition-colors hover:text-brand-400"
                          >
                            {channel.displayValue[lang]}
                          </a>
                        </div>
                      </div>

                      <div className="w-full shrink-0 sm:w-auto">
                        {channel.copyValue ? (
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(
                                channel.id,
                                channel.copyValue!,
                                channel.copyLabel ? channel.copyLabel[lang] : channel.label[lang]
                              )
                            }
                            className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-all sm:w-auto ${
                              isCopied
                                ? 'border-brand-500/25 bg-brand-500/10 text-brand-700 dark:text-brand-300'
                                : 'border-brand-500/20 bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-brand-400/50 hover:text-brand-300'
                            }`}
                          >
                            {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                            <span>{isCopied ? UI_COPY.contact.copied[lang] : UI_COPY.contact.copy[lang]}</span>
                          </button>
                        ) : (
                          <a
                            href={channel.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-brand-500/20 bg-[var(--bg-secondary)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-brand-400/50 hover:text-brand-300 sm:w-auto"
                          >
                            <span>{channel.actionLabel?.[lang]}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </SpotlightCard>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-brand-500/20 bg-[var(--bg-surface)] py-8">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#hero"
              className="font-mono text-base font-bold tracking-tight text-[var(--text-primary)]"
            >
              VUXN<span className="text-brand-400">.AI</span>
            </a>
            <p className="text-sm text-[var(--text-secondary)]">{UI_COPY.footer.copyright[lang]}</p>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">{UI_COPY.footer.meta[lang]}</p>
        </div>
      </footer>

      {/* Project Modal */}
      <ProjectModal lang={lang} project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-4 right-4 z-[1300] inline-flex items-center justify-center gap-2.5 rounded-xl bg-[var(--bg-surface-solid)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] shadow-xl transition-all duration-300 sm:left-6 sm:right-auto sm:justify-start ${
          toastVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <Check className="h-4 w-4 text-brand-600" />
        <span>{toastMessage}</span>
      </div>

      {/* Back-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={UI_COPY.footer.backToTop[lang]}
        title={UI_COPY.footer.backToTop[lang]}
        className={`fixed bottom-6 right-4 z-[950] inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-500/25 bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-500 hover:text-white sm:right-6 ${
          showBackToTop ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-[18px] w-[18px]" />
      </button>
    </div>
  );
}

export default App;
