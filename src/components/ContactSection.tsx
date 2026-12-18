import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, PaperPlaneTilt } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

export function ContactSection() {
  const reducedMotion = Boolean(useReducedMotion());
  const [copied, setCopied] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contactSection.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setErrorMsg('Please enter your name, email, and project message.');
      return;
    }
    if (!senderEmail.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg('');
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
    }, 500);
  };

  return (
    <section
      id="contact"
      className="flex flex-1 items-center bg-[#315dff] px-4 py-16 text-white sm:px-8 lg:px-16"
    >
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-5 lg:col-span-7"
        >
          <p className="font-mono text-xs font-bold text-[#dde4ff]">
            {portfolioData.contactSection.kicker}
          </p>
          <h1 className="text-4xl font-bold leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-[56px]">
            {portfolioData.contactSection.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="max-w-[55ch] text-base leading-relaxed text-[#e3e9ff] sm:text-lg">
            {portfolioData.contactSection.body}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            {portfolioData.contactSection.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-white/30 bg-[#0b101a]/25 px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:bg-[#0b101a]/55"
              >
                <span>{social.label}</span>
                <ArrowUpRight size={14} weight="bold" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white p-7 text-[#0b101a] shadow-xl lg:col-span-5"
        >
          <p className="font-mono text-[11px] font-bold text-[#315dff]">
            {portfolioData.contactSection.cardEyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0b101a]">
            {portfolioData.contactSection.cardTitle}
          </h2>

          <div className="mt-4 flex items-center justify-between gap-3 border border-[#0b101a]/15 bg-[#f4f2ec] px-4 py-3">
            <span className="truncate font-mono text-sm font-medium text-[#0b101a]">
              {portfolioData.contactSection.email}
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex shrink-0 items-center gap-1.5 bg-[#0b101a] px-3 py-1.5 font-mono text-[11px] font-semibold text-white hover:bg-[#1e293b]"
            >
              {copied ? <Check size={14} weight="bold" /> : <Copy size={14} weight="bold" />}
              <span>{copied ? 'COPIED' : 'COPY'}</span>
            </button>
          </div>

          {!formOpen ? (
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className="mt-5 flex w-full items-center justify-between bg-[#ed3d43] px-5 py-4 text-sm font-bold tracking-[0.06em] text-white transition-all hover:bg-[#dc2f35] active:scale-[0.985]"
            >
              <span className="whitespace-nowrap">{portfolioData.contactSection.ctaLabel}</span>
              <ArrowUpRight size={18} weight="bold" />
            </button>
          ) : status === 'sent' ? (
            <div className="mt-5 space-y-3 border border-emerald-600/30 bg-emerald-50 p-4">
              <p className="text-sm font-bold text-emerald-950">
                Transmission received. Thank you, {senderName}.
              </p>
              <p className="text-xs text-emerald-800">
                Connect this form to Formspree, Resend, or your backend endpoint when deploying.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setSenderName('');
                  setSenderEmail('');
                  setMessage('');
                }}
                className="bg-[#0b101a] px-3 py-2 font-mono text-xs font-semibold text-white"
              >
                NEW MESSAGE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="signal-name" className="font-mono text-xs font-bold text-[#0b101a]">
                  NAME
                </label>
                <input
                  id="signal-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full border border-[#0b101a]/30 bg-white px-3 py-2.5 text-sm text-[#0b101a] placeholder:text-[#6b7280] focus:border-[#315dff] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="signal-email" className="font-mono text-xs font-bold text-[#0b101a]">
                  EMAIL
                </label>
                <input
                  id="signal-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@studio.com"
                  className="w-full border border-[#0b101a]/30 bg-white px-3 py-2.5 text-sm text-[#0b101a] placeholder:text-[#6b7280] focus:border-[#315dff] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="signal-msg" className="font-mono text-xs font-bold text-[#0b101a]">
                  PROJECT BRIEF
                </label>
                <textarea
                  id="signal-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about what we are building..."
                  className="w-full border border-[#0b101a]/30 bg-white px-3 py-2.5 text-sm text-[#0b101a] placeholder:text-[#6b7280] focus:border-[#315dff] focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-semibold text-[#b91c1c]">
                  {errorMsg}
                </p>
              )}

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#ed3d43] px-5 py-3.5 text-xs font-bold tracking-[0.08em] text-white transition-all hover:bg-[#dc2f35] disabled:opacity-60"
                >
                  <PaperPlaneTilt size={16} weight="bold" />
                  <span>{status === 'sending' ? 'SENDING...' : 'DISPATCH SIGNAL'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="border border-[#0b101a]/25 px-4 py-3.5 font-mono text-xs font-semibold text-[#0b101a] hover:border-[#0b101a]"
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
