import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Flower2, MapPin, Sparkles, UtensilsCrossed } from 'lucide-react';
import { GoldDivider, TiltCard } from './OrnamentalSVGs';
import { CALENDAR_EVENTS, VENUES, getGoogleCalendarUrl } from '../utils/calendarAndLinks';

const BLUE_SWATCHES = [
  { name: 'Midnight', color: '#0F2340' },
  { name: 'Indigo', color: '#1D3557' },
  { name: 'Royal', color: '#2563EB' },
  { name: 'Cerulean', color: '#3B82F6' },
  { name: 'Sky', color: '#60A5FA' },
];

function HangingDholaksBanner() {
  return (
    <motion.div
      initial={{ y: -115, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ type: 'spring', stiffness: 115, damping: 15, mass: 0.95 }}
      className="relative w-full overflow-hidden pointer-events-none select-none z-10"
      aria-hidden="true"
    >
      <div className="mx-auto w-full max-w-[780px] h-[140px] sm:h-[195px] md:h-[225px] overflow-hidden">
        <img
          src="/assets/haldi-dholaks-realistic.jpg"
          alt="Hanging embroidered colorful dholaks on fresh marigold garlands"
          loading="lazy"
          className="w-full h-full object-cover object-top"
          style={{
            maskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)',
          }}
        />
      </div>
    </motion.div>
  );
}

export function HaldiSection() {
  // Dense localized shower of marigold petals + blue flower confetti
  const haldiParticles = useMemo(() => {
    return Array.from({ length: 26 }, (_, i) => {
      const r = (seed: number) => {
        const x = Math.sin((i + 11) * 7919 + seed * 31337) * 199999;
        return x - Math.floor(x);
      };
      const isBlue = i % 2 === 0;
      return {
        id: i,
        left: `${(r(1) * 96).toFixed(1)}%`,
        size: 8 + r(2) * 9,
        dur: `${(6 + r(3) * 7).toFixed(1)}s`,
        delay: `-${(r(4) * 12).toFixed(1)}s`,
        drift: `${((r(5) - 0.5) * 90).toFixed(0)}px`,
        isBlue,
        color: isBlue
          ? ['#60A5FA', '#3B82F6', '#93C5FD', '#2563EB'][i % 4]
          : ['#FDE047', '#FBBF24', '#F59E0B', '#FB923C'][i % 4],
      };
    });
  }, []);

  return (
    <section
      id="haldi"
      className="relative w-full overflow-hidden heritage-canvas-bg py-12 px-4 sm:py-16"
    >
      <div className="relative z-10 mx-auto max-w-[540px] rounded-3xl haldi-blue-bg text-[#F8FAFC] border-2 border-[#FCD34D]/65 pb-12 sm:pb-14 shadow-[0_28px_64px_rgba(15,35,64,0.3)] overflow-hidden">
      {/* Top Hanging Colorful Dholaks on Marigold Garlands */}
      <HangingDholaksBanner />

      {/* Subtle royal fabric wave sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'repeating-linear-gradient(120deg, rgba(96,165,250,0.2) 0px, rgba(96,165,250,0.2) 2px, transparent 2px, transparent 26px)',
        }}
      />

      {/* Dense falling marigold petals & blue flower confetti */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[5]">
        {haldiParticles.map((p) => (
          <motion.span
            key={p.id}
            initial={{ y: '-8%', opacity: 0 }}
            animate={{
              y: ['0%', '1080%'],
              x: [0, parseFloat(p.drift)],
              rotate: [0, p.isBlue ? 300 : -360],
              opacity: [0, 0.9, 0.85, 0],
            }}
            transition={{
              duration: parseFloat(p.dur),
              repeat: Infinity,
              delay: Math.abs(parseFloat(p.delay)),
              ease: 'linear',
            }}
            style={{
              position: 'absolute',
              top: '0%',
              left: p.left,
              width: p.size,
              height: p.size,
            }}
          >
            {p.isBlue ? (
              <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-sm">
                <circle cx="12" cy="6" r="4" fill={p.color} />
                <circle cx="18" cy="12" r="4" fill={p.color} />
                <circle cx="12" cy="18" r="4" fill={p.color} />
                <circle cx="6" cy="12" r="4" fill={p.color} />
                <circle cx="12" cy="12" r="3" fill="#FEF08A" />
              </svg>
            ) : (
              <span
                className="block w-full h-full rounded-tl-full rounded-br-full shadow-sm"
                style={{ backgroundColor: p.color }}
              />
            )}
          </motion.span>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-[520px] px-4 pt-3 sm:pt-5">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FCD34D]/65 bg-[#0F2340]/75 px-4 py-1 text-[10px] font-royal tracking-[0.26em] uppercase text-[#FDE047] backdrop-blur-sm">
            <Sparkles className="w-3 h-3" /> Day 02 • Special Themed Event
          </span>

          <h2 className="mt-4 font-guj-serif text-2xl sm:text-3xl font-extrabold text-[#FEF08A] drop-shadow-[0_3px_14px_rgba(245,158,11,0.45)] leading-snug">
            ॥ હલ્દી — SHADES OF BLUE ॥
          </h2>
          <p className="mt-1.5 font-guj-sans text-sm sm:text-[15px] text-[#BFDBFE] font-medium">
            થીમ : શેડ્સ ઓફ બ્લુ (Dress Code: Shades of Blue)
          </p>

          {/* Dress code blue swatches */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {BLUE_SWATCHES.map((sw) => (
              <div key={sw.name} className="flex flex-col items-center gap-1">
                <span
                  className="h-6 w-6 sm:h-7 sm:w-7 rounded-full border-2 border-[#FEF08A]/80 shadow-[0_4px_10px_rgba(0,0,0,0.35)]"
                  style={{ backgroundColor: sw.color }}
                />
                <span className="text-[9px] font-ui text-[#DBEAFE]/85">{sw.name}</span>
              </div>
            ))}
          </div>

          <GoldDivider className="mt-5" tone="blue" />
        </motion.div>

        {/* CANVA-INSPIRED SHADES OF BLUE HALDI ARCH CENTERPIECE */}
        <motion.div
          initial={{ opacity: 0, y: 34, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-7 mb-7 w-full max-w-[440px]"
        >
          {/* Arch Illustration Card */}
          <div className="relative w-full overflow-hidden rounded-3xl border-2 border-[#FCD34D]/70 bg-[#1D3557] shadow-[0_26px_58px_rgba(0,0,0,0.52),0_0_32px_rgba(37,99,235,0.28)]">
            <img
              src="/assets/haldi-arch-blue.jpg"
              alt="Groom inside turmeric urli tub and bride seated beside him inside Shades of Blue Haldi arch with umbrellas and marigolds"
              loading="lazy"
              className="w-full h-auto object-cover block"
            />
            <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-[#FEF08A]/35" />
          </div>
        </motion.div>

        {/* TIMELINE & VENUE CARD */}
        <TiltCard className="rounded-2xl border border-[#FCD34D]/55 bg-[#0F2340]/82 backdrop-blur-md p-5 sm:p-8 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.22)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-xl border border-[#60A5FA]/45 bg-[#1D3557]/85 px-4 py-4 text-center">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#FCD34D]/55 bg-[#F59E0B]/20 text-[#FEF08A]">
                <Flower2 className="w-5 h-5" />
              </div>
              <h3 className="font-guj-serif text-lg font-bold text-[#FEF08A]">
                ॥ હલ્દી ॥
              </h3>
              <p className="mt-1 font-guj-sans text-sm font-semibold text-[#F8FAFC]">
                બપોરે ૧૧:૦૦ કલાકે
              </p>
            </div>
            <div className="rounded-xl border border-[#FCD34D]/45 bg-[#1D3557]/85 px-4 py-4 text-center">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#FCD34D]/55 bg-[#F59E0B]/20 text-[#FEF08A]">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <h3 className="font-guj-serif text-lg font-bold text-[#FEF08A]">
                ॥ ભોજન સમારંભ ॥
              </h3>
              <p className="mt-1 font-guj-sans text-sm font-semibold text-[#F8FAFC]">
                બપોરે ૧૨:૦૦ કલાકે
              </p>
            </div>
          </div>

          <GoldDivider className="my-6" tone="blue" />

          <div className="text-center">
            <p className="font-royal text-[10px] tracking-[0.26em] uppercase text-[#93C5FD] mb-2">
              Venue • સ્થળ
            </p>
            <p className="font-guj-sans text-[14px] sm:text-[15px] leading-[1.85] text-[#F1F5F9]">
              {VENUES.haldi.guj}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <motion.a
              href={VENUES.haldi.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] via-[#FDE047] to-[#F59E0B] px-5 py-3.5 text-center font-ui text-xs sm:text-[13px] font-bold tracking-wide text-[#0F2340] shadow-[0_10px_24px_rgba(245,158,11,0.38),inset_0_1px_0_rgba(255,255,255,0.85)]"
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>📍 Open Haldi Venue in Google Maps</span>
            </motion.a>

            <motion.a
              href={getGoogleCalendarUrl(CALENDAR_EVENTS.haldi)}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#60A5FA]/55 bg-[#2563EB]/30 px-5 py-3 font-ui text-xs font-semibold tracking-wider uppercase text-[#DBEAFE] hover:bg-[#2563EB]/50"
            >
              <CalendarPlus className="w-4 h-4" />
              Add Haldi to Calendar
            </motion.a>
          </div>
        </TiltCard>
      </div>
      </div>
    </section>
  );
}
