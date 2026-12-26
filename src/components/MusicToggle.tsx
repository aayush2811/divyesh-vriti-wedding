import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicToggle({ isPlaying, onToggle }: MusicToggleProps) {
  return (
    <motion.button
      type="button"
      data-music-toggle="true"
      onClick={onToggle}
      aria-label={isPlaying ? 'Mute wedding music' : 'Play Shehnai wedding music'}
      title={isPlaying ? 'Mute Shehnai / Sitar' : 'Play Shehnai / Sitar'}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, type: 'spring', stiffness: 260, damping: 20 }}
      whileTap={{ scale: 0.92 }}
      className="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-full border border-[#C59B5F]/75 bg-gradient-to-b from-[#FAF4EC]/95 to-[#F2E6D6]/95 px-3 py-2 text-[#6D3B32] shadow-[0_8px_22px_rgba(109,59,50,0.18)] backdrop-blur-md transition-all hover:from-[#FFFDF9] hover:to-[#FAF4EC] cursor-pointer"
    >
      {isPlaying && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-[#C59B5F]/65 animate-pulse-ring pointer-events-none"
        />
      )}

      <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#E6C67A] to-[#B68438] text-white shadow-inner">
        {isPlaying ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
      </span>

      <span className="hidden sm:inline font-royal text-[10px] tracking-[0.18em] uppercase text-[#6D3B32] font-semibold">
        {isPlaying ? 'Playing' : 'Music'}
      </span>

      <span className="flex h-3.5 items-end gap-[2px] pr-0.5" aria-hidden="true">
        {[0, 0.2, 0.4, 0.1].map((delay, idx) => (
          <span
            key={idx}
            className="w-[2.5px] rounded-full bg-[#B68438] transition-all"
            style={{
              height: isPlaying ? '100%' : '35%',
              animation: isPlaying ? `soundBar 0.9s ease-in-out ${delay}s infinite` : 'none',
            }}
          />
        ))}
      </span>
    </motion.button>
  );
}
