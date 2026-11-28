import {Layers, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {Language, ProjectCaseStudy} from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  lang: Language;
  onClose: () => void;
}

export function ProjectModal({project, lang, onClose}: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const title = lang === 'uz' ? project.titleUz : project.titleEn;
  const categoryLabel =
    lang === 'uz' ? project.categoryLabelUz : project.categoryLabelEn;
  const duration = lang === 'uz' ? project.durationUz : project.durationEn;
  const challenge = lang === 'uz' ? project.challengeUz : project.challengeEn;
  const solution = lang === 'uz' ? project.solutionUz : project.solutionEn;
  const impactLabel =
    lang === 'uz' ? project.impactLabelUz : project.impactLabelEn;
  const deliverables =
    lang === 'uz' ? project.deliverablesUz : project.deliverablesEn;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E5E5E0] bg-[#F9F8F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E5E5E0] bg-[#F9F8F6]/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-xs text-[#5A5D65]">
            <span className="font-semibold text-[#1D4ED8]">{categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E5E0] bg-white text-[#121316] transition-colors hover:border-[#121316] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="overflow-hidden rounded-xl border border-[#E5E5E0] bg-white">
            {!imgFailed ? (
              <img
                src={project.imageUrl}
                alt={title}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="aspect-[16/10] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[16/10] flex-col items-center justify-center bg-[#F1F0EC] p-6 text-center">
                <Layers className="mb-2 h-8 w-8 text-[#5A5D65]" />
                <p className="text-sm font-medium text-[#121316]">{title}</p>
              </div>
            )}
          </div>

          <h3
            id="project-modal-title"
            className="mt-6 font-serif text-2xl font-semibold tracking-tight text-[#121316] sm:text-3xl [text-wrap:balance]"
          >
            {title}
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-6 border-y border-[#E5E5E0] py-6 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold text-[#1D4ED8]">
                {lang === 'uz' ? 'Muammo va vazifa' : 'Challenge'}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#5A5D65]">{challenge}</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[#1D4ED8]">
                {lang === 'uz' ? 'UX & UI Yechim' : 'UX & UI Solution'}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#5A5D65]">{solution}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="text-xs text-[#5A5D65]">
                {lang === 'uz' ? 'Natija' : 'Measured Impact'} <span aria-hidden="true">·</span> {duration}
              </p>
              <p className="mt-1 font-mono text-2xl font-semibold text-[#121316] tabular-nums">
                {project.impactMetric}{' '}
                <span className="font-sans text-sm font-normal text-[#5A5D65]">
                  — {impactLabel}
                </span>
              </p>
            </div>

            <div className="text-sm text-[#5A5D65]">
              <span className="font-medium text-[#121316]">
                {lang === 'uz' ? 'Topshirilgan ishlar: ' : 'Deliverables: '}
              </span>
              {deliverables.join(' · ')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
