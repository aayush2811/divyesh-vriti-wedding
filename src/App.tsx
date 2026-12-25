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
import { MusicToggle } from './components/MusicToggle';
import { weddingAudio } from './utils/weddingAudio';

const SECTION_IDS = ['welcome', 'sangeet', 'manglik', 'haldi', 'wedding', 'rsvp'];

function ScrollTransitionSection({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
  isFirst?: boolean;
}) {
  return (
    <section id={id} className="relative">
      {children}
    </section>
  );
}

export default function App() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [envelopeKey, setEnvelopeKey] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [activeScene, setActiveScene] = useState('welcome');

  const handleToggleMusic = () => {
    const playing = weddingAudio.toggle();
    setIsMusicPlaying(playing);
  };

  const handleSealTap = () => {
    if (!weddingAudio.getIsPlaying()) {
      const playing = weddingAudio.start();
      setIsMusicPlaying(playing);
    }
  };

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
      {/* Top-right Music Toggle */}
      <MusicToggle isPlaying={isMusicPlaying} onToggle={handleToggleMusic} />

      {/* Theme-matched falling petals & sparkles */}
      <ParticleLayer sceneId={envelopeOpen ? activeScene : 'welcome'} />

      {/* Full-Screen 4-Flap Royal Red Envelope Overlay — parts outward to reveal Welcome directly underneath */}
      <AnimatePresence>
        {!envelopeOpen && (
          <EnvelopeOverlay key={envelopeKey} onSealTap={handleSealTap} onOpened={handleEnvelopeOpened} />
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
