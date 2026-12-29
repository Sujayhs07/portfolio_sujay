import { ArrowUpRight, Check, Copy, EnvelopeSimple, PaperPlaneTilt } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { portfolioData } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';
import { ComicBurstBadge } from './ComicBurstBadge';
import { Magnet } from './reactbits/Magnet';
import { SplitText } from './reactbits/SplitText';

interface ContactSectionProps {
  theme: ThemeMode;
}

interface ContactApiResponse {
  ok: boolean;
  id?: string;
  deliveredVia?: string[];
  error?: string;
}

const STRICT_EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;

function isValidEmailOnly(value: string): boolean {
  return STRICT_EMAIL_REGEX.test(value) && !value.includes('..');
}

export function ContactSection({ theme }: ContactSectionProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const isLight = theme === 'light';
  const [copied, setCopied] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [receipt, setReceipt] = useState<{ id: string; deliveredVia: string[] } | null>(null);

  const emailInvalid = emailTouched && senderEmail.length > 0 && !isValidEmailOnly(senderEmail);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contactSection.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = senderName.trim();
    const cleanEmail = senderEmail.trim();
    const cleanMsg = message.trim();

    if (!cleanName || !cleanEmail || !cleanMsg) {
      setErrorMsg('Please enter your name, email, and project message.');
      return;
    }
    if (!isValidEmailOnly(cleanEmail)) {
      setEmailTouched(true);
      setErrorMsg('Please enter a valid email address only (e.g. name@example.com).');
      return;
    }

    setErrorMsg('');
    setStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject: subject.trim() || 'Portfolio Inquiry',
          message: cleanMsg,
          _gotcha: honeypot,
        }),
      });

      const data = (await response.json()) as ContactApiResponse;
      if (!response.ok || !data.ok) {
        setStatus('idle');
        setErrorMsg(data.error || 'Could not send message. Please email directly below.');
        return;
      }

      setReceipt({
        id: data.id || 'saved',
        deliveredVia: data.deliveredVia || ['backend'],
      });
      setStatus('sent');
    } catch {
      setStatus('idle');
      setErrorMsg(
        `Backend unreachable. You can email ${portfolioData.contactSection.email} directly.`,
      );
    }
  };

  return (
    <section
      id="contact"
      className="comic-noir-bg flex flex-1 items-center px-4 py-8 sm:px-8 sm:py-12 lg:px-14"
    >
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 250, damping: 24 }}
          className="space-y-4 sm:space-y-5 lg:col-span-7"
        >
          <span
            className={`comic-skew-tag inline-block border-2 border-black px-3 py-1 font-mono text-[11px] font-black uppercase tracking-[0.14em] sm:text-xs ${
              isLight
                ? 'bg-white text-[#ed3d43] shadow-[-3px_3px_0_#06b6d4,3px_3px_0_#ed3d43]'
                : 'bg-[#facc15] text-[#090d16] shadow-[3px_3px_0_#ed3d43]'
            }`}
          >
            {portfolioData.contactSection.kicker}
          </span>

          <h1
            className={`font-display text-4xl uppercase italic leading-[0.94] tracking-tight comic-title-shadow sm:text-6xl lg:text-[70px] ${
              isLight ? 'text-[#0b0e17]' : 'text-white'
            }`}
          >
            {portfolioData.contactSection.titleLines.map((line, i) => (
              <span key={line} className="block">
                <SplitText text={line} delay={i * 0.08} stagger={0.025} />
              </span>
            ))}
          </h1>

          <p
            className={`spider-panel-cyan max-w-[56ch] p-4 text-sm font-medium leading-relaxed sm:text-base ${
              isLight ? 'bg-white text-[#1e293b]' : 'bg-[#111827] text-slate-200'
            }`}
          >
            {portfolioData.contactSection.body}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            {portfolioData.contactSection.socials.map((social) => (
              <Magnet key={social.label} strength={0.22}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1.5 border-2 border-black px-4 py-2.5 font-mono text-xs font-black transition-transform hover:-translate-y-0.5 ${
                    isLight
                      ? 'bg-white text-[#090d16] shadow-[-2px_2px_0_#06b6d4,4px_4px_0_#ed3d43]'
                      : 'bg-[#facc15] text-[#090d16] shadow-[4px_4px_0_#ed3d43]'
                  }`}
                >
                  <span>{social.label}</span>
                  <ArrowUpRight size={14} weight="bold" />
                </a>
              </Magnet>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 250, damping: 24, delay: 0.06 }}
          className={`spider-panel relative p-7 lg:col-span-5 ${
            isLight ? 'bg-white text-[#0b0e17]' : 'bg-[#111827] text-white'
          }`}
        >
          <ComicBurstBadge
            label={copied ? 'COPIED!' : status === 'sent' ? 'SAVED!' : 'PING!'}
            bgColor={copied || status === 'sent' ? '#10b981' : '#facc15'}
            className="absolute -right-3 -top-5 h-12 w-20 rotate-6"
          />

          <p
            className={`font-mono text-[11px] font-black tracking-[0.14em] ${
              isLight ? 'text-[#ed3d43]' : 'text-[#38bdf8]'
            }`}
          >
            {portfolioData.contactSection.cardEyebrow}
          </p>
          <h2 className="mt-1 font-display text-4xl uppercase italic tracking-tight">
            {portfolioData.contactSection.cardTitle}
          </h2>

          <div
            className={`mt-4 flex items-center justify-between gap-3 border-2 px-4 py-3 ${
              isLight ? 'border-black bg-slate-50' : 'border-white/20 bg-[#090d16]'
            }`}
          >
            <span
              className={`truncate font-mono text-xs font-bold sm:text-sm ${
                isLight ? 'text-[#090d16]' : 'text-[#facc15]'
              }`}
            >
              {portfolioData.contactSection.email}
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className={`inline-flex shrink-0 items-center gap-1.5 border-2 border-black px-3 py-1.5 font-mono text-[11px] font-black transition-transform hover:-translate-y-0.5 ${
                isLight ? 'bg-[#090d16] text-white' : 'bg-[#facc15] text-[#090d16]'
              }`}
            >
              {copied ? <Check size={14} weight="bold" /> : <Copy size={14} weight="bold" />}
              <span>{copied ? 'COPIED' : 'COPY'}</span>
            </button>
          </div>

          {!formOpen ? (
            <Magnet strength={0.18} className="mt-5 w-full">
              <button
                type="button"
                onClick={() => setFormOpen(true)}
                className="flex w-full items-center justify-between border-3 border-black bg-[#ed3d43] px-5 py-4 font-mono text-xs font-black uppercase tracking-[0.12em] text-white shadow-[5px_5px_0_#facc15] transition-transform hover:-translate-y-0.5"
              >
                <span>{portfolioData.contactSection.ctaLabel}</span>
                <ArrowUpRight size={18} weight="bold" />
              </button>
            </Magnet>
          ) : status === 'sent' ? (
            <div className="mt-5 space-y-3 border-2 border-[#10b981] bg-[#06281e] p-4 text-white">
              <p className="font-display text-xl uppercase italic text-[#34d399]">
                TRANSMISSION RECORDED!
              </p>
              <p className="text-xs font-semibold text-emerald-100">
                Thanks, {senderName}! Your message was stored by the backend
                {receipt?.deliveredVia.length
                  ? ` (${receipt.deliveredVia.join(', ')})`
                  : ''}
                .
              </p>
              {receipt?.id && (
                <p className="font-mono text-[10px] text-emerald-300">REF ID: {receipt.id}</p>
              )}
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setReceipt(null);
                  setSenderName('');
                  setSenderEmail('');
                  setEmailTouched(false);
                  setSubject('');
                  setMessage('');
                }}
                className="border-2 border-black bg-[#facc15] px-3 py-2 font-mono text-xs font-black text-[#090d16]"
              >
                NEW MESSAGE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3">
              {/* Honeypot anti-spam field */}
              <input
                type="text"
                name="_gotcha"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="signal-name"
                  className={`font-mono text-xs font-black ${
                    isLight ? 'text-[#0b0e17]' : 'text-[#38bdf8]'
                  }`}
                >
                  NAME *
                </label>
                <input
                  id="signal-name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name"
                  className={`border-2 px-3 py-2 text-sm font-medium outline-none ${
                    isLight
                      ? 'border-black bg-slate-50 text-[#090d16] focus:bg-white'
                      : 'border-white/20 bg-[#090d16] text-white focus:border-[#38bdf8]'
                  }`}
                />
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="signal-email"
                  className={`font-mono text-xs font-black ${
                    isLight ? 'text-[#0b0e17]' : 'text-[#38bdf8]'
                  }`}
                >
                  EMAIL *
                </label>
                <input
                  id="signal-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  aria-invalid={emailInvalid}
                  value={senderEmail}
                  onChange={(e) => {
                    const emailOnly = e.target.value.replace(
                      /[^a-zA-Z0-9.!#$%&'*+/=?^_`{|}~@-]/g,
                      '',
                    );
                    setSenderEmail(emailOnly);
                  }}
                  onBlur={() => setEmailTouched(true)}
                  placeholder="you@domain.com"
                  className={`border-2 px-3 py-2 text-sm font-medium outline-none ${
                    emailInvalid
                      ? 'border-[#ed3d43] bg-[#3b0d14]/20'
                      : isLight
                        ? 'border-black bg-slate-50 text-[#090d16] focus:bg-white'
                        : 'border-white/20 bg-[#090d16] text-white focus:border-[#38bdf8]'
                  }`}
                />
                {emailInvalid && (
                  <p className="font-mono text-[11px] font-bold text-[#ed3d43]">
                    Enter a valid email address only (e.g. name@example.com).
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="signal-subject"
                  className={`font-mono text-xs font-black ${
                    isLight ? 'text-[#0b0e17]' : 'text-[#38bdf8]'
                  }`}
                >
                  SUBJECT
                </label>
                <input
                  id="signal-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship, project, or collaboration"
                  className={`border-2 px-3 py-2 text-sm font-medium outline-none ${
                    isLight
                      ? 'border-black bg-slate-50 text-[#090d16] focus:bg-white'
                      : 'border-white/20 bg-[#090d16] text-white focus:border-[#38bdf8]'
                  }`}
                />
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="signal-message"
                  className={`font-mono text-xs font-black ${
                    isLight ? 'text-[#0b0e17]' : 'text-[#38bdf8]'
                  }`}
                >
                  MESSAGE *
                </label>
                <textarea
                  id="signal-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the project or role..."
                  className={`border-2 px-3 py-2 text-sm font-medium outline-none ${
                    isLight
                      ? 'border-black bg-slate-50 text-[#090d16] focus:bg-white'
                      : 'border-white/20 bg-[#090d16] text-white focus:border-[#38bdf8]'
                  }`}
                />
              </div>

              {errorMsg && (
                <div className="space-y-2 border-2 border-[#ed3d43] bg-[#3b0d14] px-3 py-2 font-mono text-xs font-bold text-red-200">
                  <p>{errorMsg}</p>
                  <a
                    href={`mailto:${portfolioData.contactSection.email}?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(message)}`}
                    className="inline-flex items-center gap-1.5 text-[#facc15] underline"
                  >
                    <EnvelopeSimple size={14} weight="bold" />
                    <span>Open Email Client Instead</span>
                  </a>
                </div>
              )}

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex flex-1 items-center justify-center gap-2 border-3 border-black bg-[#ed3d43] px-4 py-3 font-mono text-xs font-black uppercase text-white shadow-[4px_4px_0_#facc15] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                >
                  <PaperPlaneTilt size={15} weight="bold" />
                  <span>{status === 'sending' ? 'SENDING...' : 'FIRE SIGNAL'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className={`border-2 px-3 py-3 font-mono text-xs font-bold ${
                    isLight
                      ? 'border-black bg-white text-[#090d16]'
                      : 'border-white/25 bg-[#090d16] text-white'
                  }`}
                >
                  CANCEL
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
