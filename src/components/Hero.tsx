import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { ExternalLink, X } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';
import profileGraduationImg from '../assets/profile-graduation.jpg';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

interface HeroProps {
  onContactClick: () => void;
  onDownloadCvClick: () => void;
}

function toTitleCase(name: string): string {
  return name
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export const Hero: React.FC<HeroProps> = ({
  onContactClick,
  onDownloadCvClick,
}) => {
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { contextSafe } = useGSAP(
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
          if (reduceMotion) return;

          // SplitText masked word reveal on hero headline
          if (titleRef.current) {
            SplitText.create(titleRef.current, {
              type: 'words',
              mask: 'words',
              aria: 'auto',
              autoSplit: true,
              onSplit(self) {
                return gsap.from(self.words, {
                  yPercent: 110,
                  autoAlpha: 0,
                  duration: 0.72,
                  stagger: 0.06,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity,visibility',
                });
              },
            });
          }

          const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
          tl.from('.hero-stagger', {
            y: 22,
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.09,
            clearProps: 'transform,opacity,visibility',
          }).from(
            '.hero-fan-card',
            {
              y: 38,
              scale: 0.95,
              autoAlpha: 0,
              duration: 0.75,
              stagger: 0.11,
              clearProps: 'transform,opacity,visibility',
            },
            '-=0.25'
          );

          // Scroll-linked fan spread & depth parallax on desktop
          if (isDesktop) {
            gsap.to('.hero-fan-left', {
              x: -16,
              y: -26,
              rotation: -5,
              ease: 'none',
              scrollTrigger: {
                trigger: '.hero-fan-wrap',
                start: 'top 65%',
                end: 'bottom top',
                scrub: 0.6,
              },
            });
            gsap.to('.hero-fan-center', {
              y: -44,
              scale: 1.02,
              ease: 'none',
              scrollTrigger: {
                trigger: '.hero-fan-wrap',
                start: 'top 65%',
                end: 'bottom top',
                scrub: 0.6,
              },
            });
            gsap.to('.hero-fan-right', {
              x: 16,
              y: -20,
              rotation: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: '.hero-fan-wrap',
                start: 'top 65%',
                end: 'bottom top',
                scrub: 0.6,
              },
            });
          }
        }
      );

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  const handleCardEnter = contextSafe((e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.to(e.currentTarget, {
      y: -10,
      scale: 1.025,
      duration: 0.25,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  });

  const handleCardLeave = contextSafe((e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.to(e.currentTarget, {
      y: 0,
      scale: 1,
      duration: 0.3,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  });

  useEffect(() => {
    if (!isPhotoModalOpen) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPhotoModalOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isPhotoModalOpen]);

  const handleCloseModal = () => {
    setIsPhotoModalOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="dark bg-background text-foreground pt-10 pb-14 sm:pt-14 sm:pb-18 overflow-hidden"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Editorial Intro */}
        <div className="mx-auto max-w-3xl">
          <div className="hero-stagger mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2 font-medium text-[#62ecb5]">
              <span
                className="h-2 w-2 rounded-full bg-[#62ecb5] shrink-0"
                aria-hidden="true"
              />
              <span>Tersedia untuk kerja &amp; kolaborasi</span>
            </span>
            <span className="text-border" aria-hidden="true">
              &middot;
            </span>
            <span>Sleman, DI Yogyakarta (WIB)</span>
          </div>

          <h1
            ref={titleRef}
            className="split-no-balance font-display text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-[-0.025em] leading-[1.08] text-foreground"
          >
            {toTitleCase(HERO_DATA.name)}
          </h1>

          <p className="hero-stagger mt-6 text-base sm:text-[19px] leading-[1.7] text-muted-foreground max-w-[60ch]">
            {HERO_DATA.role} yang berfokus pada{' '}
            <span className="text-foreground font-medium">
              {HERO_DATA.specialization}
            </span>
            . Merancang produk web, mobile, dan game yang fungsional serta inklusif bagi seluruh pengguna.
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
            <button
              id="btn-hubungi-saya"
              type="button"
              onClick={onContactClick}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-foreground px-5 py-2.5 text-sm font-semibold text-background hover:bg-[#62ecb5] hover:text-black hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              Hubungi Saya
            </button>
            <button
              id="btn-unduh-cv"
              type="button"
              onClick={onDownloadCvClick}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-card-foreground hover:bg-secondary hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              Lihat Ringkasan CV
            </button>
            <a
              id="btn-sertifikat-drive"
              href={HERO_DATA.cvDriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors no-underline"
            >
              <span>Berkas Sertifikat</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 3-Card Tilted Showcase Fan (preserving attached card & chip colors) */}
        <div className="hero-fan-wrap mt-12 sm:mt-14 grid grid-cols-1 gap-5 md:grid-cols-3 md:items-center md:gap-5 max-w-4xl mx-auto">
          {/* Card 1: Fokus Utama */}
          <div
            onMouseEnter={handleCardEnter}
            onMouseLeave={handleCardLeave}
            className="hero-fan-card hero-fan-left rounded-xl border border-border bg-card text-card-foreground p-5 sm:p-6 md:-rotate-2 will-change-transform shadow-[var(--shadow-sm)]"
          >
            <p className="text-xs font-medium tracking-wide text-muted-foreground mb-4">
              Bidang Fokus
            </p>
            <div className="flex flex-col gap-2.5">
              <div className="-rotate-2 self-start rounded-lg bg-[#62ecb5] px-3.5 py-2 text-sm font-semibold text-black transition-transform duration-200 hover:rotate-0">
                Aksesibilitas WCAG 2.2 AA
              </div>
              <div className="rotate-1 self-end rounded-lg bg-[#1395a1] px-3.5 py-2 text-sm font-semibold text-white transition-transform duration-200 hover:rotate-0">
                Front-End React &amp; TS
              </div>
              <div className="-rotate-1 self-start rounded-lg bg-[#1537b3] px-3.5 py-2 text-sm font-semibold text-white transition-transform duration-200 hover:rotate-0">
                Desain UI/UX Inklusif
              </div>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              Audit WAVE &amp; NVDA, HTML semantik, dan navigasi keyboard penuh.
            </p>
          </div>

          {/* Card 2: Portrait & Academic Proof */}
          <div
            onMouseEnter={handleCardEnter}
            onMouseLeave={handleCardLeave}
            className="hero-fan-card hero-fan-center relative z-10 rounded-xl border border-border bg-card text-card-foreground p-4 sm:p-5 will-change-transform shadow-[var(--shadow-md)]"
          >
            <p className="text-xs font-medium tracking-wide text-muted-foreground mb-3">
              Profil Lulusan
            </p>
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setIsPhotoModalOpen(true)}
              aria-label="Perbesar foto profil Febritama Raka Qualita Akhsana"
              className="group block w-full overflow-hidden rounded-lg border border-border bg-muted text-left"
            >
              <img
                src={profileGraduationImg}
                alt="Foto Febritama Raka Qualita Akhsana"
                width={683}
                height={1024}
                fetchPriority="high"
                className="aspect-[4/4.2] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
              />
            </button>
            <div className="mt-3.5 flex items-center justify-between text-xs">
              <span className="font-semibold text-foreground">Informatika UII</span>
              <span className="font-medium text-[#62ecb5]">Cum Laude 3.70</span>
            </div>
          </div>

          {/* Card 3: Lintas Platform & Hasil Terukur */}
          <div
            onMouseEnter={handleCardEnter}
            onMouseLeave={handleCardLeave}
            className="hero-fan-card hero-fan-right rounded-xl border border-border bg-card text-card-foreground p-5 sm:p-6 md:rotate-2 will-change-transform shadow-[var(--shadow-sm)]"
          >
            <p className="text-xs font-medium tracking-wide text-muted-foreground mb-4">
              Rekam Teknis
            </p>
            <div className="space-y-3">
              <div className="rounded-lg border border-border bg-secondary/70 p-3.5 transition-colors hover:border-primary/40">
                <p className="text-xs text-muted-foreground">Tugas Akhir DPMPTSP</p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  Skor Aksesibilitas 60 &rarr; 95
                </p>
              </div>
              <div className="rounded-lg border border-border bg-secondary/70 p-3.5 transition-colors hover:border-primary/40">
                <p className="text-xs text-muted-foreground">Lintas Platform</p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  Web · Android Kotlin · Unity C#
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      {isPhotoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="photo-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={handleCloseModal}
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-[var(--shadow-xl)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <h2
                id="photo-modal-title"
                className="text-sm font-semibold text-foreground"
              >
                {toTitleCase(HERO_DATA.name)}
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleCloseModal}
                aria-label="Tutup pratinjau foto"
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="bg-background p-4 flex justify-center">
              <img
                src={profileGraduationImg}
                alt="Foto Febritama Raka Qualita Akhsana"
                width={683}
                height={1024}
                className="max-h-[75vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
