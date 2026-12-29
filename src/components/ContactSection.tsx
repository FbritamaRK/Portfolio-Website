import React, { useState } from 'react';
import { SOCIAL_LINKS, HERO_DATA } from '../data/portfolioData';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setStatusMessage('Mohon lengkapi seluruh kolom wajib: Nama, Email, dan Pesan.');
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${HERO_DATA.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `[Portfolio] Pesan Baru dari ${formData.name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => null);

      if (response.ok) {
        setStatus('success');
        setStatusMessage(
          `Pesan berhasil dikirim ke ${HERO_DATA.email}. Terima kasih, saya akan segera merespons.`
        );
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 10000);
      } else {
        const errMsg = data?.message || 'Gagal mengirim pesan ke server email.';
        throw new Error(errMsg);
      }
    } catch (error) {
      console.error('Submit error:', error);
      setStatus('error');
      setStatusMessage(
        `Terjadi gangguan koneksi saat mengirim pesan. Silakan kirim email langsung ke ${HERO_DATA.email}.`
      );
    }
  };

  const handleCopyEmail = async () => {
    await copyToClipboard(HERO_DATA.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="kontak" className="dark mx-2 mb-4 rounded-[2.5rem] bg-background text-foreground py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="gsap-reveal text-center font-display text-6xl sm:text-9xl font-medium tracking-[-0.04em]">
          Ayo ngobrol
        </h2>
        <p className="gsap-reveal mt-4 text-center text-lg text-muted-foreground">Terbuka untuk kerja front-end dan audit aksesibilitas.</p>

        <div className="gsap-reveal mt-12 grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Left Column: Direct Details & Social Links */}
          <div className="md:col-span-5 space-y-6">
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Domisili
                </dt>
                <dd className="mt-1 font-medium leading-relaxed text-foreground">
                  {HERO_DATA.location}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Email
                </dt>
                <dd className="mt-1 font-semibold text-accent-foreground">{HERO_DATA.email}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Telepon / WhatsApp
                </dt>
                <dd className="mt-1 font-medium text-foreground">{HERO_DATA.phone}</dd>
              </div>
            </dl>

            <div className="border-t border-border pt-3 divide-y divide-border">
              {SOCIAL_LINKS.map((link, idx) =>
                link.type === 'mail' ? (
                  <button
                    key={idx}
                    type="button"
                    onClick={handleCopyEmail}
                    className="flex min-h-[44px] w-full items-center justify-between py-3 text-left text-sm text-foreground hover:text-accent-foreground hover:translate-x-0.5 transition-all"
                  >
                    <span className="font-medium">{link.label}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                      {copiedEmail ? (
                        <>
                          <Check size={14} className="text-[#62ecb5]" aria-hidden="true" />
                          <span className="font-semibold text-[#62ecb5]">Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} aria-hidden="true" />
                          <span>Salin Email</span>
                        </>
                      )}
                    </span>
                  </button>
                ) : (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-between py-3 text-sm text-foreground hover:text-accent-foreground hover:translate-x-0.5 transition-all no-underline"
                  >
                    <span className="font-medium">{link.label}</span>
                    <ExternalLink size={14} className="text-muted-foreground" aria-hidden="true" />
                  </a>
                )
              )}
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              Waktu respon rata-rata kurang dari 24 jam kerja.
            </p>
          </div>

          {/* Right Column: Contact Form */}
          <div className="md:col-span-7">
            <div className="gsap-stagger-item rounded-[2rem] bg-card text-card-foreground p-6 sm:p-10 shadow-[var(--shadow-sm)]">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label
                    htmlFor="input-name"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Nama Lengkap <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="input-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Nama lengkap Anda"
                    className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/25 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="input-email"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Alamat Email <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="input-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@example.com"
                    className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/25 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="input-message"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Pesan <span className="text-destructive">*</span>
                  </label>
                  <textarea
                    id="input-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tuliskan pesan atau kebutuhan proyek Anda..."
                    className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/25 resize-y transition-colors"
                  />
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm leading-relaxed text-red-200"
                  >
                    {statusMessage}
                  </div>
                )}

                {status === 'success' && (
                  <div
                    role="status"
                    className="rounded-lg border border-emerald-400 bg-emerald-50 px-4 py-3 text-sm leading-relaxed font-medium text-emerald-950"
                  >
                    {statusMessage}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    id="btn-kirim-pesan"
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-white px-10 py-3 text-sm font-semibold text-[#000] hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 transition-all disabled:opacity-60"
                  >
                    {status === 'submitting' ? 'Mengirim Pesan...' : 'Kirim Pesan'}
                  </button>

                  <a
                    href={`mailto:${HERO_DATA.email}?subject=Diskusi Proyek via Portofolio&body=Halo Febritama,%0D%0A%0D%0ASaya ingin berdiskusi mengenai...`}
                    className="inline-flex min-h-[44px] items-center text-xs sm:text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
                  >
                    Kirim via aplikasi email
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
