import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Layers, Star, X } from 'lucide-react';
import { UI_COPY, type Language, type ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  lang: Language;
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ lang, project, onClose }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const isOpen = Boolean(project);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const modalCopy = UI_COPY.projects.modal;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[1400] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm sm:p-6"
    >
      <div className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-brand-500/25 bg-[var(--bg-surface)] p-5 shadow-2xl sm:p-7">
        {/* Top Large Preview Image Frame */}
        <div className="relative mb-5 aspect-[16/9] max-h-[320px] w-full overflow-hidden rounded-2xl border border-brand-500/25 bg-[var(--bg-primary)]">
          {!imgFailed ? (
            <img
              src={project.image}
              alt={project.title[lang]}
              draggable={false}
              onError={() => setImgFailed(true)}
              className="no-user-drag h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[var(--bg-secondary)] via-[var(--bg-surface)] to-[var(--bg-primary)] p-6 text-center">
              <Layers className="h-9 w-9 text-brand-400/70" />
              <span className="font-mono text-xs text-brand-300/80">{project.categoryLabel[lang]}</span>
            </div>
          )}

          {/* Subtle Bottom Vignette & Caption Bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)] to-transparent"
          />

          {/* Floating Badges on Top Left */}
          <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-600/95 px-2.5 py-1 text-xs font-semibold text-white shadow-md backdrop-blur-md">
                <Star className="h-3 w-3 fill-current" />
                {UI_COPY.projects.featuredBadge[lang]}
              </span>
            )}
            <span className="rounded-full border border-brand-200 bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700 backdrop-blur-md dark:border-brand-400/35 dark:bg-indigo-950/60 dark:text-brand-300">
              {project.categoryLabel[lang]}
            </span>
          </div>

          {/* Close Button Overlay Top Right */}
          <button
            type="button"
            onClick={onClose}
            aria-label={modalCopy.closeAria[lang]}
            className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-brand-500/30 bg-[var(--bg-primary)] text-[var(--text-primary)] backdrop-blur-md transition-colors hover:border-brand-400 hover:bg-brand-600 hover:text-white"
          >
            <X className="h-[18px] w-[18px]" />
          </button>

          {/* Subtle Caption Bottom Left */}
          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
            <span className="truncate font-mono text-[11px] font-medium text-[var(--text-secondary)]">
              {lang === 'vi' ? 'Giao diện sản phẩm' : 'Interface Preview'} · {project.categoryLabel[lang]}
            </span>
            {project.liveDemoUrl && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--status-border)] bg-[var(--status-bg)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--status-text)] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-dot)]" />
                Live
              </span>
            )}
          </div>
        </div>

        {/* Title */}
        <div>
          <h3
            id="project-modal-title"
            className="text-xl font-extrabold leading-snug text-[var(--text-primary)] sm:text-2xl"
          >
            {project.title[lang]}
          </h3>
        </div>

        {/* Body */}
        <div className="mt-5 space-y-5">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-400">
              {modalCopy.problemHeading[lang]}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              {project.problem[lang]}
            </p>
          </div>

          <div className="border-t border-brand-500/20 pt-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-400">
              {modalCopy.solutionHeading[lang]}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              {project.solution[lang]}
            </p>
            <ul className="mt-3.5 space-y-2">
              {project.highlights[lang].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-brand-500/20 pt-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-400">
              {modalCopy.techHeading[lang]}
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-md border border-brand-500/25 bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-secondary)]"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-brand-500/20 pt-5">
          {project.privateNote && !project.githubUrl && (
            <span className="mr-auto text-xs text-[var(--text-secondary)]">{project.privateNote[lang]}</span>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                project.liveDemoUrl
                  ? 'border border-brand-500/25 bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-brand-400/50 hover:text-brand-300'
                  : 'bg-brand-600 text-white shadow-sm hover:bg-brand-500'
              }`}
            >
              <span>{modalCopy.openGithub[lang]}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-500"
            >
              <span>{modalCopy.openLiveDemo[lang]}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          )}

          {!project.githubUrl && !project.liveDemoUrl && (
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-500"
            >
              <span>{modalCopy.discussSolution[lang]}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
