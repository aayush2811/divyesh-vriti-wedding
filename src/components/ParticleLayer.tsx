import { useMemo } from 'react';

interface PetalConfig {
  id: number;
  left: string;
  size: number;
  delay: string;
  duration: string;
  driftX: string;
  kind: 'marigold' | 'blue' | 'rose' | 'sparkle';
  rotation: number;
}

export function ParticleLayer({ sceneId = 'welcome' }: { sceneId?: string }) {
  const particles = useMemo<PetalConfig[]>(() => {
    const items: PetalConfig[] = [];
    const count = sceneId === 'haldi' ? 24 : 18;
    for (let i = 0; i < count; i++) {
      const r = (seed: number) => {
        const x = Math.sin(i * 9301 + seed * 49297) * 233280;
        return x - Math.floor(x);
      };
      const roll = r(1);

      let kind: PetalConfig['kind'] = 'rose';
      if (sceneId === 'haldi') {
        kind = roll < 0.52 ? 'marigold' : roll < 0.85 ? 'blue' : 'sparkle';
      } else if (sceneId === 'sangeet') {
        kind = roll < 0.72 ? 'sparkle' : 'marigold';
      } else if (sceneId === 'manglik') {
        kind = roll < 0.72 ? 'marigold' : 'sparkle';
      } else {
        kind = roll < 0.45 ? 'rose' : roll < 0.8 ? 'marigold' : 'sparkle';
      }

      items.push({
        id: i,
        left: `${(r(2) * 98).toFixed(2)}%`,
        size: kind === 'sparkle' ? 5 + r(3) * 5 : 10 + r(3) * 10,
        delay: `-${(r(4) * 16).toFixed(2)}s`,
        duration: `${(11 + r(5) * 9).toFixed(2)}s`,
        driftX: `${((r(6) - 0.5) * 110).toFixed(0)}px`,
        kind,
        rotation: Math.floor(r(7) * 360),
      });
    }
    return items;
  }, [sceneId]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      style={{ perspective: '900px' }}
    >
      {particles.map((p) => (
        <div
          key={`${sceneId}-${p.id}`}
          style={{
            position: 'absolute',
            top: '-5vh',
            left: p.left,
            width: p.size,
            height: p.size,
            ['--drift-x' as string]: p.driftX,
            animation: `petalFall ${p.duration} linear ${p.delay} infinite`,
            willChange: 'transform, opacity',
          }}
        >
          {p.kind === 'sparkle' ? (
            <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-[0_0_5px_rgba(253,224,71,0.9)]">
              <path
                d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
                fill="#FEF08A"
              />
            </svg>
          ) : p.kind === 'blue' ? (
            <svg
              viewBox="0 0 24 24"
              className="w-full h-full drop-shadow-sm"
              style={{ transform: `rotate(${p.rotation}deg)` }}
            >
              <circle cx="12" cy="6" r="4" fill="#60A5FA" />
              <circle cx="18" cy="12" r="4" fill="#3B82F6" />
              <circle cx="12" cy="18" r="4" fill="#60A5FA" />
              <circle cx="6" cy="12" r="4" fill="#3B82F6" />
              <circle cx="12" cy="12" r="2.8" fill="#FEF08A" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 32 32"
              className="w-full h-full drop-shadow-[0_2px_4px_rgba(109,59,50,0.18)]"
              style={{ transform: `rotate(${p.rotation}deg)` }}
            >
              <path
                d="M16 3 C23 4, 28 11, 25 20 C22 27, 15 30, 11 26 C5 20, 7 8, 16 3 Z"
                fill={p.kind === 'rose' ? 'url(#petalRose)' : 'url(#petalMarigoldTheme)'}
              />
            </svg>
          )}
        </div>
      ))}

      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="petalRose" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBCFE8" />
            <stop offset="60%" stopColor="#F472B6" />
            <stop offset="100%" stopColor="#DB2777" />
          </linearGradient>
          <linearGradient id="petalMarigoldTheme" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="55%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
