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
<<<<<<< HEAD
    <section id="tentang" className="border-b-2 border-black px-6 py-8 sm:px-10 sm:py-10 bg-white">
      {/* Section Header */}
      <div
        ref={headerRef}
        className="animate-on-scroll anim-fade-left flex items-center pb-2 border-b-2 border-black mb-6"
      >
        <span className="bg-black text-white px-2 py-0.5 font-mono text-xs sm:text-sm font-bold mr-2.5">
          {ABOUT_DATA.sectionNumber}
        </span>
        <h2 className="font-mono font-bold text-base sm:text-lg tracking-wider uppercase text-black">
          {ABOUT_DATA.title}
        </h2>
      </div>

      {/* Main Content Box */}
      <div
        ref={contentRef}
        className="border-2 border-black p-5 sm:p-7 bg-white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">

          {/* ── Left Column: Pure Photo (Proportional & Clean) ── */}
          <div className="animate-on-scroll anim-fade-right lg:col-span-5 flex justify-center">
            <div
              className="w-full max-w-[290px] sm:max-w-[320px] border-2 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
              onClick={() => setIsPhotoModalOpen(true)}
              title="Klik untuk melihat foto ukuran penuh"
            >
              <img
                src={profileGraduationImg}
                alt="Foto Febritama Raka Qualita Akhsana"
                className="w-full h-auto block object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* ── Right Column: Bio Paragraphs & Highlights ── */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              {ABOUT_DATA.paragraphs.map((para, index) => (
                <p
                  key={index}
                  className="animate-on-scroll anim-fade-up font-mono text-xs sm:text-sm leading-relaxed text-black"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Highlight Quick Stats */}
            <div className="animate-on-scroll anim-fade-up pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t-2 border-black mt-2">
              <div className="border border-black p-3 bg-neutral-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="font-mono text-[10px] text-neutral-500 uppercase block font-bold">AKADEMIK</span>
                <span className="font-mono font-bold text-xs sm:text-sm text-black block mt-0.5">S1 Informatika UII</span>
                <span className="font-mono text-[11px] text-[#0026e6] font-bold block">Cum Laude (IPK 3.70)</span>
              </div>
              <div className="border border-black p-3 bg-neutral-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="font-mono text-[10px] text-neutral-500 uppercase block font-bold">SPESIALISASI</span>
                <span className="font-mono font-bold text-xs sm:text-sm text-black block mt-0.5">Front-end & Web Development</span>
                <span className="font-mono text-[11px] text-neutral-700 font-bold block">Typescript · JS · React.js </span>
              </div>
              <div className="border border-black p-3 bg-neutral-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="font-mono text-[10px] text-neutral-500 uppercase block font-bold">KAPABILITAS</span>
                <span className="font-mono font-bold text-xs sm:text-sm text-black block mt-0.5">Lintas Platform</span>
                <span className="font-mono text-[11px] text-neutral-700 font-bold block">Web · Android · Game Unity</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── Full Photo Lightbox Modal ── */}
      {isPhotoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Foto Profil Penuh"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
          onClick={() => setIsPhotoModalOpen(false)}
        >
=======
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
>>>>>>> v2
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
