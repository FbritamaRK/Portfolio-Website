import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ABOUT_DATA } from '../data/portfolioData';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const ipkRef = useRef<HTMLSpanElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          if (context.conditions?.reduceMotion) return;

          if (ipkRef.current) {
            const ipkObj = { val: 0 };
            gsap.to(ipkObj, {
              val: 3.7,
              duration: 1.1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: ipkRef.current,
                start: 'top 88%',
                once: true,
              },
              onUpdate: () => {
                if (ipkRef.current) {
                  ipkRef.current.textContent = ipkObj.val.toFixed(2);
                }
              },
            });
          }

          if (scoreRef.current) {
            const scoreObj = { val: 60 };
            gsap.to(scoreObj, {
              val: 95,
              duration: 1.1,
              ease: 'power2.out',
              snap: { val: 1 },
              scrollTrigger: {
                trigger: scoreRef.current,
                start: 'top 88%',
                once: true,
              },
              onUpdate: () => {
                if (scoreRef.current) {
                  scoreRef.current.textContent = String(Math.round(scoreObj.val));
                }
              },
            });
          }
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="tentang"
      ref={sectionRef}
      className="bg-background text-foreground border-b border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="gsap-reveal pb-6 relative">
          <span className="inline-flex items-center rounded-md border border-border bg-accent px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-accent-foreground mb-4">
            01 &middot; Tentang Saya
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.12] text-foreground">
            Membangun web yang fungsional dan aksesibel
          </h2>
          <div
            className="gsap-rule-draw absolute bottom-0 left-0 right-0 h-px bg-border"
            aria-hidden="true"
          />
        </div>

        <div className="gsap-reveal mt-8 max-w-[64ch] space-y-5 text-base sm:text-[17px] leading-[1.75] text-muted-foreground">
          {ABOUT_DATA.paragraphs.map((para, index) => (
            <p key={index}>{para}</p>
          ))}
        </div>

        {/* 3-Column Metrics Strip */}
        <dl className="mt-12 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-3">
          <div className="gsap-stagger-item rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 shadow-[var(--shadow-2xs)]">
            <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Akademik UII
            </dt>
            <dd className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground">
              IPK <span ref={ipkRef}>3.70</span> Cum Laude
            </dd>
            <dd className="mt-1.5 text-sm leading-[1.65] text-muted-foreground">
              S1 Informatika dengan riset Design Science Research.
            </dd>
          </div>
          <div className="gsap-stagger-item rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 shadow-[var(--shadow-2xs)]">
            <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Audit WCAG 2.2 AA
            </dt>
            <dd className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground">
              Skor 60 &rarr; <span ref={scoreRef}>95</span>
            </dd>
            <dd className="mt-1.5 text-sm leading-[1.65] text-muted-foreground">
              Memperbaiki 40+ isu aksesibilitas dengan WAVE &amp; NVDA.
            </dd>
          </div>
          <div className="gsap-stagger-item rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 shadow-[var(--shadow-2xs)]">
            <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Kolaborasi Tim
            </dt>
            <dd className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground">
              Web, Mobile &amp; Game
            </dd>
            <dd className="mt-1.5 text-sm leading-[1.65] text-muted-foreground">
              React/TypeScript, Android Kotlin MVVM, dan Unity C#.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
};
