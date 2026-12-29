import React, { useState, useEffect, useRef } from 'react';
import { X, Download, Printer, Copy, Check } from 'lucide-react';
import {
  HERO_DATA,
  SKILLS_DATA,
  EXPERIENCE_DATA,
  EDUCATION_DATA,
  CERTIFICATIONS_DATA,
  generateAtsCvText,
} from '../data/portfolioData';
import { copyToClipboard } from '../utils/clipboard';

interface CvModalProps {
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ onClose }) => {
  const [copied, setCopied] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const cvPlainText = generateAtsCvText();

  const handleCopyText = async () => {
    await copyToClipboard(cvPlainText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadFile = () => {
    const element = document.createElement('a');
    const file = new Blob([cvPlainText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(file);
    element.href = url;
    element.download = 'CV_FEBRITAMA_RAKA_QUALITA_AKHSANA.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 print:static print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-[var(--shadow-xl)] print:max-h-none print:max-w-none print:rounded-none print:border-none print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-border px-5 py-3.5 print:hidden">
          <div className="flex items-center gap-2.5">
            <span className="rounded-md bg-foreground px-2 py-0.5 font-mono text-xs font-semibold text-background">
              CV ATS
            </span>
            <h2
              id="cv-modal-title"
              className="font-display text-sm font-bold text-foreground"
            >
              Ringkasan Daftar Riwayat Hidup
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup modal CV"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* CV Document View */}
        <div className="flex-1 overflow-y-auto bg-muted p-4 sm:p-6 print:bg-white print:p-0">
          <div className="rounded-lg border border-border bg-card p-5 sm:p-8 space-y-6 text-sm leading-relaxed print:border-none print:p-0">
            <div className="border-b border-border pb-4">
              <h1 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-foreground">
                {HERO_DATA.name}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                {HERO_DATA.location} &middot; {HERO_DATA.phone}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-accent-foreground">
                <span>{HERO_DATA.email}</span>
                <span className="text-border" aria-hidden="true">
                  |
                </span>
                <a
                  href={HERO_DATA.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  linkedin.com/in/febritamaark
                </a>
                <span className="text-border" aria-hidden="true">
                  |
                </span>
                <a
                  href={HERO_DATA.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  portfolrk.vercel.app
                </a>
              </div>
            </div>

            <div>
              <h3 className="border-b border-border pb-1.5 mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                Ringkasan Profesional
              </h3>
              <p className="text-xs sm:text-sm text-foreground/85 leading-[1.7]">
                {HERO_DATA.bio}
              </p>
            </div>

            <div>
              <h3 className="border-b border-border pb-1.5 mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                Pendidikan
              </h3>
              <div className="space-y-3">
                {EDUCATION_DATA.map((edu, idx) => (
                  <div key={idx}>
                    <div className="flex flex-wrap justify-between gap-1 font-semibold text-foreground text-xs sm:text-sm">
                      <span>{edu.company}</span>
                      <span className="font-mono text-xs font-medium text-muted-foreground">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-accent-foreground mt-0.5">
                      {edu.role}
                    </p>
                    <p className="text-xs sm:text-sm text-foreground/85 mt-1">
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="border-b border-border pb-1.5 mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                Pengalaman Proyek
              </h3>
              <div className="space-y-4">
                {EXPERIENCE_DATA.map((exp, idx) => (
                  <div key={idx} className="border-b border-border/70 pb-3 last:border-b-0 last:pb-0">
                    <div className="flex flex-wrap justify-between gap-1">
                      <span className="text-xs sm:text-sm font-semibold text-foreground">
                        {exp.role}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-accent-foreground mt-0.5">
                      {exp.company}
                    </p>
                    {exp.bullets && exp.bullets.length > 0 ? (
                      <ul className="mt-2 space-y-1 text-xs text-foreground/85">
                        {exp.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <span aria-hidden="true">&bull;</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-foreground/85 mt-1.5">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="border-b border-border pb-1.5 mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                Sertifikasi
              </h3>
              <div className="space-y-2.5">
                {CERTIFICATIONS_DATA.map((c, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                  >
                    <div>
                      <span className="text-xs sm:text-sm font-semibold text-foreground block">
                        {c.title}
                      </span>
                      <span className="text-xs font-medium text-accent-foreground block">
                        {c.issuer}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      {c.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="border-b border-border pb-1.5 mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                Keahlian &amp; Bahasa
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SKILLS_DATA.map((s, i) => (
                  <div key={i}>
                    <h4 className="font-mono text-[11px] font-semibold uppercase text-foreground mb-1">
                      {s.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {s.skills.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-card px-5 py-3.5 print:hidden">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-foreground px-3.5 py-2 text-xs font-semibold text-background hover:opacity-90 transition-opacity"
            >
              <Printer size={14} aria-hidden="true" />
              <span>Cetak / Simpan PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadFile}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
            >
              <Download size={14} aria-hidden="true" />
              <span>Unduh TXT (ATS)</span>
            </button>
            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
            >
              {copied ? (
                <Check size={14} className="text-emerald-700" aria-hidden="true" />
              ) : (
                <Copy size={14} aria-hidden="true" />
              )}
              <span>{copied ? 'Tersalin' : 'Salin Teks CV'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
