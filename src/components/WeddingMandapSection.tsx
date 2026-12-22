import { motion } from 'framer-motion';
import { CalendarPlus, Crown, Flame, MapPin, Sparkles, UtensilsCrossed } from 'lucide-react';
import { GoldDivider, MandalaSVG, TiltCard } from './OrnamentalSVGs';
import { CALENDAR_EVENTS, VENUES, getGoogleCalendarUrl } from '../utils/calendarAndLinks';

const WEDDING_TIMELINE = [
  {
    title: '॥ જાન પ્રસ્થાન ॥',
    time: 'સવારે ૦૮:૩૦ કલાકે',
    extra: '(થી: કર્મચારી નગર, નારણપુરા)',
    sub: 'Jaan Prasthan',
    Icon: Crown,
  },
  {
    title: '॥ ભોજન સમારંભ ॥',
    time: 'બપોરે ૧૧:૩૦ કલાકે',
    extra: null,
    sub: 'Wedding Feast',
    Icon: UtensilsCrossed,
  },
  {
    title: '॥ હસ્ત મેળાપ ॥',
    time: 'બપોરે ૧૨:૩૯ કલાકે',
    extra: 'શુભ મુહૂર્ત',
    sub: 'Hast Melap • Auspicious Moment',
    Icon: Flame,
  },
];

export function WeddingMandapSection() {
  return (
    <section
      id="wedding"
      className="relative w-full overflow-hidden heritage-canvas-bg py-12 px-4 sm:py-16"
    >
      <div className="relative z-10 mx-auto max-w-[540px] rounded-3xl maroon-silk-bg text-[#FAF6EE] border-2 border-[#D4AF37]/65 px-5 py-12 sm:px-8 sm:py-14 shadow-[0_28px_64px_rgba(74,10,24,0.34)] overflow-hidden">
      {/* Rotating gold mandala halo */}
      <div className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 w-[360px] h-[360px] sm:w-[440px] sm:h-[440px] animate-slow-spin opacity-22">
        <MandalaSVG stroke="#F3DF9B" opacity={0.7} />
      </div>

      <div className="relative z-10 mx-auto max-w-[520px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/15 px-4 py-1 text-[10px] font-royal tracking-[0.26em] uppercase text-[#F3DF9B]">
            <Sparkles className="w-3 h-3" /> Day 03 • The Royal Wedding
          </span>

          <h2 className="mt-4 font-guj-serif text-3xl sm:text-4xl font-extrabold gold-foil-text">
            ॥ શુભ લગ્નોત્સવ ॥
          </h2>
          <p className="mt-1 font-serif italic text-base text-[#F3DF9B]/80">
            Shubh Lagnotshav • The Sacred Union
          </p>
          <p className="mt-2 font-guj-serif text-lg font-bold text-[#FFFBEB]">
            મંગળવાર, ૨૬.૦૧.૨૦૨૭
          </p>
          <GoldDivider className="mt-3.5" tone="gold" />
        </motion.div>

        {/* 3D MULTI-LAYERED POP-UP MANDAP ARCHWAY */}
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-8 mb-8 w-full max-w-[440px] perspective-1200"
        >
          <div className="relative rounded-t-[180px] rounded-b-2xl border-2 border-[#D4AF37]/80 bg-gradient-to-b from-[#3E0813] via-[#5B0E1E] to-[#2B050D] px-4 pt-12 pb-6 shadow-[0_28px_60px_rgba(0,0,0,0.65),inset_0_0_40px_rgba(212,175,55,0.18)] overflow-hidden">
            {/* Inner recessed arch depth layer */}
            <div className="pointer-events-none absolute inset-x-4 top-4 bottom-2 rounded-t-[160px] rounded-b-xl border border-[#F3DF9B]/45 shadow-[inset_0_16px_38px_rgba(0,0,0,0.55)]" />

            {/* 3D Side Carved Pillars */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-2 top-24 bottom-0 w-4 rounded-t-md bg-gradient-to-r from-[#8C6712] via-[#F3DF9B] to-[#9A7418] opacity-85 shadow-lg"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-24 bottom-0 w-4 rounded-t-md bg-gradient-to-r from-[#8C6712] via-[#F3DF9B] to-[#9A7418] opacity-85 shadow-lg"
            />

            {/* Inside Mandap Scene: Authentic Gujarati Varmala & Havan Artwork */}
            <div className="relative z-10 flex flex-col items-center pt-10 px-3">
              <div className="relative w-full max-w-[360px] overflow-hidden rounded-t-[130px] rounded-b-xl border border-[#D4AF37]/45 bg-[#3D0712] shadow-[0_14px_34px_rgba(0,0,0,0.55)]">
                <img
                  src="/assets/wedding-varmala.jpg"
                  alt="Gujarati bride and groom exchanging varmala garlands inside royal wedding mandap with sacred havan fire"
                  loading="lazy"
                  className="w-full h-auto object-cover block"
                />
                {/* Subtle rising embers overlay over the havan fire area */}
                {[47, 50, 53].map((leftPct, idx) => (
                  <motion.span
                    key={leftPct}
                    aria-hidden="true"
                    style={{ left: `${leftPct}%`, bottom: '18%' }}
                    className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-[#FEF08A] shadow-[0_0_6px_#FDE047]"
                    animate={{ y: [0, -34], opacity: [0.95, 0] }}
                    transition={{ duration: 1.9 + idx * 0.3, repeat: Infinity, delay: idx * 0.45 }}
                  />
                ))}
              </div>

              <p className="mt-3 font-guj-serif text-sm tracking-wide text-[#F3DF9B]">
                ચિ. દિવ્યેશ  ❤  ચિ. વિર્તિ
              </p>
              <p className="text-[10px] font-royal tracking-[0.26em] uppercase text-[#F3DF9B]/70 mt-0.5">
                Havan • Varmala • Hast Melap
              </p>
            </div>
          </div>
        </motion.div>

        {/* TIMELINE CARDS */}
        <TiltCard className="rounded-2xl bg-[#3B0712]/80 backdrop-blur-md gold-embossed-dark p-6 sm:p-8">
          <div className="space-y-4">
            {WEDDING_TIMELINE.map((item, idx) => {
              const Icon = item.Icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -18 : 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.12, duration: 0.6 }}
                  className="flex items-center gap-4 rounded-xl border border-[#D4AF37]/40 bg-gradient-to-r from-[#5B0E1E]/85 to-[#430915]/85 px-4 py-4 shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/65 bg-gradient-to-br from-[#D4AF37]/25 to-[#9A7418]/15 text-[#F3DF9B] shadow-inner">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-guj-serif text-lg font-bold text-[#F3DF9B] leading-snug">
                      {item.title}
                    </h3>
                    <p className="font-guj-sans text-[14px] font-semibold text-[#FFFBEB]">
                      {item.time}
                    </p>
                    {item.extra && (
                      <p className="font-guj-sans text-xs text-[#FDE68A]/85 mt-0.5">
                        {item.extra}
                      </p>
                    )}
                    <p className="font-serif italic text-xs text-[#FAF6EE]/70 mt-0.5">
                      {item.sub}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <GoldDivider className="my-6" tone="gold" />

          {/* Wedding Venue */}
          <div className="text-center">
            <p className="font-royal text-[10px] tracking-[0.26em] uppercase text-[#F3DF9B] mb-2">
              Wedding Venue • લગ્ન સ્થળ
            </p>
            <p className="font-guj-sans text-[14px] sm:text-[15px] leading-[1.85] text-[#FFFDF5]">
              {VENUES.wedding.guj}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <motion.a
              href={VENUES.wedding.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C89B25] via-[#F3DF9B] to-[#C89B25] px-5 py-3.5 text-center font-ui text-xs sm:text-[13px] font-bold tracking-wide text-[#3B0712] shadow-[0_10px_24px_rgba(212,175,55,0.35),inset_0_1px_0_rgba(255,255,255,0.85)]"
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>📍 Open Wedding Venue in Google Maps</span>
            </motion.a>

            <motion.a
              href={getGoogleCalendarUrl(CALENDAR_EVENTS.wedding)}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/60 bg-[#5B0E1E]/60 px-5 py-3 font-ui text-xs font-semibold tracking-wider uppercase text-[#F3DF9B] hover:bg-[#741528]"
            >
              <CalendarPlus className="w-4 h-4" />
              Add Wedding to Calendar
            </motion.a>
          </div>
        </TiltCard>
      </div>
      </div>
    </section>
  );
}
