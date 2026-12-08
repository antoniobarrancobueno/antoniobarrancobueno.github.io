import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useInView } from 'framer-motion';

type Line = {
  text: string;
  italic: boolean;
  top: number;
  left: number;
  width: number;
  height: number;
};

function measureLines(source: HTMLElement): Line[] {
  const origin = source.getBoundingClientRect();
  const walker = document.createTreeWalker(source, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const lines: Line[] = [];

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent ?? '';
    const italic = Boolean(node.parentElement?.closest('em'));
    let lineStart = -1;
    let lineEnd = 0;
    let lineTop = 0;

    function addLine(textNode: Node) {
      if (lineStart === -1) return;
      range.setStart(textNode, lineStart);
      range.setEnd(textNode, lineEnd);
      const rect = range.getBoundingClientRect();
      lines.push({
        text: text.slice(lineStart, lineEnd), italic,
        top: rect.top - origin.top, left: rect.left - origin.left,
        width: rect.width, height: rect.height,
      });
    }

    for (const word of text.matchAll(/\S+/gu)) {
      range.setStart(node, word.index);
      range.setEnd(node, word.index + word[0].length);
      const top = range.getBoundingClientRect().top;
      if (lineStart === -1 || Math.abs(top - lineTop) > 0.5) {
        addLine(node);
        lineStart = word.index;
        lineTop = top;
      }
      lineEnd = word.index + word[0].length;
    }
    addLine(node);
  }
  return lines;
}

export function FocusHeading({ as: Heading, className, children, enabled = true }: {
  as: 'h1' | 'h2' | 'h3'; className?: string; children: ReactNode; enabled?: boolean;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const source = useRef<HTMLSpanElement>(null);
  const inView = useInView(heading, { once: true });
  const [lines, setLines] = useState<Line[]>([]);
  const [finished, setFinished] = useState(false);

  useLayoutEffect(() => {
    const text = source.current;
    if (!text || !inView || !enabled) return;
    let active = true;
    const measure = () => setLines(measureLines(text));
    const resize = new ResizeObserver(measure);

    void document.fonts.ready.then(() => {
      if (!active) return;
      measure();
      resize.observe(text);
    });
    return () => {
      active = false;
      resize.disconnect();
    };
  }, [enabled, inView]);

  const lastItalic = lines.filter((line) => line.italic).at(-1);
  const lastLine = lastItalic ?? lines.at(-1);

  return (
    <Heading ref={heading} className={className} data-focus-heading data-reveal={finished ? 'done' : lines.length > 0 ? 'active' : 'waiting'}>
      <span className="title-source" ref={source}>{children}</span>
      {lines.length > 0 && (
        <span className="title-animation" aria-hidden="true">
          {!finished && lines.map((line, index) => {
            const Text = line.italic ? 'em' : 'span';
            return (
              <span
                key={index}
                className="title-line-mask"
                style={{ top: line.top, left: line.left, width: line.width, lineHeight: `${line.height}px` }}
                data-italic={line.italic}
                onAnimationEnd={(event) => {
                  if (event.animationName === 'title-rise' && line === lastLine) setFinished(true);
                }}
              >
                <Text className="title-line">{line.text}</Text>
              </span>
            );
          })}
          {lastItalic && (
            <span className="title-underline-track" style={{ top: lastItalic.top + lastItalic.height + 2, left: lastItalic.left, width: lastItalic.width }}>
              <span className="title-underline" />
            </span>
          )}
        </span>
      )}
    </Heading>
  );
}
