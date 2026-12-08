import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { identity, showreel } from '../content';
import { asset } from '../media';
import './Hero.css';

export function Hero() {
  const reduce = useReducedMotion();
  const screen = useRef<HTMLDivElement>(null);
  const background = useRef<HTMLVideoElement>(null);
  const inView = useInView(screen, { amount: 0.15 });

  const [playPreference, setPlayPreference] = useState<boolean>();
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [backgroundUnavailable, setBackgroundUnavailable] = useState(false);
  const shouldPlay = inView && (playPreference ?? !reduce);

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
      video.muted = true;
      setMuted(true);
      void video.play().catch(() => {});
    });
    return () => { active = false; };
  }, [shouldPlay]);

  function toggleBackground() {
    const video = background.current;
    if (!video) return;
    const resume = video.paused;
    setPlayPreference(resume);
    if (resume) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  return (
    <section id="inicio" className="hero-video">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="label hero-role">{identity.role}</p>
          <h1>
            <span className="hero-headline-first">{identity.headline}</span>{' '}
            <span className="hero-headline-frame"><em>{identity.headlineEmphasis}</em></span>
          </h1>
          <p className="hero-description">{identity.tagline}</p>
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
  );
}
