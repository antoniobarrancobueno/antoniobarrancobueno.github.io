import { useRef, type ReactNode } from 'react';
import { useInView } from 'framer-motion';

type HeadingEffect = 'focus' | 'wipe' | 'name' | 'rise' | 'settle' | 'enter-left' | 'enter-right' | 'fade';

export function FocusHeading({ as: Heading, className, children, effect, enabled = true }: {
  as: 'h1' | 'h2' | 'h3'; className?: string; children: ReactNode; effect: HeadingEffect; enabled?: boolean;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const inView = useInView(heading, { margin: '-62px 0px 0px' });

  return (
    <Heading ref={heading} className={className} data-focus-heading={effect} data-reveal={enabled && inView ? 'active' : 'waiting'}>
      <span className="title-source">{children}</span>
    </Heading>
  );
}
