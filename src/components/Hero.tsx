import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { Magnet } from './fx';
import { HERO_DATA } from '../data/portfolioData';
import { HeroStage } from './HeroStage';

gsap.registerPlugin(useGSAP, SplitText);

interface HeroProps {
  onContactClick: () => void;
  onDownloadCvClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onContactClick, onDownloadCvClick }) => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        SplitText.create('.hero-title', {
          type: 'words,chars', aria: 'auto', autoSplit: true,
          onSplit: (s) => gsap.from(s.chars, { yPercent: 60, autoAlpha: 0, stagger: 0.02, duration: 0.7, ease: 'back.out(1.6)' }),
        });
        gsap.from('.hero-in', { y: 24, autoAlpha: 0, delay: 0.4, stagger: 0.1 });
        gsap.from('.hero-panel', {
          scale: 0.5, autoAlpha: 0, rotation: () => gsap.utils.random(-25, 25),
          delay: 0.5, stagger: 0.15, duration: 0.9, ease: 'back.out(1.7)',
        });
        gsap.from('.code-line', { clipPath: 'inset(0 100% 0 0)', delay: 1.2, stagger: 0.35, duration: 0.5, ease: 'steps(20)' });
        gsap.fromTo('.cursor', { x: 90, y: 70 }, { x: 0, y: 0, delay: 1.4, duration: 1.4, ease: 'power3.inOut' });
        gsap.to('.hero-word', {
          xPercent: -18, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.5 },
        });
      });
      // Panel bergeser mengikuti kursor, tiap lapisan dengan kedalaman berbeda
      mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const layers = gsap.utils.toArray<HTMLElement>('[data-depth]', root.current).map((el) => ({
          d: Number(el.dataset.depth),
          x: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3.out' }),
          y: gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3.out' }),
        }));
        const move = (e: PointerEvent) => {
          const x = e.clientX / window.innerWidth - 0.5;
          const y = e.clientY / window.innerHeight - 0.5;
          layers.forEach((l) => { l.x(x * l.d); l.y(y * l.d); });
        };
        const el = root.current!;
        el.addEventListener('pointermove', move);
        return () => el.removeEventListener('pointermove', move);
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="hero" ref={root} className="relative -mt-20 overflow-hidden bg-gradient-to-b from-[#1d5590] to-[#2f72b5] px-4 pb-24 pt-32 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(black,transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-[640px] w-[640px] bg-[radial-gradient(closest-side,rgba(111,160,255,0.45),transparent)]" />
      <p aria-hidden="true" className="hero-word pointer-events-none absolute bottom-0 left-4 whitespace-nowrap font-display text-[16vw] leading-none text-white/10">
        Front-End &amp; UI/UX
      </p>

      <div className="relative mx-auto grid min-h-[calc(100svh-14rem)] max-w-6xl items-center gap-16 lg:grid-cols-2">
        <div>
          <p className="hero-in mb-5 inline-block rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-sm font-medium">
            Front-End Developer &amp; UI/UX Designer
          </p>
<<<<<<< HEAD

          {/* Name Title */}
          <h1 className="hero-anim hero-anim-d3 font-mono font-black text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wider text-black mb-3 uppercase leading-tight">
            {HERO_DATA.name}
          </h1>

          {/* Role & Specialization Badges */}
          <div className="hero-anim hero-anim-d3 flex flex-wrap gap-1.5 mb-6">
            <span className="bg-[#0026e6] text-white font-mono text-[12px] font-bold px-2.5 py-1 uppercase tracking-wide">
              {HERO_DATA.role}
            </span>
            {/* <span className="bg-[#dfff00] text-black font-mono text-[11px] font-bold px-2.5 py-1 border border-black uppercase tracking-wide">
              WCAG 2.2 LEVEL AA (SKOR 60 → 95)
            </span> */}
          </div>

          {/* Divider Bar */}
          <div className="hero-anim hero-anim-d3 border-b-2 border-black w-full mb-6" />

          {/* Bio Box */}
          <div className="hero-anim hero-anim-d4 border-2 border-black p-4 sm:p-5 mb-6 bg-white">
            <p className="font-mono text-xs sm:text-sm md:text-base leading-relaxed text-black">
              {HERO_DATA.bio}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="hero-anim hero-anim-d5 flex flex-wrap items-center gap-4">
            <button
              id="btn-hubungi-saya"
              onClick={onContactClick}
              className="bg-black text-white px-5 sm:px-6 py-3 font-mono font-bold text-xs sm:text-sm border-2 border-black hover:bg-neutral-800 transition tracking-wider cursor-pointer"
            >
              HUBUNGI SAYA
            </button>
            <button
              id="btn-unduh-cv"
              onClick={onDownloadCvClick}
              className="bg-white text-black px-5 sm:px-6 py-3 font-mono font-bold text-xs sm:text-sm border-2 border-black hover:bg-neutral-100 transition tracking-wider cursor-pointer"
            >
              LIHAT RINGKASAN CV
            </button>
            <a
              id="btn-sertifikat-drive"
              href={HERO_DATA.cvDriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black px-5 sm:px-6 py-3 font-mono font-bold text-xs sm:text-sm border-2 border-black hover:bg-neutral-100 transition tracking-wider cursor-pointer flex items-center gap-2 no-underline"
            >
              <ExternalLink size={15} />
              <span>UNDUH CV(ATS)</span>
            </a>
          </div>

          {/* ── Mobile-only 3D Decorative Illustration (placed below content on small screens) ── */}
          <div className="block md:hidden w-full max-w-[340px] sm:max-w-[380px] mx-auto mt-8 pt-6 border-t-2 border-black/20 hero-anim hero-anim-d6">
            <HeroIllustration3D isCompact={true} />
=======
          <h1 className="hero-title font-display text-[clamp(3rem,6vw,5.5rem)] leading-none">Merancang antarmuka yang inklusif.</h1>
          <p className="hero-in mt-6 max-w-[44ch] text-lg">
            Saya <strong className="box-decoration-clone rounded-md bg-[#ffc933] px-2 capitalize text-[#1f1f1f]">{HERO_DATA.name.toLowerCase()}</strong>, lulusan Informatika yang berfokus pada front-end, desain UI/UX, dan aksesibilitas web.
          </p>
          <div className="hero-in mt-8 flex flex-wrap gap-3">
            <Magnet><button type="button" onClick={onContactClick} className="min-h-[44px] rounded-full bg-[#1f1f1f] px-6 font-medium">Hubungi saya</button></Magnet>
            <Magnet><button type="button" onClick={onDownloadCvClick} className="min-h-[44px] rounded-full bg-white px-6 font-medium text-black">Lihat CV</button></Magnet>
>>>>>>> v2
          </div>
          <a href={HERO_DATA.cvDriveUrl} target="_blank" rel="noopener noreferrer" className="hero-in mt-4 inline-block text-sm underline underline-offset-4">Berkas sertifikat</a>
        </div>

        <HeroStage />
      </div>
    </section>
  );
};
