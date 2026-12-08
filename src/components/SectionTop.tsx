import { ArrowDownRight } from 'lucide-react';

export function SectionTop({ index, title }: { index: string; title: string }) {
  return (
    <div className="section-top">
      <span className="label"><span className="index">{index} /</span> {title}</span>
      <ArrowDownRight size={19} aria-hidden="true" />
    </div>
  );
}
