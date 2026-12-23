import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  EnvelopeOverlay,
  SceneHaldi,
  SceneManglik,
  SceneRsvp,
  SceneSangeet,
  SceneWedding,
  SceneWelcome,
} from './components/CinematicScenes';
import { ParticleLayer } from './components/ParticleLayer';

const SECTION_IDS = ['welcome', 'sangeet', 'manglik', 'haldi', 'wedding', 'rsvp'];

function ScrollTransitionSection({
  id,
  children,
  isFirst = false,
}: {
  id: string;
  children: ReactNode;
  isFirst?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    isFirst ? [0, 0.5, 1] : [0, 0.22, 0.78, 1],
    isFirst ? [0, 0, -16] : [32, 0, 0, -18],
  );
  const opacity = useTransform(
    scrollYProgress,
    isFirst ? [0, 0.5, 0.9, 1] : [0, 0.16, 0.84, 1],
    isFirst ? [1, 1, 0.9, 0.75] : [0.72, 1, 1, 0.78],
  );

  return (
    <section id={id} ref={ref} className="relative snap-start snap-always">
      <motion.div style={{ y, opacity }} className="will-change-transform">
        {children}
      </motion.div>
    </section>
  );
}

export default function App() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [envelopeKey, setEnvelopeKey] = useState(0);
  const [activeScene, setActiveScene] = useState('welcome');

  const handleEnvelopeOpened = () => {
    setEnvelopeOpen(true);
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setEnvelopeKey((k) => k + 1);
    setEnvelopeOpen(false);
  };

  // Track visible section while scrolling so falling petals match each scene's theme
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveScene(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip heritage-canvas-bg sm:bg-[radial-gradient(ellipse_at_top,#4A0A18_0%,#24050C_60%,#140206_100%)]">
      {/* Theme-matched falling petals & sparkles */}
      <ParticleLayer sceneId={envelopeOpen ? activeScene : 'welcome'} />

      {/* Full-Screen 4-Flap Royal Red Envelope Overlay — parts outward to reveal Welcome directly underneath */}
      <AnimatePresence>
        {!envelopeOpen && (
          <EnvelopeOverlay key={envelopeKey} onOpened={handleEnvelopeOpened} />
        )}
      </AnimatePresence>

      {/* Smooth Continuous Vertical Scroll Invitation — locked 9:16 cards on mobile & desktop */}
      <main className="relative w-full mx-auto sm:max-w-[430px] sm:py-8 space-y-0 sm:space-y-6">
        <ScrollTransitionSection id="welcome" isFirst>
          <SceneWelcome isRevealed={envelopeOpen} />
        </ScrollTransitionSection>

        <ScrollTransitionSection id="sangeet">
          <SceneSangeet />
        </ScrollTransitionSection>

        <ScrollTransitionSection id="manglik">
          <SceneManglik />
        </ScrollTransitionSection>

        <ScrollTransitionSection id="haldi">
          <SceneHaldi />
        </ScrollTransitionSection>

        <ScrollTransitionSection id="wedding">
          <SceneWedding />
        </ScrollTransitionSection>

        <ScrollTransitionSection id="rsvp">
          <SceneRsvp onReplay={handleReplay} />
        </ScrollTransitionSection>
      </main>
    </div>
  );
}
