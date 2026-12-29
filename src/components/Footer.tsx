import React from 'react';
import { HERO_DATA } from '../data/portfolioData';

interface FooterProps {
  onBackToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBackToTop }) => {
  return (
    <footer className="dark horizon-footer-glow text-foreground print:hidden">
      <div className="mx-auto max-w-5xl px-4 pt-14 pb-10 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row border-t border-foreground/15 pt-8">
          <p className="text-xs sm:text-sm font-medium text-foreground text-center sm:text-left">
            &copy; 2026 {HERO_DATA.name}. Hak cipta dilindungi.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={HERO_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-xs sm:text-sm font-medium text-foreground hover:underline underline-offset-4"
            >
              GitHub
            </a>
            <a
              href={HERO_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-xs sm:text-sm font-medium text-foreground hover:underline underline-offset-4"
            >
              LinkedIn
            </a>
            <button
              id="btn-back-to-top"
              type="button"
              onClick={onBackToTop}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-foreground px-4 py-2 text-xs sm:text-sm font-semibold text-background hover:opacity-90 transition-opacity"
            >
              Kembali ke Atas
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
