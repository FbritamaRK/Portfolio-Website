import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  activeSection?: string;
}

const NAV_ITEMS = [
  { label: 'Tentang', target: 'tentang' },
  { label: 'Keahlian', target: 'keahlian' },
  { label: 'Proyek', target: 'proyek' },
  { label: 'Pengalaman', target: 'pengalaman' },
  { label: 'Sertifikasi', target: 'sertifikasi' },
];

export const Header: React.FC<HeaderProps> = ({ onNavigate, activeSection = 'hero' }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const clear = atTop && !mobileMenuOpen;

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    onNavigate(target);
    setMobileMenuOpen(false);
  };

  return (
    <header className={`sticky top-2 z-40 mx-auto w-[calc(100%-1rem)] max-w-5xl rounded-3xl border text-foreground transition-[background-color,border-color,box-shadow] duration-300 print:hidden ${
      clear ? 'dark nav-top border-transparent bg-transparent' : 'border-border bg-white/95 shadow-lg'
    }`}>
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        {/* Left: Compact Navigation Cluster */}
        <div className="flex items-center gap-6">
          <a
            id="nav-logo"
            href="#hero"
            onClick={(e) => handleLinkClick(e, 'hero')}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold tracking-tight text-foreground no-underline hover:text-[#1f1f1f] transition-colors"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[#1f1f1f]" aria-hidden="true" />
            <span>Febritama</span>
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi Utama">
            {NAV_ITEMS.map((item) => {
              const isCurrent =
                activeSection === item.target ||
                (item.target === 'pengalaman' && activeSection === 'pendidikan');
              return (
                <a
                  key={item.target}
                  id={`nav-link-${item.target}`}
                  href={`#${item.target}`}
                  aria-current={isCurrent ? 'location' : undefined}
                  onClick={(e) => handleLinkClick(e, item.target)}
                  className={`inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-sm font-medium transition-colors no-underline ${
                    isCurrent
                      ? 'bg-secondary text-[#1f1f1f]'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right: Quick Links & Primary Action */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={HERO_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors no-underline"
          >
            GitHub
          </a>
          <a
            href={HERO_DATA.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-full px-3 py-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors no-underline"
          >
            LinkedIn
          </a>
          <a
            id="nav-link-kontak"
            href="#kontak"
            aria-current={activeSection === 'kontak' ? 'location' : undefined}
            onClick={(e) => handleLinkClick(e, 'kontak')}
            className="inline-flex min-h-[44px] items-center rounded-full bg-foreground px-4 py-2 text-xs font-semibold text-background hover:bg-[#1f1f1f] hover:text-white active:scale-[0.98] transition-all no-underline"
          >
            Hubungi Saya
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          id="mobile-menu-toggle"
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
          aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border text-foreground hover:bg-secondary transition-colors"
        >
          {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {/* Scroll Progress Track */}
      <div className="mx-6 h-[3px] bg-border/40 overflow-hidden" aria-hidden="true">
        <div className="scroll-progress-bar h-full w-full origin-left bg-gradient-to-r from-[#1537b3] via-[#1395a1] to-[#62ecb5] scale-x-0 will-change-transform" />
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigasi Mobile"
          className="md:hidden border-t border-border bg-background px-4 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.target}
              href={`#${item.target}`}
              onClick={(e) => handleLinkClick(e, item.target)}
              className={`flex min-h-[44px] items-center rounded-full px-3 py-2 text-sm font-medium transition-colors no-underline ${
                activeSection === item.target
                  ? 'bg-secondary text-[#1f1f1f]'
                  : 'text-foreground/85 hover:bg-secondary hover:text-foreground'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#pendidikan"
            onClick={(e) => handleLinkClick(e, 'pendidikan')}
            className={`flex min-h-[44px] items-center rounded-full px-3 py-2 text-sm font-medium transition-colors no-underline ${
              activeSection === 'pendidikan'
                ? 'bg-secondary text-[#1f1f1f]'
                : 'text-foreground/85 hover:bg-secondary hover:text-foreground'
            }`}
          >
            Pendidikan
          </a>
          <a
            href="#kontak"
            onClick={(e) => handleLinkClick(e, 'kontak')}
            className="mt-1 flex min-h-[44px] items-center justify-center rounded-full bg-foreground px-4 py-2.5 text-sm font-semibold text-background hover:bg-[#1f1f1f] hover:text-white transition-colors no-underline"
          >
            Hubungi Saya
          </a>
        </nav>
      )}
    </header>
  );
};
