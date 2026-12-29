import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis: Lenis | null = null;

export function smoothTo(target: HTMLElement | number, offset = 0) {
  if (lenis) lenis.scrollTo(target, { offset, duration: 1.3 });
  else {
    const top = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top });
  }
}

/* Gulir halus + sorotan yang mengikuti kursor pada kartu */
export function useSmoothScroll() {
  useEffect(() => {
    const spot = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>('#proyek article, #sertifikasi article');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    window.addEventListener('pointermove', spot);
    let tick: ((t: number) => void) | undefined;
    if (!reduced()) {
      lenis = new Lenis({ prevent: (node) => node.getAttribute('role') === 'dialog' });
      lenis.on('scroll', ScrollTrigger.update);
      tick = (t) => lenis?.raf(t * 1000);
      gsap.ticker.add(tick);
    }
    return () => {
      window.removeEventListener('pointermove', spot);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
}

export const CountUp: React.FC<{ value: string }> = ({ value }) => {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    if (reduced() || !ref.current) return;
    const end = parseFloat(value);
    const digits = value.includes('.') ? 2 : 0;
    const suffix = value.replace(/[\d.]/g, '');
    const o = { n: 0 };
    gsap.to(o, {
      n: end, duration: 1.8, ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
      onUpdate: () => { if (ref.current) ref.current.textContent = o.n.toFixed(digits) + suffix; },
    });
  });
  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">{value}</span>
    </>
  );
};

/* Elemen tertarik ke arah kursor */
export const Magnet: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const move = (x: number, y: number) => {
    if (!reduced()) gsap.to(ref.current, { x, y, duration: 0.4, ease: 'power3.out' });
  };
  return (
    <span
      ref={ref}
      className="inline-block"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        move((e.clientX - r.left - r.width / 2) * 0.3, (e.clientY - r.top - r.height / 2) * 0.4);
      }}
      onPointerLeave={() => move(0, 0)}
    >
      {children}
    </span>
  );
};

/* Teks berjalan yang makin cepat saat digulir, bisa dijeda */
export const VelocityBand: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);
  const [paused, setPaused] = useState(false);
  const userPaused = useRef(false);
  const words = ['Aksesibilitas Web', 'HTML Semantik', 'Desain UI/UX', 'React', 'TypeScript', 'WCAG 2.2 AA'];

  useGSAP(() => {
    if (reduced()) return;
    tween.current = gsap.to('.band-track', { xPercent: -50, duration: 24, ease: 'none', repeat: -1 });
    ScrollTrigger.create({
      trigger: root.current,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => tween.current?.paused(!self.isActive || userPaused.current),
      onUpdate: (self) => {
        const t = tween.current;
        if (!t) return;
        t.timeScale(1 + Math.min(Math.abs(self.getVelocity()) / 250, 7));
        gsap.to(t, { timeScale: 1, duration: 0.9, overwrite: true });
      },
    });
  }, { scope: root });

  return (
    <div ref={root} className="bg-black py-5 text-white">
      <div className="-rotate-1 overflow-hidden" aria-hidden="true">
        <div className="band-track flex w-max whitespace-nowrap font-display text-4xl font-medium sm:text-6xl">
          {[...words, ...words].map((w, i) => (
            <span key={i} className="px-4">{w} ✦</span>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-pressed={paused}
        onClick={() => { userPaused.current = !paused; tween.current?.paused(!paused); setPaused(!paused); }}
        className="mx-auto mt-2 block min-h-[32px] text-xs underline"
      >
        {paused ? 'Lanjutkan animasi' : 'Jeda animasi'}
      </button>
    </div>
  );
};
