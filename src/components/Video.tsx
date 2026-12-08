import { useState } from 'react';
import { asset } from '../media';

export function Video({ source, poster, title, vertical = false, autoPlay = false, loop = false, muted = false, onDuration }: {
  source: string; poster?: string; title: string; vertical?: boolean; autoPlay?: boolean; loop?: boolean; muted?: boolean;
  onDuration?: (duration: number) => void;
}) {
  const [unavailable, setUnavailable] = useState(false);
  return (
    <div className={`video ${vertical ? 'video-vertical' : ''}`}>
      {unavailable ? (
        <div className="video-fallback">
          {poster && <img src={asset(poster)} alt="" />}
          <p>El vídeo no se ha podido reproducir. <a href={asset(source)} target="_blank" rel="noreferrer">Abrir archivo</a></p>
        </div>
      ) : (
        <video
          controls playsInline autoPlay={autoPlay} loop={loop} muted={muted} preload={autoPlay ? 'auto' : 'none'}
          src={asset(source)} poster={poster && asset(poster)} aria-label={title}
          onLoadedMetadata={(event) => onDuration?.(event.currentTarget.duration)}
          onError={() => setUnavailable(true)}
        />
      )}
    </div>
  );
}
