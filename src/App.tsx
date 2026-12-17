import { useEffect, useMemo, useRef, useState } from 'react';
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
  ExternalLink,
  Eye,
  Facebook,
  Github,
  Globe,
  GraduationCap,
  Layout,
  Mail,
  Phone,
  Star,
  Terminal
} from 'lucide-react';
import {
  CONTACT_CHANNELS,
  EXPERIENCES,
  NAV_ITEMS,
  PROFILE_INFO,
  PROJECT_FILTERS,
  PROJECTS,
  SERVICES,
  SKILL_GROUPS,
  UI_COPY,
  WORKFLOW_STEPS,
  type Language,
  type ProjectCategoryId,
  type ProjectItem
} from './data/portfolioData';
import { Lanyard3D } from './components/Lanyard3D';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { RobotMascot } from './components/RobotMascot';
import { SpotlightCard } from './components/SpotlightCard';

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

  const [activeFilter, setActiveFilter] = useState<ProjectCategoryId>('all');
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
  }, [activeFilter]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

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
    <div className="min-h-screen text-[#F1F5F2]">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        activeSection={activeSection}
        isScrolled={isScrolled}
        scrollProgress={scrollProgress}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
      />

      <main>
        {/* ================================================================
            HERO SECTION (2 Columns: Intro Left + 3D Interactive Lanyard Right)
            ================================================================ */}
        <section
          id="hero"
          className="relative flex min-h-[min(100svh,860px)] items-center overflow-x-clip pb-16 pt-[96px] lg:items-stretch lg:pb-20 lg:pt-0"
        >
          {/* Ambient Soft Emerald Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 h-[460px] w-[460px] rounded-full bg-brand-500/20 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-[380px] w-[380px] rounded-full bg-brand-600/15 blur-[100px]"
          />

          <div className="relative z-10 mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Left Content Column */}
            <div className="flex flex-col items-start lg:col-span-7 lg:pt-[136px]">
              <div className="reveal is-visible mb-6 inline-flex items-center gap-2.5 rounded-full border border-brand-500/25 bg-[#122420] px-3.5 py-1.5 text-xs font-semibold text-[#A3B8B1] shadow-sm sm:text-[13px]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-status-pulse absolute inline-flex h-full w-full rounded-full bg-emerald-500/60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span>{UI_COPY.hero.status[lang]}</span>
              </div>

              <h1 className="reveal is-visible text-4xl font-extrabold leading-[1.15] text-[#F1F5F2] sm:text-5xl lg:text-[3.65rem]">
                {PROFILE_INFO.name[lang]}
              </h1>

              <p className="reveal is-visible mt-3 text-lg font-bold text-brand-400 sm:text-2xl">
                {PROFILE_INFO.role}
              </p>

              <p className="reveal is-visible mt-5 max-w-[560px] text-[15px] leading-[1.75] text-[#A3B8B1] sm:text-[16.5px]">
                {UI_COPY.hero.description[lang]}
              </p>

              <div className="reveal is-visible mt-8 flex w-full flex-wrap gap-3 sm:w-auto">
                <a
                  href="#projects"
                  className="group inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-brand-600/20 transition-all hover:-translate-y-0.5 hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/25 sm:flex-initial"
                >
                  <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-brand-500/25 bg-[#122420] px-5 py-3 text-sm font-semibold text-[#F1F5F2] shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-400/50 hover:bg-brand-500/15 hover:text-brand-300 sm:flex-initial"
                >
                  <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
                </a>
              </div>

              {/* 3 Quick Metrics */}
              <div
                aria-label={lang === 'vi' ? 'Chỉ số nổi bật' : 'Key highlights'}
                className="reveal is-visible mt-10 grid w-full max-w-[580px] grid-cols-1 gap-4 border-t border-brand-500/20 pt-6 sm:grid-cols-[auto_auto_1fr] sm:gap-7"
              >
                <div className="flex items-baseline justify-between border-b border-dashed border-brand-500/20 pb-2.5 sm:flex-col sm:border-none sm:pb-0">
                  <span className="font-mono text-lg font-bold text-[#F1F5F2]">
                    {String(projectCountDisplay).padStart(2, '0')}+
                  </span>
                  <span className="text-xs text-[#A3B8B1]">{UI_COPY.hero.metrics.projectsLabel[lang]}</span>
                </div>

                <div className="flex items-baseline justify-between border-b border-dashed border-brand-500/20 pb-2.5 sm:flex-col sm:border-none sm:pb-0">
                  <span className="text-lg font-bold text-[#F1F5F2]">
                    {UI_COPY.hero.metrics.solutionsValue[lang]}
                  </span>
                  <span className="text-xs text-[#A3B8B1]">{UI_COPY.hero.metrics.solutionsLabel[lang]}</span>
                </div>

                <div className="flex items-baseline justify-between sm:flex-col">
                  <span className="text-lg font-bold text-[#F1F5F2]">{PROFILE_INFO.location}</span>
                  <span className="text-xs text-[#A3B8B1]">{UI_COPY.hero.metrics.locationLabel[lang]}</span>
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
                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#F1F5F2] sm:text-4xl">
                  {UI_COPY.about.title[lang]}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#A3B8B1]">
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

                  <h3 className="mt-4 text-xl font-bold leading-snug text-[#F1F5F2] sm:text-2xl">
                    {UI_COPY.about.mainTitle[lang]}
                  </h3>

                  <p className="mt-4 text-[15px] leading-[1.75] text-[#A3B8B1]">
                    {UI_COPY.about.mainP1[lang]}
                  </p>

                  <p className="mt-3 text-[15px] leading-[1.75] text-[#A3B8B1]">
                    {UI_COPY.about.mainP2[lang]}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 border-t border-brand-500/20 pt-5 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A3B8B1]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                    <span>{UI_COPY.about.highlight1[lang]}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A3B8B1]">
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
                <h3 className="text-lg font-bold leading-snug text-[#F1F5F2] sm:text-xl">
                  {UI_COPY.about.careerTitle[lang]}
                </h3>
                <p className="text-sm leading-[1.75] text-[#A3B8B1] sm:text-[15px]">
                  {UI_COPY.about.careerDesc[lang]}
                </p>
              </SpotlightCard>

              {/* Side Bento Block 3: Recognition & Style */}
              <SpotlightCard className="reveal flex flex-col gap-4 rounded-2xl p-6 sm:p-7 lg:col-span-5">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/15 px-3 py-1 text-xs font-semibold text-brand-300">
                  <Award className="h-3.5 w-3.5" />
                  {UI_COPY.about.styleTag[lang]}
                </span>

                <div className="flex items-center gap-3 rounded-xl border border-brand-500/20 bg-[#10201D] p-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-400">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#F1F5F2]">{UI_COPY.about.certTitle[lang]}</p>
                    <p className="text-xs text-[#A3B8B1]">{UI_COPY.about.certSub[lang]}</p>
                  </div>
                </div>

                <p className="text-sm leading-[1.75] text-[#A3B8B1] sm:text-[15px]">
                  {UI_COPY.about.styleDesc[lang]}
                </p>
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
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#F1F5F2] sm:text-4xl">
                {UI_COPY.experience.title[lang]}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#A3B8B1]">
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
                          ? 'border-brand-400 bg-[#0A1412] shadow-[0_0_16px_rgba(16,185,129,0.5)]'
                          : 'border-brand-500/60 bg-[#0A1412]'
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
                          <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#F1F5F2] sm:text-xl">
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
                            className="flex items-start gap-2.5 text-sm leading-[1.7] text-[#A3B8B1] sm:text-[15px]"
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
                            className="rounded-md border border-brand-500/20 bg-[#10201D] px-2.5 py-1 text-xs font-medium text-[#D1E3DC]"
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
            03. SERVICES & WORKFLOW SECTION (+ Vision AI Mascot)
            ================================================================ */}
        <section id="services" className="scroll-mt-20 py-20 lg:py-24">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="reveal mb-10 flex flex-col items-start justify-between gap-6 md:mb-12 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-brand-400">
                  <span>{UI_COPY.services.eyebrow[lang]}</span>
                  <span className="h-px w-9 bg-brand-500/30" />
                </div>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#F1F5F2] sm:text-4xl">
                  {UI_COPY.services.title[lang]}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#A3B8B1]">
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

                  <h3 className="text-lg font-bold leading-snug text-[#F1F5F2]">
                    {service.title[lang]}
                  </h3>

                  <p className="flex-grow text-sm leading-[1.75] text-[#A3B8B1] sm:text-[15px]">
                    {service.description[lang]}
                  </p>

                  <div className="flex flex-wrap gap-2 border-t border-brand-500/20 pt-4">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#10201D] px-2.5 py-1 text-xs font-medium text-[#A3B8B1]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              ))}
            </div>

            {/* 4-Step Horizontal Workflow Bar */}
            <div className="reveal mt-6 rounded-2xl border border-brand-500/20 bg-[#122420] p-6 shadow-sm sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#A3B8B1]">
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
                    className="flex items-center gap-3 rounded-xl border border-transparent bg-[#10201D] px-4 py-3.5 transition-colors hover:border-brand-500/35 hover:bg-brand-500/10"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand-500/25 bg-[#122420] font-mono text-xs font-bold text-brand-400">
                      {step.number}
                    </span>
                    <span className="text-sm font-semibold text-[#F1F5F2]">{step.title[lang]}</span>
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
                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#F1F5F2] sm:text-4xl">
                  {UI_COPY.skills.title[lang]}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#A3B8B1]">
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
                      <h3 className="text-base font-bold leading-snug text-[#F1F5F2] sm:text-lg">
                        {group.title[lang]}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#A3B8B1]">
                        {String(group.skills.length).padStart(2, '0')} {UI_COPY.skills.countSuffix[lang]}
                      </p>
                    </div>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-brand-500/20 bg-[#10201D] px-3 py-1.5 text-xs font-medium text-[#D1E3DC] transition-all hover:-translate-y-0.5 hover:border-brand-400/50 hover:bg-brand-500/15 hover:text-brand-300"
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
            05. PROJECTS SECTION (Filter + Featured Card + Grid + Modal)
            ================================================================ */}
        <section id="projects" className="scroll-mt-20 py-20 lg:py-24">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="reveal mb-10 max-w-2xl">
              <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-brand-400">
                <span>{UI_COPY.projects.eyebrow[lang]}</span>
                <span className="h-px w-9 bg-brand-500/30" />
              </div>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#F1F5F2] sm:text-4xl">
                {UI_COPY.projects.title[lang]}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#A3B8B1]">
                {UI_COPY.projects.subtitle[lang]}
              </p>
            </div>

            {/* Filter Toolbar */}
            <div className="reveal mb-7 flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label={lang === 'vi' ? 'Lọc dự án theo danh mục' : 'Filter projects by category'}
                className="inline-flex flex-wrap gap-1.5 rounded-xl border border-brand-500/20 bg-[#10201D] p-1.5"
              >
                {PROJECT_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(filter.id)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                        isActive
                          ? 'bg-[#122420] text-brand-400 shadow-sm'
                          : 'text-[#A3B8B1] hover:text-[#F1F5F2]'
                      }`}
                    >
                      {filter.label[lang]}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-medium text-[#A3B8B1]">
                {UI_COPY.projects.showingPrefix[lang]} {String(filteredProjects.length).padStart(2, '0')} /{' '}
                {String(PROJECTS.length).padStart(2, '0')} {UI_COPY.projects.showingSuffix[lang]}
              </span>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3" data-stagger-group>
              {filteredProjects.map((project) => {
                if (project.featured) {
                  return (
                    <SpotlightCard
                      key={project.id}
                      onClick={() => setSelectedProject(project)}
                      className="reveal is-visible col-span-1 grid cursor-pointer grid-cols-1 gap-7 rounded-2xl bg-gradient-to-br from-[#122420] via-[#122420] to-brand-800/30 p-6 sm:p-8 md:col-span-2 lg:col-span-3 lg:grid-cols-12"
                    >
                      <div className="flex flex-col justify-between gap-5 lg:col-span-7">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
                              <Star className="h-3 w-3 fill-current" />
                              {UI_COPY.projects.featuredBadge[lang]}
                            </span>
                            <span className="rounded-full border border-brand-500/30 bg-brand-500/15 px-2.5 py-1 text-xs font-semibold text-brand-300">
                              {project.categoryLabel[lang]}
                            </span>
                          </div>

                          <h3 className="mt-4 text-xl font-extrabold leading-snug text-[#F1F5F2] sm:text-2xl">
                            {project.title[lang]}
                          </h3>

                          <p className="mt-3 text-sm leading-[1.75] text-[#A3B8B1] sm:text-[15px]">
                            {project.summary[lang]}
                          </p>
                        </div>

                        <div>
                          <ul className="flex flex-wrap gap-2">
                            {project.tech.map((t) => (
                              <li
                                key={t}
                                className="rounded-md border border-brand-500/20 bg-[#10201D] px-2.5 py-1 text-xs font-medium text-[#A3B8B1]"
                              >
                                {t}
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5 border-t border-brand-500/20 pt-5">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProject(project);
                              }}
                              className="group inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-500"
                            >
                              <span>{UI_COPY.projects.viewDetailsFeatured[lang]}</span>
                              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Architecture Highlights Panel */}
                      <div className="flex flex-col justify-between gap-4 rounded-xl border border-brand-500/20 bg-[#10201D]/80 p-5 lg:col-span-5">
                        <span className="text-xs font-bold uppercase tracking-wider text-brand-400">
                          {UI_COPY.projects.featuredHighlightsTitle[lang]}
                        </span>

                        <ul className="space-y-3">
                          {project.highlights[lang].slice(0, 3).map((hl) => (
                            <li
                              key={hl}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A3B8B1]"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex items-center justify-between border-t border-brand-500/20 pt-3.5 text-xs text-[#A3B8B1]">
                          <span>{UI_COPY.projects.featuredFooterLeft[lang]}</span>
                          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            {UI_COPY.projects.featuredFooterStatus[lang]}
                          </span>
                        </div>
                      </div>
                    </SpotlightCard>
                  );
                }

                return (
                  <SpotlightCard
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className="reveal is-visible flex cursor-pointer flex-col gap-4 rounded-2xl p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-brand-500/30 bg-brand-500/15 px-2.5 py-1 text-xs font-semibold text-brand-300">
                        {project.categoryLabel[lang]}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold leading-snug text-[#F1F5F2]">
                      {project.title[lang]}
                    </h3>

                    <p className="flex-grow text-sm leading-[1.7] text-[#A3B8B1]">
                      {project.summary[lang]}
                    </p>

                    <ul className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <li
                          key={t}
                          className="rounded-md border border-brand-500/20 bg-[#10201D] px-2.5 py-0.5 text-xs font-medium text-[#A3B8B1]"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>

                    {/* Card Footer: Detail + Side-by-Side GitHub & Live Website Links */}
                    <div className="mt-1 flex flex-col gap-3 border-t border-brand-500/20 pt-4">
                      {project.liveDemoUrl && project.githubUrl ? (
                        <>
                          <div className="grid grid-cols-2 gap-2">
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-brand-500/25 bg-[#10201D] px-3 py-2 text-xs font-semibold text-[#D1E3DC] transition-colors hover:border-brand-400/50 hover:text-brand-300"
                            >
                              <Github className="h-3.5 w-3.5" />
                              <span>{UI_COPY.projects.github[lang]}</span>
                            </a>
                            <a
                              href={project.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-500"
                            >
                              <span>{UI_COPY.projects.liveSite[lang]}</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProject(project);
                            }}
                            className="group inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-brand-400 transition-colors hover:text-brand-300"
                          >
                            <span>{UI_COPY.projects.viewDetails[lang]}</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </button>
                        </>
                      ) : (
                        <div className="flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProject(project);
                            }}
                            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 transition-colors hover:text-brand-300"
                          >
                            <span>{UI_COPY.projects.viewDetails[lang]}</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                          </button>

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 rounded-lg border border-brand-500/25 bg-[#10201D] px-2.5 py-1.5 text-xs font-semibold text-[#A3B8B1] transition-colors hover:border-brand-400/50 hover:text-brand-300"
                            >
                              <span>{UI_COPY.projects.github[lang]}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            06. CONTACT & COLLABORATION SECTION (+ Waving Robot Mascot)
            ================================================================ */}
        <section id="contact" className="scroll-mt-20 py-20 lg:py-24">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="reveal rounded-3xl border border-brand-500/20 bg-[#122420] p-6 shadow-sm sm:p-10 lg:p-12">
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-brand-400">
                    <span>{UI_COPY.contact.eyebrow[lang]}</span>
                    <span className="h-px w-9 bg-brand-500/30" />
                  </div>

                  <h2 className="mt-3 text-2xl font-extrabold leading-snug text-[#F1F5F2] sm:text-4xl">
                    {UI_COPY.contact.heading[lang]}
                  </h2>

                  <p className="mt-3 text-sm leading-[1.75] text-[#A3B8B1] sm:text-base">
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
                          <span className="block text-xs font-semibold uppercase tracking-wider text-[#A3B8B1]">
                            {channel.label[lang]}
                          </span>
                          <a
                            href={channel.href}
                            target={channel.external ? '_blank' : undefined}
                            rel={channel.external ? 'noopener noreferrer' : undefined}
                            className="mt-0.5 block truncate text-[15px] font-bold text-[#F1F5F2] transition-colors hover:text-brand-400"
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
                                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400'
                                : 'border-brand-500/20 bg-[#10201D] text-[#A3B8B1] hover:border-brand-400/50 hover:text-brand-300'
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
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-brand-500/20 bg-[#10201D] px-3 py-2 text-xs font-semibold text-[#A3B8B1] transition-colors hover:border-brand-400/50 hover:text-brand-300 sm:w-auto"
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
      <footer className="border-t border-brand-500/20 bg-[#122420] py-8">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#hero"
              className="font-mono text-base font-bold tracking-tight text-[#F1F5F2]"
            >
              VUXN<span className="text-brand-400">.AI</span>
            </a>
            <p className="text-sm text-[#A3B8B1]">{UI_COPY.footer.copyright[lang]}</p>
          </div>
          <p className="text-xs text-[#A3B8B1]">{UI_COPY.footer.meta[lang]}</p>
        </div>
      </footer>

      {/* Project Modal */}
      <ProjectModal lang={lang} project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-4 right-4 z-[1300] inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#F1F5F2] px-4 py-3 text-sm font-semibold text-[#173A32] shadow-xl transition-all duration-300 sm:left-6 sm:right-auto sm:justify-start ${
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
        className={`fixed bottom-6 right-4 z-[950] inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-500/25 bg-[#122420] text-[#F1F5F2] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-500 hover:text-white sm:right-6 ${
          showBackToTop ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-[18px] w-[18px]" />
      </button>
    </div>
  );
}

export default App;
