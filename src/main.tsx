import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, MotionConfig, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Camera, Download, FileText, Menu, Plus, X } from 'lucide-react';
import '@fontsource-variable/manrope/wght.css';
import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import { contact, faq, identity, navigation, resume, type Experience, type PortfolioDocument } from './content';
import { secureUrl } from './links';
import { asset } from './media';
import { Contact } from './components/Contact';
import { DocumentViewer } from './components/DocumentViewer';
import { Portfolio } from './components/Portfolio';
import { Hero } from './components/Hero';
import { SectionTop } from './components/SectionTop';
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
    const update = () => setCurrent(sections.find((section) => section && section.getBoundingClientRect().top < 140)?.id);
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
          {navigation.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={current === id ? 'location' : undefined} className={id === 'contacto' ? 'nav-contact' : ''} onClick={() => setMenu(false)}>{label}{id === 'contacto' && <ArrowUpRight size={15} />}</a>)}
        </nav>
      </div>
    </header>
  );
}

function Accordion({ title, children }: { title: string; children: ReactNode }) {
  return <details className="accordion"><summary><span>{title}</span><Plus size={19} aria-hidden="true" /></summary><div className="accordion-body">{children}</div></details>;
}

function About() {
  const reduce = useReducedMotion();
  const heading = useRef<HTMLHeadingElement>(null);
  const nameInView = useInView(heading, { amount: 0.45 });
  const name = <>{identity.givenNames} <em>{identity.familyNames}.</em></>;

  return (
    <section className="section shell" id="sobre-mi">
      <SectionTop index="02" title="Sobre mí" />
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
          <p className="label about-role">{identity.role}</p>
          {identity.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <a className="text-link" href="#contacto">Hablemos de tu proyecto <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
  );
}

function Resume() {
  const [selected, setSelected] = useState<PortfolioDocument>();
  const [open, setOpen] = useState(false);
  const show = (document: PortfolioDocument) => { setSelected(document); setOpen(true); };

  return (
    <section className="resume-section" id="curriculum">
      <div className="shell section">
        <SectionTop index="04" title="Trayectoria" />
        <div className="editorial-split resume-layout">
          <div>
            <h2>Experiencia <em>y formación.</em></h2>
            <p className="editorial-intro">Datos de demostración. La trayectoria y los documentos se actualizarán con la información definitiva.</p>
            <div className="button-row resume-actions">
              <a className="button button-outline" href={asset(resume.document.file)} download><Download size={17} /> Descargar CV</a>
              <button type="button" className="text-link" onClick={() => show(resume.document)}><FileText size={17} /> Ver currículum</button>
            </div>
          </div>
          <div className="resume-detail">
            {resume.experiences.map((item: Experience, index) => (
              <details key={item.id} open={index === 0} className="timeline-entry">
                <summary>
                  <span className="label">{item.period}</span>
                  <span className="timeline-title"><strong>{item.title}</strong><span>{item.organization}</span></span>
                  <Plus size={18} aria-hidden="true" />
                </summary>
                <div className="timeline-content">
                  <p>{item.description}</p>
                  {item.documents?.map((document) => <button type="button" className="text-link" key={document.file} onClick={() => show(document)}><FileText size={17} /> Ver {document.title.toLowerCase()}</button>)}
                </div>
              </details>
            ))}
            <Accordion title="Formación y competencias">
              <dl className="resume-sections">
                {resume.sections.map(({ title, entries }) => <div key={title}><dt>{title}</dt><dd>{entries.join(' · ')}</dd></div>)}
              </dl>
            </Accordion>
          </div>
        </div>
      </div>
      <DocumentViewer key={selected?.file} document={selected} open={open} onClose={() => setOpen(false)} />
    </section>
  );
}

function FrequentlyAsked() {
  return (
    <section className="section shell" id="preguntas">
      <SectionTop index="05" title="Preguntas frecuentes" />
      <div className="editorial-split">
        <div><h2>Antes de <em>empezar.</em></h2><a className="text-link" href="#contacto">Cuéntame lo que necesitas <ArrowUpRight size={17} /></a></div>
        <div className="accordion-list">{faq.map(([question, answer]) => <Accordion key={question} title={question}><p>{answer}</p></Accordion>)}</div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div><Logo /><p>{identity.role}</p></div>
          <nav aria-label="Navegación de pie de página">{navigation.map(([label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}</nav>
          <div className="footer-contact">{contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}{contact.profiles.map(({ url, label }) => secureUrl(url) && <a href={url} key={label} target="_blank" rel="noreferrer">{label}</a>)}</div>
        </div>
        <div className="footer-base label">
          <div className="footer-credit">
            <span>Web realizada por <a href="https://rafaosunaa.github.io/">Rafael Osuna Ventura</a></span>
          </div>
          <div>{secureUrl(contact.privacyUrl) && <a href={contact.privacyUrl}>Privacidad</a>}{secureUrl(contact.legalUrl) && <a href={contact.legalUrl}>Aviso legal</a>}<a href="#inicio">Volver arriba <ArrowUpRight size={14} /></a></div>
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
        <Resume />
        <FrequentlyAsked />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
