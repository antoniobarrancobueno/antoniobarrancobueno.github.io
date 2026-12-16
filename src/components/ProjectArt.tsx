import { useId } from 'react';

// Original, scalable cover illustrations. Local stills take priority when available.
function Motif({ id }: { id: string }) {
  switch (id) {
    case 'bar-recreo':
      return <>
        <path d="M37 134a64 64 0 0 1 126 0M31 135h138l-9 7H40ZM88 71q0-12 12-12t12 12M46 127a56 56 0 0 1 49-49" />
        <path d="M49 148h102M68 153h64M100 58V44m-18 17-8-13m44 13 8-13" />
      </>;
    case 'limone-e-sale':
      return <>
        <path d="M155 130a62 62 0 1 1-27-86L99 100ZM144 45q19 10 29 32l-60 12ZM151 123a54 54 0 1 1-27-72M138 55q17 8 25 24" />
        <circle cx="69" cy="85" r="10"/><circle cx="108" cy="129" r="10"/><circle cx="97" cy="64" r="5"/>
        <path d="M63 113q22-4 18 16-18 2-18-16ZM83 102q15-1 14 12-14 3-14-12ZM102 81l5-3m34-7 4 2m-19 53 5-2" />
      </>;
    case 'real-jaen':
      return <>
        <circle cx="100" cy="100" r="62" />
        <path d="m100 76 24 17-9 28H85l-9-28Z" fill="currentColor" fillOpacity=".45" />
        {[0,72,144,216,288].map(angle => <path key={angle} transform={`rotate(${angle} 100 101)`} d="M100 76V55L78 43M100 55l22-12M78 43l-7 5m51-5 8 6" />)}
      </>;
    case 'teja-roja':
      return <>
        <path d="M48 91h104v33q0 25-26 25H74q-26 0-26-25ZM48 101H30q0 12 18 12m104-12h18q0 12-18 12M43 84h114l-8-6H51ZM87 77q0-13 13-13t13 13M65 103v18q0 13 12 15M64 155h72" />
        <path d="M79 67c9-14-14-12 0-28m22 18c6-11-11-13 0-26m20 36c9-14-14-12 0-28" />
      </>;
    case 'capilla-21':
      return <>
        <path d="M40 69h120l-60 55ZM60 86h80M100 124v28q0 5 24 7H76q24-2 24-7M123 39 96 103" />
        <ellipse cx="101" cy="93" rx="8" ry="12" transform="rotate(32 101 93)" />
        <path d="M66 79a20 20 0 1 1 13-11M57 48l6 18m-20-4 18 5m5-4 8-11" />
      </>;
    case 'tamesis':
      return <>
        <circle cx="100" cy="100" r="60"/><circle cx="100" cy="100" r="50" />
        <path d="M75 132q19-22 46-69M98 103q-7-28 25-41-1 22-25 41Zm-8 9q-24-11-12-34 20 12 12 34Zm3 1q14-17 36-9-10 23-36 9Z" />
        <circle cx="85" cy="69" r="2"/><circle cx="119" cy="128" r="3"/><circle cx="129" cy="88" r="2"/>
      </>;
    default:
      return <>
        <path d="M50 83h92v22q0 36-46 36t-46-36ZM142 90h7q28 0 9 22-7 7-20 6M33 140q67 23 134 0ZM60 94v10q0 16 15 21M77 72c8-13-15-16 0-29m19 29c13-19-16-16 0-36m18 36c13-14-12-17 0-29" />
      </>;
  }
}

export function ProjectArt({ id }: { id: string }) {
  const pattern = useId();
  return (
    <svg aria-hidden="true" className="project-art" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <pattern id={pattern} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path d="M0 0V4" strokeWidth=".8" />
        </pattern>
      </defs>
      <circle cx="100" cy="100" r="91" strokeWidth=".6" opacity=".55"/>
      <circle cx="100" cy="100" r="84" strokeWidth=".65" />
      <circle cx="100" cy="100" r="84" fill={`url(#${pattern})`} stroke="none" opacity=".28" />
      <circle className="project-dial" cx="100" cy="100" r="88" strokeDasharray=".5 6.41" strokeWidth="3" opacity=".62"/>
      <g className="project-motif"><Motif id={id} /></g>
    </svg>
  );
}
