import { serviceGroups } from '../content';
import { FocusHeading } from './FocusHeading';
import './Services.css';

function Storyboard() {
  return (
    <>
      <g transform="rotate(-9 96 58)">
        <path className="art-paper" d="M47 6h90v107H47Z" />
        <path d="M53 12v96M58 12v96" opacity=".45" />
      </g>
      <g transform="rotate(5 100 59)">
        <rect className="art-paper" x="59" y="12" width="87" height="101" rx="2" />
        <path className="art-gold" d="M68 22h29m34 0h6M68 60h22m-22 5h30m8-5h22m-22 5h30M68 99h52m-52 5h32" />
        <path d="M68 29h31v25H68Zm38 0h31v25h-31ZM68 72h69v21H68Z" />
        <path d="m68 49 11-11 11 11m-4-4 5-5 8 8M111 54q1-9 10-9t11 9M76 93l16-15 13 10 7-5 15 10" />
        <circle className="art-wash" cx="91" cy="35" r="3" />
        <circle cx="121" cy="39" r="6" />
        <path d="M74 81h9m-3-3 3 3-3 3m39-5h10m-3-3 3 3-3 3" className="art-gold" />
      </g>
      <g className="art-pencil">
        <path className="art-wash" d="m119 95 8-17 42-49q3-4 7 0l2 2q2 2-1 5l-42 49Z" />
        <path d="m127 78 8 7m-12 3 3 3m4-10 38-45m-3-2 8 7m-11-3 8 7" />
      </g>
    </>
  );
}

function Reel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 31)`}>
      <circle r="24" className="art-paper" />
      <circle r="20.5" />
      <g className="art-spool">
        {[0, 60, 120, 180, 240, 300].map(angle => (
          <circle key={angle} cy="-13" r="4.3" transform={`rotate(${angle})`} className="art-wash" />
        ))}
      </g>
      <circle r="4.2" /><circle r="1.5" fill="currentColor" />
    </g>
  );
}

function Camera() {
  return (
    <>
      <path d="M89 95v9l-13 12m29-21v9l13 12m-21-12v12m-11-12h22M52 56H41v-6h-8v13h19" />
      <path className="art-paper" d="M129 62h16l24-12v44l-24-11h-16Z" />
      <path d="M137 62v21m5-21v21m5-21v21m17-30v38m-13-24 10-4m-10 8 10-3" />
      <path className="art-wash" d="M128 57h9v30h-9zM169 47h4v50h-4z" />
      <rect x="52" y="45" width="76" height="51" rx="5" className="art-paper" />
      <path d="M59 60v29h62V60M67 71h18m-18 5h18m-18 5h12m36-15v18" />
      <circle cx="102" cy="75" r="9" className="art-wash" />
      <circle cx="102" cy="75" r="4" />
      <Reel x={64} /><Reel x={114} />
    </>
  );
}

function Social() {
  return (
    <>
      <g transform="rotate(-12 101 60)">
        <path className="art-wash" d="M22 30h157v60H22Z" />
        <path className="art-paper" d="M26 39h149v42H26Z" />
        <path d="M52 39v42m95-42v42M31 72l13-14 8 11m95 4 12-17 12 17" />
        <path className="art-perfs" d="M27 34h148M27 86h148" />
      </g>
      <rect x="72" y="6" width="56" height="110" rx="10" className="art-paper" />
      <rect x="76" y="10" width="48" height="102" rx="7" />
      <path d="M94 15h12m-13 92h14M83 27h7m-7 0v7m34-7h-7m7 0v7M83 78h7m-7 0v-7m34 7h-7m7 0v-7" />
      <circle cx="100" cy="53" r="14" className="art-wash" />
      <path d="m97 47 9 6-9 6Z" fill="currentColor" />
      <path d="M83 89h34m-34 7h20" className="art-gold" />
      <circle className="art-scrub art-paper" cx="90" cy="89" r="2.6" />
    </>
  );
}

const illustrations = { idea: Storyboard, production: Camera, social: Social };

export function Services() {
  return (
    <section className="services-section" id="servicios">
      <div className="shell section">
        <FocusHeading as="h2" effect="rise" className="section-heading">Servicios</FocusHeading>
        <div className="service-cards">
          {serviceGroups.map(({ id, title, description }) => {
            const Illustration = illustrations[id];
            const split = title.lastIndexOf(' ');
            return (
              <article className="service-card" key={id}>
                <svg className="service-art" viewBox="0 0 200 124" aria-hidden="true">
                  <ellipse cx="100" cy="116" rx="70" ry="3" fill="currentColor" stroke="none" opacity=".08" />
                  <Illustration />
                </svg>
                <FocusHeading as="h3" effect="roll">{title.slice(0, split)} <em>{title.slice(split + 1)}</em></FocusHeading>
                <p>{description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
