import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Accessibility, Code2, PenTool } from 'lucide-react';

const CARD = 'hero-panel rounded-[20px] shadow-[0_24px_60px_rgba(0,0,0,0.4)]';

/* Satu lapisan: posisi, kedalaman 3D (z), dan kekuatan tarikan magnet */
const Layer: React.FC<{ className: string; z: number; pull: number; children: React.ReactNode }> = ({ className, z, pull, children }) => (
  <div className={`absolute ${className}`} style={{ transform: `translateZ(${z}px)` }}>
    <div data-depth={pull}>{children}</div>
  </div>
);

export const HeroStage: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const rx = gsap.quickTo(stage.current, 'rotationX', { duration: 0.7, ease: 'power3.out' });
      const ry = gsap.quickTo(stage.current, 'rotationY', { duration: 0.7, ease: 'power3.out' });
      const move = (e: PointerEvent) => {
        if (window.scrollY > window.innerHeight) return;
        const r = root.current!.getBoundingClientRect();
        const clamp = gsap.utils.clamp(-1, 1);
        ry(clamp((e.clientX - r.left - r.width / 2) / r.width) * 18);
        rx(clamp((e.clientY - r.top - r.height / 2) / r.height) * -14);
      };
      window.addEventListener('pointermove', move);
      return () => window.removeEventListener('pointermove', move);
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <div ref={root} aria-hidden="true" className="mx-auto w-full max-w-[520px] [perspective:1100px]">
      <div ref={stage} className="relative h-[460px] sm:h-[520px] [transform-style:preserve-3d]">
        <div className="absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/30" style={{ transform: 'translateZ(-80px)' }} />

        {(['React', 'TypeScript', 'Figma'] as const).map((t, i) => (
          <Layer key={t} z={[120, 60, 150][i]} pull={[70, 25, 90][i]} className={['right-[6%] top-[6%]', 'left-0 top-[52%]', 'left-[42%] bottom-[-4%]'][i]}>
            <span className={`hero-panel inline-block rounded-full px-3 py-1.5 text-xs font-bold text-[#1f1f1f] shadow-lg ${['bg-[#38bdf8]', 'bg-[#ffc933]', 'bg-[#ff6b9a]'][i]}`}>{t}</span>
          </Layer>
        ))}

        {/* Kanvas utama: rancangan antarmuka */}
        <Layer z={0} pull={10} className="left-[8%] top-[16%] w-[78%]">
          <div className={`${CARD} bg-white p-5 text-[#1f1f1f]`}>
            <div className="flex items-center gap-1.5">
              {['bg-[#ff5f57]', 'bg-[#febc2e]', 'bg-[#28c840]'].map((c) => <span key={c} className={`h-2.5 w-2.5 rounded-full ${c}`} />)}
              <span className="ml-3 flex-1 rounded-full bg-[#f7f7f7] px-3 py-1 text-[10px] text-[#5f5f61]">portfolrk.vercel.app</span>
            </div>
            <div className="mt-4 flex h-28 items-end justify-between gap-2 rounded-xl bg-gradient-to-br from-[#234fa6] to-[#6fa0ff] p-4 text-white">
              <p className="self-start text-sm font-bold">Dashboard<span className="block text-[10px] font-normal">Komponen responsif</span></p>
              <div className="flex h-full items-end gap-1.5">
                {[35, 55, 45, 70, 62, 90].map((v, i) => <span key={i} className={`w-3 rounded-t ${['bg-[#ffc933]', 'bg-[#ff6b9a]', 'bg-[#62ecb5]'][i % 3]}`} style={{ height: `${v}%` }} />)}
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {([[PenTool, 'Desain', 'bg-[#ffd9e5]'], [Code2, 'Kode', 'bg-[#d5f8ea]'], [Accessibility, 'Akses', 'bg-[#e9e0ff]']] as const).map(([Icon, label, tone]) => (
                <div key={label} className={`flex flex-col items-center gap-1 rounded-xl py-3 text-xs font-bold ${tone}`}>
                  <Icon size={20} />
                  {label}
                </div>
              ))}
            </div>
            <div className="mt-3 space-y-1.5">
              {([['HTML', 'w-[92%]', 'bg-[#ff7a45]'], ['CSS', 'w-[84%]', 'bg-[#38bdf8]'], ['JS', 'w-[78%]', 'bg-[#ffc933]']] as const).map(([name, width, color]) => (
                <div key={name} className="flex items-center gap-2 text-[10px] font-bold">
                  <span className="w-8">{name}</span>
                  <span className="h-1.5 flex-1 rounded-full bg-[#f0f0f2]"><span className={`block h-full rounded-full ${width} ${color}`} /></span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="rounded-full bg-[#1f1f1f] px-5 py-2 text-sm font-medium text-white outline outline-2 outline-offset-4 outline-[#234fa6]">Mulai</span>
              <span className="flex items-center gap-2 text-xs">
                Kontras tinggi
                <span className="flex h-5 w-9 justify-end rounded-full bg-[#234fa6] p-0.5"><span className="h-4 w-4 rounded-full bg-white" /></span>
              </span>
            </div>
          </div>
        </Layer>

        <Layer z={90} pull={40} className="left-0 top-0 w-60">
          <div className={`${CARD} bg-[#191c1f] p-4 font-mono text-xs`}>
            <p className="mb-2 text-[#c9c9cd]">Button.tsx</p>
            <p className="code-line whitespace-pre"><span className="text-[#ff6b9a]">const</span> <span className="text-[#38bdf8]">App</span> = () =&gt; (</p>
            <p className="code-line whitespace-pre">  <span className="text-[#ff6b9a]">&lt;Button</span> <span className="text-[#ffc933]">variant</span>=<span className="text-[#62ecb5]">"primary"</span></p>
            <p className="code-line whitespace-pre">    <span className="text-[#ffc933]">onClick</span>={<span className="text-[#38bdf8]">kirim</span>}<span className="text-[#ff6b9a]"> /&gt;</span></p>
            <p className="code-line">);</p>
          </div>
        </Layer>

        <Layer z={130} pull={55} className="right-0 top-[30%]">
          <div className={`${CARD} border border-white/40 bg-[#1f1f1f]/90 p-4`}>
            <p className="text-sm font-medium">Design System</p>
            <div className="mt-3 flex gap-2">
              {['bg-[#ff6b9a]', 'bg-[#ffc933]', 'bg-[#62ecb5]', 'bg-[#a78bfa]'].map((c) => <span key={c} className={`h-7 w-7 rounded-full ${c}`} />)}
            </div>
            <p className="mt-3 text-xs text-[#c9c9cd]">Tipografi · Warna · Komponen</p>
          </div>
        </Layer>

        <Layer z={110} pull={65} className="bottom-[4%] left-0">
          <div className={`${CARD} bg-white p-4 text-[#1f1f1f]`}>
            <p className="text-sm font-bold">Audit Aksesibilitas</p>
            <p className="text-sm">WCAG 2.2 AA · NVDA · Keyboard</p>
          </div>
        </Layer>

        <Layer z={70} pull={30} className="bottom-[-2%] right-[2%]">
          <div className={`${CARD} bg-[#62ecb5] px-4 py-3 text-sm font-bold text-[#1f1f1f]`}>Riset → Desain → Kode → Uji</div>
        </Layer>

        <Layer z={170} pull={80} className="bottom-[20%] right-[10%]">
          <div className="cursor">
            <svg width="24" height="24" viewBox="0 0 24 24"><path d="M3 2l17 9-7 2-3 7z" fill="#1f1f1f" stroke="#fff" strokeWidth="1.5" /></svg>
            <span className="ml-4 rounded-full bg-[#1f1f1f] px-3 py-1 text-xs font-medium">Raka</span>
          </div>
        </Layer>
      </div>
    </div>
  );
};
