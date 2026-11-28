import {useEffect, useState} from 'react';
import {AboutProcessSection} from './components/AboutProcessSection';
import {FooterHub} from './components/FooterHub';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ProfileEditorModal} from './components/ProfileEditorModal';
import {ProjectModal} from './components/ProjectModal';
import {ProjectsSection} from './components/ProjectsSection';
import {DEFAULT_PROFILE} from './data/portfolioData';
import {DesignerProfile, Language, ProjectCaseStudy} from './types/portfolio';

const PROFILE_STORAGE_KEY = 'shohsanam_portfolio_profile_v1';

export default function App() {
  const [lang, setLang] = useState<Language>('uz');
  const [profile, setProfile] = useState<DesignerProfile>(() => {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) {
        return {...DEFAULT_PROFILE, ...JSON.parse(saved)};
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_PROFILE;
  });
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const handleSaveProfile = (nextProfile: DesignerProfile) => {
    setProfile(nextProfile);
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextProfile));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    try {
      localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#121316]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header brandMark={profile.brandMark} lang={lang} />

      <main>
        <HeroSection
          profile={profile}
          lang={lang}
          onChangeLang={setLang}
          onOpenEditor={() => setEditorOpen(true)}
        />

        <ProjectsSection
          lang={lang}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <AboutProcessSection
          profile={profile}
          lang={lang}
          onOpenEditor={() => setEditorOpen(true)}
        />
      </main>

      <FooterHub profile={profile} lang={lang} />

      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />

      <ProfileEditorModal
        isOpen={editorOpen}
        profile={profile}
        lang={lang}
        onClose={() => setEditorOpen(false)}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
      />
    </div>
  );
}
