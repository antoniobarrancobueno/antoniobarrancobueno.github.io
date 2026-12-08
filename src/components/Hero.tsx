import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { identity, showreel } from '../content';
import { asset } from '../media';
import { Modal } from './Modal';
import { Opening } from './Opening';
import { Video } from './Video';
import './Hero.css';

const openingSessionKey = 'abb-opening-v4';

function formatDuration(seconds: number) {
  const total = Math.round(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const remainder = String(total % 60).padStart(2, '0');
  return hours ? `${hours}:${String(minutes).padStart(2, '0')}:${remainder}` : `${minutes}:${remainder}`;
}

export function Hero() {
  const reduce = useReducedMotion();
  const screen = useRef<HTMLDivElement>(null);
  const background = useRef<HTMLVideoElement>(null);
  const inView = useInView(screen, { amount: 0.15 });

  const [intro, setIntro] = useState(() => {
    try { return !sessionStorage.getItem(openingSessionKey); } catch { return true; }
  });
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [playPreference, setPlayPreference] = useState<boolean>();
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [muteByChoice, setMuteByChoice] = useState(false);
  const [backgroundUnavailable, setBackgroundUnavailable] = useState(false);
  const [duration, setDuration] = useState<number>();
  const showOpening = intro && !reduce;
  const shouldPlay = inView && !showOpening && !showreelOpen && (playPreference ?? !reduce);

  const dismissIntro = useCallback(() => {
    try { sessionStorage.setItem(openingSessionKey, '1'); } catch { /* storage is optional */ }
    setIntro(false);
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
      video.muted = true;
      setMuted(true);
      void video.play().catch(() => {});
    });
    return () => { active = false; };
  }, [shouldPlay]);

  function rememberDuration(seconds: number) {
    if (Number.isFinite(seconds) && seconds > 0) setDuration(seconds);
  }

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
    <>
      <AnimatePresence>{showOpening && <Opening onDismiss={dismissIntro} />}</AnimatePresence>
      <section id="inicio" className="hero-video">
        <div className="shell hero-grid">
          <motion.div
            className="hero-copy"
            initial={reduce || showOpening ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.45 }}
          >
            <p className="label hero-role"><span />{identity.role}</p>
            <h1>{identity.headline} <em>{identity.headlineEmphasis}</em></h1>
            <p className="hero-description">{identity.tagline} {identity.introduction}</p>
            <div className="button-row hero-actions">
              <a className="button button-dark" href="#proyectos">Ver proyectos <ArrowDownRight size={17} /></a>
              <a className="button button-outline" href="#contacto">Hablemos <ArrowUpRight size={17} /></a>
            </div>
          </motion.div>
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
                    onLoadedMetadata={(event) => rememberDuration(event.currentTarget.duration)}
                    onError={() => setBackgroundUnavailable(true)}
                  />
                )}
              </div>
              <div className="tv-controls">
                <button type="button" className="tv-showreel" onClick={() => {
                  background.current?.pause();
                  setShowreelOpen(true);
                }}>
                  <Play size={15} /> Ver showreel{duration !== undefined && ` · ${formatDuration(duration)}`}
                </button>
                {!backgroundUnavailable && (
                  <div className="tv-buttons">
                    <button type="button" className="tv-button" onClick={toggleBackground} aria-label={playing ? 'Pausar vídeo' : 'Reproducir vídeo'}>
                      {playing ? <Pause size={17} /> : <Play size={17} />}
                    </button>
                    <button type="button" className="tv-button" onClick={() => {
                      const video = background.current;
                      if (!video) return;
                      video.muted = !video.muted;
                      setMuted(video.muted);
                      setMuteByChoice(video.muted);
                    }} aria-label={muted ? 'Activar sonido' : 'Silenciar vídeo'}>
                      {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Modal open={showreelOpen} onClose={() => setShowreelOpen(false)} title="Showreel" className="showreel-modal">
        {showreelOpen && (
          <Video source={showreel.full} poster={showreel.poster} title="Showreel de Antonio David Barranco Bueno" autoPlay loop muted={muteByChoice} onDuration={rememberDuration} />
        )}
      </Modal>
    </>
  );
}
