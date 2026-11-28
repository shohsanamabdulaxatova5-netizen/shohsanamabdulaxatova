import {RotateCcw, Upload, X} from 'lucide-react';
import {ChangeEvent, FormEvent, useEffect, useState} from 'react';
import {DEFAULT_PROFILE} from '../data/portfolioData';
import {DesignerProfile, Language} from '../types/portfolio';

interface ProfileEditorModalProps {
  isOpen: boolean;
  profile: DesignerProfile;
  lang: Language;
  onClose: () => void;
  onSave: (nextProfile: DesignerProfile) => void;
  onReset: () => void;
}

export function ProfileEditorModal({
  isOpen,
  profile,
  lang,
  onClose,
  onSave,
  onReset,
}: ProfileEditorModalProps) {
  const [draft, setDraft] = useState<DesignerProfile>(profile);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setDraft(profile);
      setUploadError(null);
    }
  }, [isOpen, profile]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setUploadError(
        lang === 'uz'
          ? 'Rasm hajmi 4 MB dan oshmasligi kerak.'
          : 'Image size must be under 4 MB.'
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({...prev, portraitUrl: reader.result as string}));
        setUploadError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-editor-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E5E5E0] bg-[#F9F8F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E5E5E0] bg-[#F9F8F6]/95 px-6 py-4">
          <h3
            id="profile-editor-title"
            className="font-serif text-lg font-semibold text-[#121316]"
          >
            {lang === 'uz' ? 'Profil va rasmni tahrirlash' : 'Edit Profile & Photo'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile editor"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E5E0] bg-white text-[#121316] hover:border-[#121316]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {/* Portrait upload */}
          <div className="flex flex-col gap-4 rounded-xl border border-[#E5E5E0] bg-white p-4 sm:flex-row sm:items-center">
            <img
              src={draft.portraitUrl || DEFAULT_PROFILE.portraitUrl}
              alt={draft.fullName}
              referrerPolicy="no-referrer"
              className="h-20 w-20 rounded-xl object-cover object-top border border-[#E5E5E0]"
            />
            <div className="flex-1">
              <p className="text-sm font-semibold text-[#121316]">
                {lang === 'uz' ? 'O‘z rasmingizni yuklang' : 'Upload your portrait'}
              </p>
              <p className="mt-0.5 text-xs text-[#5A5D65]">
                {lang === 'uz'
                  ? 'JPG, PNG yoki WebP (maks. 4 MB). Brauzerda saqlanadi.'
                  : 'JPG, PNG, or WebP (max 4 MB). Saved locally in your browser.'}
              </p>
              <label className="mt-3 inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-[#E5E5E0] bg-[#F9F8F6] px-3.5 py-2 text-xs font-semibold text-[#121316] hover:border-[#121316]">
                <Upload className="h-3.5 w-3.5 text-[#1D4ED8]" />
                <span>{lang === 'uz' ? 'Fayl tanlash' : 'Choose Image'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="sr-only"
                />
              </label>
              {uploadError && (
                <p className="mt-2 text-xs font-medium text-red-700">{uploadError}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#121316]">
                {lang === 'uz' ? 'To‘liq ism' : 'Full Name'}
              </label>
              <input
                type="text"
                required
                value={draft.fullName}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    fullName: e.target.value,
                    brandMark: `${e.target.value.split(' ')[0] || 'Design'}.`,
                  }))
                }
                className="mt-1.5 w-full rounded-lg border border-[#E5E5E0] bg-white px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#121316]">
                {lang === 'uz' ? 'Gmail manzili' : 'Gmail Address'}
              </label>
              <input
                type="email"
                required
                value={draft.email}
                onChange={(e) =>
                  setDraft((prev) => ({...prev, email: e.target.value}))
                }
                className="mt-1.5 w-full rounded-lg border border-[#E5E5E0] bg-white px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#121316]">
              {lang === 'uz' ? 'Sarlavha (Hero matni)' : 'Hero Headline'}
            </label>
            <input
              type="text"
              required
              value={lang === 'uz' ? draft.headlineUz : draft.headlineEn}
              onChange={(e) =>
                setDraft((prev) =>
                  lang === 'uz'
                    ? {...prev, headlineUz: e.target.value}
                    : {...prev, headlineEn: e.target.value}
                )
              }
              className="mt-1.5 w-full rounded-lg border border-[#E5E5E0] bg-white px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#121316]">
              {lang === 'uz' ? 'Qisqa tanishtiruv' : 'Short Bio'}
            </label>
            <textarea
              rows={3}
              required
              value={lang === 'uz' ? draft.bioUz : draft.bioEn}
              onChange={(e) =>
                setDraft((prev) =>
                  lang === 'uz'
                    ? {...prev, bioUz: e.target.value}
                    : {...prev, bioEn: e.target.value}
                )
              }
              className="mt-1.5 w-full rounded-lg border border-[#E5E5E0] bg-white px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#121316]">
              {lang === 'uz' ? 'Batafsil ma’lumot (Haqimda bo‘limi)' : 'Extended About'}
            </label>
            <textarea
              rows={3}
              required
              value={lang === 'uz' ? draft.aboutExtendedUz : draft.aboutExtendedEn}
              onChange={(e) =>
                setDraft((prev) =>
                  lang === 'uz'
                    ? {...prev, aboutExtendedUz: e.target.value}
                    : {...prev, aboutExtendedEn: e.target.value}
                )
              }
              className="mt-1.5 w-full rounded-lg border border-[#E5E5E0] bg-white px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#121316]">
              {lang === 'uz' ? 'Studiyaning manzili' : 'Studio Address'}
            </label>
            <input
              type="text"
              required
              value={lang === 'uz' ? draft.studioAddressUz : draft.studioAddressEn}
              onChange={(e) =>
                setDraft((prev) =>
                  lang === 'uz'
                    ? {...prev, studioAddressUz: e.target.value}
                    : {...prev, studioAddressEn: e.target.value}
                )
              }
              className="mt-1.5 w-full rounded-lg border border-[#E5E5E0] bg-white px-3.5 py-2.5 text-sm text-[#121316] focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5E0] pt-4">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E5E5E0] bg-white px-3.5 py-2 text-xs font-semibold text-[#5A5D65] hover:text-[#121316]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{lang === 'uz' ? 'Asliga qaytarish' : 'Reset Default'}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] rounded-lg border border-[#E5E5E0] bg-white px-4 py-2 text-xs font-semibold text-[#121316]"
              >
                {lang === 'uz' ? 'Bekor qilish' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="min-h-[40px] rounded-lg bg-[#1D4ED8] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
              >
                {lang === 'uz' ? 'Saqlash' : 'Save Changes'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
