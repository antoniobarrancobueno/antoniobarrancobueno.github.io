import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { identity, showreel } from '../content';
import { asset } from '../media';
import { Modal } from './Modal';
import { Opening } from './Opening';
import { Video } from './Video';
import './Hero.css';

function formatDuration(seconds: number) {
  const total = Math.round(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const remainder = String(total % 60).padStart(2, '0');
  return hours ? `${hours}:${String(minutes).padStart(2, '0')}:${remainder}` : `${minutes}:${remainder}`;
}

export function Hero() {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const background = useRef<HTMLVideoElement>(null);
  const inView = useInView(section, { amount: 0.15 });

  const [intro, setIntro] = useState(() => {
    try { return !sessionStorage.getItem('abb-opening-v2'); } catch { return true; }
  });
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [playPreference, setPlayPreference] = useState<boolean>();
  const [playing, setPlaying] = useState(false);
  const [backgroundUnavailable, setBackgroundUnavailable] = useState(false);
  const [duration, setDuration] = useState<number>();
  const showOpening = intro && !reduce;
  const shouldPlay = inView && !showOpening && !showreelOpen && (playPreference ?? !reduce);

  const dismissIntro = useCallback(() => {
    try { sessionStorage.setItem('abb-opening-v2', '1'); } catch { /* storage is optional */ }
    setIntro(false);
  }, []);

  useEffect(() => {
    const video = background.current;
    if (!video) return;
    if (shouldPlay) {
      // Some mobile browsers require the muted property to be set before play().
      video.muted = true;
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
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
      video.muted = true;
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  return (
    <>
      <AnimatePresence>{showOpening && <Opening onDismiss={dismissIntro} />}</AnimatePresence>
      <section id="inicio" className="hero-video" ref={section}>
        {backgroundUnavailable ? (
          <img className="hero-background" src={asset(showreel.poster)} alt="" />
        ) : (
          <video
            ref={background}
            className="hero-background"
            src={asset(showreel.background)}
            poster={asset(showreel.poster)}
            preload="metadata"
            muted loop playsInline aria-hidden="true"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onLoadedMetadata={(event) => rememberDuration(event.currentTarget.duration)}
            onError={() => setBackgroundUnavailable(true)}
          />
        )}
        <motion.div
          className="shell hero-copy"
          initial={reduce || showOpening ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.45 }}
        >
          <p className="label hero-role"><span />{identity.role}</p>
          <h1>{identity.headline} <em>{identity.headlineEmphasis}</em></h1>
          <p className="hero-description">{identity.tagline} {identity.introduction}</p>
          <div className="button-row hero-actions">
            <a className="button button-light" href="#proyectos">Ver proyectos <ArrowDownRight size={17} /></a>
            <a className="button button-ghost" href="#contacto">Hablemos <ArrowUpRight size={17} /></a>
          </div>
        </motion.div>
        <div className="shell hero-bar">
          <button type="button" className="button button-ghost" onClick={() => {
            background.current?.pause();
            setShowreelOpen(true);
          }}>
            <Play size={16} /> Ver showreel{duration !== undefined && ` · ${formatDuration(duration)}`}
          </button>
          {!backgroundUnavailable && (
            <button type="button" className="hero-pause" onClick={toggleBackground} aria-label={playing ? 'Pausar vídeo de fondo' : 'Reproducir vídeo de fondo'}>
              {playing ? <Pause size={17} /> : <Play size={17} />}
            </button>
          )}
        </div>
      </section>
      <Modal open={showreelOpen} onClose={() => setShowreelOpen(false)} title="Showreel" className="showreel-modal">
        {showreelOpen && (
          <Video source={showreel.full} poster={showreel.poster} title="Showreel de Antonio David Barranco Bueno" autoPlay muted onDuration={rememberDuration} />
        )}
      </Modal>
    </>
  );
}
