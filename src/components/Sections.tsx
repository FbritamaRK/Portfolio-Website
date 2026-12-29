import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SKILLS_DATA, PROJECTS_DATA, EXPERIENCE_DATA, CERTIFICATIONS_DATA, HERO_DATA } from '../data/portfolioData';
import { Project } from '../types';
import { smoothTo, CountUp } from './fx';
import photo from '../assets/profile-graduation.jpg';

const ProjectModal = React.lazy(() => import('./ProjectModal').then((m) => ({ default: m.ProjectModal })));

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MOTION = '(prefers-reduced-motion: no-preference)';
const H2 = 'font-display text-5xl sm:text-7xl font-medium tracking-[-0.04em] leading-none';
const COLORS = ['bg-black text-white', 'bg-[#f7f7f7] text-[#1f1f1f]', 'bg-[#f7f7f7] text-[#1f1f1f]', 'bg-black text-white'];

/* Elemen ber-atribut data-rise muncul bergantian saat digulir */
function useRise(ref: React.RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.utils.toArray<HTMLElement>('[data-rise]', ref.current).forEach((el, i) => {
        gsap.from(el, {
          y: 80, rotation: i % 2 ? 3 : -3, autoAlpha: 0, duration: 0.8, ease: 'back.out(1.4)',
          clearProps: 'all', scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });
    });
    return () => mm.revert();
  }, { scope: ref });
}

export const AboutSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const text = 'Saya membuat web yang bisa dipakai siapa saja. Fokus saya aksesibilitas dan front-end, dengan pengalaman di Android dan game.';
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.fromTo('.word', { opacity: 0.12 }, {
        opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'bottom 60%', scrub: true },
      });
    });
    return () => mm.revert();
  }, { scope: ref });
  return (
    <section id="tentang" ref={ref} className="px-4 py-28 sm:py-40">
      <h2 className="sr-only">Tentang saya</h2>
      <p className="mx-auto max-w-4xl text-center font-display text-3xl sm:text-6xl font-bold leading-tight">
        {text.split(' ').map((w, i) => <React.Fragment key={i}><span className="word">{w}</span>{' '}</React.Fragment>)}
      </p>
    </section>
  );
};

export const SkillsSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  useRise(ref);
  return (
    <section id="keahlian" ref={ref} className="mx-auto max-w-5xl px-4 py-20">
      <h2 data-rise className={H2}>Keahlian</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-5">
        {SKILLS_DATA.map((col, i) => (
          <div key={col.title} data-rise className={`rounded-[20px] p-8 ${COLORS[i % 4]} ${i % 3 === 0 ? 'md:col-span-3' : 'md:col-span-2'}`}>
            <h3 className="font-display text-3xl font-medium capitalize">{col.title.toLowerCase()}</h3>
            <ul className="mt-6 flex flex-wrap gap-2">
              {col.skills.map((s) => <li key={s} className="rounded-full bg-white text-[#1f1f1f] border border-black/10 px-4 py-2 text-sm font-bold">{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export const ProjectsSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const pin = useRef<ScrollTrigger | null>(null);
  const [open, setOpen] = useState<Project | null>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(`(min-width: 900px) and (min-height: 620px) and ${MOTION}`, () => {
      const el = track.current!;
      el.style.flexDirection = 'row';
      const dist = () => Math.max(0, el.scrollWidth - el.clientWidth);
      const tw = gsap.to(el.children, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: '.pin', start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: true, invalidateOnRefresh: true },
      });
      pin.current = tw.scrollTrigger ?? null;
      return () => { el.style.flexDirection = ''; pin.current = null; };
    });
    return () => mm.revert();
  }, { scope: ref });

  /* Fokus keyboard menggeser galeri ke kartu yang dipilih */
  const reveal = (e: React.FocusEvent<HTMLElement>) => {
    const st = pin.current;
    if (!st || !e.target.matches(':focus-visible')) return;
    const x = e.currentTarget.offsetLeft - (track.current!.firstElementChild as HTMLElement).offsetLeft;
    smoothTo(st.start + Math.min(x, st.end - st.start));
  };

  return (
    <section id="proyek" ref={ref}>
      <div className="pin flex min-h-screen flex-col justify-center overflow-hidden py-20">
        <h2 className={`${H2} px-6 sm:px-12`}>Karya pilihan</h2>
        <div ref={track} className="mt-10 flex flex-col gap-6 px-6 sm:px-12">
          {PROJECTS_DATA.map((p, i) => {
            const title = p.shortTitle ?? p.title;
            const line = p.summary ?? p.description.split('. ')[0];
            return (
              <article key={p.id} onFocus={reveal} className={`flex min-h-[400px] shrink-0 flex-col justify-between rounded-[20px] p-8 min-[900px]:w-[520px] ${COLORS[i % 4]}`}>
                <span aria-hidden="true" className="font-display text-7xl font-medium opacity-30">{i + 1}</span>
                <div>
                  <h3 className="font-display text-4xl font-medium leading-none">{title}</h3>
                  <p className="mt-3 text-lg">{line}</p>
                  <p className="mt-3 text-sm font-bold">{p.techStack.slice(0, 3).join(' / ')}</p>
                  <div className="mt-6 flex gap-3">
                    <button type="button" onClick={() => setOpen(p)} className="min-h-[44px] rounded-full bg-[#1f1f1f] px-6 font-medium text-white">Lihat detail</button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      {open && (
        <React.Suspense fallback={null}>
          <ProjectModal project={open} onClose={() => setOpen(null)} />
        </React.Suspense>
      )}
    </section>
  );
};

export const EducationSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  useRise(ref);
  return (
    <section id="pendidikan" ref={ref} className="mx-auto grid max-w-5xl items-center gap-12 px-4 py-24 md:grid-cols-2">
      <img data-rise src={photo} alt="Wisuda S1 Informatika UII" loading="lazy" className="mx-auto aspect-[4/5] w-full max-w-sm rounded-t-full object-cover" />
      <div data-rise>
        <h2 className={H2}>Pendidikan</h2>
        <p className="mt-6 font-display text-[9rem] font-medium leading-none text-white"><CountUp value="3.70" /></p>
        <p className="text-2xl font-bold">S1 Informatika, Cum Laude</p>
        <p className="mt-2 text-muted-foreground">Universitas Islam Indonesia, 2022–2026</p>
      </div>
    </section>
  );
};

export const ExperienceSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  useRise(ref);
  return (
    <div ref={ref} className="mx-auto max-w-5xl px-4">
      <section id="pengalaman" className="py-20">
        <h2 data-rise className={H2}>Pengalaman</h2>
        <ol className="mt-10 border-t border-border">
          {EXPERIENCE_DATA.map((e) => {
            const role = e.shortRole ?? e.role;
            const place = e.place ?? e.company;
            const gist = e.summary ?? e.description;
            return (
              <li key={e.period + e.role} data-rise className="group grid gap-2 border-b border-border py-8 transition-colors hover:bg-white hover:text-black md:grid-cols-[1fr_1.4fr] md:px-6">
                <h3 className="font-display text-4xl font-medium">{role}</h3>
                <div>
                  <p className="font-bold">{place} <span className="font-normal opacity-70">({e.period})</span></p>
                  <p className="mt-1 text-lg">{gist}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
      <section id="sertifikasi" className="pb-28">
        <h2 data-rise className="mb-6 text-center font-display text-3xl sm:text-4xl">Sertifikasi</h2>
        <div className="mx-auto grid max-w-3xl gap-4 md:grid-cols-2">
          {CERTIFICATIONS_DATA.map((c) => (
            <a key={c.title} data-rise href={HERO_DATA.cvDriveUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col justify-between gap-4 rounded-[20px] bg-[#f7f7f7] p-6 text-[#1f1f1f]">
              <span className="text-xs">{c.issuer} · {c.period}</span>
              <span className="font-display text-xl leading-snug">{c.title}</span>
              <span className="self-start rounded-full bg-[#1f1f1f] px-5 py-2 text-sm font-medium text-white">Lihat sertifikat</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
