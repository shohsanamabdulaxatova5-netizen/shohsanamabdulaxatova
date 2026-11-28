import {ArrowDownRight, Camera, Pencil, User} from 'lucide-react';
import {useState} from 'react';
import {KEY_METRICS} from '../data/portfolioData';
import {DesignerProfile, Language} from '../types/portfolio';

interface HeroSectionProps {
  profile: DesignerProfile;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenEditor: () => void;
}

export function HeroSection({
  profile,
  lang,
  onChangeLang,
  onOpenEditor,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  const role = lang === 'uz' ? profile.roleUz : profile.roleEn;
  const city = lang === 'uz' ? profile.cityUz : profile.cityEn;
  const headline = lang === 'uz' ? profile.headlineUz : profile.headlineEn;
  const bio = lang === 'uz' ? profile.bioUz : profile.bioEn;

  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-10 pb-14 sm:px-8 lg:pt-14 lg:pb-20">
      {/* Utility toolbar below header: language switcher & quick profile edit */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E0] pb-4">
        <p className="text-xs font-medium text-[#5A5D65]">
          {role} <span aria-hidden="true">·</span> {city}
        </p>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#E5E5E0] bg-white px-3.5 py-2 text-xs font-medium text-[#121316] transition-colors duration-150 hover:border-[#121316] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <Pencil className="h-3.5 w-3.5 text-[#1D4ED8]" />
            <span>{lang === 'uz' ? 'Rasm va profilni tahrirlash' : 'Edit Photo & Bio'}</span>
          </button>

          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center rounded-lg border border-[#E5E5E0] bg-white p-1"
          >
            <button
              type="button"
              onClick={() => onChangeLang('uz')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                lang === 'uz'
                  ? 'bg-[#121316] text-[#F9F8F6]'
                  : 'text-[#5A5D65] hover:text-[#121316]'
              }`}
            >
              UZ
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-[#121316] text-[#F9F8F6]'
                  : 'text-[#5A5D65] hover:text-[#121316]'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {/* 2-Column Hero Split with balanced height */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        {/* Left: Typographic Anchor */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="mb-4 font-serif text-lg italic text-[#1D4ED8] sm:text-xl">
              {profile.fullName}
            </p>
            <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-[#121316] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] [text-wrap:balance]">
              {headline}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5A5D65] sm:text-lg">
              {bio}
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#footer-hub"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E40AF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
            >
              <span>{lang === 'uz' ? 'Konsultatsiya belgilash' : 'Book a Consultation'}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#ishlar"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#E5E5E0] bg-white px-5 py-3 text-sm font-semibold text-[#121316] transition-colors duration-150 hover:border-[#121316] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              {lang === 'uz' ? 'Tanlangan loyihalar' : 'Selected Case Studies'}
            </a>
          </div>
        </div>

        {/* Right: Portrait Image Frame */}
        <div className="lg:col-span-5">
          <div className="group relative h-full min-h-[360px] overflow-hidden rounded-2xl border border-[#E5E5E0] bg-white lg:min-h-[440px]">
            {!imgError && profile.portraitUrl ? (
              <img
                src={profile.portraitUrl}
                alt={`${profile.fullName} — ${role}`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02] lg:h-full"
              />
            ) : (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center bg-gradient-to-br from-[#F1F0EC] to-[#E4E3DD] p-8 text-center">
                <User className="mb-3 h-12 w-12 text-[#5A5D65]" />
                <p className="font-serif text-lg font-medium text-[#121316]">
                  {profile.fullName}
                </p>
                <p className="mt-1 text-xs text-[#5A5D65]">{role}</p>
              </div>
            )}

            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-white">{profile.fullName}</p>
                  <p className="text-xs text-white/85">
                    {role} <span aria-hidden="true">·</span> {city}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenEditor}
                  className="pointer-events-auto inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#121316] transition-colors hover:bg-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  <Camera className="h-3.5 w-3.5 text-[#1D4ED8]" />
                  <span>{lang === 'uz' ? 'Rasm yuklash' : 'Upload Photo'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column KPI Row below Hero Split */}
      <div className="mt-12 grid grid-cols-2 border-y border-[#E5E5E0] bg-white sm:grid-cols-4">
        {KEY_METRICS.map((metric, idx) => (
          <div
            key={metric.value}
            className={`px-5 py-6 sm:px-6 ${
              idx < KEY_METRICS.length - 1 ? 'border-b sm:border-b-0 sm:border-r border-[#E5E5E0]' : ''
            } ${idx === 0 || idx === 2 ? 'border-r border-[#E5E5E0] sm:border-r' : ''}`}
          >
            <p className="font-mono text-2xl font-semibold tracking-tight text-[#121316] tabular-nums sm:text-3xl">
              {metric.value}
            </p>
            <p className="mt-1.5 text-xs text-[#5A5D65] sm:text-sm">
              {lang === 'uz' ? metric.labelUz : metric.labelEn}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
