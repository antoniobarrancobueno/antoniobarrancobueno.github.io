import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { identity, showreel } from '../content';
import { asset } from '../media';
import { FocusHeading } from './FocusHeading';
import { Opening } from './Opening';
import './Hero.css';

const openingSessionKey = 'abb-opening-v7';

function clock(seconds: number) {
  return [Math.floor(seconds / 60), Math.floor(seconds % 60)]
    .map(value => String(value).padStart(2, '0')).join(':');
}

function tilt(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || !matchMedia('(hover: hover) and (width > 800px) and (prefers-reduced-motion: no-preference)').matches) return;
  const frame = event.currentTarget;
  const { left, top, width, height } = frame.getBoundingClientRect();
  frame.style.setProperty('--tilt-x', `${(0.5 - (event.clientY - top) / height) * 10}deg`);
  frame.style.setProperty('--tilt-y', `${((event.clientX - left) / width - 0.5) * 12}deg`);
}

const frames = ['food', 'shop', 'pottery', 'sunset'];

function FilmStrip({ running }: { running: boolean }) {
  return (
    <div className="cine__strip" aria-hidden="true" data-running={running}>
      {[0, 2].map(offset => (
        <div className="cine__window" key={offset}>
          {/* Repeat the opening frame so the film can loop without a visible cut. */}
          <div className="cine__track">
            {Array.from({ length: frames.length + 1 }, (_, index) => (
              <div className="cine__cell" key={index} data-frame={frames[(offset + index) % frames.length]}>
                <span className="cine__exposure" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Showreel({ skipOpening, ready }: { skipOpening: boolean; ready: boolean }) {
  const reduce = useReducedMotion();
  const glow = useRef<HTMLCanvasElement>(null);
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
  const shouldPlay = ready && inView && (preference ?? !reduce);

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

  useEffect(() => {
    const video = reel.current;
    const canvas = glow.current;
    if (opening || reduce || !playing || !shouldPlay || failed || !video || !canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const desktop = matchMedia('(width > 800px)');
    let timer: number | undefined;
    const paint = () => {
      if (!video.paused && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
      }
    };
    const sync = () => {
      window.clearInterval(timer);
      if (!desktop.matches || document.hidden) return;
      paint();
      timer = window.setInterval(paint, 100);
    };
    sync();
    desktop.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      window.clearInterval(timer);
      desktop.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [opening, playing, shouldPlay, failed, reduce]);

  function toggle() {
    const video = opening ? intro.current : reel.current;
    if (!video) return;
    setPreference(video.paused);
    if (video.paused) void video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  return (
    <div className="cine" data-intro={opening}>
      <FilmStrip running={!opening && playing && shouldPlay && !failed} />
      <div className="cine__screen" ref={screen} data-intro={opening}
        onPointerMove={tilt}
        onPointerLeave={({ currentTarget }) => {
          currentTarget.style.removeProperty('--tilt-x');
          currentTarget.style.removeProperty('--tilt-y');
        }}>
        <canvas className="cine__glow" ref={glow} width={64} height={36} aria-hidden="true" />
        <div className="cine__frame">
          <video ref={reel} className="cine__picture" src={asset(showreel.full)}
            poster={asset(showreel.poster)} preload="metadata" muted={muted} loop playsInline
            aria-label="Showreel de Antonio David Barranco Bueno"
            onLoadedMetadata={event => setDuration(event.currentTarget.duration)}
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onTimeUpdate={event => setPosition(event.currentTarget.currentTime)}
            onError={() => setFailed(true)} />
        </div>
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
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<'loading' | 'closing' | 'ready'>(() => {
    if (skipOpening || reduce) return 'ready';
    try { if (sessionStorage.getItem(openingSessionKey)) return 'ready'; } catch { /* Storage is optional. */ }
    return 'loading';
  });
  const dismiss = useCallback(() => {
    try { sessionStorage.setItem(openingSessionKey, '1'); } catch { /* Storage is optional. */ }
    setStage('closing');
  }, []);
  const ready = stage === 'ready' || Boolean(reduce);

  return (
    <section id="inicio" className="hero-video">
      <AnimatePresence onExitComplete={() => setStage('ready')}>
        {!reduce && stage === 'loading' && <Opening onDismiss={dismiss} />}
      </AnimatePresence>
      <div className="shell hero-stage">
        <div className="hero-copy">
          <p className="label hero-role">{identity.role}</p>
          <FocusHeading as="h1" effect="focus" enabled={ready}>
            <span className="hero-headline-first">{identity.headline}</span>{' '}
            <em className="hero-headline-emphasis">{identity.headlineEmphasis}</em>
          </FocusHeading>
        </div>
        <Showreel skipOpening={skipOpening} ready={ready} />
        <div className="hero-caption">
          <p className="hero-description">{identity.introduction}</p>
          <div className="button-row hero-actions">
            <a className="button button-dark" href="#proyectos">Ver proyectos <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="button button-outline" href="#contacto">Hablemos <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
