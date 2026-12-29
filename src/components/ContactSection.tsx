import { ArrowUpRight, Check, Copy, PaperPlaneTilt } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { portfolioData } from '../data/portfolioData';
import { ComicBurstBadge } from './ComicBurstBadge';
import { Magnet } from './reactbits/Magnet';
import { SplitText } from './reactbits/SplitText';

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
    }, 450);
  };

  return (
    <section
      id="contact"
      className="comic-cobalt-bg flex flex-1 items-center px-4 py-12 text-white sm:px-8 lg:px-14"
    >
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 250, damping: 24 }}
          className="space-y-5 lg:col-span-7"
        >
          <span className="comic-skew-tag inline-block border-2 border-[#0b0e17] bg-[#facc15] px-3 py-1 font-mono text-xs font-black uppercase tracking-[0.14em] text-[#0b0e17] shadow-[3px_3px_0_#0b0e17]">
            {portfolioData.contactSection.kicker}
          </span>

          <h1 className="font-display text-5xl uppercase italic leading-[0.94] tracking-tight text-white comic-title-shadow-dark sm:text-6xl lg:text-[70px]">
            {portfolioData.contactSection.titleLines.map((line, i) => (
              <span key={line} className="block">
                <SplitText text={line} delay={i * 0.08} stagger={0.025} />
              </span>
            ))}
          </h1>

          <p className="max-w-[56ch] border-3 border-[#0b0e17] bg-[#0b0e17]/80 p-4 text-sm font-medium leading-relaxed text-white shadow-[5px_5px_0_#facc15] sm:text-base">
            {portfolioData.contactSection.body}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            {portfolioData.contactSection.socials.map((social) => (
              <Magnet key={social.label} strength={0.22}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border-3 border-[#0b0e17] bg-[#faf6ea] px-4 py-2.5 font-mono text-xs font-black text-[#0b0e17] shadow-[4px_4px_0_#0b0e17] transition-transform hover:-translate-y-0.5"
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
          className="comic-panel relative bg-[#faf6ea] p-7 text-[#0b0e17] lg:col-span-5"
        >
          <ComicBurstBadge
            label={copied ? 'COPIED!' : 'PING!'}
            bgColor={copied ? '#10b981' : '#facc15'}
            className="absolute -right-3 -top-5 h-12 w-20 rotate-6"
          />

          <p className="font-mono text-[11px] font-black tracking-[0.14em] text-[#ed3d43]">
            {portfolioData.contactSection.cardEyebrow}
          </p>
          <h2 className="mt-1 font-display text-4xl uppercase italic tracking-tight text-[#0b0e17]">
            {portfolioData.contactSection.cardTitle}
          </h2>

          <div className="mt-4 flex items-center justify-between gap-3 border-3 border-[#0b0e17] bg-white px-4 py-3">
            <span className="truncate font-mono text-xs font-bold text-[#0b0e17] sm:text-sm">
              {portfolioData.contactSection.email}
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex shrink-0 items-center gap-1.5 border-2 border-[#0b0e17] bg-[#facc15] px-3 py-1.5 font-mono text-[11px] font-black text-[#0b0e17] transition-transform hover:-translate-y-0.5"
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
                className="flex w-full items-center justify-between border-3 border-[#0b0e17] bg-[#ed3d43] px-5 py-4 font-mono text-xs font-black uppercase tracking-[0.12em] text-white shadow-[5px_5px_0_#0b0e17] transition-transform hover:-translate-y-0.5"
              >
                <span>{portfolioData.contactSection.ctaLabel}</span>
                <ArrowUpRight size={18} weight="bold" />
              </button>
            </Magnet>
          ) : status === 'sent' ? (
            <div className="mt-5 space-y-3 border-3 border-[#0b0e17] bg-[#d1fae5] p-4">
              <p className="font-display text-xl uppercase italic text-[#064e3b]">
                TRANSMISSION SENT!
              </p>
              <p className="text-xs font-semibold text-[#065f46]">
                Thanks, {senderName}! You can also reach out directly at{' '}
                <span className="underline">{portfolioData.contactSection.email}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setSenderName('');
                  setSenderEmail('');
                  setMessage('');
                }}
                className="border-2 border-[#0b0e17] bg-[#0b0e17] px-3 py-2 font-mono text-xs font-bold text-white"
              >
                NEW MESSAGE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
              <div className="flex flex-col gap-1">
                <label htmlFor="signal-name" className="font-mono text-xs font-black">
                  NAME
                </label>
                <input
                  id="signal-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name"
                  className="border-2 border-[#0b0e17] bg-white px-3 py-2 text-sm font-medium outline-none focus:bg-[#fefce8]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="signal-email" className="font-mono text-xs font-black">
                  EMAIL
                </label>
                <input
                  id="signal-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="border-2 border-[#0b0e17] bg-white px-3 py-2 text-sm font-medium outline-none focus:bg-[#fefce8]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="signal-message" className="font-mono text-xs font-black">
                  MESSAGE
                </label>
                <textarea
                  id="signal-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the project or role..."
                  className="border-2 border-[#0b0e17] bg-white px-3 py-2 text-sm font-medium outline-none focus:bg-[#fefce8]"
                />
              </div>

              {errorMsg && (
                <p className="border-2 border-[#0b0e17] bg-[#fee2e2] px-3 py-1.5 font-mono text-xs font-bold text-[#991b1b]">
                  {errorMsg}
                </p>
              )}

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex flex-1 items-center justify-center gap-2 border-3 border-[#0b0e17] bg-[#ed3d43] px-4 py-3 font-mono text-xs font-black uppercase text-white shadow-[4px_4px_0_#0b0e17] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                >
                  <PaperPlaneTilt size={15} weight="bold" />
                  <span>{status === 'sending' ? 'SENDING...' : 'FIRE SIGNAL'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="border-2 border-[#0b0e17] bg-white px-3 py-3 font-mono text-xs font-bold text-[#0b0e17]"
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
