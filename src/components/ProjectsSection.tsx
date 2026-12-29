import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { ChevronDown, ChevronUp, ExternalLink, FolderGit2 } from 'lucide-react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const INITIAL_PROJECT_COUNT = 4;

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalMode, setModalMode] = useState<'demo' | 'repo'>('demo');
  const [isExpanded, setIsExpanded] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [isExpanded]);

  useGSAP(
    () => {
      if (!isExpanded) return;
      const mm = gsap.matchMedia();
      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          if (context.conditions?.reduceMotion) return;
          const extraCards = gsap.utils.toArray<HTMLElement>('.project-card-extra');
          if (extraCards.length > 0) {
            gsap.fromTo(
              extraCards,
              { y: 24, scale: 0.97, opacity: 0 },
              {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.5,
                stagger: 0.09,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              }
            );
          }
        }
      );
      return () => mm.revert();
    },
    { scope: gridRef, dependencies: [isExpanded] }
  );

  const handleOpenModal = (project: Project, mode: 'demo' | 'repo') => {
    setSelectedProject(project);
    setModalMode(mode);
  };

  const displayedProjects = isExpanded
    ? PROJECTS_DATA
    : PROJECTS_DATA.slice(0, INITIAL_PROJECT_COUNT);

  const remainingCount = PROJECTS_DATA.length - INITIAL_PROJECT_COUNT;
  const hasMore = remainingCount > 0;

  return (
    <section id="proyek" className="bg-background text-foreground py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl mb-12 pb-6 relative">
          <span className="gsap-reveal inline-flex items-center rounded-md border border-border bg-accent px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-accent-foreground mb-4">
            03 &middot; Karya Terpilih
          </span>
          <h2 className="gsap-reveal font-display text-3xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.12] text-foreground">
            Proyek yang pernah dibangun
          </h2>
          <p className="gsap-reveal mt-4 max-w-[58ch] text-base sm:text-[17px] leading-[1.7] text-muted-foreground">
            Menampilkan {displayedProjects.length} dari {PROJECTS_DATA.length} proyek terpilih lintas pengembangan web, mobile Android, dan game Unity.
          </p>
          <div
            className="gsap-rule-draw absolute bottom-0 left-0 right-0 h-px bg-border"
            aria-hidden="true"
          />
        </div>

        {/* 2-Column Showcase Grid */}
        <div ref={gridRef} className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {displayedProjects.map((project, idx) => (
            <article
              key={project.id}
              id={`project-card-${project.id}`}
              className={`${
                idx >= INITIAL_PROJECT_COUNT ? 'project-card-extra' : 'gsap-stagger-item'
              } group flex flex-col justify-between rounded-xl border border-border bg-card text-card-foreground p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-sm)]`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-accent-foreground whitespace-nowrap shrink-0">
                    {project.tag}
                  </span>
                  {project.subtitle && (
                    <span className="text-xs leading-snug text-muted-foreground">
                      {project.subtitle}
                    </span>
                  )}
                </div>

                <h3 className="mt-3.5 font-display text-xl font-bold tracking-[-0.015em] leading-snug text-foreground">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-[1.7] text-muted-foreground">
                  {project.description}
                </p>

                {project.metrics && (
                  <p className="mt-4 rounded-lg border border-border bg-muted px-3.5 py-2.5 text-xs leading-relaxed font-medium text-foreground">
                    {project.metrics}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 4).map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="rounded-md border border-border bg-secondary px-2.5 py-1 text-[11px] font-medium text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5 border-t border-border pt-5">
                <button
                  id={`btn-demo-${project.id}`}
                  type="button"
                  onClick={() => handleOpenModal(project, 'demo')}
                  className={`inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold active:scale-[0.98] transition-all ${
                    idx === 0
                      ? 'bg-foreground text-background hover:opacity-90'
                      : 'bg-secondary border border-border text-secondary-foreground hover:bg-accent hover:text-accent-foreground'
                  }`}
                >
                  Lihat Detail &amp; Demo
                </button>
                <button
                  id={`btn-repo-${project.id}`}
                  type="button"
                  onClick={() => handleOpenModal(project, 'repo')}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg border border-border bg-card px-4 py-2 text-xs sm:text-sm font-semibold text-foreground hover:bg-secondary active:scale-[0.98] transition-all"
                >
                  Arsitektur
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Expand & GitHub Row */}
        <div className="gsap-reveal mt-10 flex flex-wrap items-center justify-between gap-3">
          {hasMore && (
            <button
              id="btn-lihat-proyek-lainnya"
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-semibold text-background hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              <span>
                {isExpanded
                  ? 'Tampilkan Lebih Sedikit'
                  : `Lihat Proyek Lainnya (+${remainingCount})`}
              </span>
              {isExpanded ? (
                <ChevronUp size={16} aria-hidden="true" />
              ) : (
                <ChevronDown size={16} aria-hidden="true" />
              )}
            </button>
          )}

          <a
            id="btn-github-repositories"
            href="https://github.com/FbritamaRK?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary hover:-translate-y-0.5 active:translate-y-0 transition-all no-underline"
          >
            <FolderGit2 size={16} aria-hidden="true" />
            <span>Semua Repositori GitHub</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>

        {/* Scrubbed Highlight Thesis Callout Card */}
        <div className="gsap-scrub-card mx-auto mt-16 max-w-2xl rounded-xl border border-border bg-card text-card-foreground p-7 sm:p-9 shadow-[var(--shadow-sm)] will-change-transform">
          <p className="text-base sm:text-[18px] font-medium leading-[1.7] text-foreground">
            &ldquo;Perancangan ulang situs perizinan dan investasi DPMPTSP Kab. Gunungkidul menaikkan skor aksesibilitas dari 2-4/10 menjadi 9-10/10 (60 &rarr; 95) setelah memperbaiki 40+ isu berbasis WCAG 2.2 Level AA serta diuji langsung bersama pengguna penyandang disabilitas.&rdquo;
          </p>
          <p className="mt-5 text-xs sm:text-sm font-medium text-muted-foreground">
            Proyek Tugas Akhir S1 Informatika UII &middot; Metode Design Science Research
          </p>
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          mode={modalMode}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};
