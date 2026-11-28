import {ArrowUpRight, Layers} from 'lucide-react';
import {useState} from 'react';
import {CASE_STUDIES} from '../data/portfolioData';
import {Language, ProjectCaseStudy, ProjectCategory} from '../types/portfolio';

interface ProjectsSectionProps {
  lang: Language;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function ProjectsSection({lang, onSelectProject}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filters: {id: ProjectCategory; labelUz: string; labelEn: string}[] = [
    {id: 'all', labelUz: 'Barchasi', labelEn: 'All Works'},
    {id: 'mobile', labelUz: 'Mobil ilovalar', labelEn: 'Mobile Apps'},
    {id: 'web', labelUz: 'Veb-platformalar', labelEn: 'Web Platforms'},
    {id: 'systems', labelUz: 'Dizayn tizimlari', labelEn: 'Design Systems'},
  ];

  const visibleProjects =
    filter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === filter);

  return (
    <section id="ishlar" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
      <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-[#1D4ED8]">
            {lang === 'uz' ? 'Tanlangan ishlar' : 'Selected Case Studies'}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#121316] sm:text-4xl [text-wrap:balance]">
            {lang === 'uz'
              ? 'Muammodan natijagacha bo‘lgan UI & UX yechimlar'
              : 'Product design work shaped by research and craft'}
          </h2>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap items-center gap-1 rounded-xl border border-[#E5E5E0] bg-white p-1"
        >
          {filters.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                filter === tab.id
                  ? 'bg-[#121316] text-[#F9F8F6]'
                  : 'text-[#5A5D65] hover:text-[#121316]'
              }`}
            >
              {lang === 'uz' ? tab.labelUz : tab.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Case Study Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleProjects.map((project, index) => {
          const isWide = filter === 'all' && index === 0;
          const title = lang === 'uz' ? project.titleUz : project.titleEn;
          const categoryLabel =
            lang === 'uz' ? project.categoryLabelUz : project.categoryLabelEn;
          const duration = lang === 'uz' ? project.durationUz : project.durationEn;
          const summary = lang === 'uz' ? project.summaryUz : project.summaryEn;
          const impactLabel =
            lang === 'uz' ? project.impactLabelUz : project.impactLabelEn;

          return (
            <article
              key={project.id}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E5E5E0] bg-white transition-colors duration-150 hover:border-[#121316] ${
                isWide ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className={`relative block overflow-hidden bg-[#F1F0EC] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                  isWide ? 'lg:col-span-7 aspect-[4/3] lg:aspect-auto' : 'aspect-[4/3]'
                }`}
              >
                {!failedImages[project.id] ? (
                  <img
                    src={project.imageUrl}
                    alt={title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({...prev, [project.id]: true}))
                    }
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full min-h-[240px] flex-col items-center justify-center p-6 text-center">
                    <Layers className="mb-2 h-8 w-8 text-[#5A5D65]" />
                    <p className="text-sm font-medium text-[#121316]">{title}</p>
                  </div>
                )}
              </button>

              <div
                className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                  isWide ? 'lg:col-span-5' : ''
                }`}
              >
                <div>
                  {/* Unboxed clean metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5D65]">
                    <span className="font-medium text-[#1D4ED8]">{categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.client}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{duration}</span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-[#121316] sm:text-2xl [text-wrap:balance]">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#5A5D65]">
                    {summary}
                  </p>
                </div>

                <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#E5E5E0] pt-5">
                  <div>
                    <p className="font-mono text-2xl font-semibold text-[#121316] tabular-nums">
                      {project.impactMetric}
                    </p>
                    <p className="text-xs text-[#5A5D65]">{impactLabel}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E5E5E0] bg-[#F9F8F6] px-4 py-2 text-xs font-semibold text-[#121316] transition-colors duration-150 hover:border-[#121316] hover:bg-[#121316] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <span>{lang === 'uz' ? 'Batafsil' : 'Case Study'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
