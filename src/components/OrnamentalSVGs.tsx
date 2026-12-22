import { ReactNode, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/** Gold foil Mandala SVG — intricate layered petals for embossed embossing */
export function MandalaSVG({
  className = '',
  stroke = '#D4AF37',
  opacity = 0.28,
}: {
  className?: string;
  stroke?: string;
  opacity?: number;
}) {
  const petals12 = Array.from({ length: 12 }, (_, i) => i * 30);
  const petals24 = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      fill="none"
      style={{ opacity }}
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="114" stroke={stroke} strokeWidth="0.9" strokeDasharray="3 4" />
      <circle cx="120" cy="120" r="102" stroke={stroke} strokeWidth="1.2" />
      <circle cx="120" cy="120" r="76" stroke={stroke} strokeWidth="0.9" />
      <circle cx="120" cy="120" r="46" stroke={stroke} strokeWidth="1" />
      <circle cx="120" cy="120" r="22" stroke={stroke} strokeWidth="1.1" />
      <circle cx="120" cy="120" r="8" fill={stroke} fillOpacity="0.45" />

      {petals24.map((deg) => (
        <g key={`p24-${deg}`} transform={`rotate(${deg} 120 120)`}>
          <path
            d="M120 18 Q126 32 120 44 Q114 32 120 18 Z"
            stroke={stroke}
            strokeWidth="0.9"
            fill={stroke}
            fillOpacity="0.08"
          />
          <circle cx="120" cy="12" r="1.8" fill={stroke} />
        </g>
      ))}

      {petals12.map((deg) => (
        <g key={`p12-${deg}`} transform={`rotate(${deg} 120 120)`}>
          <path
            d="M120 44 C132 58, 132 68, 120 74 C108 68, 108 58, 120 44 Z"
            stroke={stroke}
            strokeWidth="1.1"
            fill={stroke}
            fillOpacity="0.12"
          />
          <path
            d="M120 74 C128 86, 128 96, 120 100 C112 96, 112 86, 120 74 Z"
            stroke={stroke}
            strokeWidth="1"
          />
          <circle cx="120" cy="59" r="2.2" fill={stroke} />
        </g>
      ))}
    </svg>
  );
}

/** Authentic Royal Kankotri Lord Ganesha Medallion */
export function GaneshaIcon({
  className = 'w-14 h-14',
  variant = 'ivory',
}: {
  className?: string;
  variant?: 'ivory' | 'maroon';
  color?: string;
  accent?: string;
}) {
  const src = variant === 'maroon' ? '/assets/ganesha-maroon.jpg' : '/assets/ganesha-ivory.jpg';
  return (
    <img
      src={src}
      alt="Shri Ganesh Ji"
      loading="eager"
      draggable={false}
      className={`${className} rounded-full object-cover select-none ${
        variant === 'ivory' ? 'mix-blend-multiply scale-110' : 'scale-115'
      }`}
    />
  );
}

/** Elegant gold ornamental divider */
export function GoldDivider({ className = '', tone = 'gold' }: { className?: string; tone?: 'gold' | 'maroon' | 'blue' }) {
  const stroke = tone === 'maroon' ? '#9A7418' : tone === 'blue' ? '#FCD34D' : '#D4AF37';
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-[1px] flex-1 max-w-[90px]" style={{ background: `linear-gradient(90deg, transparent, ${stroke})` }} />
      <svg width="28" height="16" viewBox="0 0 28 16" fill="none">
        <path d="M14 1 L18 8 L14 15 L10 8 Z" stroke={stroke} strokeWidth="1.2" fill={stroke} fillOpacity="0.25" />
        <circle cx="4" cy="8" r="2" fill={stroke} />
        <circle cx="24" cy="8" r="2" fill={stroke} />
      </svg>
      <div className="h-[1px] flex-1 max-w-[90px]" style={{ background: `linear-gradient(270deg, transparent, ${stroke})` }} />
    </div>
  );
}

/** Swinging 3D Brass Temple Bell */
export function HangingBell({
  className = '',
  ropeHeight = 46,
  duration = '3.6s',
  delay = '0s',
}: {
  className?: string;
  ropeHeight?: number;
  duration?: string;
  delay?: string;
}) {
  return (
    <div
      className={`animate-bell flex flex-col items-center pointer-events-none select-none ${className}`}
      style={{
        ['--bell-dur' as string]: duration,
        ['--bell-delay' as string]: delay,
      }}
      aria-hidden="true"
    >
      <svg width="36" height={ropeHeight + 48} viewBox={`0 0 36 ${ropeHeight + 48}`} fill="none">
        <defs>
          <linearGradient id="brassBell" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8F6510" />
            <stop offset="35%" stopColor="#F5D77A" />
            <stop offset="65%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#7A520B" />
          </linearGradient>
        </defs>
        {/* Golden cord */}
        <line x1="18" y1="0" x2="18" y2={ropeHeight} stroke="url(#brassBell)" strokeWidth="2.2" />
        <circle cx="18" cy={ropeHeight - 2} r="3.5" fill="url(#brassBell)" />
        {/* Marigold knot */}
        <circle cx="18" cy={ropeHeight - 10} r="4.5" fill="#F59E0B" />
        <circle cx="18" cy={ropeHeight - 10} r="2.2" fill="#FDE047" />
        {/* Bell body */}
        <path
          d={`M18 ${ropeHeight + 2} C11 ${ropeHeight + 4}, 9 ${ropeHeight + 18}, 5 ${ropeHeight + 30} L31 ${ropeHeight + 30} C27 ${ropeHeight + 18}, 25 ${ropeHeight + 4}, 18 ${ropeHeight + 2} Z`}
          fill="url(#brassBell)"
        />
        {/* Bell rim */}
        <rect x="3" y={ropeHeight + 28} width="30" height="5" rx="2.5" fill="url(#brassBell)" />
        {/* Highlight stripe */}
        <path
          d={`M14 ${ropeHeight + 9} C12.5 ${ropeHeight + 15}, 11 ${ropeHeight + 22}, 9.5 ${ropeHeight + 27}`}
          stroke="#FFF7D6"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.65"
        />
        {/* Clapper */}
        <circle cx="18" cy={ropeHeight + 35.5} r="3.4" fill="#8F6510" />
        {/* Red thread tassel */}
        <line x1="18" y1={ropeHeight + 38} x2="18" y2={ropeHeight + 45} stroke="#991B1B" strokeWidth="1.8" />
        <circle cx="18" cy={ropeHeight + 45} r="2.2" fill="#DC2626" />
      </svg>
    </div>
  );
}

/** Photorealistic Marigold, Mango Leaf & Brass Bell Toran — drops down on scroll */
export function MarigoldToran() {
  return (
    <motion.div
      initial={{ y: -95, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 16, mass: 0.9 }}
      className="relative w-full overflow-hidden pointer-events-none select-none z-10"
      aria-hidden="true"
    >
      <div className="mx-auto w-full max-w-[780px] h-[125px] sm:h-[175px] md:h-[200px] overflow-hidden">
        <img
          src="/assets/toran-marigold-realistic.jpg"
          alt="Fresh marigold, mango leaf and antique brass bell toran"
          loading="lazy"
          className="w-full h-full object-cover object-top mix-blend-multiply"
          style={{
            maskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)',
          }}
        />
      </div>
    </motion.div>
  );
}

/** Tactile 3D Perspective Tilt Card */
export function TiltCard({
  children,
  className = '',
  maxTilt = 6,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [maxTilt, -maxTilt]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-maxTilt, maxTilt]), { stiffness: 180, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div className="perspective-1200">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Corner Filigree SVG ornament */
export function CornerFiligree({ className = '', color = '#D4AF37' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} fill="none" aria-hidden="true">
      <path d="M4 56 V16 Q4 4 16 4 H56" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M10 48 V20 Q10 10 20 10 H48" stroke={color} strokeWidth="0.9" opacity="0.65" />
      <path d="M14 14 C14 26, 26 26, 26 14 C14 14, 14 26, 14 14 Z" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="0.8" />
      <circle cx="14" cy="14" r="3" fill={color} />
    </svg>
  );
}

/** Symmetrical Royal Peacock Filigree Crest (Mor) for Kankotri */
export function RoyalPeacockCrest({ className = '', color = '#B08620' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 260 68" className={className} fill="none" aria-hidden="true">
      {/* Center Lotus */}
      <path d="M130 22 C136 32, 136 42, 130 48 C124 42, 124 32, 130 22 Z" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1.2" />
      <path d="M130 48 C140 38, 145 34, 146 28 C138 30, 134 36, 130 48 Z" stroke={color} strokeWidth="1.1" />
      <path d="M130 48 C120 38, 115 34, 114 28 C122 30, 126 36, 130 48 Z" stroke={color} strokeWidth="1.1" />
      {/* Left Peacock */}
      <g>
        <path d="M98 30 C103 24, 108 26, 107 32 C105 38, 96 42, 92 48 C82 54, 62 56, 40 50 C58 46, 72 40, 84 36 C88 34, 94 34, 98 30 Z" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.2" />
        <path d="M104 26 L109 24 M100 22 L99 17 M102 22 L103 18" stroke={color} strokeWidth="1" strokeLinecap="round" />
        <path d="M40 50 C28 46, 22 40, 16 44 M46 53 C34 55, 24 52, 18 56 M54 54 C42 60, 32 60, 26 62" stroke={color} strokeWidth="1" strokeLinecap="round" />
        <circle cx="16" cy="44" r="2.2" fill={color} fillOpacity="0.5" />
        <circle cx="18" cy="56" r="2.2" fill={color} fillOpacity="0.5" />
        <circle cx="26" cy="62" r="2" fill={color} fillOpacity="0.5" />
      </g>
      {/* Right Peacock (mirrored) */}
      <g transform="translate(260,0) scale(-1,1)">
        <path d="M98 30 C103 24, 108 26, 107 32 C105 38, 96 42, 92 48 C82 54, 62 56, 40 50 C58 46, 72 40, 84 36 C88 34, 94 34, 98 30 Z" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.2" />
        <path d="M104 26 L109 24 M100 22 L99 17 M102 22 L103 18" stroke={color} strokeWidth="1" strokeLinecap="round" />
        <path d="M40 50 C28 46, 22 40, 16 44 M46 53 C34 55, 24 52, 18 56 M54 54 C42 60, 32 60, 26 62" stroke={color} strokeWidth="1" strokeLinecap="round" />
        <circle cx="16" cy="44" r="2.2" fill={color} fillOpacity="0.5" />
        <circle cx="18" cy="56" r="2.2" fill={color} fillOpacity="0.5" />
        <circle cx="26" cy="62" r="2" fill={color} fillOpacity="0.5" />
      </g>
    </svg>
  );
}

/** Symmetrical Ceremonial Royal Elephant Crest (Hathi) */
export function RoyalElephantCrest({ className = '', color = '#F3DF9B' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 280 68" className={className} fill="none" aria-hidden="true">
      {/* Center Kalash / Sacred Motif */}
      <circle cx="140" cy="40" r="8" stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.2" />
      <path d="M136 32 Q140 22 144 32" stroke={color} strokeWidth="1.2" fill={color} fillOpacity="0.3" />
      {/* Left Ceremonial Elephant */}
      <g>
        <path
          d="M52 54 L52 38 C52 24, 72 20, 86 24 C96 26, 102 32, 102 38 C108 38, 114 32, 112 22 C110 18, 114 16, 116 20 C119 30, 114 44, 102 44 L100 54 L92 54 L92 46 L72 46 L72 54 L64 54 L64 46 L58 46 L58 54 Z"
          fill={color}
          fillOpacity="0.22"
          stroke={color}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Decorative Jhool blanket */}
        <path d="M64 26 Q78 24 88 28 L86 42 Q75 44 62 40 Z" stroke={color} strokeWidth="1" fill={color} fillOpacity="0.16" />
        {/* Raised trunk flower */}
        <circle cx="115" cy="18" r="2.4" fill={color} />
      </g>
      {/* Right Ceremonial Elephant (mirrored) */}
      <g transform="translate(280,0) scale(-1,1)">
        <path
          d="M52 54 L52 38 C52 24, 72 20, 86 24 C96 26, 102 32, 102 38 C108 38, 114 32, 112 22 C110 18, 114 16, 116 20 C119 30, 114 44, 102 44 L100 54 L92 54 L92 46 L72 46 L72 54 L64 54 L64 46 L58 46 L58 54 Z"
          fill={color}
          fillOpacity="0.22"
          stroke={color}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M64 26 Q78 24 88 28 L86 42 Q75 44 62 40 Z" stroke={color} strokeWidth="1" fill={color} fillOpacity="0.16" />
        <circle cx="115" cy="18" r="2.4" fill={color} />
      </g>
    </svg>
  );
}
