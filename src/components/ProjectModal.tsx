import React, { useState, useEffect, useRef } from 'react';
import { Project } from '../types';
import { X, ExternalLink, Code2, FileText, Check, Copy } from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';

interface ProjectModalProps {
  project: Project;
  mode: 'demo' | 'repo';
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, mode, onClose }) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'arch'>(
    mode === 'demo' ? 'preview' : 'arch'
  );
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

  const targetUrl = activeTab === 'preview' ? project.demoUrl : project.repoUrl;

  const handleCopyLink = async () => {
    if (targetUrl) {
      await copyToClipboard(targetUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-[var(--shadow-xl)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
          <div className="min-w-0">
            <span className="font-mono text-xs font-semibold text-accent-foreground block">
              {project.tag} {project.subtitle ? `· ${project.subtitle}` : ''}
            </span>
            <h2
              id="project-modal-title"
              className="mt-0.5 font-display text-lg font-bold text-foreground leading-snug"
            >
              {project.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup modal proyek"
            className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Accessible Tabs */}
        <div
          role="tablist"
          aria-label="Detail proyek"
          className="flex border-b border-border bg-muted px-5"
        >
          <button
            id="tab-preview"
            role="tab"
            type="button"
            aria-selected={activeTab === 'preview'}
            aria-controls="panel-preview"
            onClick={() => setActiveTab('preview')}
            className={`inline-flex min-h-[44px] items-center gap-2 border-b-2 px-4 text-xs sm:text-sm font-semibold transition-colors ${
              activeTab === 'preview'
                ? 'border-primary text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            <FileText size={15} aria-hidden="true" />
            <span>Ringkasan &amp; Fitur</span>
          </button>
          <button
            id="tab-arch"
            role="tab"
            type="button"
            aria-selected={activeTab === 'arch'}
            aria-controls="panel-arch"
            onClick={() => setActiveTab('arch')}
            className={`inline-flex min-h-[44px] items-center gap-2 border-b-2 px-4 text-xs sm:text-sm font-semibold transition-colors ${
              activeTab === 'arch'
                ? 'border-primary text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            <Code2 size={15} aria-hidden="true" />
            <span>Arsitektur &amp; Kode</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {activeTab === 'preview' && (
            <div id="panel-preview" role="tabpanel" aria-labelledby="tab-preview" className="space-y-5">
              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                  Ringkasan Proyek
                </h3>
                <p className="text-sm leading-[1.7] text-foreground/85">
                  {project.description}
                </p>
              </div>

              {project.metrics && (
                <div className="rounded-lg border border-border bg-muted px-4 py-3 text-xs sm:text-sm font-medium text-foreground">
                  {project.metrics}
                </div>
              )}

              {project.highlights && project.highlights.length > 0 && (
                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
                    Highlight Implementasi
                  </h3>
                  <ul className="space-y-2 text-sm leading-[1.65] text-foreground/85">
                    {project.highlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                          aria-hidden="true"
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
                  Teknologi &amp; Standar
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'arch' && (
            <div id="panel-arch" role="tabpanel" aria-labelledby="tab-arch" className="space-y-4">
              <div className="dark rounded-lg bg-background p-4 font-mono text-xs text-[#62ecb5] border border-border">
                <div className="mb-2.5 flex items-center justify-between border-b border-border pb-2 text-muted-foreground">
                  <span>/{project.id}</span>
                  <span>Struktur Modul</span>
                </div>
                <pre className="overflow-x-auto leading-relaxed whitespace-pre">
                  {project.archTree || `├── src/\n│   ├── components/\n│   └── modules/\n└── README.md`}
                </pre>
              </div>
              <p className="text-sm leading-[1.7] text-muted-foreground">
                {project.archDescription ||
                  'Arsitektur dirancang secara modular dengan pemisahan dependensi sehingga setiap komponen mudah diuji secara independen.'}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-muted px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-2.5">
            {targetUrl && (
              <>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
                >
                  {copied ? (
                    <Check size={14} className="text-emerald-700" aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                  <span>{copied ? 'Tautan Tersalin' : 'Salin Tautan'}</span>
                </button>
                <a
                  href={targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-foreground px-4 py-2 text-xs font-semibold text-background hover:opacity-90 transition-opacity no-underline"
                >
                  <span>{activeTab === 'preview' ? 'Buka Demo' : 'Buka GitHub'}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </>
            )}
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
