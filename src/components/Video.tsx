import { useState } from 'react';
import { asset } from '../media';

export function Video({ source, poster, title, vertical = false }: {
  source: string; poster?: string; title: string; vertical?: boolean;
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
          controls playsInline preload="none"
          src={asset(source)} poster={poster && asset(poster)} aria-label={title}
          onError={() => setUnavailable(true)}
        />
      )}
    </div>
  );
}
