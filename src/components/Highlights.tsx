import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Compare } from './Compare';

const PILLARS = [
  ['Pengembangan', 'Antarmuka web dengan React.js dan TypeScript, serta aplikasi Android dengan Kotlin.'],
  ['Desain UI/UX', 'Wireframe dan prototipe di Figma dengan pendekatan yang berpusat pada manusia.'],
  ['Pengujian', 'Audit aksesibilitas WCAG 2.2 AA, evaluasi kenyamanan antarmuka, dan uji langsung bersama pengguna.'],
];

const WAYS = [
  ['Audit', 'Meninjau alur dan kondisi antarmuka untuk menemukan hambatan kegunaan maupun aksesibilitas sejak awal.', 'bg-[#f7f7f7]'],
  ['Rancang', 'Menyusun struktur informasi, tata letak, dan prototipe interaktif agar solusi terarah sebelum masuk tahap pengembangan.', 'bg-[#f7f7f7]'],
  ['Bangun', 'Mengubah rancangan menjadi antarmuka modern yang bersih, adaptif di berbagai perangkat, dan mudah dipelihara.', 'bg-[#f7f7f7]'],
  ['Uji', 'Memvalidasi fungsi, aksesibilitas, dan kemudahan pakai bersama pengguna nyata agar produk siap digunakan semua orang.', 'bg-[#f7f7f7]'],
];

export const Highlights: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('.way-card');
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card.firstElementChild, {
          scale: 0.9 + i * 0.025, rotation: i % 2 ? 2 : -2, ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 25%', scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <div ref={root} className="bg-background px-4 py-16 text-foreground sm:py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="gsap-reveal text-center font-display text-4xl font-medium sm:text-6xl">Ringkasan Profesional</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {PILLARS.map(([title, text], n) => (
            <div key={title} className="gsap-stagger-item border-t-2 border-foreground pt-5">
              <p className="text-sm text-muted-foreground">0{n + 1}</p>
              <h3 className="mt-2 font-display text-2xl">{title}</h3>
              <p className="mt-3 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
        {/* <p className="gsap-reveal mt-10 text-center font-medium">S1 Informatika UII · IPK 3,70 (Cum Laude) · CEPT 559</p> */}

        <h2 className="gsap-reveal mt-24 text-center font-display text-3xl font-medium sm:text-5xl">Cara saya bekerja</h2>
        {/* Kartu menumpuk saat digulir */}
        <ol className="mt-10 space-y-8">
          {WAYS.map(([title, text, color], i) => (
            <li key={title} className="way-card sticky" style={{ top: `${96 + i * 18}px` }}>
              <div className={`min-h-[220px] rounded-[20px] p-8 text-[#1f1f1f] shadow-lg sm:p-12 ${color}`}>
                <h3 className="font-display text-3xl font-medium sm:text-5xl">{title}</h3>
                <p className="mt-4 max-w-[40ch] text-lg">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <Compare />
      </div>
    </div>
  );
};
