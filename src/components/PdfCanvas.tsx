import { useEffect, useRef, useState } from 'react';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import worker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

export function PdfCanvas({ source, width }: { source: string; width: number }) {
  const [pdf, setPdf] = useState<PDFDocumentProxy>();
  const [page, setPage] = useState(1);
  const [failed, setFailed] = useState(false);
  const [transcript, setTranscript] = useState('');
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;
    let destroy: (() => void) | undefined;

    async function load() {
      const library = await import('pdfjs-dist');
      if (cancelled) return;
      library.GlobalWorkerOptions.workerSrc = worker;
      const task = library.getDocument({ url: source });
      destroy = () => { void task.destroy().catch(() => undefined); };
      const document = await task.promise;
      if (!cancelled) setPdf(document);
    }

    void load().catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; destroy?.(); };
  }, [source]);

  useEffect(() => {
    if (!pdf || !canvas.current) return;
    const element = canvas.current;
    let cancelled = false;
    let render: RenderTask | undefined;

    async function renderPage(document: PDFDocumentProxy) {
      const pdfPage = await document.getPage(page);
      if (cancelled) return;
      const natural = pdfPage.getViewport({ scale: 1 });
      const density = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = pdfPage.getViewport({ scale: width / natural.width * density });
      element.width = Math.ceil(viewport.width);
      element.height = Math.ceil(viewport.height);
      element.style.width = `${width}px`;
      render = pdfPage.render({ canvas: element, viewport });
      await render.promise;
    }

    void renderPage(pdf).catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; render?.cancel(); };
  }, [pdf, page, width]);

  useEffect(() => {
    if (!pdf) return;
    let cancelled = false;
    setTranscript('');
    void pdf.getPage(page)
      .then((pdfPage) => pdfPage.getTextContent())
      .then(({ items }) => {
        if (!cancelled) setTranscript(items.map((item) => 'str' in item ? item.str : '').join(' '));
      })
      .catch(() => undefined);
    return () => { cancelled = true; };
  }, [pdf, page]);

  if (failed) return <p role="status">No se pudo mostrar el PDF. Usa el enlace para abrirlo o descargarlo.</p>;
  return (
    <>
      {!pdf && <p role="status">Cargando documento…</p>}
      {pdf && pdf.numPages > 1 && <div className="document-pagination">
        <button type="button" disabled={page === 1} onClick={() => setPage(page - 1)}>Anterior</button>
        <span aria-live="polite">Página {page} de {pdf.numPages}</span>
        <button type="button" disabled={page === pdf.numPages} onClick={() => setPage(page + 1)}>Siguiente</button>
      </div>}
      <canvas ref={canvas} hidden={!pdf} role="img" aria-label={`Vista previa del documento, página ${page}`} />
      {transcript && <p className="sr-only">{transcript}</p>}
    </>
  );
}
