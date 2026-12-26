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
import { InviteBuilder } from './components/InviteBuilder';
import { weddingAudio } from './utils/weddingAudio';
import { getActiveEventsFromUrl, isBuilderMode } from './utils/inviteConfig';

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
  if (isBuilderMode()) {
    return <InviteBuilder />;
  }

  const activeEvents = getActiveEventsFromUrl();
  const visibleSectionIds = ['welcome', ...activeEvents, 'rsvp'];
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [envelopeKey, setEnvelopeKey] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [activeScene, setActiveScene] = useState('welcome');

  const handleToggleMusic = async () => {
    const playing = await weddingAudio.toggle();
    setIsMusicPlaying(playing);
  };

  const handleSealTap = async () => {
    if (!weddingAudio.isUserMuted() && !weddingAudio.getIsPlaying()) {
      const playing = await weddingAudio.start();
      setIsMusicPlaying(playing);
    }
  };

  // Autoplay music by default; if browser blocks autoplay on load, unlock on first valid user gesture
  useEffect(() => {
    const unsubscribe = weddingAudio.subscribe(setIsMusicPlaying);

    const cleanupListeners = () => {
      window.removeEventListener('touchend', onFirstInteraction);
      window.removeEventListener('mouseup', onFirstInteraction);
      window.removeEventListener('click', onFirstInteraction);
      window.removeEventListener('keydown', onFirstInteraction);
    };

    const attemptStart = async () => {
      const playing = await weddingAudio.tryAutoStart();
      if (playing) {
        cleanupListeners();
      }
    };

    const onFirstInteraction = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('[data-music-toggle="true"]')) return;
      void attemptStart();
    };

    void attemptStart();
    window.addEventListener('touchend', onFirstInteraction, { passive: true });
    window.addEventListener('mouseup', onFirstInteraction, { passive: true });
    window.addEventListener('click', onFirstInteraction, { passive: true });
    window.addEventListener('keydown', onFirstInteraction, { passive: true });

    return () => {
      unsubscribe();
      cleanupListeners();
    };
  }, []);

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

    visibleSectionIds.forEach((id) => {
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
          <SceneWelcome isRevealed={envelopeOpen} firstEventId={activeEvents[0] ?? 'rsvp'} />
        </ScrollTransitionSection>

        {activeEvents.includes('sangeet') && (
          <ScrollTransitionSection id="sangeet">
            <SceneSangeet />
          </ScrollTransitionSection>
        )}

        {activeEvents.includes('manglik') && (
          <ScrollTransitionSection id="manglik">
            <SceneManglik />
          </ScrollTransitionSection>
        )}

        {activeEvents.includes('haldi') && (
          <ScrollTransitionSection id="haldi">
            <SceneHaldi />
          </ScrollTransitionSection>
        )}

        {activeEvents.includes('wedding') && (
          <ScrollTransitionSection id="wedding">
            <SceneWedding />
          </ScrollTransitionSection>
        )}

        <ScrollTransitionSection id="rsvp">
          <SceneRsvp onReplay={handleReplay} allowedEvents={activeEvents} />
        </ScrollTransitionSection>
      </main>
    </div>
  );
}
