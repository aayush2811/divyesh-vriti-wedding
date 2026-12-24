import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Gem, MapPin, Music, Music2, Sparkles, UtensilsCrossed } from 'lucide-react';
import { GoldDivider, TiltCard } from './OrnamentalSVGs';
import { CALENDAR_EVENTS, VENUES, getGoogleCalendarUrl } from '../utils/calendarAndLinks';

const SANGEET_TIMELINE = [
  { time: '06:30 PM', title: '॥ રિંગ સેરેમની ॥', sub: 'Ring Ceremony', Icon: Gem },
  { time: '07:00 PM', title: '॥ સંગીત સંધ્યા ॥', sub: 'Sangeet Sandhya', Icon: Music2 },
  { time: '07:30 PM', title: '॥ ડિનર ॥', sub: 'Royal Dinner', Icon: UtensilsCrossed },
];

export function SangeetSection() {
  const stars = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        left: `${(i * 29 + 7) % 98}%`,
        top: `${(i * 19 + 5) % 94}%`,
        size: 1.5 + (i % 3) * 1.1,
        dur: `${2.2 + (i % 5) * 0.6}s`,
        delay: `${(i % 7) * 0.35}s`,
      })),
    []
  );

  const notes = [
    { symbol: '♪', left: '10%', top: '28%', delay: 0 },
    { symbol: '♫', left: '84%', top: '22%', delay: 0.9 },
    { symbol: '♩', left: '18%', top: '52%', delay: 1.7 },
    { symbol: '♫', left: '80%', top: '56%', delay: 2.3 },
  ];

  return (
    <section
      id="sangeet"
      className="relative w-full overflow-hidden heritage-canvas-bg py-12 px-4 sm:py-16"
    >
      <div className="relative z-10 mx-auto max-w-[540px] rounded-3xl sangeet-night-bg text-[#FAF6EE] border-2 border-[#D4AF37]/65 px-5 py-12 sm:px-8 sm:py-14 shadow-[0_28px_64px_rgba(19,15,38,0.32)] overflow-hidden">
        {/* Twinkling starfield */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {stars.map((s) => (
            <span
              key={s.id}
              className="animate-twinkle absolute rounded-full bg-[#FDE68A]"
              style={{
                left: s.left,
                top: s.top,
                width: s.size,
                height: s.size,
                boxShadow: '0 0 8px rgba(253,230,138,0.85)',
                ['--tw-dur' as string]: s.dur,
                ['--tw-delay' as string]: s.delay,
              }}
            />
          ))}
        </div>

        {/* Overhead fairy lights garland */}
        <svg
          viewBox="0 0 480 76"
          className="pointer-events-none absolute top-0 left-0 w-full h-auto opacity-95"
          preserveAspectRatio="xMidYMin slice"
          aria-hidden="true"
        >
          <path d="M-10 8 Q120 58 240 16 Q360 58 490 8" stroke="#D4AF37" strokeWidth="1.2" fill="none" opacity="0.65" />
          <path d="M-10 22 Q160 66 260 20 Q370 60 490 22" stroke="#F3DF9B" strokeWidth="0.9" fill="none" opacity="0.45" />
          {[24, 62, 102, 144, 186, 224, 266, 308, 350, 392, 434].map((x, idx) => {
            const y = idx < 6 ? 14 + Math.sin((idx / 5) * Math.PI) * 26 : 16 + Math.sin(((idx - 5) / 6) * Math.PI) * 24;
            return (
              <g key={x}>
                <circle cx={x} cy={y} r="9" fill="#FDE68A" opacity="0.22" className="animate-twinkle" style={{ ['--tw-delay' as string]: `${idx * 0.22}s` }} />
                <circle cx={x} cy={y} r="3.2" fill="#FFFBEB" />
              </g>
            );
          })}
        </svg>

        {/* Floating animated musical notes */}
        {notes.map((n, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            animate={{ y: [0, -18, 0], opacity: [0.3, 0.85, 0.3], rotate: [-8, 10, -8] }}
            transition={{ duration: 4.4 + i * 0.4, repeat: Infinity, delay: n.delay, ease: 'easeInOut' }}
            style={{ left: n.left, top: n.top }}
            className="pointer-events-none absolute text-2xl sm:text-3xl text-[#F3DF9B]/75 drop-shadow-[0_0_8px_rgba(212,175,55,0.65)] select-none"
          >
            {n.symbol}
          </motion.span>
        ))}

        <div className="relative z-10 mx-auto max-w-[520px]">
          {/* Header badge */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-4 py-1 text-[10px] font-royal tracking-[0.26em] uppercase text-[#F3DF9B]">
              <Sparkles className="w-3 h-3" /> Day 01 • Evening Celebration
            </span>

            <h2 className="mt-4 font-guj-serif text-2xl sm:text-3xl font-bold gold-foil-text leading-snug">
              ॥ સંગીત સંધ્યા / રિંગ સેરેમની ॥
            </h2>
            <p className="mt-1 font-serif italic text-base text-[#CBD5E1]">
              Sangeet Sandhya &amp; Ring Ceremony
            </p>

            <p className="mt-2 font-royal text-[11px] tracking-[0.2em] text-[#F3DF9B]/90">
              Vikram Samvat 2083 • Posh Vad - 2
            </p>
            <p className="mt-1 font-guj-serif text-base sm:text-lg font-semibold text-[#FFFBEB]">
              રવિવાર, ૨૪.૦૧.૨૦૨૭
            </p>
            <GoldDivider className="mt-4" tone="gold" />
          </motion.div>

          {/* 3D INTERLOCKING RINGS */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85 }}
            className="relative mx-auto mt-8 flex h-36 w-full max-w-[340px] items-center justify-center perspective-1200"
          >
            <div className="pointer-events-none absolute h-32 w-56 rounded-full bg-[radial-gradient(circle,rgba(243,223,155,0.28)_0%,transparent_72%)] blur-xl" />
            <motion.div
              animate={{ rotateY: [-22, 22, -22], rotateZ: [-3, 3, -3] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative preserve-3d flex items-center justify-center"
            >
              <svg viewBox="0 0 260 130" className="w-[240px] sm:w-[270px] h-auto drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]">
                <defs>
                  <linearGradient id="ringGold1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF5C2" />
                    <stop offset="35%" stopColor="#D4AF37" />
                    <stop offset="70%" stopColor="#8C6712" />
                    <stop offset="100%" stopColor="#F3DF9B" />
                  </linearGradient>
                  <linearGradient id="ringGold2" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FDE68A" />
                    <stop offset="45%" stopColor="#B88E1F" />
                    <stop offset="80%" stopColor="#FFF0B3" />
                    <stop offset="100%" stopColor="#9A7418" />
                  </linearGradient>
                </defs>

                {/* Left Ring */}
                <ellipse cx="104" cy="70" rx="44" ry="42" stroke="url(#ringGold1)" strokeWidth="10" fill="none" />
                <ellipse cx="104" cy="70" rx="44" ry="42" stroke="#FFFBEB" strokeWidth="1.2" fill="none" opacity="0.55" />

                {/* Right Ring (interlocked illusion via split arc overlay) */}
                <ellipse cx="156" cy="70" rx="44" ry="42" stroke="url(#ringGold2)" strokeWidth="10" fill="none" />
                <ellipse cx="156" cy="70" rx="44" ry="42" stroke="#FFFBEB" strokeWidth="1.2" fill="none" opacity="0.45" />

                {/* Interlock weave patch so rings appear linked */}
                <path
                  d="M126 36 A44 42 0 0 1 148 70"
                  stroke="url(#ringGold1)"
                  strokeWidth="10"
                  fill="none"
                  strokeLinecap="round"
                />

                {/* Solitaire Diamond on top of Right Ring */}
                <g transform="translate(156, 22)">
                  <polygon points="0,-12 9,-3 0,8 -9,-3" fill="#E0F2FE" stroke="#F8FAFC" strokeWidth="1" />
                  <polygon points="0,-12 4,-3 0,8 -4,-3" fill="#FFFFFF" opacity="0.9" />
                  <circle cx="0" cy="-3" r="14" fill="#E0F2FE" opacity="0.22" className="animate-twinkle" />
                </g>
                {/* Small sparkle on Left Ring */}
                <path
                  d="M78 32 L80 38 L86 40 L80 42 L78 48 L76 42 L70 40 L76 38 Z"
                  fill="#FFFBEB"
                  className="animate-twinkle"
                />
              </svg>
            </motion.div>
          </motion.div>

          {/* DANCING COUPLE STAGE + TRADITIONAL INSTRUMENTS */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85 }}
            className="relative mx-auto mt-2 mb-8 flex w-full max-w-[440px] flex-col items-center"
          >
            {/* Stage Spotlight */}
            <div className="pointer-events-none absolute -top-4 h-48 w-64 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(253,230,138,0.2)_0%,transparent_72%)]" />

            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#0B122C] shadow-[0_22px_50px_rgba(0,0,0,0.65)]"
            >
              <img
                src="/assets/sangeet-couple.jpg"
                alt="Bride and groom dancing at Sangeet Sandhya with Dhol, Tabla and Sitar"
                loading="lazy"
                className="w-full h-auto object-cover block"
                style={{
                  maskImage: 'radial-gradient(ellipse 92% 90% at 50% 50%, black 65%, transparent 100%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 92% 90% at 50% 50%, black 65%, transparent 100%)',
                }}
              />
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#F3DF9B]/25" />
            </motion.div>

            {/* Decorative golden stage platform */}
            <div className="relative -mt-2 h-4 w-[92%] rounded-[100%] border border-[#D4AF37]/60 bg-gradient-to-b from-[#D4AF37]/35 via-[#9A7418]/30 to-[#0B122C] shadow-[0_0_28px_rgba(212,175,55,0.28)]" />
          </motion.div>

          {/* TIMELINE & VENUE CARD */}
          <TiltCard className="rounded-2xl bg-[#0F193B]/80 backdrop-blur-md gold-embossed-dark p-6 sm:p-8">
            <div className="space-y-4">
              {SANGEET_TIMELINE.map((item, idx) => {
                const Icon = item.Icon;
                return (
                  <motion.div
                    key={item.time}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.12, duration: 0.55 }}
                    className="flex items-center gap-4 rounded-xl border border-[#D4AF37]/30 bg-gradient-to-r from-[#1A2959]/80 to-[#0E1736]/80 px-4 py-3.5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-gradient-to-br from-[#D4AF37]/25 to-[#9A7418]/15 text-[#F3DF9B] shadow-inner">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-ui text-xs font-semibold tracking-[0.16em] text-[#F3DF9B]">
                        {item.time}
                      </p>
                      <h3 className="font-guj-serif text-lg font-bold text-[#FFFDF5] leading-snug">
                        {item.title}
                      </h3>
                      <p className="font-serif text-xs italic text-[#CBD5E1]">
                        {item.sub}
                      </p>
                    </div>
                    <Music className="w-4 h-4 text-[#D4AF37]/50 shrink-0" />
                  </motion.div>
                );
              })}
            </div>

            <GoldDivider className="my-6" tone="gold" />

            {/* Venue */}
            <div className="text-center">
              <p className="font-royal text-[10px] tracking-[0.26em] uppercase text-[#F3DF9B]/85 mb-2">
                Venue • સ્થળ
              </p>
              <p className="font-guj-sans text-[14px] leading-[1.85] text-[#F1F5F9]">
                {VENUES.sangeet.guj}
              </p>
            </div>

            {/* 3D Interactive Buttons */}
            <div className="mt-6 flex flex-col gap-3">
              <motion.a
                href={VENUES.sangeet.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C89B25] via-[#F3DF9B] to-[#C89B25] px-5 py-3.5 text-center font-ui text-xs sm:text-[13px] font-bold tracking-wide text-[#090F26] shadow-[0_8px_22px_rgba(212,175,55,0.35),inset_0_1px_0_rgba(255,255,255,0.85)]"
              >
                <MapPin className="w-4 h-4 shrink-0" />
                <span>📍 Navigate to Sangeet Venue (Google Maps)</span>
              </motion.a>

              <motion.a
                href={getGoogleCalendarUrl(CALENDAR_EVENTS.sangeet)}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/60 bg-[#1A2959]/70 px-5 py-3 font-ui text-xs font-semibold tracking-wider uppercase text-[#F3DF9B] hover:bg-[#233772]"
              >
                <CalendarPlus className="w-4 h-4" />
                Add to Calendar
              </motion.a>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
