import {COMPETENCIES, DESIGN_PROCESS} from '../data/portfolioData';
import {DesignerProfile, Language} from '../types/portfolio';

interface AboutProcessSectionProps {
  profile: DesignerProfile;
  lang: Language;
  onOpenEditor: () => void;
}

export function AboutProcessSection({
  profile,
  lang,
  onOpenEditor,
}: AboutProcessSectionProps) {
  const aboutExtended =
    lang === 'uz' ? profile.aboutExtendedUz : profile.aboutExtendedEn;

  return (
    <section
      id="haqimda"
      className="border-t border-[#E5E5E0] bg-white py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: About & Competencies */}
        <div className="lg:col-span-6">
          <p className="text-xs font-medium text-[#1D4ED8]">
            {lang === 'uz' ? 'Dizayner haqida' : 'About the Designer'}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#121316] sm:text-4xl [text-wrap:balance]">
            {lang === 'uz'
              ? 'Estetika va qulaylik o‘rtasidagi muvozanat'
              : 'Designing clarity into every digital touchpoint'}
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#5A5D65]">
            {aboutExtended}
          </p>

          <div className="mt-4">
            <button
              type="button"
              onClick={onOpenEditor}
              className="text-xs font-semibold text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded"
            >
              {lang === 'uz'
                ? 'Shaxsiy ma’lumotlarni tahrirlash'
                : 'Update profile details'}
            </button>
          </div>

          <div className="mt-10 border-t border-[#E5E5E0]">
            {COMPETENCIES.map((item) => (
              <div
                key={item.areaEn}
                className="flex flex-col justify-between gap-2 border-b border-[#E5E5E0] py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-semibold text-[#121316]">
                    {lang === 'uz' ? item.areaUz : item.areaEn}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5A5D65]">{item.tools}</p>
                </div>
                <span className="font-mono text-xs font-medium text-[#121316] tabular-nums shrink-0">
                  {item.experience}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Editorial Design Process */}
        <div id="jarayon" className="lg:col-span-6">
          <p className="text-xs font-medium text-[#1D4ED8]">
            {lang === 'uz' ? 'Ish jarayoni' : 'Design Process'}
          </p>
          <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#121316] sm:text-3xl [text-wrap:balance]">
            {lang === 'uz'
              ? 'To‘rt bosqichli tizimli yondashuv'
              : 'A disciplined four-stage product workflow'}
          </h3>

          <div className="mt-8 divide-y divide-[#E5E5E0] border-y border-[#E5E5E0]">
            {DESIGN_PROCESS.map((step) => (
              <div key={step.number} className="py-6">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-sm font-semibold text-[#1D4ED8] tabular-nums shrink-0">
                    {step.number}
                  </span>
                  <div>
                    <h4 className="text-base font-semibold text-[#121316]">
                      {lang === 'uz' ? step.titleUz : step.titleEn}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#5A5D65]">
                      {lang === 'uz' ? step.descriptionUz : step.descriptionEn}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
