import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { Download, FileText, Menu, X } from 'lucide-react';
import '@fontsource-variable/manrope/wght.css';
import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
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
  return <a className="logo" href="#inicio" aria-label={`${identity.initials}. ${identity.name}, inicio`}><span>{identity.initials}<i>.</i></span><small>{identity.givenNames}<br />{identity.familyNames}</small></a>;
}

function Header() {
  const [menu, setMenu] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const sections = navigation.map(([, id]) => document.getElementById(id)).reverse();
    const update = () => {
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
    <header className="site-header" onKeyDown={(event) => {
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
      <div>
        <h3 id="curriculum-title">Currículum</h3>
        {document.demo && <p>Documento provisional. Los datos definitivos se incorporarán más adelante.</p>}
      </div>
      <div className="button-row">
        <button type="button" className="button button-dark" onClick={() => setOpen(true)}><FileText size={17} aria-hidden="true" /> Ver CV</button>
        <a className="button button-outline" href={asset(document.file)} download><Download size={17} aria-hidden="true" /> Descargar CV</a>
      </div>
      <DocumentViewer document={document} open={open} onClose={() => setOpen(false)} />
    </section>
  );
}

function About() {
  const reduce = useReducedMotion();
  return (
    <section className="section shell" id="sobre-mi">
      <p className="label section-label">Sobre mí</p>
      <div className="about-layout">
        <motion.figure initial={reduce ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <motion.div
            className="about-image"
            variants={{ hidden: { clipPath: 'inset(0 0 100% 0)' }, visible: { clipPath: 'inset(0 0 0% 0)' } }}
            transition={{ duration: reduce ? 0 : 0.65 }}
          >
            <img
              src={asset('media/identity/antonio-con-camara.webp')}
              alt="Antonio David Barranco Bueno de perfil, con la cámara en la mano"
              width={1122}
              height={1402}
              loading="lazy"
              decoding="async"
            />
          </motion.div>
        </motion.figure>
        <div>
          <FocusHeading as="h2" effect="name">{identity.givenNames} <em>{identity.familyNames}.</em></FocusHeading>
          {identity.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
      <Curriculum />
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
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

function App() {
  useTouchPress();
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
