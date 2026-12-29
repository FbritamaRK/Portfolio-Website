import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SKILLS_DATA } from '../data/portfolioData';

const SKILL_DESCRIPTIONS: Record<string, string> = {
  'AKSESIBILITAS WEB':
    'Mengaudit dan merancang antarmuka sesuai standar WCAG 2.2 Level AA menggunakan HTML semantik, WAI-ARIA, pengujian pembaca layar NVDA, dan uji kegunaan.',
  'WEB & DESAIN':
    'Membangun antarmuka web responsif dengan React, TypeScript, dan JavaScript modern, diawali perancangan wireframe serta prototipe di Figma.',
  'MOBILE & GAME DEV':
    'Mengembangkan aplikasi Android berbasis Kotlin (MVVM & Clean Architecture) serta game strategi taktis berbasis Unity Engine dan C#.',
  'BAHASA & RISET':
    'Menerapkan metodologi Design Science Research dan Human-Centered Design, didukung komunikasi teknis dalam Bahasa Indonesia dan Inggris (CEPT 559).',
};

function toTitleCaseLabel(text: string): string {
  return text
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bUi\/Ux\b/g, 'UI/UX')
    .replace(/\bDev\b/g, 'Dev');
}

export const SkillsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const activeCol = SKILLS_DATA[activeIndex];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          if (context.conditions?.reduceMotion || !panelRef.current) return;
          gsap.fromTo(
            panelRef.current,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' }
          );
          gsap.fromTo(
            '.skill-list-item',
            { x: -10, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.28,
              stagger: 0.045,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            }
          );
        }
      );
      return () => mm.revert();
    },
    { scope: panelRef, dependencies: [activeIndex] }
  );

  return (
    <section
      id="keahlian"
      className="bg-card text-card-foreground border-b border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="gsap-reveal pb-6 relative">
          <span className="inline-flex items-center rounded-md border border-border bg-accent px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-accent-foreground mb-4">
            02 &middot; Keahlian &amp; Pendekatan
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.12] text-foreground">
            Bagaimana saya bekerja
          </h2>
          <div
            className="gsap-rule-draw absolute bottom-0 left-0 right-0 h-px bg-border"
            aria-hidden="true"
          />
        </div>

        <div className="gsap-reveal mt-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Left: Interactive Pillar Selector */}
          <div
            role="tablist"
            aria-label="Kategori keahlian"
            aria-orientation="vertical"
            className="md:col-span-6 divide-y divide-border border-t border-b border-border"
          >
            {SKILLS_DATA.map((col, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={col.title}
                  id={`skill-tab-${idx}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`skill-panel-${idx}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full py-5 px-3.5 -mx-3.5 rounded-lg text-left transition-all ${
                    isActive
                      ? 'text-foreground bg-background shadow-[var(--shadow-2xs)]'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-base sm:text-lg font-semibold tracking-tight">
                      {toTitleCaseLabel(col.title)}
                    </span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-transform duration-200 ${
                        isActive ? 'bg-primary scale-110' : 'bg-border scale-100'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  {isActive && (
                    <p className="mt-2.5 text-sm leading-[1.7] text-muted-foreground">
                      {SKILL_DESCRIPTIONS[col.title] ?? ''}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Active Skill Detail Panel */}
          <div className="md:col-span-6">
            <div
              ref={panelRef}
              id={`skill-panel-${activeIndex}`}
              role="tabpanel"
              aria-labelledby={`skill-tab-${activeIndex}`}
              className="rounded-2xl border border-border bg-background text-foreground p-6 sm:p-7 shadow-[var(--shadow-sm)]"
            >
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent-foreground">
                0{activeIndex + 1} / Kompetensi Inti
              </p>
              <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-foreground">
                {toTitleCaseLabel(activeCol.title)}
              </h3>
              <ul className="mt-5 space-y-2.5">
                {activeCol.skills.map((skill, sIdx) => (
                  <li
                    key={sIdx}
                    className="skill-list-item flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-all duration-150 hover:translate-x-1 hover:border-primary/50"
                  >
                    <span>{skill}</span>
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
