import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Aperture, Download, FileText, Menu, X } from 'lucide-react';
import '@fontsource-variable/instrument-sans/wght.css';
import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/newsreader/standard.css';
import '@fontsource-variable/newsreader/standard-italic.css';
import { contact, identity, navigation, resume } from './content';
import { secureUrl } from './links';
import { asset } from './media';
import { Contact } from './components/Contact';
import { DocumentViewer } from './components/DocumentViewer';
import { FocusHeading } from './components/FocusHeading';
import { Portfolio } from './components/Portfolio';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import './style.css';

function Logo() {
  return <a className="logo" href="#inicio" aria-label={`${identity.initials}. ${identity.name}, inicio`}><span>{identity.initials}<Aperture className="logo-iris" aria-hidden="true" size={11} /></span><small>{identity.givenNames}<br />{identity.familyNames}</small></a>;
}

function Header() {
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const sections = navigation.map(([, id]) => document.getElementById(id)).reverse();
    let lastY = window.scrollY;
    const header = button.current?.closest('header');
    const update = () => {
      const y = Math.max(0, window.scrollY);
      const atAnchor = sections.some(section => section && Math.abs(section.getBoundingClientRect().top - (header?.offsetHeight ?? 0)) < 2);
      if (atAnchor) {
        setHidden(false);
        lastY = y;
      } else if (Math.abs(y - lastY) > 10 || y === 0) {
        setHidden(y > 115 && y > lastY);
        lastY = y;
      }
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setCurrent(atBottom ? sections[0]?.id : sections.find((section) => section && section.getBoundingClientRect().top < 140)?.id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return (
    <header className="site-header" data-hidden={hidden && !menu} onFocus={() => setHidden(false)} onKeyDown={(event) => {
      if (event.key === 'Escape' && menu) { setMenu(false); button.current?.focus(); }
    }}>
      <div className="shell header-layout">
        <Logo />
        <button ref={button} type="button" className="icon-button mobile-toggle" aria-label={menu ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menu} aria-controls="primary-nav" onClick={() => setMenu(!menu)}>{menu ? <X size={25} /> : <Menu size={25} />}</button>
        <nav className={`primary-nav ${menu ? 'nav-open' : ''}`} id="primary-nav" aria-label="Navegación principal">
          {navigation.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={current === id ? 'location' : undefined} className={id === 'contacto' ? 'nav-contact' : ''} onClick={() => setMenu(false)}>{label}</a>)}
        </nav>
      </div>
    </header>
  );
}

function Curriculum() {
  const [open, setOpen] = useState(false);
  const { document } = resume;

  return (
    <section className="curriculum" id="curriculum" aria-labelledby="curriculum-title">
      <h3 id="curriculum-title" className="sr-only">Currículum</h3>
      <div className="button-row">
        <button type="button" className="button button-dark" onClick={() => setOpen(true)}><FileText size={17} aria-hidden="true" /> Ver CV</button>
        <a className="button button-outline" href={asset(document.file)} download><Download size={17} aria-hidden="true" /> Descargar CV</a>
      </div>
      {document.demo && <p>Documento provisional</p>}
      <DocumentViewer document={document} open={open} onClose={() => setOpen(false)} />
    </section>
  );
}

function ProfileSeal() {
  return (
    <svg className="profile-seal" viewBox="-70 -70 140 140" aria-hidden="true">
      <defs>
        <path id="profile-arc" d="M-50 0a50 50 0 0 1 100 0" />
        <path id="profile-base" d="M-58 0a58 58 0 0 0 116 0" />
      </defs>
      <circle r="69" fill="#252e20" />
      <circle r="64" stroke="currentColor" strokeWidth=".8" fill="none" />
      <circle r="42" stroke="currentColor" strokeDasharray="1 3" fill="none" />
      <g fill="currentColor">
        <text><textPath href="#profile-arc" startOffset="50%">Dirección y producción</textPath></text>
        <text><textPath href="#profile-base" startOffset="50%">Audiovisual</textPath></text>
        <circle cx="-54" cy="8" r="2" /><circle cx="54" cy="8" r="2" />
        <g className="profile-iris" stroke="#252e20" strokeWidth="2" strokeLinejoin="round">
          {Array.from({ length: 6 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 60})`} d="M-29.66 -12A32 32 0 0 1 -4.44 -31.69L6.93 -12Z" />
          ))}
        </g>
      </g>
    </svg>
  );
}

function About() {
  const reduce = useReducedMotion();
  const figure = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: figure, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-3%', '3%']);
  const [lead, ...paragraphs] = identity.bio;
  return (
    <section className="section shell" id="sobre-mi">
      <div className="about-layout">
        <div className="about-heading">
          <p className="label section-label">Sobre mí</p>
          <FocusHeading as="h2" effect="name">{identity.givenNames} <em>{identity.familyNames}.</em></FocusHeading>
        </div>
        <figure ref={figure} className="about-photo">
          <div className="about-image">
            <motion.img
              style={reduce ? undefined : { y, scale: 1.07 }}
              src={asset('media/identity/antonio-con-camara.webp')}
              alt="Antonio David Barranco Bueno de perfil, con la cámara en la mano"
              width={1122} height={1402} loading="lazy" decoding="async"
            />
          </div>
          <ProfileSeal />
        </figure>
        <div className="about-story">
          <p className="about-lead"><q>{lead.replace(/\.$/, '')}</q>.</p>
          {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <Curriculum />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-monogram" aria-hidden="true">{identity.initials}<i>.</i></div>
        <div className="footer-base label">
          <div className="footer-credit">
            <span>Web realizada por <a href="https://rafaosunaa.github.io/">Rafael Osuna Ventura</a></span>
          </div>
          <div>{secureUrl(contact.privacyUrl) && <a href={contact.privacyUrl}>Privacidad</a>}{secureUrl(contact.legalUrl) && <a href={contact.legalUrl}>Aviso legal</a>}<a href="#inicio">Volver arriba</a></div>
        </div>
      </div>
    </footer>
  );
}

function useTouchPress() {
  useEffect(() => {
    let pressed: HTMLElement | null = null;

    function release() {
      pressed?.removeAttribute('data-touch-pressed');
      pressed = null;
    }

    function press(event: PointerEvent) {
      if (event.pointerType !== 'touch' || !event.isPrimary || !(event.target instanceof Element)) return;
      release();
      pressed = event.target.closest<HTMLElement>(':is(.button, .text-link, .icon-button, .cine__button, .project-trigger):not(:disabled)');
      pressed?.setAttribute('data-touch-pressed', '');
    }

    document.addEventListener('pointerdown', press);
    document.addEventListener('pointerup', release);
    document.addEventListener('pointercancel', release);
    return () => {
      document.removeEventListener('pointerdown', press);
      document.removeEventListener('pointerup', release);
      document.removeEventListener('pointercancel', release);
      release();
    };
  }, []);
}

function useMagneticButtons() {
  useEffect(() => {
    const media = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const buttons = document.querySelectorAll<HTMLElement>('.hero-actions a, .nav-contact, .curriculum .button, .contact-primary');
    const reset = () => buttons.forEach(button => button.style.removeProperty('translate'));
    function move(event: PointerEvent) {
      if (!media.matches || event.pointerType !== 'mouse') return;
      const button = event.currentTarget as HTMLElement;
      const bounds = button.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      button.style.translate = `${x * 10}px ${y * 8}px`;
    }
    media.addEventListener('change', reset);
    buttons.forEach(button => {
      button.addEventListener('pointermove', move);
      button.addEventListener('pointerleave', reset);
    });
    return () => {
      media.removeEventListener('change', reset);
      buttons.forEach(button => {
        button.removeEventListener('pointermove', move);
        button.removeEventListener('pointerleave', reset);
      });
    };
  }, []);
}

function App() {
  useTouchPress();
  useMagneticButtons();
  const [initialSection] = useState(() => {
    const fragment = window.location.hash.slice(1);
    return fragment === 'contenido' || navigation.some(([, id]) => id === fragment) ? fragment : undefined;
  });

  useLayoutEffect(() => {
    const target = initialSection && document.getElementById(initialSection);
    if (!target) return;

    const fragment = window.location.hash;
    target.scrollIntoView({ behavior: 'instant' });
    const initialScroll = window.scrollY;
    // Font swaps can move a section after the first scroll.
    void document.fonts.ready.then(() => {
      if (target.isConnected && window.location.hash === fragment && window.scrollY === initialScroll) {
        target.scrollIntoView({ behavior: 'instant' });
      }
    });
  }, [initialSection]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <Hero skipOpening={Boolean(initialSection)} />
        <Portfolio />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
