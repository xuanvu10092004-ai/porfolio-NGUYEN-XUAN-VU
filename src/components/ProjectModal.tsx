import React, { useEffect } from 'react';
import { ArrowUpRight, ExternalLink, Star, X } from 'lucide-react';
import { UI_COPY, type Language, type ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  lang: Language;
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ lang, project, onClose }) => {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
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
      className="fixed inset-0 z-[1200] flex items-center justify-center bg-[#0A1412]/70 p-4 backdrop-blur-sm sm:p-6"
    >
      <div className="max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-brand-500/25 bg-[#122420] p-6 shadow-2xl sm:p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {project.featured && (
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white">
                  <Star className="h-3 w-3 fill-current" />
                  {UI_COPY.projects.featuredBadge[lang]}
                </span>
              )}
              <span className="rounded-full border border-brand-500/30 bg-brand-500/15 px-2.5 py-1 text-xs font-semibold text-brand-300">
                {project.categoryLabel[lang]}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-3 text-xl font-extrabold leading-snug text-[#F1F5F2] sm:text-2xl"
            >
              {project.title[lang]}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={modalCopy.closeAria[lang]}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand-500/25 bg-[#10201D] text-[#A3B8B1] transition-colors hover:border-brand-400/50 hover:text-brand-400"
          >
            <X className="h-[18px] w-[18px]" />
          </button>
        </div>

        {/* Body */}
        <div className="mt-6 space-y-5">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-400">
              {modalCopy.problemHeading[lang]}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#A3B8B1] sm:text-[15px]">
              {project.problem[lang]}
            </p>
          </div>

          <div className="border-t border-brand-500/20 pt-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-400">
              {modalCopy.solutionHeading[lang]}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#A3B8B1] sm:text-[15px]">
              {project.solution[lang]}
            </p>
            <ul className="mt-3.5 space-y-2">
              {project.highlights[lang].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A3B8B1]"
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
                  className="rounded-md border border-brand-500/25 bg-[#10201D] px-2.5 py-1 text-xs font-medium text-[#A3B8B1]"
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
            <span className="mr-auto text-xs text-[#A3B8B1]">{project.privateNote[lang]}</span>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                project.liveDemoUrl
                  ? 'border border-brand-500/25 bg-[#10201D] text-[#F1F5F2] hover:border-brand-400/50 hover:text-brand-300'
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
