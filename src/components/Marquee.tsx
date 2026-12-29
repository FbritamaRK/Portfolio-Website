import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const ROWS = [
  ['React', 'TypeScript', 'WCAG 2.2 AA', 'WAI-ARIA', 'Figma', 'NVDA'],
  ['Kotlin', 'Android MVVM', 'Unity', 'C#', 'Design Science Research', 'Git'],
];

/* Dua baris teks besar yang bergerak berlawanan mengikuti scroll */
export const Marquee: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.mq-row').forEach((row, i) => {
          gsap.fromTo(row, { xPercent: i ? -30 : 0 }, {
            xPercent: i ? 0 : -30,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="overflow-hidden bg-[#ffc933] py-6 text-[#0b1230]" aria-hidden="true">
      {ROWS.map((row, i) => (
        <div key={i} className="mq-row flex w-max gap-8 whitespace-nowrap font-display text-3xl sm:text-5xl font-extrabold">
          {[...row, ...row, ...row].map((t, j) => (
            <span key={j}>{t} ✦</span>
          ))}
        </div>
      ))}
    </div>
  );
};
