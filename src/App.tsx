/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useGSAP } from '@gsap/react';
import { AboutSection, EducationSection, SkillsSection, ProjectsSection, ExperienceSection } from './components/Sections';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { useSmoothScroll, smoothTo, VelocityBand } from './components/fx';
import { Highlights } from './components/Highlights';

const CvModal = React.lazy(() => import('./components/CvModal').then((m) => ({ default: m.CvModal })));

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);

const TRACKED_SECTIONS = [
  'tentang',
  'keahlian',
  'proyek',
  'pendidikan',
  'pengalaman',
  'sertifikasi',
  'kontak',
];

export default function App() {
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const appRef = useRef<HTMLDivElement>(null);

  useSmoothScroll();

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'hero') return smoothTo(0);
    const element = document.getElementById(sectionId);
    if (element) smoothTo(element, -80);
  };

  const scrollToTop = () => smoothTo(0);

  useGSAP(
    () => {
      // Active section tracking for header navigation (works even with reduced motion)
      ScrollTrigger.create({
        trigger: '#hero',
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveSection('hero'),
        onEnterBack: () => setActiveSection('hero'),
      });

      TRACKED_SECTIONS.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
      });

      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const reduceMotion = context.conditions?.reduceMotion ?? false;
          if (reduceMotion) return;

          // Scroll progress indicator bar in header
          gsap.fromTo(
            '.scroll-progress-bar',
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: appRef.current,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.2,
              },
            }
          );

          // Section header rule draw animation
          const rules = gsap.utils.toArray<HTMLElement>('.gsap-rule-draw');
          rules.forEach((rule) => {
            gsap.from(rule, {
              scaleX: 0,
              transformOrigin: 'left center',
              duration: 0.8,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: rule,
                start: 'top 88%',
                once: true,
              },
            });
          });

          // Individual section / prose reveals on scroll
          const blocks = gsap.utils.toArray<HTMLElement>('.gsap-reveal');
          blocks.forEach((el) => {
            gsap.from(el, {
              y: 30,
              autoAlpha: 0,
              duration: 0.7,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            });
          });

          // Batched staggered cards/items on scroll
          ScrollTrigger.batch('.gsap-stagger-item', {
            interval: 0.1,
            batchMax: 6,
            start: 'top 88%',
            once: true,
            onEnter: (batch) => {
              gsap.from(batch, {
                y: 28,
                scale: 0.96,
                autoAlpha: 0,
                duration: 0.6,
                stagger: 0.09,
                ease: 'power3.out',
                clearProps: 'transform,opacity,visibility',
              });
            },
          });

          // Scrubbed quote / focus card reveal
          const scrubCards = gsap.utils.toArray<HTMLElement>('.gsap-scrub-card');
          scrubCards.forEach((card) => {
            gsap.fromTo(
              card,
              { y: 32, scale: 0.96, opacity: 0.7 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 92%',
                  end: 'top 58%',
                  scrub: 0.5,
                },
              }
            );
          });

        }
      );

      return () => mm.revert();
    },
    { scope: appRef }
  );

  return (
    <div
      ref={appRef}
      className="min-h-screen bg-background text-foreground flex flex-col antialiased selection:bg-[#62ecb5]/40 selection:text-foreground"
    >
      {/* Skip Navigation Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#62ecb5] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-black focus:shadow-lg"
      >
        Lewati ke konten utama
      </a>

      {/* Dark Header with Active Section Tracking */}
      <Header onNavigate={scrollToSection} activeSection={activeSection} />

      <main id="main-content" className="flex-1">
        {/* Dark Hero Band */}
        <Hero
          onContactClick={() => scrollToSection('kontak')}
          onDownloadCvClick={() => setIsCvModalOpen(true)}
        />

        <VelocityBand />
        <Highlights />

        {/* Light Editorial Band: About, Skills, Projects */}
        <div className="bg-background text-foreground">
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
        </div>

        {/* Dark Narrative Band: Education, Experience, Certifications */}
        <div className="dark bg-background text-foreground">
          <EducationSection />
          <ExperienceSection />
        </div>

        {/* Light Contact & Mint Horizon Footer */}
        <div className="bg-background text-foreground pt-5">
          <ContactSection />
        </div>
      </main>

      <Footer onBackToTop={scrollToTop} />

      {isCvModalOpen && (
        <React.Suspense fallback={null}>
          <CvModal onClose={() => setIsCvModalOpen(false)} />
        </React.Suspense>
      )}
    </div>
  );
}
