import {
  Cube,
  Disc,
  FilmSlate,
  Lightning,
  Plus,
  Sparkle,
  Trash,
  Waveform,
  X,
} from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { portfolioData, type InterestItem } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';
import { ComicBurstBadge } from './ComicBurstBadge';
import { Magnet } from './reactbits/Magnet';
import { SplitText } from './reactbits/SplitText';
import { SpotlightCard } from './reactbits/SpotlightCard';
import { TiltedCard } from './reactbits/TiltedCard';

interface ShelfSectionProps {
  theme: ThemeMode;
}

const CUSTOM_STORAGE_KEY = 'sujay-custom-interests-v1';

function loadCustomInterests(): InterestItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function InterestVisualStage({
  visual,
  active,
  burstLabel,
  reducedMotion,
}: {
  visual: InterestItem['visual'];
  active: boolean;
  burstLabel: string;
  reducedMotion: boolean;
}) {
  const animateMotion = active && !reducedMotion;

  return (
    <div className="relative flex h-36 items-center justify-center overflow-hidden border-3 border-black bg-[#090d16]">
      <div aria-hidden="true" className="comic-speed-rays pointer-events-none absolute inset-0" />

      {visual === 'voice' && (
        <div className="relative z-10 flex h-20 items-center gap-2">
          {[0.45, 0.85, 1, 0.65, 0.95, 0.55, 0.8, 0.4].map((peak, i) => (
            <motion.span
              key={i}
              className="w-2.5 rounded-sm border border-black bg-[#38bdf8]"
              animate={
                animateMotion
                  ? { height: [16, Math.round(peak * 68), 22], backgroundColor: '#facc15' }
                  : { height: Math.round(peak * 38), backgroundColor: '#38bdf8' }
              }
              transition={
                animateMotion
                  ? { duration: 0.55, repeat: Infinity, repeatType: 'mirror', delay: i * 0.07 }
                  : { duration: 0.25 }
              }
            />
          ))}
        </div>
      )}

      {visual === 'mesh3d' && (
        <motion.svg
          viewBox="0 0 120 120"
          className="relative z-10 h-24 w-24"
          animate={animateMotion ? { rotate: 360, scale: 1.08 } : { rotate: 0, scale: 1 }}
          transition={
            animateMotion
              ? { rotate: { duration: 4.5, repeat: Infinity, ease: 'linear' }, scale: { duration: 0.3 } }
              : { duration: 0.35 }
          }
        >
          <polygon
            points="60,12 104,36 104,84 60,108 16,84 16,36"
            fill="none"
            stroke={animateMotion ? '#facc15' : '#38bdf8'}
            strokeWidth="3.5"
          />
          <polyline
            points="16,36 60,60 104,36"
            fill="none"
            stroke="#ed3d43"
            strokeWidth="3"
          />
          <line x1="60" y1="60" x2="60" y2="108" stroke="#ed3d43" strokeWidth="3" />
          <circle cx="60" cy="60" r="6" fill="#facc15" />
          <circle cx="60" cy="12" r="4.5" fill="#38bdf8" />
          <circle cx="104" cy="36" r="4.5" fill="#38bdf8" />
          <circle cx="16" cy="36" r="4.5" fill="#38bdf8" />
        </motion.svg>
      )}

      {visual === 'hackathon' && (
        <motion.div
          className="relative z-10 flex items-center gap-3 pr-14"
          animate={animateMotion ? { scale: [1, 1.08, 1], rotate: [-1.5, 1.5, -1.5] } : { scale: 1, rotate: 0 }}
          transition={animateMotion ? { duration: 0.7, repeat: Infinity } : { duration: 0.25 }}
        >
          <div className="flex size-14 shrink-0 items-center justify-center border-3 border-black bg-[#facc15] text-[#090d16] shadow-[4px_4px_0_#ed3d43]">
            <Lightning size={28} weight="fill" />
          </div>
          <span className="font-display text-2xl uppercase italic tracking-wider text-white sm:text-3xl">
            {active ? 'SHIPPED!' : '24:00:00'}
          </span>
        </motion.div>
      )}

      {visual === 'cinema' && (
        <div className="relative z-10 flex items-center gap-4">
          <motion.svg
            viewBox="0 0 90 90"
            className="h-20 w-20"
            animate={animateMotion ? { rotate: 360 } : { rotate: 0 }}
            transition={
              animateMotion ? { duration: 2.2, repeat: Infinity, ease: 'linear' } : { duration: 0.3 }
            }
          >
            <circle cx="45" cy="45" r="38" fill="#1e293b" stroke="#facc15" strokeWidth="4" />
            <circle cx="45" cy="22" r="8" fill="#090d16" stroke="#38bdf8" strokeWidth="2.5" />
            <circle cx="45" cy="68" r="8" fill="#090d16" stroke="#38bdf8" strokeWidth="2.5" />
            <circle cx="22" cy="45" r="8" fill="#090d16" stroke="#38bdf8" strokeWidth="2.5" />
            <circle cx="68" cy="45" r="8" fill="#090d16" stroke="#38bdf8" strokeWidth="2.5" />
            <circle cx="45" cy="45" r="6" fill="#ed3d43" />
          </motion.svg>
          <FilmSlate size={34} weight="fill" className={animateMotion ? 'text-[#facc15]' : 'text-slate-300'} />
        </div>
      )}

      {(visual === 'audio' || visual === 'custom') && (
        <div className="relative z-10 flex items-center gap-4">
          <motion.svg
            viewBox="0 0 90 90"
            className="h-20 w-20"
            animate={animateMotion ? { rotate: 360 } : { rotate: 0 }}
            transition={
              animateMotion ? { duration: 1.8, repeat: Infinity, ease: 'linear' } : { duration: 0.3 }
            }
          >
            <circle cx="45" cy="45" r="38" fill="#0f172a" stroke="#38bdf8" strokeWidth="4" />
            <circle cx="45" cy="45" r="26" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="8 6" />
            <circle cx="45" cy="45" r="14" fill={visual === 'custom' ? '#10b981' : '#ed3d43'} stroke="#090d16" strokeWidth="2.5" />
            <circle cx="45" cy="45" r="4.5" fill="#facc15" />
          </motion.svg>
          {visual === 'custom' ? (
            <Sparkle size={30} weight="fill" className={animateMotion ? 'text-[#facc15]' : 'text-emerald-400'} />
          ) : (
            <Waveform size={32} weight="bold" className={animateMotion ? 'text-[#facc15]' : 'text-[#38bdf8]'} />
          )}
        </div>
      )}

      <ComicBurstBadge
        label={burstLabel}
        bgColor={active ? '#facc15' : '#ffffff'}
        className="absolute right-2.5 top-2.5 z-20 h-10 w-18"
      />
    </div>
  );
}

const SURFACE_MAP: Record<
  InterestItem['surface'],
  { bg: string; spotlight: string; shadow: string }
> = {
  obsidian: {
    bg: 'bg-[#111827] text-white',
    spotlight: 'rgba(250, 204, 21, 0.16)',
    shadow: 'spider-panel-yellow',
  },
  cobalt: {
    bg: 'bg-[#0f1f4a] text-white',
    spotlight: 'rgba(56, 189, 248, 0.22)',
    shadow: 'spider-panel-cyan',
  },
  crimson: {
    bg: 'bg-[#3b0f1b] text-white',
    spotlight: 'rgba(237, 61, 67, 0.24)',
    shadow: 'spider-panel-crimson',
  },
};

export function ShelfSection({ theme }: ShelfSectionProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const isLight = theme === 'light';
  const [activeIds, setActiveIds] = useState<Record<string, boolean>>({});
  const [customInterests, setCustomInterests] = useState<InterestItem[]>(loadCustomInterests);
  const [addOpen, setAddOpen] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newKicker, setNewKicker] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newTags, setNewTags] = useState('');
  const [formError, setFormError] = useState('');

  const allInterests: InterestItem[] = [...portfolioData.interests, ...customInterests];

  const toggleInterest = (id: string) => {
    setActiveIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddInterest = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) {
      setFormError('Please enter both an interest title and a short description.');
      return;
    }

    const words = newTitle.trim().toUpperCase().split(/\s+/);
    const mid = Math.ceil(words.length / 2);
    const line1 = words.slice(0, mid).join(' ') || newTitle.toUpperCase();
    const line2 = words.slice(mid).join(' ') || 'INTEREST';
    const nextNum = String(allInterests.length + 1).padStart(2, '0');
    const tags = newTags
      .split(',')
      .map((t) => t.trim().toUpperCase())
      .filter(Boolean)
      .slice(0, 3);

    const created: InterestItem = {
      id: `custom-${Date.now()}`,
      code: `${nextNum} / PERSONAL`,
      kicker: newKicker.trim().toUpperCase() || 'PERSONAL INTEREST',
      titleLines: [line1, line2],
      description: newDesc.trim(),
      surface: allInterests.length % 3 === 0 ? 'cobalt' : allInterests.length % 3 === 1 ? 'obsidian' : 'crimson',
      visual: 'custom',
      actionIdleLabel: 'BOOST INTEREST',
      actionActiveLabel: 'RESET BOOST',
      burstIdle: 'NEW',
      burstActive: 'MAX!',
      tags: tags.length > 0 ? tags : ['PERSONAL', 'RECORD'],
      stats: [
        { label: 'RECORD TYPE', value: 'Added to Personal Log' },
        { label: 'STATUS', value: 'Active Inspiration' },
      ],
    };

    const nextList = [...customInterests, created];
    setCustomInterests(nextList);
    window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(nextList));
    setNewTitle('');
    setNewKicker('');
    setNewDesc('');
    setNewTags('');
    setFormError('');
    setAddOpen(false);
  };

  const handleRemoveCustom = (id: string) => {
    const nextList = customInterests.filter((item) => item.id !== id);
    setCustomInterests(nextList);
    window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(nextList));
  };

  const getVisualIcon = (visual: InterestItem['visual']) => {
    if (visual === 'voice') return <Waveform size={15} weight="bold" />;
    if (visual === 'mesh3d') return <Cube size={15} weight="bold" />;
    if (visual === 'hackathon') return <Lightning size={15} weight="fill" />;
    if (visual === 'cinema') return <FilmSlate size={15} weight="fill" />;
    if (visual === 'audio') return <Disc size={15} weight="fill" />;
    return <Sparkle size={15} weight="fill" />;
  };

  return (
    <section
      id="interests"
      className="comic-noir-bg flex flex-1 items-center px-4 py-7 sm:px-8 sm:py-10 lg:px-14"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        {/* Header + Add Interest Record Button */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 250, damping: 24 }}
          className={`flex flex-col justify-between gap-5 border-b-4 pb-5 sm:gap-6 sm:pb-6 lg:flex-row lg:items-end ${
            isLight ? 'border-black' : 'border-white/15'
          }`}
        >
          <div className="max-w-3xl space-y-2.5 sm:space-y-3">
            <span
              className={`comic-skew-tag inline-block border-2 border-black px-3 py-1 font-mono text-[11px] font-black uppercase tracking-[0.14em] sm:text-xs ${
                isLight
                  ? 'bg-white text-[#ed3d43] shadow-[-3px_3px_0_#06b6d4,3px_3px_0_#ed3d43]'
                  : 'bg-[#facc15] text-[#090d16] shadow-[3px_3px_0_#ed3d43]'
              }`}
            >
              {portfolioData.interestsSection.eyebrow}
            </span>
            <h1 className="font-display text-4xl uppercase italic leading-[0.94] tracking-tight sm:text-5xl lg:text-6xl">
              <span className={`block comic-title-shadow ${isLight ? 'text-[#0b0e17]' : 'text-white'}`}>
                <SplitText text={portfolioData.interestsSection.titleLines[0]} stagger={0.025} />
              </span>
              <span
                className={`block comic-title-shadow-accent ${
                  isLight ? 'text-[#ed3d43]' : 'text-[#facc15]'
                }`}
              >
                <SplitText
                  text={portfolioData.interestsSection.titleLines[1]}
                  delay={0.14}
                  stagger={0.025}
                />
              </span>
            </h1>
            <p
              className={`max-w-[64ch] text-sm font-medium leading-relaxed sm:text-base ${
                isLight ? 'text-[#334155]' : 'text-slate-300'
              }`}
            >
              {portfolioData.interestsSection.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`border-2 border-black px-3 py-2 font-mono text-xs font-black ${
                isLight ? 'bg-white text-[#0b0e17]' : 'bg-[#111827] text-[#38bdf8]'
              }`}
            >
              {allInterests.length} RECORDED
            </span>
            <Magnet strength={0.2}>
              <button
                type="button"
                onClick={() => setAddOpen((v) => !v)}
                className="inline-flex items-center gap-2 border-3 border-black bg-[#ed3d43] px-4 py-2.5 font-mono text-xs font-black uppercase tracking-[0.1em] text-white shadow-[4px_4px_0_#facc15] transition-transform hover:-translate-y-0.5"
              >
                {addOpen ? <X size={15} weight="bold" /> : <Plus size={15} weight="bold" />}
                <span>{addOpen ? 'CLOSE FORM' : 'ADD INTEREST'}</span>
              </button>
            </Magnet>
          </div>
        </motion.div>

        {/* Inline Add Interest Record Form */}
        {addOpen && (
          <motion.form
            onSubmit={handleAddInterest}
            initial={reducedMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`spider-panel mt-6 grid grid-cols-1 gap-4 p-5 sm:grid-cols-12 ${
              isLight ? 'bg-white text-[#0b0e17]' : 'bg-[#111827] text-white'
            }`}
          >
            <div className="sm:col-span-4">
              <label htmlFor="int-title" className="block font-mono text-xs font-black">
                INTEREST TITLE *
              </label>
              <input
                id="int-title"
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Open Source Tools"
                className={`mt-1 w-full border-2 px-3 py-2 text-sm outline-none ${
                  isLight ? 'border-black bg-slate-50' : 'border-white/20 bg-[#090d16] text-white'
                }`}
              />
            </div>
            <div className="sm:col-span-4">
              <label htmlFor="int-kicker" className="block font-mono text-xs font-black">
                CATEGORY TAG
              </label>
              <input
                id="int-kicker"
                type="text"
                value={newKicker}
                onChange={(e) => setNewKicker(e.target.value)}
                placeholder="e.g. SYSTEM DESIGN"
                className={`mt-1 w-full border-2 px-3 py-2 text-sm outline-none ${
                  isLight ? 'border-black bg-slate-50' : 'border-white/20 bg-[#090d16] text-white'
                }`}
              />
            </div>
            <div className="sm:col-span-4">
              <label htmlFor="int-tags" className="block font-mono text-xs font-black">
                TAGS (COMMA SEPARATED)
              </label>
              <input
                id="int-tags"
                type="text"
                value={newTags}
                onChange={(e) => setNewTags(e.target.value)}
                placeholder="e.g. AI, DESIGN, CLI"
                className={`mt-1 w-full border-2 px-3 py-2 text-sm outline-none ${
                  isLight ? 'border-black bg-slate-50' : 'border-white/20 bg-[#090d16] text-white'
                }`}
              />
            </div>
            <div className="sm:col-span-9">
              <label htmlFor="int-desc" className="block font-mono text-xs font-black">
                SHORT NOTE / DETAILS *
              </label>
              <input
                id="int-desc"
                type="text"
                required
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Short note about this interest..."
                className={`mt-1 w-full border-2 px-3 py-2 text-sm outline-none ${
                  isLight ? 'border-black bg-slate-50' : 'border-white/20 bg-[#090d16] text-white'
                }`}
              />
            </div>
            <div className="flex items-end sm:col-span-3">
              <button
                type="submit"
                className="w-full border-3 border-black bg-[#facc15] px-4 py-2.5 font-mono text-xs font-black uppercase text-[#090d16] shadow-[4px_4px_0_#000] transition-transform hover:-translate-y-0.5"
              >
                SAVE TO RECORD
              </button>
            </div>
            {formError && (
              <p className="font-mono text-xs font-bold text-[#ed3d43] sm:col-span-12">{formError}</p>
            )}
          </motion.form>
        )}

        {/* Comic Multi-Panel Interests Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {allInterests.map((item, idx) => {
            const style = SURFACE_MAP[item.surface];
            const isActive = Boolean(activeIds[item.id]);
            const isCustom = item.visual === 'custom';
            const spanClass =
              idx < 2 && allInterests.length >= 5 ? 'lg:col-span-3' : 'lg:col-span-2';

            return (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 250, damping: 22, delay: idx * 0.04 }}
                className={spanClass}
              >
                <TiltedCard rotateAmplitude={6} scaleOnHover={1.015}>
                  <SpotlightCard
                    spotlightColor={style.spotlight}
                    className={`${style.shadow} ${style.bg} relative flex h-full flex-col justify-between p-5`}
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`border-2 border-black px-2.5 py-0.5 font-mono text-[10px] font-black uppercase ${
                              isLight ? 'bg-white text-[#090d16]' : 'bg-[#facc15] text-[#090d16]'
                            }`}
                          >
                            {item.code}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="border border-white/25 bg-black/45 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                              {item.kicker}
                            </span>
                            {isCustom && (
                              <button
                                type="button"
                                onClick={() => handleRemoveCustom(item.id)}
                                aria-label="Remove custom interest"
                                className="border border-white/30 bg-black/40 p-1 text-red-300 hover:bg-red-600 hover:text-white"
                              >
                                <Trash size={12} weight="bold" />
                              </button>
                            )}
                          </div>
                        </div>

                        <h2 className="font-display text-3xl uppercase italic leading-[0.95] tracking-tight text-white">
                          <span className="block">{item.titleLines[0]}</span>
                          <span className="block text-[#facc15]">{item.titleLines[1]}</span>
                        </h2>

                        <InterestVisualStage
                          visual={item.visual}
                          active={isActive}
                          burstLabel={isActive ? item.burstActive : item.burstIdle}
                          reducedMotion={reducedMotion}
                        />

                        <p className="text-sm leading-relaxed text-slate-200">{item.description}</p>
                      </div>

                      <div className="mt-5 space-y-3 border-t-2 border-white/15 pt-4">
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {item.stats.map((stat) => (
                            <div key={stat.label} className="border border-white/20 bg-black/30 px-2.5 py-1.5">
                              <p className="font-mono text-[9px] font-bold text-[#facc15]">
                                {stat.label}
                              </p>
                              <p className="mt-0.5 text-xs font-semibold text-white">{stat.value}</p>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="border border-white/25 bg-black/40 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-200"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <Magnet strength={0.18} className="w-full">
                          <button
                            type="button"
                            onClick={() => toggleInterest(item.id)}
                            className={`inline-flex w-full items-center justify-center gap-2 border-2 border-black px-4 py-2.5 font-mono text-xs font-black uppercase tracking-[0.1em] shadow-[3px_3px_0_#000] transition-transform hover:-translate-y-0.5 ${
                              isLight
                                ? 'bg-white text-[#090d16]'
                                : 'bg-[#facc15] text-[#090d16]'
                            }`}
                          >
                            {getVisualIcon(item.visual)}
                            <span>{isActive ? item.actionActiveLabel : item.actionIdleLabel}</span>
                          </button>
                        </Magnet>
                      </div>
                    </div>
                  </SpotlightCard>
                </TiltedCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
