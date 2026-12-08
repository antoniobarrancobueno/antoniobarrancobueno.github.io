import { useEffect, useRef, useState } from 'react';
import { Download, ExternalLink, Maximize, Minimize, Minus, Plus } from 'lucide-react';
import type { PortfolioDocument } from '../content';
import { asset } from '../media';
import { Modal } from './Modal';
import { PdfCanvas } from './PdfCanvas';

export function DocumentViewer({ document, open, onClose }: {
  document?: PortfolioDocument; open: boolean; onClose: () => void;
}) {
  const [zoom, setZoom] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(600);

  useEffect(() => {
    if (!open || !viewport.current) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(viewport.current);
    return () => observer.disconnect();
  }, [open]);

  const source = document ? asset(document.file) : '';
  return (
    <Modal open={open} onClose={onClose} title={document?.title || 'Documento'} className={`document-modal ${expanded ? 'modal-expanded' : ''}`}>
      {document && (
        <>
          <div className="document-toolbar">
            {document.demo && <span className="tag">Demostración</span>}
            <button type="button" className="icon-button" aria-label="Reducir documento" disabled={zoom <= 0.75} onClick={() => setZoom(zoom - 0.25)}><Minus size={17} /></button>
            <span className="zoom-label" aria-live="polite">{Math.round(zoom * 100)} %</span>
            <button type="button" className="icon-button" aria-label="Ampliar documento" disabled={zoom >= 2} onClick={() => setZoom(zoom + 0.25)}><Plus size={17} /></button>
            <button type="button" className="icon-button" aria-label={expanded ? 'Salir de pantalla completa' : 'Ver a pantalla completa'} onClick={() => setExpanded(!expanded)}>{expanded ? <Minimize size={17} /> : <Maximize size={17} />}</button>
            <a className="icon-button" href={source} download aria-label="Descargar documento"><Download size={17} /></a>
            <a className="icon-button" href={source} target="_blank" rel="noreferrer" aria-label="Abrir documento original"><ExternalLink size={17} /></a>
          </div>
          <div className="document-viewport" ref={viewport}>
            {open && (document.format === 'pdf'
              ? <PdfCanvas source={source} width={Math.min(800, Math.max(100, width - 24)) * zoom} />
              : <img src={source} alt={document.title} style={{ width: Math.min(800, Math.max(100, width - 24)) * zoom }} />)}
          </div>
        </>
      )}
    </Modal>
  );
}
