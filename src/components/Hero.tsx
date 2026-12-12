import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { identity, showreel } from '../content';
import { asset } from '../media';
import { FocusHeading } from './FocusHeading';
import { Opening } from './Opening';
import './Hero.css';

const openingSessionKey = 'abb-opening-v5';

function formatTimecode(time: number) {
  const seconds = Math.floor(time);
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((part) => String(part).padStart(2, '0')).join(':');
}

export function Hero({ skipOpening }: { skipOpening: boolean }) {
  const reduce = useReducedMotion();
  const screen = useRef<HTMLDivElement>(null);
  const background = useRef<HTMLVideoElement>(null);
  const glow = useRef<HTMLCanvasElement>(null);
  const timecode = useRef<HTMLSpanElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const inView = useInView(screen, { amount: 0.15 });

  const [showOpening] = useState(() => {
    if (skipOpening || reduce) return false;
    try { return !sessionStorage.getItem(openingSessionKey); } catch { return true; }
  });
  const [opening, setOpening] = useState<'intro' | 'closing' | 'ready'>(showOpening ? 'intro' : 'ready');
  const [playPreference, setPlayPreference] = useState<boolean>();
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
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

    void video.play().catch(() => {});
  }, [shouldPlay]);

  useEffect(() => {
    const video = background.current;
    const canvas = glow.current;
    if (!playing || backgroundUnavailable || !video || !canvas) return;

    const desktop = window.matchMedia('(width > 800px)');
    let timer: number | undefined;

    function syncGlow() {
      window.clearInterval(timer);
      if (!desktop.matches || document.hidden || !video || !canvas) return;
      const context = canvas.getContext('2d');
      if (!context) return;

      const draw = () => {
        if (!video.paused && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
          context.drawImage(video, 0, 0, canvas.width, canvas.height);
        }
      };
      draw();
      timer = window.setInterval(draw, 100);
    }

    syncGlow();
    desktop.addEventListener('change', syncGlow);
    document.addEventListener('visibilitychange', syncGlow);
    return () => {
      window.clearInterval(timer);
      desktop.removeEventListener('change', syncGlow);
      document.removeEventListener('visibilitychange', syncGlow);
    };
  }, [playing, backgroundUnavailable]);

  function updateTimeline(video: HTMLVideoElement) {
    const value = formatTimecode(video.currentTime);
    if (timecode.current && timecode.current.textContent !== value) timecode.current.textContent = value;
    if (progress.current) {
      const fraction = Number.isFinite(video.duration) && video.duration > 0
        ? Math.min(1, video.currentTime / video.duration)
        : 0;
      progress.current.style.transform = `scaleX(${fraction})`;
    }
  }

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover)').matches) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, 2 * (event.clientX - left) / width - 1));
    const y = Math.max(-1, Math.min(1, 2 * (event.clientY - top) / height - 1));
    event.currentTarget.style.setProperty('--tilt-x', `${-5 * y}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${6 * x}deg`);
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
      <AnimatePresence onExitComplete={() => setOpening('ready')}>
        {!reduce && opening === 'intro' && <Opening onDismiss={dismissIntro} />}
      </AnimatePresence>
      <section id="inicio" className="hero-video">
        <div className="shell hero-grid">
          <div className="hero-copy" data-opening={showOpening ? opening : undefined}>
            <p className="label hero-role">{identity.role}</p>
            <FocusHeading as="h1" effect="focus" enabled={Boolean(ready)}>
              <span className="hero-headline-first">{identity.headline}</span>{' '}
              <span className="hero-headline-emphasis"><em>{identity.headlineEmphasis}</em></span>
            </FocusHeading>
            <div className="hero-details">
              <p className="hero-description">{identity.tagline} {identity.introduction}</p>
              <div className="button-row hero-actions">
                <a className="button button-dark" href="#proyectos">Ver proyectos <ArrowDown size={16} aria-hidden="true" /></a>
                <a className="button button-outline" href="#contacto">Hablemos <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
          <div
            className="cine"
            onPointerMove={tilt}
            onPointerLeave={({ currentTarget }) => {
              currentTarget.style.removeProperty('--tilt-x');
              currentTarget.style.removeProperty('--tilt-y');
            }}
          >
            <canvas className="cine__glow" ref={glow} width={64} height={36} aria-hidden="true" />
            <div className="cine__frame">
              <div className="cine__screen" ref={screen}>
                {backgroundUnavailable ? (
                  <img className="cine__picture" src={asset(showreel.poster)} alt="Fotograma del showreel" />
                ) : (
                  <video
                    ref={background}
                    className="cine__picture"
                    src={asset(showreel.full)}
                    poster={asset(showreel.poster)}
                    preload="metadata"
                    muted={muted} loop playsInline aria-label="Showreel en la portada"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    onTimeUpdate={({ currentTarget }) => updateTimeline(currentTarget)}
                    onLoadedMetadata={({ currentTarget }) => updateTimeline(currentTarget)}
                    onError={() => { setPlaying(false); setBackgroundUnavailable(true); }}
                  />
                )}
                <div className="cine__glass" aria-hidden="true">
                  <div className="cine__grain" />
                  <div className="cine__marks" />
                </div>
                {!backgroundUnavailable && (
                  <>
                    <div className="cine__hud" aria-hidden="true">
                      <span className="cine__record" data-playing={playing}>REC</span>
                      <span ref={timecode}>00:00:00</span>
                    </div>
                    <div className="cine__progress" aria-hidden="true"><span ref={progress} /></div>
                  </>
                )}
              </div>
              {!backgroundUnavailable && (
                <div className="cine__controls">
                  <button type="button" className="cine__button" onClick={toggleBackground} aria-label={playing ? 'Pausar vídeo' : 'Reproducir vídeo'}>
                    {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
                  </button>
                  <button type="button" className="cine__button" onClick={() => {
                    const video = background.current;
                    if (!video) return;
                    video.muted = !video.muted;
                    setMuted(video.muted);
                  }} aria-label={muted ? 'Activar sonido' : 'Silenciar vídeo'}>
                    {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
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
