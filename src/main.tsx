import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, MotionConfig, useInView, useReducedMotion } from 'framer-motion';
import { Camera, Download, FileText, Menu, X } from 'lucide-react';
import '@fontsource-variable/manrope/wght.css';
import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import { contact, identity, navigation, resume } from './content';
import { secureUrl } from './links';
import { asset } from './media';
import { Contact } from './components/Contact';
import { DocumentViewer } from './components/DocumentViewer';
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
  const heading = useRef<HTMLHeadingElement>(null);
  const nameInView = useInView(heading, { amount: 0.45 });
  const name = <>{identity.givenNames} <em>{identity.familyNames}.</em></>;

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
            <div className="portrait-placeholder">
              <Camera size={42} strokeWidth={1.25} aria-hidden="true" />
              <span>Tu foto</span>
            </div>
          </motion.div>
        </motion.figure>
        <div>
          <h2 className="about-name" ref={heading} data-in-view={nameInView}>
            <span className="about-name-base">{name}</span>
            <span className="about-name-fill" aria-hidden="true">{name}</span>
          </h2>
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

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <Hero />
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
