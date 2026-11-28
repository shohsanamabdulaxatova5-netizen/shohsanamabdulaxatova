import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {Language} from '../types/portfolio';

interface HeaderProps {
  brandMark: string;
  lang: Language;
}

export function Header({brandMark, lang}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems =
    lang === 'uz'
      ? [
          {href: '#ishlar', label: 'Ishlar'},
          {href: '#haqimda', label: 'Haqimda'},
          {href: '#jarayon', label: 'Jarayon'},
          {href: '#footer-hub', label: 'Aloqa'},
        ]
      : [
          {href: '#ishlar', label: 'Work'},
          {href: '#haqimda', label: 'About'},
          {href: '#jarayon', label: 'Process'},
          {href: '#footer-hub', label: 'Contact'},
        ];

  const ctaLabel = lang === 'uz' ? 'Loyiha boshlash' : 'Start a Project';

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E5E0] bg-[#F9F8F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-[#121316] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded"
        >
          {brandMark}
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5A5D65]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#121316] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#footer-hub"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#121316] px-4 py-2 text-xs font-semibold text-[#F9F8F6] transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
          >
            {ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E5E0] bg-white text-[#121316] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E5E5E0] bg-[#F9F8F6] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-sm font-medium text-[#121316] hover:text-[#1D4ED8]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#footer-hub"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#121316] px-4 py-2.5 text-sm font-semibold text-[#F9F8F6]"
            >
              {ctaLabel}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
