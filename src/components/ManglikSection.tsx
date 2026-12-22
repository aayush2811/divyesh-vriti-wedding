import { motion } from 'framer-motion';
import { CalendarPlus, Flower2, Gift, MapPin, Sun } from 'lucide-react';
import {
  CornerFiligree,
  GaneshaIcon,
  GoldDivider,
  MandalaSVG,
  MarigoldToran,
  TiltCard,
} from './OrnamentalSVGs';
import { CALENDAR_EVENTS, VENUES, getGoogleCalendarUrl } from '../utils/calendarAndLinks';

const MANGLIK_ITEMS = [
  {
    title: 'ગણેશ સ્થાપના',
    time: 'સવારે ૦૭:૦૦ કલાકે',
    full: 'ગણેશ સ્થાપના — સવારે ૦૭:૦૦ કલાકે',
    sub: 'Ganesh Sthapana',
    Icon: Sun,
  },
  {
    title: 'મંડપ મુહૂર્ત',
    time: 'સવારે ૦૭:૩૦ કલાકે',
    full: 'મંડપ મુહૂર્ત — સવારે ૦૭:૩૦ કલાકે',
    sub: 'Mandap Muhurat',
    Icon: Flower2,
  },
  {
    title: 'મામેરું',
    time: 'સવારે ૧૦:૦૦ કલાકે',
    full: 'મામેરું — સવારે ૧૦:૦૦ કલાકે',
    sub: 'Mameru (Mosal)',
    Icon: Gift,
  },
];

export function ManglikSection() {
  return (
    <section
      id="manglik"
      className="relative w-full overflow-hidden heritage-canvas-bg pb-16 sm:pb-20"
    >
      {/* Top Photorealistic Marigold & Brass Bell Toran */}
      <MarigoldToran />

      {/* Subtle watermark */}
      <MandalaSVG
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-80 h-80"
        stroke="#D97706"
        opacity={0.14}
      />

      <div className="relative z-10 mx-auto max-w-[520px] px-4 pt-6 sm:pt-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D97706]/45 bg-[#FEF3C7]/90 px-4 py-1 text-[10px] font-royal tracking-[0.25em] uppercase text-[#92400E] shadow-sm">
            Day 02 • Morning Rituals
          </span>

          {/* 3D Embossed Ganesha Motif */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="mx-auto mt-4 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#D4AF37]/70 bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A]/70 shadow-[0_12px_28px_rgba(180,83,9,0.22),inset_0_2px_4px_rgba(255,255,255,0.9)]"
          >
            <GaneshaIcon className="w-14 h-14" color="#B45309" accent="#F59E0B" />
          </motion.div>

          <h2 className="mt-4 font-guj-serif text-3xl font-bold text-[#7C2D12]">
            ॥ માંગલિક પ્રસંગો ॥
          </h2>
          <p className="mt-1 font-serif italic text-base text-[#9A3412]/80">
            Manglik Prasango
          </p>
          <p className="mt-2 font-guj-serif text-lg font-bold text-[#B45309]">
            સોમવાર, ૨૫.૦૧.૨૦૨૭
          </p>
          <GoldDivider className="mt-3.5" tone="maroon" />
        </motion.div>

        {/* Timeline Cards */}
        <div className="mt-8 space-y-4">
          {MANGLIK_ITEMS.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
              >
                <TiltCard className="rounded-2xl border border-[#D97706]/35 bg-[#FFFDF8]/95 px-5 py-4 shadow-[0_12px_28px_-10px_rgba(146,64,14,0.22),inset_0_1px_0_rgba(255,255,255,0.95)] flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/60 bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A]/70 text-[#9A3412] shadow-inner">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-guj-serif text-base sm:text-lg font-bold text-[#5B0E1E]">
                      {item.full}
                    </h3>
                    <p className="font-serif italic text-xs text-[#9A3412]/80">
                      {item.sub}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Venue Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-7 relative rounded-2xl border border-[#D4AF37]/55 bg-[#FFFBF2] px-6 py-6 text-center shadow-[0_16px_38px_-16px_rgba(124,45,18,0.26)] overflow-hidden"
        >
          <CornerFiligree className="pointer-events-none absolute top-2 left-2 w-7 h-7 opacity-60" color="#B45309" />
          <CornerFiligree className="pointer-events-none absolute top-2 right-2 w-7 h-7 -scale-x-100 opacity-60" color="#B45309" />

          <p className="font-royal text-[10px] tracking-[0.26em] uppercase text-[#B45309] mb-2">
            Venue • સ્થળ
          </p>
          <p className="font-guj-sans text-[14px] sm:text-[15px] leading-[1.85] text-[#4A1B23]">
            {VENUES.manglik.guj}
          </p>

          <div className="mt-5 flex flex-col sm:flex-row gap-2.5 justify-center">
            <motion.a
              href={VENUES.manglik.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#B45309] via-[#D97706] to-[#B45309] px-5 py-3 font-ui text-xs font-bold tracking-wide text-[#FFFDF5] shadow-[0_8px_18px_rgba(180,83,9,0.3)]"
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>📍 Open Venue on Maps</span>
            </motion.a>
            <motion.a
              href={getGoogleCalendarUrl(CALENDAR_EVENTS.manglik)}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#D97706]/50 bg-[#FEF3C7]/70 px-4 py-3 font-ui text-xs font-semibold text-[#7C2D12]"
            >
              <CalendarPlus className="w-4 h-4" />
              Calendar
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
