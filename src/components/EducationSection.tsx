import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { EDUCATION_DATA } from '../data/portfolioData';
import profileGraduationImg from '../assets/profile-graduation.jpg';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function formatHeadingCase(text: string): string {
  return text
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bS1\b/g, 'S1')
    .replace(/\bIpk\b/g, 'IPK');
}

export const EducationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const isDesktop = context.conditions?.isDesktop ?? false;
          const reduceMotion = context.conditions?.reduceMotion ?? false;
          if (reduceMotion || !isDesktop || !photoRef.current) return;

          gsap.fromTo(
            photoRef.current,
            { y: 24, rotation: 3 },
            {
              y: -24,
              rotation: -1.5,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="pendidikan"
      ref={sectionRef}
      className="bg-background text-foreground border-b border-border py-16 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="gsap-reveal pb-6 relative">
          <span className="inline-flex items-center rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#62ecb5] mb-4">
            04 &middot; Pendidikan
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.12] text-foreground">
            Perjalanan akademik
          </h2>
          <div
            className="gsap-rule-draw absolute bottom-0 left-0 right-0 h-px bg-border"
            aria-hidden="true"
          />
        </div>

        {/* Education Narrative Split */}
        <div className="gsap-reveal mt-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7 space-y-3">
            {EDUCATION_DATA.map((edu, index) => (
              <div key={index} id={`education-card-${index}`}>
                <p className="font-mono text-xs font-medium tracking-wide text-[#62ecb5]">
                  {edu.period}
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-[26px] font-bold tracking-tight leading-snug text-foreground">
                  {formatHeadingCase(edu.company)}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base font-medium text-foreground/90">
                  {formatHeadingCase(edu.role)}
                </p>
                <p className="mt-4 max-w-[58ch] text-sm sm:text-base leading-[1.75] text-muted-foreground">
                  {edu.description}
                </p>
                {edu.bullets && edu.bullets.length > 0 && (
                  <ul className="mt-5 space-y-3 text-sm leading-[1.7] text-muted-foreground">
                    {edu.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3">
                        <span
                          className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#62ecb5] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div
              ref={photoRef}
              className="group w-full max-w-[260px] overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-sm)] will-change-transform"
            >
              <img
                src={profileGraduationImg}
                alt="Wisuda S1 Informatika Universitas Islam Indonesia"
                width={683}
                height={1024}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
