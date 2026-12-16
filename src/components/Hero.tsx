import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { identity, showreel } from '../content';
import { asset } from '../media';
import { FocusHeading } from './FocusHeading';
import './Hero.css';

function clock(seconds: number) {
  return [Math.floor(seconds / 60), Math.floor(seconds % 60)]
    .map(value => String(value).padStart(2, '0')).join(':');
}

function Showreel({ skipOpening }: { skipOpening: boolean }) {
  const reduce = useReducedMotion();
  const screen = useRef<HTMLDivElement>(null);
  const reel = useRef<HTMLVideoElement>(null);
  const intro = useRef<HTMLVideoElement>(null);
  const inView = useInView(screen, { amount: .15 });
  const [opening, setOpening] = useState(!skipOpening && !reduce);
  const [preference, setPreference] = useState<boolean>();
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(31);
  const [failed, setFailed] = useState(false);
  const shouldPlay = inView && (preference ?? !reduce);

  useEffect(() => {
    if (reduce) setOpening(false);
  }, [reduce]);

  useEffect(() => {
    const video = opening ? intro.current : reel.current;
    if (!video || !shouldPlay) return;
    let active = true;
    // A slow connection or blocked autoplay must never trap the visitor in the intro.
    const timer = opening ? window.setTimeout(() => setOpening(false), 4200) : undefined;
    void video.play().catch(() => {
      if (!active) return;
      if (opening) setOpening(false);
      setPlaying(false);
    });
    return () => {
      active = false;
      window.clearTimeout(timer);
      video.pause();
    };
  }, [opening, shouldPlay]);

  function toggle() {
    const video = opening ? intro.current : reel.current;
    if (!video) return;
    setPreference(video.paused);
    if (video.paused) void video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  return (
    <div className="cine">
      <div className="cine__screen" ref={screen}>
        <video ref={reel} className="cine__picture" src={asset(showreel.full)}
          poster={asset(showreel.poster)} preload="metadata" muted={muted} loop playsInline
          aria-label="Showreel de Antonio David Barranco Bueno"
          onLoadedMetadata={event => setDuration(event.currentTarget.duration)}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onTimeUpdate={event => setPosition(event.currentTarget.currentTime)}
          onError={() => setFailed(true)} />
        {opening && <video ref={intro} className="cine__intro" aria-hidden="true"
          src={asset('videos/abb-entrada.mp4')} poster={asset('videos/abb-entrada.webp')}
          preload="auto" muted playsInline onEnded={() => setOpening(false)}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onError={() => setOpening(false)} />}
      </div>
      {failed ? <a className="text-link" href={asset(showreel.full)}>Abrir showreel</a> : (
        <div className="cine__bar">
          <strong>Showreel</strong>
          <input type="range" min="0" max={duration} step="0.1" value={position}
            style={{ backgroundSize: `${100 * position / duration}% 2px` }}
            aria-label="Posición del showreel" aria-valuetext={clock(position)}
            onChange={event => {
              const time = event.currentTarget.valueAsNumber;
              setOpening(false);
              if (reel.current) reel.current.currentTime = time;
              setPosition(time);
            }} />
          <span>{clock(position)} / {clock(duration)}</span>
          <div className="cine__controls">
            <button type="button" className="cine__button" onClick={toggle}
              aria-label={playing ? 'Pausar vídeo' : 'Reproducir vídeo'}>
              {playing ? <Pause size={17} /> : <Play size={17} />}
            </button>
            <button type="button" className="cine__button" aria-label={muted ? 'Activar sonido' : 'Silenciar vídeo'}
              onClick={() => {
                if (reel.current) reel.current.muted = !muted;
                setMuted(!muted);
                if (opening) {
                  setOpening(false);
                  if (shouldPlay) void reel.current?.play().catch(() => setPlaying(false));
                }
              }}>
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function Hero({ skipOpening }: { skipOpening: boolean }) {
  return (
    <section id="inicio" className="hero-video">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="label hero-role">{identity.role}</p>
          <FocusHeading as="h1" effect="focus">
            <span className="hero-headline-first">{identity.headline}</span>{' '}
            <em className="hero-headline-emphasis">{identity.headlineEmphasis}</em>
          </FocusHeading>
          <p className="hero-description">{identity.introduction}</p>
          <div className="button-row hero-actions">
            <a className="button button-dark" href="#proyectos">Ver proyectos <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="button button-outline" href="#contacto">Hablemos <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <Showreel skipOpening={skipOpening} />
      </div>
    </section>
  );
}
