import { ReactNode, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarPlus,
  Check,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Users,
} from 'lucide-react';
import { GaneshaIcon, GoldDivider } from './OrnamentalSVGs';
import {
  CALENDAR_EVENTS,
  VENUES,
  downloadAllEventsIcs,
  getGoogleCalendarUrl,
} from '../utils/calendarAndLinks';

/* Smooth blur-to-crisp editorial reveal triggered one-by-one while scrolling */
function BlurReveal({
  children,
  delay = 0.1,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(6px)', y: 16 }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Deterministic card-synced line-by-line reveal (waits until card itself is 42% in view) */
function SceneLine({
  children,
  show,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  show: boolean;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(6px)', y: 14 }}
      animate={
        show
          ? { opacity: 1, filter: 'blur(0px)', y: 0 }
          : { opacity: 0, filter: 'blur(6px)', y: 14 }
      }
      transition={{ duration: 0.58, delay: show ? delay * 0.85 : 0, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* TRADITIONAL GUJARATI GOLD FOIL SATHIYA MEDALLION                           */
/* -------------------------------------------------------------------------- */
function GoldSathiyaMedallion({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`${className} drop-shadow-[0_3px_10px_rgba(0,0,0,0.55)]`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sathiyaGoldGrad" x1="15" y1="15" x2="85" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF5CC" />
          <stop offset="45%" stopColor="#E6C153" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
      </defs>

      {/* Delicate 8-petal scalloped lotus ring */}
      <circle cx="50" cy="50" r="44" stroke="url(#sathiyaGoldGrad)" strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
      <circle cx="50" cy="50" r="37" stroke="url(#sathiyaGoldGrad)" strokeWidth="1.2" opacity="0.8" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <circle
          key={deg}
          cx={50 + 40.5 * Math.cos((deg * Math.PI) / 180)}
          cy={50 + 40.5 * Math.sin((deg * Math.PI) / 180)}
          r="1.6"
          fill="#F3DF9B"
          opacity="0.8"
        />
      ))}

      {/* Auspicious Gujarati Sathiya with gracefully curved arms & 4 sacred dots */}
      <path
        d="M50 28 V72 M28 50 H72"
        stroke="url(#sathiyaGoldGrad)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M50 28 Q58 24 66 28"
        stroke="url(#sathiyaGoldGrad)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M72 50 Q76 58 72 66"
        stroke="url(#sathiyaGoldGrad)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M50 72 Q42 76 34 72"
        stroke="url(#sathiyaGoldGrad)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M28 50 Q24 42 28 34"
        stroke="url(#sathiyaGoldGrad)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />

      {/* 4 Sacred Dots (Bindu) */}
      <circle cx="38" cy="38" r="2.6" fill="#FFF3B0" />
      <circle cx="62" cy="38" r="2.6" fill="#FFF3B0" />
      <circle cx="62" cy="62" r="2.6" fill="#FFF3B0" />
      <circle cx="38" cy="62" r="2.6" fill="#FFF3B0" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* ENVELOPE OVERLAY: 1-TO-1 VIDEO 1 OPENING (Slow 4-Flap + Maroon D & V Card) */
/* -------------------------------------------------------------------------- */
  export function EnvelopeOverlay({
    onOpened,
    onSealTap,
  }: {
    onOpened: () => void;
    onSealTap?: () => void;
  }) {
    const [stage, setStage] = useState<'closed' | 'opening' | 'monogram'>('closed');

    const handleOpen = () => {
      if (stage !== 'closed') return;
      onSealTap?.();
      // Phase 1: Seal dissolves & royal silk flaps glide open smoothly (Top/Bottom then Left/Right)
      setStage('opening');
      // Phase 2: D & V gold monogram draws in on the embossed crimson floral card
      window.setTimeout(() => setStage('monogram'), 1450);
      // Phase 3: Gentle dissolve into the scrollable E-Kankotri
      window.setTimeout(() => onOpened(), 5600);
    };

    const isOpening = stage === 'opening' || stage === 'monogram';
    const showMonogram = stage === 'monogram';

    return (
      <motion.div
        exit={{ opacity: 0 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-40 flex items-center justify-center p-0 sm:px-4 sm:py-6 overflow-hidden sm:bg-[#190308]/85 sm:backdrop-blur-md"
      >
        <div
          onClick={stage === 'closed' ? handleOpen : showMonogram ? onOpened : undefined}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (stage === 'closed' && (e.key === 'Enter' || e.key === ' ')) handleOpen();
            else if (showMonogram && (e.key === 'Enter' || e.key === ' ')) onOpened();
          }}
          aria-label="Tap wax seal to open wedding invitation"
          style={{ perspective: '1400px' }}
          className={`relative w-full h-[100svh] sm:h-[min(90svh,764px)] sm:w-[calc(min(90svh,764px)*9/16)] sm:rounded-3xl overflow-hidden bg-[#420713] sm:border sm:border-[#D4AF37]/50 sm:shadow-[0_28px_70px_rgba(0,0,0,0.7)] focus:outline-none ${stage === 'closed' || showMonogram ? 'cursor-pointer' : 'cursor-default'
            }`}
        >
          {/* Rich Gold-Dusted Embossed Floral & Lotus Damask Pattern */}
          <svg width="0" height="0" className="absolute">
            <defs>
              <pattern id="damaskFloral" width="76" height="76" patternUnits="userSpaceOnUse">
                {/* Outer lotus diamond */}
                <path
                  d="M38 6 C44 20, 56 26, 70 30 C56 34, 44 40, 38 54 C32 40, 20 34, 6 30 C20 26, 32 20, 38 6 Z"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="0.9"
                  opacity="0.22"
                />
                {/* Inner embossed petal */}
                <path
                  d="M38 14 C42 22, 49 27, 57 30 C49 33, 42 38, 38 46 C34 38, 27 33, 19 30 C27 27, 34 22, 38 14 Z"
                  fill="#8E1F34"
                  fillOpacity="0.28"
                  stroke="#F3DF9B"
                  strokeWidth="0.55"
                  opacity="0.22"
                />
                <circle cx="38" cy="30" r="2.6" fill="#F3DF9B" opacity="0.28" />
                {/* Interlocking scallop vine */}
                <path
                  d="M0 64 Q19 50 38 64 Q57 50 76 64"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="0.75"
                  opacity="0.2"
                />
                <circle cx="19" cy="60" r="1.4" fill="#F3DF9B" opacity="0.25" />
                <circle cx="57" cy="60" r="1.4" fill="#F3DF9B" opacity="0.25" />
              </pattern>
            </defs>
          </svg>

          {/* INNER ROYAL MAROON 3D EMBOSSED FLORAL CARD (100% edge-to-edge, zero border gap) */}
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center bg-[#440714] overflow-hidden">
            <img
              src="/assets/maroon-floral-embossed-bg.jpg"
              alt="Embossed royal maroon floral letterpress border"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center scale-[1.04]"
            />
            {/* Warm golden aura behind the D & V crest */}
            <motion.div
              aria-hidden="true"
              animate={{ opacity: showMonogram ? [0.25, 0.5, 0.25] : 0, scale: showMonogram ? [0.95, 1.06, 0.95] : 0.8 }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(243,223,155,0.28)_0%,transparent_70%)]"
            />

            {/* D & V Hand-Written Stroke-by-Stroke Calligraphic Monogram */}
            <AnimatePresence>
              {showMonogram && (
                <motion.div
                  initial={{ opacity: 1 }}
                  className="relative z-10 flex flex-col items-center"
                >
                  <svg
                    viewBox="0 0 180 272"
                    className="w-32 h-44 sm:w-36 sm:h-48 drop-shadow-[0_8px_20px_rgba(0,0,0,0.62)]"
                    fill="none"
                    aria-label="D & V Monogram"
                  >
                    <defs>
                      <linearGradient
                        id="monogramGold"
                        x1="30"
                        y1="8"
                        x2="155"
                        y2="255"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#FFF8DC" />
                        <stop offset="28%" stopColor="#F3DF9B" />
                        <stop offset="58%" stopColor="#D4AF37" />
                        <stop offset="85%" stopColor="#F9E7A8" />
                        <stop offset="100%" stopColor="#B8860B" />
                      </linearGradient>
                      <linearGradient
                        id="monogramAccent"
                        x1="40"
                        y1="15"
                        x2="140"
                        y2="230"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#FFFDF2" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.4" />
                      </linearGradient>
                    </defs>

                    {/* Subtle ornamental crest halo & top diamond finial */}
                    <motion.path
                      d="M90 4 L94 9 L90 14 L86 9 Z"
                      fill="#F3DF9B"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 0.85 }}
                      transition={{ duration: 0.5, delay: 0.15 }}
                    />
                    <motion.path
                      d="M22 120 L64 120 M116 120 L158 120"
                      stroke="url(#monogramAccent)"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.7 }}
                      transition={{ duration: 0.8, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <motion.circle
                      cx="20"
                      cy="120"
                      r="2"
                      fill="#F3DF9B"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.8 }}
                      transition={{ delay: 1.4 }}
                    />
                    <motion.circle
                      cx="160"
                      cy="120"
                      r="2"
                      fill="#F3DF9B"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.8 }}
                      transition={{ delay: 1.4 }}
                    />

                    {/* Calligraphic Letter D — serif stem with curved terminals */}
                    <motion.path
                      d="M46 20 C54 16, 60 20, 60 28 L60 80 C60 88, 54 92, 44 89"
                      stroke="url(#monogramGold)"
                      strokeWidth="4.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    />
                    {/* Calligraphic D — sweeping royal bowl with entry flourish */}
                    <motion.path
                      d="M36 28 C44 12, 86 10, 114 22 C134 31, 134 73, 110 85 C86 96, 52 93, 40 84"
                      stroke="url(#monogramGold)"
                      strokeWidth="4.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1.0, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                    {/* Delicate inner copperplate hairline inside D */}
                    <motion.path
                      d="M68 23 C94 20, 118 31, 118 53 C118 75, 94 84, 68 82"
                      stroke="url(#monogramAccent)"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.75 }}
                      transition={{ duration: 0.8, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    />

                    {/* Ornate Calligraphic '&' centered between jewel hairlines */}
                    <motion.path
                      d="M106 127 C99 136, 78 136, 76 125 C74 115, 96 111, 96 103 C96 97, 84 96, 83 103 C82 112, 98 125, 110 134 C113 136, 117 134, 116 130"
                      stroke="url(#monogramGold)"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.85, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    />

                    {/* Calligraphic Letter V — entry serif + bold stroke + sweeping golden ribbon */}
                    <motion.path
                      d="M38 158 C44 150, 50 153, 54 162 L90 232 L134 154 C142 142, 160 144, 152 162 C142 184, 110 218, 90 262"
                      stroke="url(#monogramGold)"
                      strokeWidth="4.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1.45, delay: 1.65, ease: [0.22, 1, 0.36, 1] }}
                    />
                    {/* Delicate inner highlight along V */}
                    <motion.path
                      d="M57 166 L90 223 L127 158"
                      stroke="url(#monogramAccent)"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.65 }}
                      transition={{ duration: 0.9, delay: 2.0, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>

                  <motion.p
                    initial={{ opacity: 0, letterSpacing: '0.5em' }}
                    animate={{ opacity: 1, letterSpacing: '0.32em' }}
                    transition={{ duration: 1.1, delay: 2.35, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-1.5 font-royal text-sm sm:text-base text-[#F3DF9B] font-medium"
                  >
                    26 . 01 . 27
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 0.95, y: 0 }}
                    transition={{ duration: 0.9, delay: 2.75 }}
                    className="mt-1 font-script text-2xl sm:text-[26px] leading-tight text-[#F3DF9B] drop-shadow"
                  >
                    Save the Date
                  </motion.p>

                  {/* Pinned Board Photo Card with 3D Gold Pushpin */}
                  <motion.div
                    initial={{ opacity: 0, y: 18, rotate: -7, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, rotate: -3, scale: 1 }}
                    transition={{ duration: 0.95, delay: 2.9, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mt-3.5 mx-auto w-40 sm:w-44 rounded-[4px] bg-[#FAF4EC] p-1.5 shadow-[0_16px_34px_rgba(0,0,0,0.68)] border border-[#E6D3B3]"
                  >
                    {/* 3D Metallic Gold Pushpin at top center */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
                    >
                      <div
                        className="h-4.5 w-4.5 rounded-full border border-[#F9E7A8]/80 shadow-[0_4px_8px_rgba(0,0,0,0.65)]"
                        style={{
                          background:
                            'radial-gradient(circle at 32% 28%, #FFF8DC 0%, #E5C153 38%, #A67C00 85%, #6B4F00 100%)',
                        }}
                      />
                      <div className="h-1.5 w-[2px] -mt-0.5 bg-gradient-to-b from-[#4A3600] to-transparent opacity-75" />
                    </div>

                    {/* Couple Photo inside Polaroid Frame */}
                    <div className="relative w-full aspect-[4/4.8] overflow-hidden rounded-[2px] bg-[#E8E2D9]">
                      <img
                        src="/assets/save-the-date-pin.jpg"
                        alt="Divyesh & Vriti"
                        className="w-full h-full object-cover object-[50%_22%]"
                      />
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* LEFT ROYAL SILK DOOR (glides open smoothly to the left) */}
          <motion.div
            initial={false}
            animate={{ x: isOpening ? '-102%' : '0%' }}
            transition={{ duration: 1.45, delay: isOpening ? 0.35 : 0, ease: [0.22, 1, 0.36, 1] }}
            style={{ zIndex: 20 }}
            className="pointer-events-none absolute inset-0"
          >
            <svg viewBox="0 0 400 800" className="w-full h-full drop-shadow-[8px_0_24px_rgba(0,0,0,0.55)]" preserveAspectRatio="none">
              <defs>
                <linearGradient id="flapLeftGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#6D1325" />
                  <stop offset="70%" stopColor="#4F0B19" />
                  <stop offset="100%" stopColor="#3B0712" />
                </linearGradient>
              </defs>
              <polygon points="0,0 202,400 0,800" fill="url(#flapLeftGrad)" />
              <polygon points="0,0 202,400 0,800" fill="url(#damaskFloral)" />
              {/* Ornate Gold Foil Half-Mandala Filigree on Left Flap */}
              <g opacity="0.38" stroke="#F3DF9B" fill="none">
                <circle cx="0" cy="400" r="120" strokeWidth="1.1" strokeDasharray="4 4" />
                <circle cx="0" cy="400" r="92" strokeWidth="0.9" />
                <circle cx="0" cy="400" r="64" strokeWidth="1.2" strokeDasharray="2 3" />
                <path d="M0 280 Q65 340 92 400 Q65 460 0 520" strokeWidth="1" />
                <path d="M0 315 Q48 355 64 400 Q48 445 0 485" strokeWidth="0.9" />
                <circle cx="92" cy="400" r="3.5" fill="#F3DF9B" />
                <circle cx="64" cy="340" r="2.5" fill="#D4AF37" />
                <circle cx="64" cy="460" r="2.5" fill="#D4AF37" />
              </g>
              <polyline points="0,0 202,400 0,800" fill="none" stroke="#D4AF37" strokeWidth="2.5" opacity="0.85" />
              <polyline points="0,14 190,400 0,786" fill="none" stroke="#F3DF9B" strokeWidth="0.9" opacity="0.5" />
            </svg>
            <div className="absolute left-[7%] top-1/2 -translate-y-1/2">
              <GoldSathiyaMedallion className="w-14 h-14 sm:w-16 sm:h-16 opacity-90" />
            </div>
          </motion.div>

          {/* RIGHT ROYAL SILK DOOR (glides open smoothly to the right) */}
          <motion.div
            initial={false}
            animate={{ x: isOpening ? '102%' : '0%' }}
            transition={{ duration: 1.45, delay: isOpening ? 0.35 : 0, ease: [0.22, 1, 0.36, 1] }}
            style={{ zIndex: 20 }}
            className="pointer-events-none absolute inset-0"
          >
            <svg viewBox="0 0 400 800" className="w-full h-full drop-shadow-[-8px_0_24px_rgba(0,0,0,0.55)]" preserveAspectRatio="none">
              <defs>
                <linearGradient id="flapRightGrad" x1="100%" y1="50%" x2="0%" y2="50%">
                  <stop offset="0%" stopColor="#6D1325" />
                  <stop offset="70%" stopColor="#4F0B19" />
                  <stop offset="100%" stopColor="#3B0712" />
                </linearGradient>
              </defs>
              <polygon points="400,0 198,400 400,800" fill="url(#flapRightGrad)" />
              <polygon points="400,0 198,400 400,800" fill="url(#damaskFloral)" />
              {/* Ornate Gold Foil Half-Mandala Filigree on Right Flap */}
              <g opacity="0.38" stroke="#F3DF9B" fill="none">
                <circle cx="400" cy="400" r="120" strokeWidth="1.1" strokeDasharray="4 4" />
                <circle cx="400" cy="400" r="92" strokeWidth="0.9" />
                <circle cx="400" cy="400" r="64" strokeWidth="1.2" strokeDasharray="2 3" />
                <path d="M400 280 Q335 340 308 400 Q335 460 400 520" strokeWidth="1" />
                <path d="M400 315 Q352 355 336 400 Q352 445 400 485" strokeWidth="0.9" />
                <circle cx="308" cy="400" r="3.5" fill="#F3DF9B" />
                <circle cx="336" cy="340" r="2.5" fill="#D4AF37" />
                <circle cx="336" cy="460" r="2.5" fill="#D4AF37" />
              </g>
              <polyline points="400,0 198,400 400,800" fill="none" stroke="#D4AF37" strokeWidth="2.5" opacity="0.85" />
              <polyline points="400,14 210,400 400,786" fill="none" stroke="#F3DF9B" strokeWidth="0.9" opacity="0.5" />
            </svg>
            <div className="absolute right-[7%] top-1/2 -translate-y-1/2">
              <GoldSathiyaMedallion className="w-14 h-14 sm:w-16 sm:h-16 opacity-90" />
            </div>
          </motion.div>

          {/* BOTTOM FLAP (glides smoothly downward) */}
          <motion.div
            initial={false}
            animate={{ y: isOpening ? '102%' : '0%' }}
            transition={{ duration: 1.35, delay: isOpening ? 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
            style={{ zIndex: 25 }}
            className="pointer-events-none absolute inset-0"
          >
            <svg viewBox="0 0 400 800" className="w-full h-full drop-shadow-[0_-10px_26px_rgba(0,0,0,0.6)]" preserveAspectRatio="none">
              <defs>
                <linearGradient id="flapBottomGrad" x1="50%" y1="100%" x2="50%" y2="0%">
                  <stop offset="0%" stopColor="#5E1020" />
                  <stop offset="60%" stopColor="#721528" />
                  <stop offset="100%" stopColor="#4A0A17" />
                </linearGradient>
              </defs>
              <polygon points="0,800 200,395 400,800" fill="url(#flapBottomGrad)" />
              <polygon points="0,800 200,395 400,800" fill="url(#damaskFloral)" />
              {/* Gold Lotus Crest Filigree on Bottom Flap */}
              <g opacity="0.4" stroke="#F3DF9B" fill="none">
                <path d="M125 630 Q200 565 275 630" strokeWidth="1" />
                <path d="M150 618 Q200 580 250 618" strokeWidth="0.9" strokeDasharray="3 3" />
                <path d="M200 520 L205 530 L200 540 L195 530 Z" fill="#F3DF9B" />
                <circle cx="200" cy="575" r="2.5" fill="#F3DF9B" />
              </g>
              <polyline points="0,800 200,395 400,800" fill="none" stroke="#D4AF37" strokeWidth="2.8" opacity="0.9" />
              <polyline points="12,800 200,409 388,800" fill="none" stroke="#F3DF9B" strokeWidth="1" opacity="0.55" />
            </svg>

            <div className="absolute inset-x-0 bottom-10 sm:bottom-12 text-center px-6">
              <div className="mb-2.5 flex justify-center">
                <GoldSathiyaMedallion className="w-11 h-11 opacity-90" />
              </div>
              <p className="font-guj-serif text-xl sm:text-2xl font-bold gold-foil-text drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">
                ચિ. દિવ્યેશ{' '}
                <span className="font-script text-3xl font-normal px-1 align-middle">weds</span>{' '}
                ચિ. વિર્તિ
              </p>
              <p className="mt-3 font-royal text-[10px] tracking-[0.28em] uppercase text-[#FCE38A]/85 animate-pulse">
                Tap Seal to Open
              </p>
            </div>
          </motion.div>

          {/* TOP FLAP + GOLDEN GANESHA WAX SEAL (glides smoothly upward) */}
          <motion.div
            initial={false}
            animate={{ y: isOpening ? '-102%' : '0%' }}
            transition={{ duration: 1.35, delay: 0, ease: [0.22, 1, 0.36, 1] }}
            style={{ zIndex: 35 }}
            className="pointer-events-none absolute inset-0"
          >
            <svg viewBox="0 0 400 800" className="w-full h-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]" preserveAspectRatio="none">
              <defs>
                <linearGradient id="flapTopGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#851A30" />
                  <stop offset="65%" stopColor="#661123" />
                  <stop offset="100%" stopColor="#4A0A17" />
                </linearGradient>
              </defs>
              <polygon points="0,0 400,0 200,408" fill="url(#flapTopGrad)" />
              <polygon points="0,0 400,0 200,408" fill="url(#damaskFloral)" />
              {/* Gold Lotus Arch Filigree on Top Flap */}
              <g opacity="0.4" stroke="#F3DF9B" fill="none">
                <path d="M125 180 Q200 245 275 180" strokeWidth="1" />
                <path d="M150 192 Q200 230 250 192" strokeWidth="0.9" strokeDasharray="3 3" />
                <path d="M200 265 L205 275 L200 285 L195 275 Z" fill="#F3DF9B" />
              </g>
              <polyline points="0,0 200,408 400,0" fill="none" stroke="#D4AF37" strokeWidth="2.8" opacity="0.95" />
              <polyline points="12,0 200,394 388,0" fill="none" stroke="#F3DF9B" strokeWidth="1" opacity="0.6" />
            </svg>

            <div className="absolute inset-x-0 top-10 sm:top-8 px-4 text-center">
              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 font-guj-serif text-[13px] sm:text-sm tracking-wide text-[#F3DF9B] font-bold drop-shadow">
                <span>॥ શ્રી આદિનાથાય નમઃ ॥</span>
                <span className="text-[#D4AF37]">•</span>
                <span>॥ શ્રી ગણેશાય નમઃ ॥</span>
                <span className="w-full text-center">॥ શ્રી બહુચર માતાય નમઃ ॥</span>
              </div>
            </div>

            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div
                className="relative flex h-[92px] w-[92px] sm:h-[100px] sm:w-[100px] items-center justify-center rounded-full"
                style={{
                  background:
                    'radial-gradient(circle at 32% 28%, #FFF5C4 0%, #E6C153 28%, #C49724 62%, #7A560B 100%)',
                  boxShadow:
                    '0 14px 32px rgba(0,0,0,0.68), 0 0 0 4px rgba(154,116,24,0.7), inset 0 2px 6px rgba(255,250,220,0.9)',
                }}
              >
                {stage === 'closed' && (
                  <span className="absolute -inset-2 rounded-full border border-[#F3DF9B]/60 animate-pulse-ring" />
                )}
                <div className="flex h-[76px] w-[76px] sm:h-[84px] sm:w-[84px] items-center justify-center rounded-full border-2 border-[#D4AF37]/85 bg-[#5B0E1E] overflow-hidden shadow-inner">
                  <GaneshaIcon variant="maroon" className="w-full h-full" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* GOLDEN MANDALA SHOCKWAVE & RADIAL SPARKLE BURST ON SEAL TAP */}
          {isOpening && (
            <div className="pointer-events-none absolute inset-0 z-45 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.3, opacity: 0.95 }}
                animate={{ scale: 2.8, opacity: 0 }}
                transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                className="w-32 h-32 rounded-full border-2 border-[#F3DF9B] shadow-[0_0_30px_rgba(243,223,155,0.9)]"
              />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                <motion.span
                  key={deg}
                  initial={{ x: 0, y: 0, scale: 1.2, opacity: 1 }}
                  animate={{
                    x: Math.cos((deg * Math.PI) / 180) * 145,
                    y: Math.sin((deg * Math.PI) / 180) * 145,
                    scale: 0,
                    opacity: 0,
                  }}
                  transition={{ duration: 1.0, ease: 'easeOut' }}
                  className="absolute w-2.5 h-2.5 rounded-full bg-[#FFF3B0] shadow-[0_0_10px_#F3DF9B]"
                />
              ))}
            </div>
          )}

          {/* GLITTERING GOLD SPARKLES & FOIL SHIMMER OVERLAY (when envelope is closed) */}
          {stage === 'closed' && (
            <div className="pointer-events-none absolute inset-0 z-40 overflow-hidden">
              {/* Diagonal liquid-gold light sweep across the silk flaps */}
              <motion.div
                animate={{ x: ['-120%', '220%'] }}
                transition={{ duration: 4.4, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
                className="absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-22deg] bg-gradient-to-r from-transparent via-[#FDE68A]/15 to-transparent"
              />

              {/* Twinkling 4-point gold stars & micro-glitter across all 4 flaps */}
              {[
                { top: '12%', left: '16%', size: 14, delay: 0.0, dur: 2.2 },
                { top: '20%', left: '84%', size: 12, delay: 0.6, dur: 2.5 },
                { top: '31%', left: '12%', size: 16, delay: 1.1, dur: 2.4 },
                { top: '35%', left: '88%', size: 15, delay: 0.3, dur: 2.1 },
                { top: '42%', left: '28%', size: 11, delay: 1.5, dur: 2.6 },
                { top: '44%', left: '72%', size: 13, delay: 0.8, dur: 2.3 },
                { top: '52%', left: '10%', size: 15, delay: 0.4, dur: 2.7 },
                { top: '55%', left: '90%', size: 14, delay: 1.3, dur: 2.2 },
                { top: '63%', left: '22%', size: 12, delay: 0.9, dur: 2.5 },
                { top: '65%', left: '78%', size: 16, delay: 0.2, dur: 2.4 },
                { top: '74%', left: '14%', size: 13, delay: 1.6, dur: 2.1 },
                { top: '76%', left: '86%', size: 12, delay: 0.7, dur: 2.6 },
                { top: '25%', left: '50%', size: 11, delay: 1.2, dur: 2.3 },
                { top: '72%', left: '50%', size: 13, delay: 0.5, dur: 2.2 },
              ].map((s, idx) => (
                <motion.svg
                  key={idx}
                  viewBox="0 0 24 24"
                  style={{ top: s.top, left: s.left, width: s.size, height: s.size }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_6px_rgba(253,230,138,0.95)]"
                  animate={{
                    scale: [0.35, 1.25, 0.35],
                    opacity: [0.15, 1, 0.15],
                    rotate: [0, 45, 90],
                  }}
                  transition={{
                    duration: s.dur,
                    delay: s.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <path
                    d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
                    fill="#FFF3B0"
                  />
                </motion.svg>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    );
  }

  /* -------------------------------------------------------------------------- */
  /* SCENE 2: WELCOME & BLESSINGS (One-by-one reveal triggered after envelope)  */
  /* -------------------------------------------------------------------------- */
  export function SceneWelcome({
    isRevealed = true,
    firstEventId = 'sangeet',
  }: {
    isRevealed?: boolean;
    firstEventId?: string;
  }) {
    return (
      <motion.div
        initial={false}
        animate={{
          scale: isRevealed ? 1 : 0.94,
          opacity: isRevealed ? 1 : 0.6,
        }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex w-full items-center justify-center p-0"
      >
        <div className="relative w-full min-h-[100svh] sm:min-h-0 sm:aspect-[9/16] sm:rounded-3xl border-0 sm:border sm:border-[#D4AF37]/45 bg-[#FAF4EC] sm:bg-[#FAF4EC] sm:shadow-[0_24px_70px_rgba(0,0,0,0.65)] overflow-hidden flex flex-col items-center justify-center">
          {/* Full-screen Peacock & Elephant Heritage Archway gently descending & blooming */}
          <motion.img
            key={isRevealed ? 'arch-open' : 'arch-wait'}
            initial={{ y: -18, scale: 1.04, opacity: 0.7 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            src="/assets/royal-peacock-elephant-arch.jpg"
            alt="Royal Indian peacock and ceremonial painted elephants beneath carved sandstone Jharokha archway"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center transform-gpu"
            style={{
              maskImage: 'linear-gradient(to bottom, black 0%, black 90%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 90%, transparent 100%)',
            }}
          />
          {/* Soft ivory mist over center arch so Gujarati text reads effortlessly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_74%_64%_at_50%_46%,rgba(250,244,236,0.92)_0%,rgba(250,244,236,0.78)_58%,rgba(250,244,236,0.25)_100%)]"
          />

          {/* Keyed on isRevealed so line-by-line animation plays AFTER the envelope finishes opening! */}
          {isRevealed && (
            <div key="welcome-lines" className="relative z-10 px-7 pt-8 pb-20 sm:py-8 sm:px-9 text-center">
              <BlurReveal delay={0.15}>
                <h2 className="font-guj-serif text-lg sm:text-xl font-bold text-[#6D3B32]">
                  ॥ શુભ લગ્નોત્સવ ॥
                </h2>
                <GoldDivider className="my-1.5 w-28 mx-auto" tone="maroon" />
              </BlurReveal>



              <div className="my-3 space-y-1">
                <BlurReveal delay={0.95}>
                  <h3 className="font-guj-serif text-xl sm:text-2xl font-extrabold text-[#8E2440]">
                    ચિ. દિવ્યેશ
                  </h3>
                  <p className="font-guj-sans text-[12px] sm:text-[14px] text-[#5A3530] mt-0.5">
                    (સુપુત્ર સૌ. ભાવિકાબેન તથા શ્રી રાકેશભાઈ કાંતિલાલ શાહ )
                  </p>
                </BlurReveal>

                <BlurReveal delay={1.3}>
                  <span className="block font-script text-xl text-[#B68438] leading-none">weds</span>
                </BlurReveal>

                <BlurReveal delay={1.6}>
                  <h3 className="font-guj-serif text-xl sm:text-2xl font-extrabold text-[#8E2440]">
                    ચિ. વિર્તિ
                  </h3>
                  <p className="font-guj-sans text-[12px] sm:text-[14px] text-[#5A3530] mt-0.5">
                    (સુપુત્રી સૌ. જીગીશાબેન તથા શ્રી યતીનભાઈ ચિનુભાઈ શાહ )
                  </p>
                </BlurReveal>
              </div>

              <BlurReveal delay={2.0} className="border-t border-[#D4AF37]/45 pt-2 text-[11px] sm:text-[12px] leading-snug text-[#5A3530]">
                <div className="font-guj-serif font-semibold text-[#6D3B32]">
                  <span className="font-bold text-[#6D3B32]">દર્શનાભિલાષી:</span>
                  <span className="block">
                    સ્વ. કાંતિલાલ ભોગીલાલ શાહ,
                    <br />
                    ગં. સરલાબેન કાંતિલાલ શાહ
                  </span>
                </div>
                <div className="mt-1.5 font-guj-serif font-semibold text-[#6D3B32]">
                  <span className="font-bold text-[#6D3B32]">નિમંત્રક:</span>
                  <span className="block">
                    રાકેશ કાંતિલાલ શાહ,
                    <br />
                    મેહુલ કાંતિલાલ શાહ
                  </span>
                </div>
              </BlurReveal>
            </div>
          )}

          {/* Minimal cascading scroll-down arrow indicator (Welcome page only) */}
          {isRevealed && (
            <motion.button
              type="button"
              onClick={() => document.getElementById(firstEventId)?.scrollIntoView({ behavior: 'smooth' })}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.35 }}
              aria-label="Scroll down to ceremony"
              className="absolute bottom-[15%] left-1/2 -translate-x-1/2 z-20 flex cursor-pointer flex-col items-center gap-0.5 px-3 py-1.5"
            >
              <span className="font-royal text-[11px] font-semibold tracking-[0.3em] uppercase text-[#8E2440]">
                Scroll
              </span>
              <div className="flex flex-col items-center -space-y-2">
                <motion.svg
                  viewBox="0 0 24 14"
                  className="w-5 h-5 text-[#B68438]"
                  fill="none"
                  animate={{ y: [0, 4, 0], opacity: [0.35, 1, 0.35] }}
                  transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <path d="M4 3 L12 11 L20 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </motion.svg>
                <motion.svg
                  viewBox="0 0 24 14"
                  className="w-5 h-3 text-[#8E2440]"
                  fill="none"
                  animate={{ y: [0, 4, 0], opacity: [0.25, 0.95, 0.25] }}
                  transition={{ duration: 1.7, delay: 0.25, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <path d="M4 3 L12 11 L20 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </motion.svg>
              </div>
            </motion.button>
          )}
        </div>
      </motion.div>
    );
  }

  /* -------------------------------------------------------------------------- */
  /* SCENE 3: SANGEET SANDHYA & RING CEREMONY (Disco Balls & Starry Night)      */
  /* -------------------------------------------------------------------------- */
  export function SceneSangeet() {
    const [showText, setShowText] = useState(false);

    return (
      <div className="relative flex w-full items-center justify-center p-0">
        <motion.div
          onViewportEnter={() => setShowText(true)}
          viewport={{ once: true, amount: 0.35 }}
          className="relative w-full min-h-[100svh] sm:min-h-0 sm:aspect-[9/16] sm:rounded-3xl border-0 sm:border sm:border-[#D4AF37]/45 bg-[#070E20] text-[#FAF6EE] sm:shadow-[0_24px_70px_rgba(0,0,0,0.65)] flex flex-col justify-start overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)',
          }}
        >
          {/* Full-bleed Disco Balls + Starry Sky + Dancing Couple backdrop (pinned top so disco balls align cleanly) */}
          <img
            src="/assets/sangeet-disco-couple.jpg"
            alt="Starry night Sangeet with disco balls, fairy lights and dancing couple"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-top"
          />
          {/* Rotating Volumetric Light Beams & Scattered Disco Spots thrown from both balls */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute left-[16.5%] top-[13%] -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] mix-blend-screen opacity-55"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(253,230,138,0.22) 14deg, transparent 28deg, transparent 72deg, rgba(191,219,254,0.22) 86deg, transparent 102deg, transparent 150deg, rgba(255,255,255,0.2) 164deg, transparent 180deg, transparent 230deg, rgba(253,230,138,0.18) 244deg, transparent 260deg, transparent 305deg, rgba(191,219,254,0.2) 320deg, transparent 335deg)',
              maskImage: 'radial-gradient(circle, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, transparent 72%)',
              WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, transparent 72%)',
            }}
          />
          <motion.div
            aria-hidden="true"
            animate={{ rotate: -360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute right-[14%] top-[13%] translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] mix-blend-screen opacity-55"
            style={{
              background:
                'conic-gradient(from 25deg, transparent 0deg, rgba(191,219,254,0.22) 14deg, transparent 28deg, transparent 80deg, rgba(253,230,138,0.22) 94deg, transparent 110deg, transparent 160deg, rgba(255,255,255,0.2) 174deg, transparent 190deg, transparent 245deg, rgba(191,219,254,0.18) 258deg, transparent 274deg, transparent 315deg, rgba(253,230,138,0.2) 330deg, transparent 345deg)',
              maskImage: 'radial-gradient(circle, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, transparent 72%)',
              WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, transparent 72%)',
            }}
          />

          {/* Soft midnight-navy sky masks to hide the static baked-in disco balls */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16.5%] top-[8.2%] -translate-x-1/2 -translate-y-1/2 w-[20%] aspect-square rounded-full"
            style={{
              background:
                'radial-gradient(circle, #0A132A 58%, rgba(10,19,42,0.85) 75%, transparent 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[14%] top-[6.8%] translate-x-1/2 -translate-y-1/2 w-[20%] aspect-square rounded-full"
            style={{
              background:
                'radial-gradient(circle, #0A132A 58%, rgba(10,19,42,0.85) 75%, transparent 100%)',
            }}
          />

          {/* Hanging silver strings + animated transparent spinning 3D silver disco balls positioned lower below top fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16.5%] top-0 -translate-x-1/2 w-[1px] h-[9%] bg-gradient-to-b from-transparent via-white/40 to-white/65"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[14%] top-0 translate-x-1/2 w-[1px] h-[9%] bg-gradient-to-b from-transparent via-white/40 to-white/65"
          />
          <img
            src="/assets/disco-ball.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-[16.5%] -translate-x-1/2 top-[3.5%] w-[24%] aspect-square object-contain drop-shadow-[0_0_20px_rgba(255,255,255,0.45)]"
          />
          <img
            src="/assets/disco-ball.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-[14%] translate-x-1/2 top-[3.5%] w-[24%] aspect-square object-contain drop-shadow-[0_0_20px_rgba(255,255,255,0.45)]"
          />
          {/* Subtle dark starry gradient in upper half so typography stays crisp without hiding the couple */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,14,32,0.58)_0%,rgba(7,14,32,0.68)_46%,transparent_64%)]"
          />

          {/* Typography & Actions centered cleanly in the open starry sky below the disco balls */}
          <div className="relative z-10 px-6 pt-[40%] pb-4 text-center">
            <SceneLine show={showText} delay={0.1}>
              {/* <p className="font-royal text-[8px] tracking-[0.22em] text-[#F3DF9B] uppercase drop-shadow">
              Vikram Samvat 2083 • Posh Vad - 2
            </p> */}
              <h2 className="mt-0.5 font-guj-serif text-[17px] sm:text-[19px] font-bold gold-foil-text drop-shadow">
                ॥ સંગીત સંધ્યા / રિંગ સેરેમની ॥
              </h2>
            </SceneLine>
            <SceneLine show={showText} delay={0.45}>
              <p className="font-guj-serif text-[12.5px] sm:text-[13.5px] font-bold text-[#FFFBEB]">
                રવિવાર, ૨૪.૦૧.૨૦૨૭
              </p>
              <GoldDivider className="my-1.5 w-24 mx-auto" tone="gold" />
            </SceneLine>

            <div className="space-y-1 font-guj-serif text-[12px] sm:text-[13px] text-[#FAF6EE]">
              <SceneLine show={showText} delay={0.8}>
                <p className="font-bold">
                  <span className="text-[#F3DF9B]">રિંગ સેરેમની</span> — સાંજે ૬.૩૦ કલાકે
                </p>
              </SceneLine>
              <SceneLine show={showText} delay={1.15}>
                <p className="font-bold">
                  <span className="text-[#F3DF9B]">સંગીત સંધ્યા</span> — સાંજે ૭.૦૦ કલાકે
                </p>
              </SceneLine>
              <SceneLine show={showText} delay={1.5}>
                <p className="font-bold">
                  <span className="text-[#F3DF9B]">પ્રીતિ ભોજન</span> — સાંજે ૭.૩૦ કલાકે
                </p>
              </SceneLine>
            </div>

            <SceneLine show={showText} delay={1.85} className="mt-3">
              <p className="font-guj-sans text-[10.5px] sm:text-[11px] font-medium leading-snug text-[#E2E8F0] max-w-[300px] mx-auto drop-shadow">
                {VENUES.sangeet.guj}
              </p>
            </SceneLine>
            <SceneLine show={showText} delay={2.2}>
              <div className="mt-3 flex flex-nowrap gap-2 justify-center">
                <a
                  href={VENUES.sangeet.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex whitespace-nowrap items-center justify-center gap-1 rounded-full bg-gradient-to-r from-[#C89B25] via-[#F3DF9B] to-[#C89B25] px-3 py-1.5 text-[10.5px] font-ui font-bold text-[#070E20] shadow-md"
                >
                  <MapPin className="w-3 h-3 shrink-0" /> Google Maps
                </a>
                <a
                  href={getGoogleCalendarUrl(CALENDAR_EVENTS.sangeet)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex whitespace-nowrap items-center justify-center gap-1 rounded-full border border-[#D4AF37]/75 bg-[#070E20]/70 px-3 py-1.5 text-[10.5px] font-ui font-semibold text-[#F3DF9B] backdrop-blur-sm"
                >
                  <CalendarPlus className="w-3 h-3 shrink-0" /> Calendar
                </a>
              </div>
            </SceneLine>
          </div>
        </motion.div>
      </div>
    );
  }

  /* -------------------------------------------------------------------------- */
  /* SCENE 4: MANGLIK PRASANGO / MAMERU (Exact Animated Video Backdrop)         */
  /* -------------------------------------------------------------------------- */
  export function SceneManglik() {
    const [showText, setShowText] = useState(false);

    return (
      <div className="relative flex w-full items-center justify-center p-0">
        <motion.div
          onViewportEnter={() => setShowText(true)}
          viewport={{ once: true, amount: 0.35 }}
          className="relative w-full min-h-[100svh] sm:min-h-0 sm:aspect-[9/16] sm:rounded-3xl border-0 sm:border sm:border-[#D4AF37]/45 bg-[#EBF1E6] sm:shadow-[0_24px_70px_rgba(0,0,0,0.65)] text-center overflow-hidden flex flex-col justify-start"
        >
          {/* Clean animated heritage arch + peacocks + floral garden video (no placeholder text) */}
          <video
            src="/assets/manglik-mameru-bg.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center transform-gpu"
          />

          {/* Typography centered cleanly inside the open arch — revealed strictly one line at a time */}
          <div className="relative z-10 px-10 pt-[34%] pb-8 text-center">
            <SceneLine show={showText} delay={0.1}>
              <h2 className="font-guj-serif text-[17px] sm:text-[19px] font-bold text-[#1E3A2F]">
                ॥ માંગલિક પ્રસંગો ॥
              </h2>
            </SceneLine>
            <SceneLine show={showText} delay={0.45}>
              <p className="mt-0.5 font-guj-serif text-[12.5px] sm:text-[13.5px] font-bold text-[#6D3B32]">
                સોમવાર, ૨૫.૦૧.૨૦૨૭
              </p>
              <GoldDivider className="my-1.5 w-24 mx-auto" tone="maroon" />
            </SceneLine>

            <div className="space-y-1 font-guj-serif text-[12px] sm:text-[13px] text-[#2B3E34]">
              <SceneLine show={showText} delay={0.8}><p className="font-bold">ગણેશ સ્થાપના — સવારે ૦૭:૦૦ કલાકે</p></SceneLine>
              <SceneLine show={showText} delay={1.15}><p className="font-bold">મંડપ મુહૂર્ત — સવારે ૦૭:૩૦ કલાકે</p></SceneLine>
            </div>

            <GoldDivider className="my-1.5 w-24 mx-auto" tone="maroon" />

            <SceneLine show={showText} delay={1.85}>
              <p className="font-guj-sans text-[10.5px] sm:text-[11px] font-medium leading-snug text-[#2B3E34] max-w-[245px] mx-auto">
                {VENUES.manglik.guj}
              </p>
            </SceneLine>
            <SceneLine show={showText} delay={2.2}>
              <div className="mt-2.5 flex flex-nowrap gap-2 justify-center">
                <a
                  href={VENUES.manglik.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex whitespace-nowrap items-center justify-center gap-1 rounded-full bg-[#1E3A2F] px-3 py-1.5 text-[10.5px] font-ui font-bold text-[#FAF4EC] shadow-md hover:bg-[#152B22]"
                >
                  <MapPin className="w-3 h-3 shrink-0" /> Google Maps
                </a>
                <a
                  href={getGoogleCalendarUrl(CALENDAR_EVENTS.manglik)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex whitespace-nowrap items-center justify-center gap-1 rounded-full border border-[#B68438] bg-[#FAF4EC]/95 px-3 py-1.5 text-[10.5px] font-ui font-semibold text-[#1E3A2F]"
                >
                  <CalendarPlus className="w-3 h-3 shrink-0" /> Calendar
                </a>
              </div>
            </SceneLine>
          </div>
        </motion.div>
      </div>
    );
  }

  /* -------------------------------------------------------------------------- */
  /* SCENE 5: HALDI — SHADES OF BLUE (Blue & Marigold Yellow Full-Bleed)        */
  /* -------------------------------------------------------------------------- */
  export function SceneHaldi() {
    const [showText, setShowText] = useState(false);

    return (
      <div className="relative flex w-full items-center justify-center p-0">
        <motion.div
          onViewportEnter={() => setShowText(true)}
          viewport={{ once: true, amount: 0.35 }}
          className="relative w-full min-h-[100svh] sm:min-h-0 sm:aspect-[9/16] sm:rounded-3xl border-0 sm:border sm:border-[#D4AF37]/45 bg-[#0F2340] text-[#F8FAFC] sm:shadow-[0_24px_70px_rgba(0,0,0,0.65)] flex flex-col justify-start overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)',
          }}
        >
          {/* Full-bleed Haldi backdrop — slightly scaled to crop any outer edge border */}
          <img
            src="/assets/haldi-full-bg.jpg"
            alt="Shades of Blue Haldi with hanging dholaks, brass urli and couple"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-top scale-[1.03]"
          />

          {/* Noticeably swaying hanging marigold garlands & brass bells in the breeze */}
          {[
            { left: '12%', h: 72, dur: 3.4, delay: 0.0 },
            { left: '32%', h: 58, dur: 3.9, delay: 0.5 },
            { left: '68%', h: 58, dur: 3.7, delay: 0.9 },
            { left: '88%', h: 72, dur: 3.5, delay: 0.3 },
          ].map((g, idx) => (
            <motion.svg
              key={idx}
              viewBox="0 0 28 76"
              aria-hidden="true"
              style={{ left: g.left, height: g.h, transformOrigin: 'top center' }}
              animate={{ rotate: [-6.5, 6.5, -6.5] }}
              transition={{ duration: g.dur, delay: g.delay, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute top-0 w-7 -translate-x-1/2 drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]"
            >
              <line x1="14" y1="0" x2="14" y2="54" stroke="#FDE68A" strokeWidth="1.3" opacity="0.8" />
              <circle cx="14" cy="14" r="5.5" fill="#F59E0B" />
              <circle cx="14" cy="14" r="3" fill="#FCD34D" />
              <circle cx="14" cy="28" r="5" fill="#FBBF24" />
              <circle cx="14" cy="28" r="2.6" fill="#FEF08A" />
              <circle cx="14" cy="41" r="4.5" fill="#F59E0B" />
              <path d="M14 48 C9 48, 7 55, 6 62 H22 C21 55, 19 48, 14 48 Z" fill="#D97706" stroke="#FEF08A" strokeWidth="1" />
              <circle cx="14" cy="65" r="2.5" fill="#FEF08A" />
            </motion.svg>
          ))}

          {/* Typography centered cleanly below the hanging dholaks — revealed strictly one line at a time */}
          <div className="relative z-10 px-5 pt-[28%] pb-4 text-center">
            <SceneLine show={showText} delay={0.1}>
              <h2 className="font-guj-serif text-[17px] sm:text-[19px] font-bold text-[#FEF08A] drop-shadow">
                ॥ મામેરું / હલ્દી ॥
              </h2>
              <p className="mt-0.5 font-guj-serif text-[12.5px] sm:text-[13.5px] font-bold text-[#F8FAFC]">
                સોમવાર, ૨૫.૦૧.૨૦૨૭
              </p>
            </SceneLine>
            <SceneLine show={showText} delay={0.45}>
              <p className="mt-0.5 font-guj-sans text-[11px] sm:text-[12px] text-[#BFDBFE] font-semibold">
                Theme: Shades of Blue
              </p>
              <GoldDivider className="my-1.5 w-24 mx-auto" tone="blue" />
            </SceneLine>

            <div className="space-y-1 font-guj-serif text-[12px] sm:text-[13px] text-[#F8FAFC]">
              <SceneLine show={showText} delay={0.8}>
                <p className="flex items-baseline justify-center gap-1.5 font-bold">
                  <span className="w-[94px] whitespace-nowrap text-right text-[#FEF08A]">મામેરું</span>
                  <span>—</span>
                  <span className="w-[130px] whitespace-nowrap text-left">સવારે ૧૦:૦૦ કલાકે</span>
                </p>
              </SceneLine>
              <SceneLine show={showText} delay={1.1}>
                <p className="flex items-baseline justify-center gap-1.5 font-bold">
                  <span className="w-[94px] whitespace-nowrap text-right text-[#FEF08A]">હલ્દી</span>
                  <span>—</span>
                  <span className="w-[130px] whitespace-nowrap text-left">સવારે ૧૧:૦૦ કલાકે</span>
                </p>
              </SceneLine>
              <SceneLine show={showText} delay={1.4}>
                <p className="flex items-baseline justify-center gap-1.5 font-bold">
                  <span className="w-[94px] whitespace-nowrap text-right text-[#FEF08A]">ભોજન સમારંભ</span>
                  <span>—</span>
                  <span className="w-[130px] whitespace-nowrap text-left">બપોરે ૧૨:૦૦ કલાકે</span>
                </p>
              </SceneLine>
            </div>

            <SceneLine show={showText} delay={1.7} className="mt-2">
              <p className="font-guj-sans text-[10.5px] sm:text-[11px] font-medium leading-snug text-[#E2E8F0] max-w-[290px] mx-auto drop-shadow">
                {VENUES.haldi.guj}
              </p>
            </SceneLine>
            <SceneLine show={showText} delay={2.0}>
              <div className="mt-2.5 flex flex-nowrap gap-2 justify-center">
                <a
                  href={VENUES.haldi.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex whitespace-nowrap items-center justify-center gap-1 rounded-full bg-gradient-to-r from-[#F59E0B] via-[#FDE047] to-[#F59E0B] px-3 py-1.5 text-[10.5px] font-ui font-bold text-[#0F2340] shadow-md"
                >
                  <MapPin className="w-3 h-3 shrink-0" /> Google Maps
                </a>
                <a
                  href={getGoogleCalendarUrl(CALENDAR_EVENTS.haldi)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex whitespace-nowrap items-center justify-center gap-1 rounded-full border border-[#60A5FA]/65 bg-[#13294B]/80 px-3 py-1.5 text-[10.5px] font-ui font-semibold text-[#DBEAFE] backdrop-blur-sm"
                >
                  <CalendarPlus className="w-3 h-3 shrink-0" /> Calendar
                </a>
              </div>
            </SceneLine>
          </div>
        </motion.div>
      </div>
    );
  }

  /* -------------------------------------------------------------------------- */
  /* SCENE 6: SHUBH LAGNOTSHAV — THE WEDDING (Animated Mandap & Reflection Pool)*/
  /* -------------------------------------------------------------------------- */
  const POOL_DIYA_GLOWS = [
    { left: '11.3%', top: '87.2%', delay: 0.1 },
    { left: '14.3%', top: '90.3%', delay: 0.6 },
    { left: '17%', top: '86.3%', delay: 1.1 },
    { left: '85.2%', top: '89.9%', delay: 0.35 },
    { left: '87.9%', top: '87%', delay: 0.85 },
    { left: '91.5%', top: '85.3%', delay: 1.3 },
  ];

  const MANDAP_PETALS = [
    { left: '16%', delay: 0, duration: 7.5, size: 8 },
    { left: '32%', delay: 1.8, duration: 8.5, size: 7 },
    { left: '50%', delay: 0.9, duration: 9.0, size: 9 },
    { left: '68%', delay: 2.6, duration: 7.8, size: 7 },
    { left: '83%', delay: 1.3, duration: 8.2, size: 8 },
  ];

  export function SceneWedding() {
    const [showText, setShowText] = useState(false);

    return (
      <div className="relative flex w-full items-center justify-center p-0">
        <motion.div
          onViewportEnter={() => setShowText(true)}
          viewport={{ once: true, amount: 0.3 }}
          className="relative w-full min-h-[100svh] sm:min-h-0 sm:aspect-[9/16] sm:rounded-3xl border-0 sm:border sm:border-[#D4AF37]/45 bg-[#FAF4EC] sm:shadow-[0_24px_70px_rgba(0,0,0,0.65)] text-center flex flex-col justify-start overflow-hidden"
        >
          {/* Cleaned Royal Mandap & Reflection Pool Backdrop with subtle breathing zoom */}
          <motion.img
            src="/assets/wedding-mandap-clean.jpg"
            alt="Royal sandstone wedding mandap with Virti and Divyesh over reflection pool"
            animate={{ scale: [1.03, 1.0, 1.03] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center transform-gpu"
          />

          {/* Subtle swaying floral garland accents on top-left & top-right */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: [-2.4, 2.4, -2.4] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'top center' }}
            className="pointer-events-none absolute top-0 left-[12.5%] z-10 flex flex-col items-center opacity-80"
          >
            <div className="h-14 w-[1.5px] bg-gradient-to-b from-[#D4AF37]/70 to-[#F3DF9B]/30" />
            <span className="h-2 w-2 rounded-full bg-[#F472B6]/80 shadow-[0_0_6px_rgba(244,114,182,0.55)]" />
          </motion.div>
          <motion.div
            aria-hidden="true"
            animate={{ rotate: [2.4, -2.4, 2.4] }}
            transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'top center' }}
            className="pointer-events-none absolute top-0 right-[12.5%] z-10 flex flex-col items-center opacity-80"
          >
            <div className="h-14 w-[1.5px] bg-gradient-to-b from-[#D4AF37]/70 to-[#F3DF9B]/30" />
            <span className="h-2 w-2 rounded-full bg-[#F472B6]/80 shadow-[0_0_6px_rgba(244,114,182,0.55)]" />
          </motion.div>

          {/* Warm flickering glows on left & right hanging brass diyas */}
          {[
            { pos: 'left-[10%] top-[17.8%]', delay: 0 },
            { pos: 'right-[10%] top-[17.8%]', delay: 0.45 },
          ].map((lamp, idx) => (
            <motion.div
              key={idx}
              aria-hidden="true"
              animate={{ opacity: [0.55, 1, 0.6, 0.95, 0.55], scale: [0.92, 1.15, 0.96, 1.1, 0.92] }}
              transition={{ duration: 2.6, delay: lamp.delay, repeat: Infinity, ease: 'easeInOut' }}
              className={`pointer-events-none absolute ${lamp.pos} -translate-x-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-[radial-gradient(circle,rgba(253,224,71,0.75)_0%,rgba(245,158,11,0.28)_45%,transparent_72%)]`}
            />
          ))}

          {/* Warm Havan Kund fire glow inside the Mandap */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.45, 0.85, 0.5], scale: [0.95, 1.12, 0.95] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute left-1/2 top-[83%] -translate-x-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.65)_0%,rgba(245,158,11,0.22)_50%,transparent_75%)]"
          />

          {/* Shimmering reflection pool water + floating diya glows */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.15, 0.42, 0.15] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-x-0 top-[84%] h-[11%] z-10 bg-[linear-gradient(90deg,rgba(255,255,255,0.22)_0%,transparent_32%,transparent_68%,rgba(255,255,255,0.22)_100%)]"
          />
          {POOL_DIYA_GLOWS.map((glow, idx) => (
            <motion.div
              key={idx}
              aria-hidden="true"
              style={{ left: glow.left, top: glow.top }}
              animate={{ opacity: [0.45, 0.95, 0.5], scale: [0.9, 1.18, 0.9] }}
              transition={{ duration: 2.4, delay: glow.delay, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-10 h-3 w-3 rounded-full bg-[radial-gradient(circle,rgba(254,240,138,0.85)_0%,rgba(245,158,11,0.28)_55%,transparent_80%)]"
            />
          ))}

          {/* Gentle drifting rose petals */}
          {MANDAP_PETALS.map((petal, idx) => (
            <motion.span
              key={idx}
              aria-hidden="true"
              style={{ left: petal.left, width: petal.size, height: petal.size * 0.7 }}
              initial={{ y: -20, opacity: 0, rotate: 0 }}
              animate={{
                y: ['0vh', '82vh'],
                x: [0, idx % 2 === 0 ? 14 : -14, 0],
                opacity: [0, 0.75, 0.65, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="pointer-events-none absolute top-4 z-10 rounded-full bg-gradient-to-br from-[#FDA4AF] to-[#E11D48]/80 shadow-sm"
            />
          ))}

          {/* Crisp Typography centered cleanly above the Mandap dome */}
          <div className="relative z-20 px-12 pt-[10%] pb-3 text-center">
            <SceneLine show={showText} delay={0.1}>
              <h2 className="font-guj-serif text-[17px] sm:text-[18px] font-bold text-[#8E2440] drop-shadow-[0_1px_2px_rgba(250,244,236,0.9)]">
                ॥ શુભ લગ્નોત્સવ ॥
              </h2>
            </SceneLine>
            <SceneLine show={showText} delay={0.35}>
              <p className="font-guj-serif text-[12px] sm:text-[13px] font-bold text-[#6D3B32]">
                મંગળવાર, ૨૬.૦૧.૨૦૨૭
              </p>
              <GoldDivider className="my-1.5 w-24 mx-auto" tone="maroon" />
            </SceneLine>

            <div className="space-y-1.5 font-guj-serif text-[11px] sm:text-[12px] font-bold text-[#4A2C2A]">
              <SceneLine show={showText} delay={0.6}>
                <p>
                  <span className="font-bold text-[#8E2440]">જાન પ્રસ્થાન</span> — સવારે ૦૮:૩૦ કલાકે
                  <span className="mt-0.5 block font-guj-sans text-[9.5px] sm:text-[10px] font-semibold text-[#6D3B32]">
                    (સ્થળ: ૬૦૪, સિંદૂર સામર્થ્ય, સેલેસ્ટિયાની સામે, કર્મચારી નગર, નારણપુરા, અમદાવાદ-૩૮૦૦૬૩)
                  </span>
                </p>
              </SceneLine>
              <SceneLine show={showText} delay={0.85}>
                <p>
                  <span className="font-bold text-[#8E2440]">વરમાળા</span> — સવારે ૧૧:૦૦ કલાકે
                </p>
              </SceneLine>
              <SceneLine show={showText} delay={1.05}>
                <p>
                  <span className="font-bold text-[#8E2440]">ભોજન સમારંભ</span> — સવારે ૧૧:૩૦ કલાકે
                </p>
              </SceneLine>
              <SceneLine show={showText} delay={1.25}>
                <p>
                  <span className="font-bold text-[#8E2440]">હસ્ત મેળાપ</span> — બપોરે ૧૨:૩૯ કલાકે
                </p>
              </SceneLine>
            </div>

            <SceneLine show={showText} delay={1.45} className="mt-1.5">
              <p className="font-guj-sans text-[9.5px] sm:text-[10.5px] font-semibold leading-snug text-[#5A3530] max-w-[260px] mx-auto">
                {VENUES.wedding.guj}
              </p>
            </SceneLine>
            <SceneLine show={showText} delay={1.65}>
              <div className="mt-2 flex flex-nowrap gap-2 justify-center">
                <a
                  href={VENUES.wedding.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex whitespace-nowrap items-center justify-center gap-1 rounded-full bg-[#8E2440] px-3 py-1.5 text-[10px] font-ui font-bold text-[#FAF4EC] shadow-md hover:bg-[#741C33]"
                >
                  <MapPin className="w-3 h-3 shrink-0" /> Google Maps
                </a>
                <a
                  href={getGoogleCalendarUrl(CALENDAR_EVENTS.wedding)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex whitespace-nowrap items-center justify-center gap-1 rounded-full border border-[#B68438] bg-gradient-to-b from-[#FFFDF9]/95 to-[#F7EDE0]/95 px-3 py-1.5 text-[10px] font-ui font-semibold text-[#6D3B32]"
                >
                  <CalendarPlus className="w-3 h-3 shrink-0" /> Calendar
                </a>
              </div>
            </SceneLine>
          </div>

          {/* Signature Hashtag cleanly inside the bottom marble walkway */}
          <SceneLine
            show={showText}
            delay={1.85}
            className="pointer-events-none absolute bottom-[2%] inset-x-0 z-20 text-center"
          >
            <div className="mx-auto max-w-[145px]">
              <p className="font-serif italic text-[11px] sm:text-xs font-semibold text-[#5A3530] leading-tight">
                With love,
              </p>
              <p className="font-script text-[15px] sm:text-base text-[#8E2440] leading-tight">
                Virti &amp; Divyesh
              </p>
              <p className="font-ui text-[9.5px] font-bold tracking-[0.06em] text-[#6D3B32] mt-0.5">
                #jodiVISHesh
              </p>
            </div>
          </SceneLine>
        </motion.div>
      </div>
    );
  }

  /* -------------------------------------------------------------------------- */
  /* SCENE 7: COUNTDOWN, RSVP, SHARE & FINAL BLESSINGS                          */
  /* -------------------------------------------------------------------------- */
  const TARGET_DATE = new Date('2027-01-24T18:30:00+05:30').getTime();

  function computeTimeLeft() {
    const diff = Math.max(0, TARGET_DATE - Date.now());
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  }

  const EVENT_OPTIONS = [
    { id: 'sangeet', label: 'Sangeet & Ring', guj: 'સંગીત સંધ્યા' },
    { id: 'haldi', label: 'Haldi', guj: 'હલ્દી' },
    { id: 'wedding', label: 'Wedding', guj: 'શુભ લગ્નોત્સવ' },
  ] as const;

  export function SceneRsvp({
    onReplay,
    allowedEvents = ['sangeet', 'manglik', 'haldi', 'wedding'],
  }: {
    onReplay: () => void;
    allowedEvents?: string[];
  }) {
    const visibleEventOptions = (() => {
      const filtered = EVENT_OPTIONS.filter((ev) => allowedEvents.includes(ev.id));
      if (filtered.length > 0) return filtered;
      return [{ id: 'manglik', label: 'Manglik Prasango', guj: 'માંગલિક પ્રસંગો' }] as const;
    })();
    const [timeLeft, setTimeLeft] = useState(computeTimeLeft);
    const [name, setName] = useState('');
    const [guests, setGuests] = useState(2);
    const [selectedEvents, setSelectedEvents] = useState<string[]>(() =>
      visibleEventOptions.map((ev) => ev.id)
    );
    const [error, setError] = useState('');
    const [submittedRsvp, setSubmittedRsvp] = useState<{
      name: string;
      guests: number;
      events: string[];
    } | null>(() => {
      try {
        const saved = localStorage.getItem('dv_rsvp_2027');
        return saved ? JSON.parse(saved) : null;
      } catch {
        return null;
      }
    });
    const [toast, setToast] = useState<string | null>(null);
    const [showRsvp, setShowRsvp] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);

    useEffect(() => {
      const id = window.setInterval(() => setTimeLeft(computeTimeLeft()), 1000);
      return () => window.clearInterval(id);
    }, []);

    const showToast = (msg: string) => {
      setToast(msg);
      window.setTimeout(() => setToast(null), 2800);
    };

    const toggleEvent = (id: string) => {
      setError('');
      setSelectedEvents((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    };

    const buildWhatsAppUrl = (guestName: string, guestCount: number, events: string[]) => {
      const eventLabels = visibleEventOptions
        .filter((ev) => events.includes(ev.id))
        .map((ev) => `• ${ev.guj} (${ev.label})`)
        .join('\n');
      const text = `॥ શ્રી ગણેશાય નમઃ ॥\nRSVP — Divyesh & Vriti Wedding\n\nName: ${guestName}\nGuests: ${guestCount}\nAttending:\n${eventLabels}`;
      return `https://api.whatsapp.com/send?phone=918320911267&text=${encodeURIComponent(text)}`;
    };

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = name.trim();
      if (!trimmed) {
        setError('Please enter your name / આપનું નામ લખો');
        return;
      }
      if (selectedEvents.length === 0) {
        setError('Please select at least one event');
        return;
      }
      setError('');
      setIsSubmitting(true);
      const record = { name: trimmed, guests, events: selectedEvents };
      const sheetUrl = import.meta.env.VITE_RSVP_SHEET_URL as string | undefined;
      if (sheetUrl) {
        try {
          await fetch(sheetUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: trimmed,
              guests,
              events: visibleEventOptions
                .filter((ev) => selectedEvents.includes(ev.id))
                .map((ev) => ev.label)
                .join(', '),
              submittedAt: new Date().toLocaleString('en-IN', {
              timeZone: 'Asia/Kolkata',
              day: 'numeric',
              month: 'short',
              hour: 'numeric',
              minute: '2-digit',
              hour12: true,
            }),
            }),
          });
        } catch {
          // fallback silently to local confirmation
        }
      }
      setSubmittedRsvp(record);
      try {
        localStorage.setItem('dv_rsvp_2027', JSON.stringify(record));
      } catch {
        // ignore storage errors
      }
      setIsSubmitting(false);
      setShowConfetti(true);
      window.setTimeout(() => setShowConfetti(false), 2600);
      showToast('RSVP confirmed! આભાર ✨');
    };

    return (
      <div className="relative flex w-full items-center justify-center p-0">
        <motion.div
          onViewportEnter={() => setShowRsvp(true)}
          viewport={{ once: true, amount: 0.18 }}
          className="relative w-full min-h-[100svh] sm:min-h-0 sm:aspect-[9/16] sm:rounded-3xl border-0 sm:border sm:border-[#D4AF37]/45 bg-[#FAF4EC] sm:shadow-[0_24px_70px_rgba(0,0,0,0.65)] px-6 pt-[13%] pb-[28%] sm:px-7 text-center flex flex-col justify-start overflow-hidden"
        >
          {/* Animated Floral Garden & Pastel Sky Video Background */}
          <video
            src="/assets/rsvp-bg.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center transform-gpu"
          />

          {/* Celebratory Gold & Rose Confetti Burst on RSVP Submit */}
          {showConfetti && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
              {Array.from({ length: 22 }).map((_, idx) => {
                const angle = (idx / 22) * Math.PI * 2;
                const distance = 90 + (idx % 4) * 38;
                const colors = ['#D4AF37', '#8E2440', '#F472B6', '#F3DF9B', '#FB7185'];
                return (
                  <motion.span
                    key={idx}
                    style={{
                      backgroundColor: colors[idx % colors.length],
                      width: idx % 2 === 0 ? 7 : 5,
                      height: idx % 2 === 0 ? 7 : 9,
                    }}
                    initial={{ left: '50%', top: '52%', x: 0, y: 0, opacity: 1, scale: 0.6, rotate: 0 }}
                    animate={{
                      x: Math.cos(angle) * distance,
                      y: Math.sin(angle) * distance + 45,
                      opacity: [1, 1, 0],
                      scale: [0.6, 1.15, 0.7],
                      rotate: (idx % 2 === 0 ? 1 : -1) * 260,
                    }}
                    transition={{ duration: 1.9, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute rounded-sm shadow-sm"
                  />
                );
              })}
            </div>
          )}

          <div className="relative z-10">
            {/* Step 1: Live Countdown */}
            <SceneLine show={showRsvp} delay={0.1}>
              <div className="grid grid-cols-4 gap-1.5 mb-3">
                {[
                  { l: 'Days', v: timeLeft.days },
                  { l: 'Hours', v: timeLeft.hours },
                  { l: 'Mins', v: timeLeft.minutes },
                  { l: 'Secs', v: timeLeft.seconds },
                ].map((u) => (
                  <div
                    key={u.l}
                    className="rounded-xl border border-[#D4AF37]/55 bg-[#FFFDF9]/95 py-1.5 text-center shadow-sm"
                  >
                    <span className="block font-royal text-base sm:text-lg font-bold text-[#8E2440] tabular-nums">
                      {String(u.v).padStart(2, '0')}
                    </span>
                    <span className="block font-ui text-[8.5px] uppercase tracking-wider text-[#6D3B32]">
                      {u.l}
                    </span>
                  </div>
                ))}
              </div>
            </SceneLine>

            {/* Step 2: RSVP Title */}
            <SceneLine show={showRsvp} delay={0.4}>
              <h3 className="font-guj-serif text-lg font-bold text-[#8E2440] mb-2">
                RSVP • સ્નેહભર્યું નિમંત્રણ
              </h3>
            </SceneLine>

            {/* Step 3: RSVP Form or Confirmed Card */}
            <SceneLine show={showRsvp} delay={0.7}>
              {submittedRsvp ? (
                <div className="rounded-2xl border border-[#D4AF37]/60 bg-[#FFFDF9]/95 p-3.5 text-center shadow-sm space-y-2">
                  <p className="font-guj-serif text-sm font-bold text-[#15803D]">
                    ✓ આભાર, {submittedRsvp.name}!
                  </p>
                  <p className="font-ui text-[11px] text-[#5A3530]">
                    RSVP saved for <strong>{submittedRsvp.guests}</strong> guest{submittedRsvp.guests > 1 ? 's' : ''} (
                    {submittedRsvp.events.length} event{submittedRsvp.events.length > 1 ? 's' : ''})
                  </p>
                  <div className="flex gap-2 justify-center pt-1">
                    <a
                      href={buildWhatsAppUrl(submittedRsvp.name, submittedRsvp.guests, submittedRsvp.events)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#15803D] px-4 py-2 text-[11px] font-ui font-bold text-white shadow-sm hover:bg-[#166534]"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRsvp(null)}
                      className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#C9A26A] bg-white px-3 py-2 text-[11px] font-ui font-semibold text-[#6D3B32]"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-2 text-left">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Your Name / આપનું નામ"
                    className="w-full rounded-xl border border-[#C9A26A] bg-[#FFFDF9]/95 px-3 py-2 text-xs sm:text-sm text-[#4A2C2A] placeholder:text-[#9C7B7E] focus:outline-none focus:border-[#8E2440]"
                  />

                  <div className="flex items-center justify-between rounded-xl border border-[#C9A26A] bg-[#FFFDF9]/95 px-3 py-1.5">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-[#6D3B32]">
                      <Users className="w-3.5 h-3.5 text-[#B68438]" /> Guests: {guests}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-lg border border-[#C9A26A] text-[#6D3B32]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.min(20, g + 1))}
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-lg bg-[#8E2440] text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <div
                    className={`grid gap-1.5 ${
                      visibleEventOptions.length === 1
                        ? 'grid-cols-1'
                        : visibleEventOptions.length === 2
                          ? 'grid-cols-2'
                          : 'grid-cols-3'
                    }`}
                  >
                    {visibleEventOptions.map((ev) => {
                      const checked = selectedEvents.includes(ev.id);
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => toggleEvent(ev.id)}
                          className={`flex cursor-pointer items-center justify-center gap-1 rounded-xl border px-2 py-1.5 text-[10.5px] font-medium transition-colors ${checked
                            ? 'border-[#8E2440] bg-[#8E2440]/12 text-[#8E2440]'
                            : 'border-[#C9A26A]/60 bg-[#FFFDF9]/92 text-[#6D3B32]'
                            }`}
                        >
                          {checked && <Check className="w-3 h-3 shrink-0" />}
                          <span className="truncate">{ev.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {error && <p className="text-[11px] text-red-700 font-medium">{error}</p>}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#15803D] py-2.5 text-xs font-ui font-bold text-white shadow-sm hover:bg-[#166534] disabled:opacity-60"
                  >
                    <Check className="w-3.5 h-3.5" /> {isSubmitting ? 'Saving...' : 'Confirm RSVP'}
                  </button>
                </form>
              )}
            </SceneLine>

            {/* Step 4: Add to Calendar */}
            <SceneLine show={showRsvp} delay={1.0}>
              <div className="mt-2.5">
                <button
                  type="button"
                  onClick={() => {
                    downloadAllEventsIcs();
                    showToast('Calendar (.ics) saved 📅');
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#B68438] bg-[#FFFDF9]/95 py-2 text-[10.5px] font-ui font-semibold text-[#6D3B32]"
                >
                  <CalendarPlus className="w-3 h-3" /> Add to Calendar
                </button>
              </div>
            </SceneLine>

            {/* Step 5: Final Blessing & Replay */}
            <SceneLine show={showRsvp} delay={1.3}>
              <GoldDivider className="my-2.5 w-24 mx-auto" tone="maroon" />

              <p className="font-guj-serif text-xs font-semibold text-[#6D3B32] leading-relaxed">
                તમામ પ્રસંગોએ પધારી નવદંપતીને આશીર્વાદ આપવા સ્નેહભર્યું આમંત્રણ.
              </p>

              <button
                type="button"
                onClick={onReplay}
                className="mt-2 inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-ui font-semibold text-[#8E2440] underline-offset-4 hover:underline"
              >
                <RotateCcw className="w-3 h-3" /> Replay Invitation
              </button>
            </SceneLine>

            {toast && (
              <div className="mt-2 rounded-full bg-[#6D3B32] px-4 py-1 text-[11px] text-[#FAF4EC]">
                {toast}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    );
  }
