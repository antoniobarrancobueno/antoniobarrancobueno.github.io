import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { identity, showreel } from '../content';
import { asset } from '../media';
import { FocusHeading } from './FocusHeading';
import { Opening } from './Opening';
import './Hero.css';

const openingSessionKey = 'abb-opening-v5';

export function Hero() {
  const reduce = useReducedMotion();
  const screen = useRef<HTMLDivElement>(null);
  const background = useRef<HTMLVideoElement>(null);
  const waitingForSound = useRef(false);
  const inView = useInView(screen, { amount: 0.15 });

  const [opening, setOpening] = useState<'intro' | 'closing' | 'ready'>(() => {
    if (reduce) return 'ready';
    try { return sessionStorage.getItem(openingSessionKey) ? 'ready' : 'intro'; } catch { return 'intro'; }
  });
  const [playPreference, setPlayPreference] = useState<boolean>();
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [backgroundUnavailable, setBackgroundUnavailable] = useState(false);
  const ready = opening === 'ready' || reduce;
  const shouldPlay = inView && ready && (playPreference ?? !reduce);

  const dismissIntro = useCallback(() => {
    try { sessionStorage.setItem(openingSessionKey, '1'); } catch { /* storage is optional */ }
    setOpening('closing');
  }, []);

  useEffect(() => {
    const video = background.current;
    if (!video) return;
    if (!shouldPlay) {
      video.pause();
      return;
    }

    let active = true;
    void video.play().catch((error: unknown) => {
      if (!active || !(error instanceof DOMException) || error.name !== 'NotAllowedError' || video.muted) return;
      // Audible autoplay can require a visitor gesture. Start the loop silently in that case.
      waitingForSound.current = true;
      video.muted = true;
      setMuted(true);
      void video.play().catch(() => {});
    });
    function enableSound(event: Event) {
      if (!waitingForSound.current || !event.isTrusted || navigator.userActivation?.isActive === false) return;
      if (!video || video.paused || (event.target instanceof Element && event.target.closest('.tv-controls'))) return;
      waitingForSound.current = false;
      video.muted = false;
      setMuted(false);
    }

    document.addEventListener('click', enableSound);
    document.addEventListener('keydown', enableSound);
    return () => {
      active = false;
      document.removeEventListener('click', enableSound);
      document.removeEventListener('keydown', enableSound);
    };
  }, [shouldPlay]);

  function toggleBackground() {
    const video = background.current;
    if (!video) return;
    const resume = video.paused;
    setPlayPreference(resume);
    if (resume) {
      if (waitingForSound.current) {
        waitingForSound.current = false;
        video.muted = false;
        setMuted(false);
      }
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  return (
    <>
      <AnimatePresence onExitComplete={() => setOpening('ready')}>
        {!reduce && opening === 'intro' && <Opening onDismiss={dismissIntro} />}
      </AnimatePresence>
      <section id="inicio" className="hero-video">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="label hero-role">{identity.role}</p>
            <FocusHeading as="h1" enabled={Boolean(ready)}>
              <span className="hero-headline-first">{identity.headline}</span>{' '}
              <span className="hero-headline-emphasis"><em>{identity.headlineEmphasis}</em></span>
            </FocusHeading>
            <p className="hero-description">{identity.tagline} {identity.introduction}</p>
            <div className="button-row hero-actions">
              <a className="button button-dark" href="#proyectos">Ver proyectos</a>
              <a className="button button-outline" href="#contacto">Hablemos</a>
            </div>
          </div>
          <div className="hero-television">
            <div className="tv-cabinet">
              <div className="tv-screen" ref={screen}>
                {backgroundUnavailable ? (
                  <img className="tv-picture" src={asset(showreel.poster)} alt="Fotograma del showreel" />
                ) : (
                  <video
                    ref={background}
                    className="tv-picture"
                    src={asset(showreel.full)}
                    poster={asset(showreel.poster)}
                    preload="metadata"
                    muted={muted} loop playsInline aria-label="Showreel en la portada"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    onError={() => setBackgroundUnavailable(true)}
                  />
                )}
              </div>
              {!backgroundUnavailable && (
                <div className="tv-controls">
                  <button type="button" className="tv-button" onClick={toggleBackground} aria-label={playing ? 'Pausar vídeo' : 'Reproducir vídeo'}>
                    {playing ? <Pause size={17} /> : <Play size={17} />}
                  </button>
                  <button type="button" className="tv-button" onClick={() => {
                    const video = background.current;
                    if (!video) return;
                    waitingForSound.current = false;
                    video.muted = !video.muted;
                    setMuted(video.muted);
                  }} aria-label={muted ? 'Activar sonido' : 'Silenciar vídeo'}>
                    {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
