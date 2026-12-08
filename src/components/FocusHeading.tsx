import { useRef, type ReactNode } from 'react';
import { useInView } from 'framer-motion';

export function FocusHeading({ as: Heading, className, children }: {
  as: 'h1' | 'h2' | 'h3'; className?: string; children: ReactNode;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const inView = useInView(heading, { once: true, amount: 0.35 });

  return <Heading ref={heading} className={className} data-focus-heading={inView}>{children}</Heading>;
}
