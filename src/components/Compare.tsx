import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ChevronsLeftRight, LayoutDashboard, Users, BarChart3, Settings, Bell } from 'lucide-react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* Satu tata letak untuk dua tahap, agar garis pembaginya sejajar presisi */
const Screen = React.memo(({ wire }: { wire?: boolean }) => {
  const box = wire ? 'border-2 border-dashed border-[#8d8d92] bg-transparent' : 'border border-[#e2e2e4] bg-white shadow-sm';
  return (
    <div className={`absolute inset-0 flex text-left ${wire ? 'bg-[#ececef] text-[#5f5f61] grayscale font-mono' : 'bg-[#f5f7fc] text-[#1f1f1f]'}`}>
      <aside className={`hidden w-[18%] flex-col items-center gap-5 py-5 sm:flex ${wire ? 'border-r-2 border-dashed border-[#8d8d92]' : 'bg-[#0f1a3a] text-white'}`}>
        {[LayoutDashboard, Users, BarChart3, Settings].map((Icon, i) => <Icon key={i} size={20} className={wire ? '' : ['text-[#38bdf8]', 'text-[#ff6b9a]', 'text-[#ffc933]', 'text-[#62ecb5]'][i]} />)}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] opacity-70">{wire ? '[ breadcrumb ]' : 'Beranda / Proyek'}</p>
            <p className="text-base font-bold sm:text-lg">{wire ? '[ Judul halaman ]' : 'Ringkasan Proyek'}</p>
          </div>
          <span className={`ml-auto mr-3 hidden rounded-full px-4 py-1.5 text-xs sm:block ${box}`}>{wire ? '[ pencarian ]' : 'Cari komponen…'}</span>
          <Bell size={18} />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[['24', 'Tugas selesai'], ['98%', 'Tepat waktu'], ['5', 'Anggota tim']].map(([n, l], i) => (
            <div key={l} className={`rounded-xl p-3 ${wire ? box : ['bg-[#ffd9e5]', 'bg-[#d5f8ea]', 'bg-[#fff0c2]'][i]}`}>
              <p className="text-xl font-bold sm:text-2xl">{wire ? '00' : n}</p>
              <p className="text-[10px] sm:text-xs">{wire ? 'label' : l}</p>
            </div>
          ))}
        </div>
        <div className="flex min-h-0 flex-1 gap-3">
          <div className={`flex flex-1 items-end gap-2 rounded-xl p-3 ${box}`}>
            {[38, 55, 46, 70, 60, 82, 74, 95].map((v, i) => (
              <span key={i} className={`flex-1 rounded-t-md ${wire ? 'border-2 border-dashed border-[#8d8d92]' : ['bg-[#38bdf8]', 'bg-[#a78bfa]', 'bg-[#ff6b9a]', 'bg-[#ffc933]'][i % 4]}`} style={{ height: `${v}%` }} />
            ))}
          </div>
          <div className={`hidden w-[30%] flex-col items-center justify-center gap-3 rounded-xl p-3 sm:flex ${box}`}>
            <span className={`h-20 w-20 rounded-full ${wire ? 'border-[10px] border-dashed border-[#8d8d92]' : '[background:conic-gradient(#ff6b9a_0_35%,#ffc933_35%_60%,#62ecb5_60%_100%)] [mask-image:radial-gradient(circle,transparent_52%,black_54%)]'}`} />
            {[['Desain', 'bg-[#ff6b9a]'], ['Kode', 'bg-[#ffc933]'], ['Uji', 'bg-[#62ecb5]']].map(([l, color]) => (
              <span key={l} className="flex w-full items-center gap-2 text-[10px] font-bold">
                <span className={`h-2 w-2 rounded-full ${wire ? 'bg-[#8d8d92]' : color}`} />{wire ? 'label' : l}
              </span>
            ))}
          </div>
        </div>
        <div className={`hidden rounded-xl px-3 py-2 font-mono text-[11px] sm:block ${wire ? box : 'bg-[#0f1a3a] text-white'}`}>
          {wire ? '[ komponen ]' : <><span className="text-[#ff6b9a]">&lt;Chart</span> <span className="text-[#ffc933]">data</span>={'{'}<span className="text-[#62ecb5]">proyek</span>{'}'} <span className="text-[#ffc933]">responsive</span> <span className="text-[#ff6b9a]">/&gt;</span></>}
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex -space-x-2">
            {['bg-[#ffb4c8]', 'bg-[#ffc933]', 'bg-[#62ecb5]'].map((c) => <span key={c} className={`h-8 w-8 rounded-full border-2 ${wire ? 'border-dashed border-[#8d8d92]' : `border-white ${c}`}`} />)}
          </div>
          <span className={`rounded-full px-4 py-2 text-xs font-bold ${wire ? box : 'bg-[#1f1f1f] text-white'}`}>{wire ? '[ tombol ]' : 'Tambah tugas'}</span>
        </div>
      </div>
    </div>
  );
});

const TAG = 'rounded-full px-3 py-1 text-xs font-bold';

export const Compare: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const tween = useRef<gsap.core.Timeline | null>(null);
  const [pos, setPos] = useState(50);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const v = { p: 50 };
      const update = () => setPos(v.p);
      tween.current = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 60%', once: true } })
        .to(v, { p: 12, duration: 0.9, ease: 'power2.inOut', onUpdate: update })
        .to(v, { p: 88, duration: 1.4, ease: 'power2.inOut', onUpdate: update })
        .to(v, { p: 50, duration: 0.8, ease: 'power2.inOut', onUpdate: update });
      gsap.from('.stage', { y: 60, scale: 0.9, rotationX: 18, transformPerspective: 1000, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 30%', scrub: 0.5 } });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <figure ref={root} className="mt-24 rounded-[28px] bg-black px-4 py-12 text-white sm:px-10">
      <h3 className="text-center font-display text-3xl sm:text-4xl">Dari Wireframe ke Antarmuka</h3>
      <p className="mt-2 text-center text-sm text-[#c9c9cd]">Rancangan diterjemahkan menjadi komponen React yang responsif.</p>
      <div className="stage mt-8 overflow-hidden rounded-2xl border border-white/20 bg-[#191c1f] shadow-[0_30px_100px_rgba(111,160,255,0.45)]">
        <div className="flex items-center gap-1.5 px-3 py-3" aria-hidden="true">
          {['bg-[#ff5f57]', 'bg-[#febc2e]', 'bg-[#28c840]'].map((c) => <span key={c} className={`h-3 w-3 rounded-full ${c}`} />)}
          <span className={`${TAG} ml-2 bg-white text-black`}>Wireframe</span>
          <span className="mx-auto hidden rounded-full bg-black/50 px-6 py-1 font-mono text-[11px] text-[#c9c9cd] sm:block">localhost:5173</span>
          <span className={`${TAG} ml-auto bg-[#62ecb5] text-black sm:ml-0`}>Hasil akhir</span>
        </div>
        <div className="relative aspect-[4/5] sm:aspect-[16/10]">
          <div aria-hidden="true">
            <Screen />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}><Screen wire /></div>
          </div>
          <input type="range" min={0} max={100} value={Math.round(pos)}
            onChange={(e) => { tween.current?.kill(); setPos(Number(e.target.value)); }}
            aria-label="Bandingkan wireframe dengan hasil akhir antarmuka"
            className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-[#6fa0ff] peer-focus-visible:[&>span]:ring-4 peer-focus-visible:[&>span]:ring-[#ffc933]" style={{ left: `${pos}%` }}>
            <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-xl"><ChevronsLeftRight size={20} /></span>
          </div>
        </div>
      </div>
      <figcaption className="mt-5 text-center text-sm text-[#c9c9cd]">Geser pada gambar untuk membandingkan. Visual ilustratif.</figcaption>
    </figure>
  );
};
