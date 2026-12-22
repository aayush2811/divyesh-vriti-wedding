import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CornerFiligree, GaneshaIcon, GoldDivider } from './OrnamentalSVGs';
import { playSealBreakChime } from '../utils/weddingAudio';

interface EnvelopeHeroProps {
  isOpen: boolean;
  onOpenStart: () => void;
  onUnveiled: () => void;
}

export function EnvelopeHero({ isOpen, onOpenStart, onUnveiled }: EnvelopeHeroProps) {
  const [doorsOpen, setDoorsOpen] = useState(isOpen);
  const [burstKey, setBurstKey] = useState(0);

  const isOpened = isOpen || doorsOpen;

  const sparkles = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => {
      const angle = (i / 24) * Math.PI * 2 + (i % 3) * 0.14;
      const dist = 70 + ((i * 37) % 120);
      return {
        id: i,
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist - 14,
        size: 5 + (i % 4) * 3,
        delay: (i % 5) * 0.03,
        isPetal: i % 4 === 0,
      };
    });
  }, []);

  const handleOpen = () => {
    if (isOpened) return;
    playSealBreakChime();
    onOpenStart();
    setBurstKey((k) => k + 1);
    setDoorsOpen(true);
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full overflow-hidden heritage-canvas-bg flex flex-col items-center justify-between px-4 py-6 sm:py-8"
    >
      {/* Subtle gold inner border framing the heritage hero */}
      <div className="pointer-events-none absolute inset-3 sm:inset-5 border border-[#D4AF37]/40 rounded-sm" />
      <CornerFiligree className="pointer-events-none absolute top-3 left-3 sm:top-5 sm:left-5 w-9 h-9 sm:w-12 sm:h-12 opacity-80" color="#B08620" />
      <CornerFiligree className="pointer-events-none absolute top-3 right-3 sm:top-5 sm:right-5 w-9 h-9 sm:w-12 sm:h-12 -scale-x-100 opacity-80" color="#B08620" />
      <CornerFiligree className="pointer-events-none absolute bottom-3 left-3 sm:bottom-5 sm:left-5 w-9 h-9 sm:w-12 sm:h-12 -scale-y-100 opacity-80" color="#B08620" />
      <CornerFiligree className="pointer-events-none absolute bottom-3 right-3 sm:bottom-5 sm:right-5 w-9 h-9 sm:w-12 sm:h-12 -scale-x-100 -scale-y-100 opacity-80" color="#B08620" />

      {/* TOP AUSPICIOUS HEADERS */}
      <motion.header
        initial={{ opacity: 0, filter: 'blur(6px)', y: -10 }}
        animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex flex-col items-center text-center pt-7 sm:pt-3 max-w-[480px]"
      >
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-guj-serif text-[11px] sm:text-xs tracking-wide text-[#5B0E1E] font-semibold">
          <span>॥ શ્રી આદિનાથાય નમઃ ॥</span>
          <span className="text-[#B08620]">•</span>
          <span>॥ શ્રી ગણેશાય નમઃ ॥</span>
          <span className="text-[#B08620] hidden sm:inline">•</span>
          <span className="w-full sm:w-auto text-center">॥ શ્રી બહુચર માતાય નમઃ ॥</span>
        </div>

        <p className="mt-2 font-royal text-[10px] tracking-[0.34em] uppercase text-[#9A7418]">
          Royal Wedding Invitation • E-Kankotri
        </p>
        <GoldDivider className="mt-2 w-44" tone="maroon" />
      </motion.header>

      {/* CENTERPIECE: 3D OPENING RAJASTHANI HAVELI PALACE DOORS */}
      <div className="relative z-20 my-auto flex w-full max-w-[410px] flex-col items-center justify-center py-4">
        <div
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleOpen();
          }}
          aria-label="Tap to open palace wedding doors"
          style={{ perspective: '1400px' }}
          className={`relative w-full aspect-[3/4] max-h-[64svh] rounded-t-[180px] rounded-b-2xl border-2 border-[#D4AF37]/85 bg-[#3D0712] shadow-[0_28px_60px_rgba(61,7,18,0.38)] overflow-hidden focus:outline-none ${
            !isOpened ? 'cursor-pointer' : 'cursor-default'
          }`}
        >
          {/* 1. INSIDE THE PALACE: Sunlit Courtyard & Lotus Fountain */}
          <motion.div
            animate={{ scale: isOpened ? 1.07 : 1 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src="/assets/haveli-courtyard.jpg"
              alt="Sunlit Rajasthani palace courtyard with lotus fountain"
              className="w-full h-full object-cover"
            />
            {/* Soft warm vignette for crisp typography */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#2A050D]/75 via-[#FAF3E8]/15 to-[#FAF3E8]/55" />
          </motion.div>

          {/* Unveiled Invitation Overlay Inside Courtyard */}
          <AnimatePresence>
            {isOpened && (
              <motion.div
                initial={{ opacity: 0, filter: 'blur(8px)', y: 16 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                transition={{ delay: 0.45, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 z-10 flex flex-col items-center justify-between px-5 py-8 text-center"
              >
                <div className="mt-2 rounded-2xl bg-[#FAF3E8]/88 backdrop-blur-sm border border-[#D4AF37]/65 px-5 py-4 shadow-lg">
                  <GaneshaIcon variant="ivory" className="w-12 h-12 mx-auto mb-1" />
                  <p className="font-guj-serif text-[11px] tracking-wider text-[#9A7418]">
                    ॥ શુભ લગ્નોત્સવ ॥
                  </p>
                  <h1 className="mt-1 font-guj-serif text-2xl sm:text-3xl font-extrabold text-[#5B0E1E]">
                    ચિ. દિવ્યેશ
                  </h1>
                  <span className="block font-script text-2xl text-[#B08620] -my-0.5 leading-none">
                    weds
                  </span>
                  <h1 className="font-guj-serif text-2xl sm:text-3xl font-extrabold text-[#5B0E1E]">
                    ચિ. વિર્તિ
                  </h1>
                </div>

                <div className="rounded-full border border-[#F3DF9B]/80 bg-[#4A0A18]/90 px-5 py-2 text-[#F3DF9B] shadow-md backdrop-blur-sm">
                  <p className="font-royal text-[11px] tracking-[0.22em] font-semibold">
                    24 • 25 • 26 JAN 2027 • AHMEDABAD
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 2. LEFT & RIGHT 3D CARVED PALACE DOORS */}
          {/* Left Carved Door */}
          <motion.div
            initial={false}
            animate={{ rotateY: isOpened ? -115 : 0 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
              zIndex: 25,
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r border-[#D4AF37]/75 shadow-[6px_0_24px_rgba(0,0,0,0.5)]"
          >
            <div
              className="h-full w-full p-2.5 sm:p-3 flex flex-col justify-between"
              style={{
                background: 'linear-gradient(135deg, #5E1022 0%, #3F0714 55%, #2B040D 100%)',
              }}
            >
              {/* Carved door recessed panels */}
              <div className="flex-1 rounded-t-[80px] border border-[#D4AF37]/50 bg-[#4A0A18]/60 p-2 flex flex-col gap-2">
                <div className="flex-1 rounded-t-[64px] border border-[#D4AF37]/35 shadow-inner" />
                <div className="h-1/3 rounded-md border border-[#D4AF37]/35 shadow-inner" />
                <div className="h-1/4 rounded-md border border-[#D4AF37]/35 shadow-inner" />
              </div>
              {/* Brass door handle ring */}
              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 h-7 w-2.5 rounded-full border border-[#F3DF9B] bg-gradient-to-b from-[#F3DF9B] to-[#9A7418] shadow" />
            </div>
          </motion.div>

          {/* Right Carved Door */}
          <motion.div
            initial={false}
            animate={{ rotateY: isOpened ? 115 : 0 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: 'right center',
              transformStyle: 'preserve-3d',
              zIndex: 25,
            }}
            className="pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l border-[#D4AF37]/75 shadow-[-6px_0_24px_rgba(0,0,0,0.5)]"
          >
            <div
              className="h-full w-full p-2.5 sm:p-3 flex flex-col justify-between"
              style={{
                background: 'linear-gradient(225deg, #5E1022 0%, #3F0714 55%, #2B040D 100%)',
              }}
            >
              <div className="flex-1 rounded-t-[80px] border border-[#D4AF37]/50 bg-[#4A0A18]/60 p-2 flex flex-col gap-2">
                <div className="flex-1 rounded-t-[64px] border border-[#D4AF37]/35 shadow-inner" />
                <div className="h-1/3 rounded-md border border-[#D4AF37]/35 shadow-inner" />
                <div className="h-1/4 rounded-md border border-[#D4AF37]/35 shadow-inner" />
              </div>
              {/* Brass door handle ring */}
              <div className="absolute left-2.5 top-1/2 -translate-y-1/2 h-7 w-2.5 rounded-full border border-[#F3DF9B] bg-gradient-to-b from-[#F3DF9B] to-[#9A7418] shadow" />
            </div>
          </motion.div>

          {/* 3. CENTER CLOSED DOOR MEDALLION & CALLIGRAPHY (fades cleanly as doors swing open) */}
          <AnimatePresence>
            {!isOpened && (
              <motion.div
                key="door-front-crest"
                exit={{ opacity: 0, scale: 1.12 }}
                transition={{ duration: 0.35 }}
                style={{ zIndex: 35 }}
                className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center"
              >
                {/* Ganesha Gold Wax Seal */}
                <div
                  className="relative flex h-[84px] w-[84px] sm:h-[92px] sm:w-[92px] items-center justify-center rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle at 32% 28%, #FFF3BD 0%, #E5C153 28%, #C49724 62%, #7D590E 100%)',
                    boxShadow:
                      '0 12px 28px rgba(0,0,0,0.65), 0 0 0 3px rgba(154,116,24,0.75), inset 0 2px 5px rgba(255,250,220,0.85)',
                  }}
                >
                  <span className="absolute -inset-2 rounded-full border border-[#F3DF9B]/60 animate-pulse-ring" />
                  <div className="flex h-[70px] w-[70px] sm:h-[78px] sm:w-[78px] items-center justify-center rounded-full border-2 border-[#D4AF37]/85 bg-[#5B0E1E] overflow-hidden shadow-inner">
                    <GaneshaIcon variant="maroon" className="w-full h-full" />
                  </div>
                </div>

                {/* Gold calligraphy on closed doors */}
                <div className="mt-5 rounded-xl bg-[#2B040D]/75 border border-[#D4AF37]/45 px-5 py-3 backdrop-blur-[2px]">
                  <p className="font-guj-serif text-xl sm:text-2xl font-bold gold-foil-text leading-snug">
                    ચિ. દિવ્યેશ
                  </p>
                  <span className="block font-script text-2xl text-[#F3DF9B] -my-1">
                    weds
                  </span>
                  <p className="font-guj-serif text-xl sm:text-2xl font-bold gold-foil-text leading-snug">
                    ચિ. વિર્તિ
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Sparkle burst particles when doors open */}
          <AnimatePresence>
            {burstKey > 0 && isOpened && (
              <div key={burstKey} className="pointer-events-none absolute left-1/2 top-1/2 z-40">
                {sparkles.map((s) => (
                  <motion.span
                    key={s.id}
                    initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                    animate={{
                      x: s.tx,
                      y: s.ty,
                      scale: [0.6, 1.35, 0],
                      opacity: [1, 0.95, 0],
                      rotate: s.isPetal ? 220 : 120,
                    }}
                    transition={{ duration: 0.95, delay: s.delay, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      position: 'absolute',
                      width: s.size,
                      height: s.size,
                      marginLeft: -s.size / 2,
                      marginTop: -s.size / 2,
                    }}
                  >
                    {s.isPetal ? (
                      <span className="block w-full h-full rounded-tl-full rounded-br-full bg-gradient-to-br from-[#FDE047] to-[#EA580C]" />
                    ) : (
                      <svg viewBox="0 0 24 24" className="w-full h-full">
                        <path
                          d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
                          fill="#FFF3BD"
                        />
                      </svg>
                    )}
                  </motion.span>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* BOTTOM ACTION PROMPT */}
      <div className="relative z-20 flex flex-col items-center gap-2 pb-1 text-center">
        {!isOpened ? (
          <motion.button
            type="button"
            onClick={handleOpen}
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            className="cursor-pointer rounded-full border border-[#D4AF37] bg-gradient-to-r from-[#5B0E1E] via-[#7A172B] to-[#5B0E1E] px-6 py-2.5 text-[11px] sm:text-xs font-royal tracking-[0.18em] text-[#FCE38A] shadow-[0_10px_25px_rgba(91,14,30,0.35)] hover:brightness-110"
          >
            TAP TO UNVEIL THE CELEBRATION 💌
          </motion.button>
        ) : (
          <motion.button
            type="button"
            onClick={onUnveiled}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.45 }}
            className="cursor-pointer rounded-full border border-[#B08620] bg-gradient-to-r from-[#5B0E1E] via-[#7A172B] to-[#5B0E1E] px-7 py-2.5 text-xs font-royal font-bold tracking-[0.2em] text-[#F3DF9B] uppercase shadow-[0_12px_28px_rgba(91,14,30,0.35)] hover:scale-[1.03] transition-transform"
          >
            Enter Celebration ↓
          </motion.button>
        )}

        <p className="font-serif italic text-xs text-[#7B4B20]">
          {!isOpened
            ? 'Tap the Ganesha seal to open the palace doors'
            : 'Tap above or scroll down to explore'}
        </p>
      </div>
    </section>
  );
}
