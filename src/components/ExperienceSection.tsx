import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { EXPERIENCE_DATA, CERTIFICATIONS_DATA, HERO_DATA } from '../data/portfolioData';
import { ExternalLink } from 'lucide-react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

<<<<<<< HEAD
  return (
    <section id="pengalaman" className="border-b-2 border-black px-6 py-8 sm:px-10 sm:py-10 bg-white">
      {/* Section Header */}
      <div
        ref={headerRef}
        className="animate-on-scroll anim-fade-left flex items-center pb-2 border-b-2 border-black mb-6"
      >
        <span className="bg-black text-white px-2 py-0.5 font-mono text-xs sm:text-sm font-bold mr-2.5">
          05
        </span>
        <h2 className="font-mono font-bold text-base sm:text-lg tracking-wider uppercase text-black">
            PENGALAMAN
        </h2>
      </div>

      {/* Experience Cards Stack */}
      <div ref={listRef} className="space-y-6">
        {EXPERIENCE_DATA.map((exp, index) => {
          let badgeClass = '';
          if (exp.periodStyle === 'highlight') {
            badgeClass = 'bg-[#ffff00] text-black border border-black';
          } else if (exp.periodStyle === 'dark') {
            badgeClass = 'bg-black text-white';
          } else {
            badgeClass = 'bg-white text-black border border-black';
=======
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          if (context.conditions?.reduceMotion || !timelineWrapRef.current || !progressLineRef.current) {
            return;
>>>>>>> v2
          }

          gsap.fromTo(
            progressLineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: timelineWrapRef.current,
                start: 'top 72%',
                end: 'bottom 68%',
                scrub: 0.4,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: timelineWrapRef }
  );

  return (
    <>
      {/* 05: Pengalaman Proyek (distinct dark card-tinted section with scroll timeline) */}
      <section
        id="pengalaman"
        className="bg-card/45 text-foreground border-b border-border py-16 sm:py-24"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="gsap-reveal pb-6 mb-8 relative">
            <span className="inline-flex items-center rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#62ecb5] mb-4">
              05 &middot; Pengalaman Proyek
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.12] text-foreground">
              Rekam jejak pengembangan
            </h2>
            <div
              className="gsap-rule-draw absolute bottom-0 left-0 right-0 h-px bg-border"
              aria-hidden="true"
            />
          </div>

          {/* Scroll-driven vertical timeline track + chapters */}
          <div ref={timelineWrapRef} className="relative pl-6 sm:pl-8">
            {/* Background track */}
            <div
              className="absolute top-4 bottom-4 left-1.5 sm:left-2 w-px bg-border"
              aria-hidden="true"
            />
            {/* Animated scroll progress line */}
            <div
              ref={progressLineRef}
              className="absolute top-4 bottom-4 left-1.5 sm:left-2 w-0.5 origin-top bg-gradient-to-b from-[#62ecb5] via-[#1395a1] to-[#1537b3] will-change-transform"
              aria-hidden="true"
            />

            <div className="divide-y divide-border">
              {EXPERIENCE_DATA.map((exp, index) => (
                <article
                  key={index}
                  className="gsap-reveal relative py-9 first:pt-2 rounded-xl px-4 -mx-2 transition-colors duration-200 hover:bg-card/80"
                >
                  {/* Timeline node marker */}
                  <span
                    className={`absolute -left-[22px] sm:-left-[28px] top-10 first:top-3 h-2.5 w-2.5 rounded-full border-2 border-background ${
                      exp.periodStyle === 'highlight' ? 'bg-[#62ecb5]' : 'bg-primary'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-medium tracking-wide ${
                        exp.periodStyle === 'highlight'
                          ? 'text-[#62ecb5]'
                          : 'text-muted-foreground'
                      }`}
                    >
                      {exp.period}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-foreground/80">
                      {exp.company}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-bold tracking-[-0.015em] leading-snug text-foreground">
                    {exp.role}
                  </h3>

                  <p className="mt-3 max-w-[64ch] text-sm sm:text-base leading-[1.75] text-muted-foreground">
                    {exp.description}
                  </p>

                  {exp.bullets && exp.bullets.length > 0 && (
                    <ul className="mt-5 max-w-[64ch] space-y-2.5 text-sm leading-[1.7] text-muted-foreground">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-3">
                          <span
                            className="mt-2.5 h-1.5 w-1.5 rounded-full bg-primary/70 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06: Sertifikasi Resmi (dedicated dark background section) */}
      <section id="sertifikasi" className="bg-background text-foreground py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="gsap-reveal pb-6 mb-10 relative">
            <span className="inline-flex items-center rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#62ecb5] mb-4">
              06 &middot; Sertifikasi Resmi
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-foreground">
              Sertifikat kompetensi &amp; kemahiran
            </h2>
            <div
              className="gsap-rule-draw absolute bottom-0 left-0 right-0 h-px bg-border"
              aria-hidden="true"
            />
          </div>

          <div
            className={`grid grid-cols-1 gap-5 ${
              CERTIFICATIONS_DATA.length > 1 ? 'md:grid-cols-2' : ''
            }`}
          >
            {CERTIFICATIONS_DATA.map((cert, cIdx) => (
              <article
                key={cIdx}
                className="gsap-stagger-item flex flex-col justify-between rounded-xl border border-border bg-card text-card-foreground p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:border-primary/50 shadow-[var(--shadow-sm)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold text-[#62ecb5]">
                      {cert.issuer}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {cert.period}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold leading-snug text-foreground">
                    {cert.title}
                  </h3>

                  {cert.score && (
                    <span className="mt-3 inline-block rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-xs font-medium text-secondary-foreground">
                      {cert.score}
                    </span>
                  )}

                  <p className="mt-4 max-w-[60ch] text-sm leading-[1.7] text-muted-foreground">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-5">
                  <a
                    id={`btn-sertifikat-card-${cIdx}`}
                    href={HERO_DATA.cvDriveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2 text-xs sm:text-sm font-semibold text-secondary-foreground hover:bg-foreground hover:text-background transition-colors no-underline"
                  >
                    <span>Lihat Berkas Sertifikat</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
