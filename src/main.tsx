import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion, MotionConfig, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Aperture, ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Clapperboard, Download, FileText, Menu, Play, Plus, ScanLine, X } from 'lucide-react';
import '@fontsource-variable/manrope/wght.css';
import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import { contact, faq, identity, navigation, processStages, resume, services, type Experience, type PortfolioDocument } from './content';
import { secureUrl } from './links';
import { asset } from './media';
import { Contact } from './components/Contact';
import { DocumentViewer } from './components/DocumentViewer';
import { Modal } from './components/Modal';
import { Portfolio } from './components/Portfolio';
import { Video } from './components/Video';
import './style.css';

const number = (index: number) => String(index + 1).padStart(2, '0');

function Logo() {
  return <a className="logo" href="#inicio" aria-label={`${identity.initials}. ${identity.name}, inicio`}><span>{identity.initials}<i>.</i></span><small>{identity.givenNames}<br />{identity.familyNames}</small></a>;
}

function Header() {
  const [menu, setMenu] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && menu) { setMenu(false); button.current?.focus(); }
    }}>
      <div className="shell header-layout">
        <Logo />
        <button ref={button} type="button" className="icon-button mobile-toggle" aria-label={menu ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menu} aria-controls="primary-nav" onClick={() => setMenu(!menu)}>{menu ? <X size={25} /> : <Menu size={25} />}</button>
        <nav className={`primary-nav ${menu ? 'nav-open' : ''}`} id="primary-nav" aria-label="Navegación principal">
          {navigation.map(([label, id], index) => <a key={id} href={`#${id}`} className={index === navigation.length - 1 ? 'nav-contact' : ''} onClick={() => setMenu(false)}>{label}{id === 'contacto' && <ArrowUpRight size={15} />}</a>)}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const [intro, setIntro] = useState(() => {
    try { return !sessionStorage.getItem('adb-intro'); } catch { return true; }
  });
  const [showreel, setShowreel] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 38]);

  useEffect(() => {
    if (!intro || reduce) return;
    try { sessionStorage.setItem('adb-intro', '1'); } catch { /* storage is optional */ }
    const timer = window.setTimeout(() => setIntro(false), 610);
    return () => window.clearTimeout(timer);
  }, [intro, reduce]);

  return (
    <>
      <AnimatePresence>
        {intro && !reduce && <motion.div className="opening" aria-hidden="true" exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.36 }}><motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>{identity.initials}<i>.</i></motion.span></motion.div>}
      </AnimatePresence>
      <section id="inicio" className="hero shell">
        <div className="hero-grid">
          <motion.div className="hero-copy" initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: reduce ? 0 : intro ? 0.28 : 0 }}>
            <p className="label hero-role"><span />{identity.role}</p>
            <h1>{identity.headline} <em>{identity.headlineEmphasis}</em></h1>
            <p className="hero-line">{identity.tagline}</p>
            <p className="hero-description">{identity.introduction}</p>
            <div className="button-row hero-actions">
              <a className="button button-dark" href="#proyectos">Ver proyectos <ArrowDownRight size={18} /></a>
              <a className="button button-outline" href="#contacto">Hablemos <ArrowUpRight size={17} /></a>
            </div>
          </motion.div>
          <motion.div className="hero-media" ref={frame} initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 0.78, delay: reduce ? 0 : intro ? 0.24 : 0, ease: [0.2, 0.65, 0.3, 1] }}>
            <motion.img
              src={asset(identity.showreel.poster)}
              srcSet={`${asset(identity.showreel.compactPoster)} 800w, ${asset(identity.showreel.poster)} 1440w`}
              sizes="(max-width: 600px) calc(100vw - 36px), (max-width: 800px) 50vw, (max-width: 1440px) 54vw, 700px"
              alt="Composición cinematográfica de un rodaje al aire libre, inspirada en Jaén" fetchPriority="high" style={reduce ? undefined : { y }} />
            <span className="frame-corner top-left" /><span className="frame-corner top-right" /><span className="frame-corner bottom-left" /><span className="frame-corner bottom-right" />
            <button type="button" className="showreel-play" aria-label="Reproducir showreel de demostración" onClick={() => setShowreel(true)}><Play size={24} fill="currentColor" /></button>
            <div className="frame-caption label"><span><span className="frame-dot" /> Showreel</span><span>Secuencia de muestra</span></div>
          </motion.div>
        </div>
        <div className="hero-footer label"><span>{identity.name}</span><a href="#proyectos" aria-label="Bajar a proyectos"><ArrowDown size={16} /></a><span>Desde Jaén, Andalucía</span></div>
      </section>
      <Modal open={showreel} onClose={() => setShowreel(false)} title="Showreel · Secuencia de muestra" className="project-modal">
        {showreel && <Video source={identity.showreel.video} poster={identity.showreel.poster} title="Secuencia audiovisual de demostración" />}
        <p className="modal-note">Composición audiovisual de demostración.</p>
      </Modal>
    </>
  );
}

function SectionTop({ index, title }: { index: string; title: string }) {
  return <div className="section-top"><span className="label"><span className="index">{index} /</span> {title}</span><ArrowDownRight size={19} /></div>;
}

function Accordion({ title, children, label }: { title: string; children: ReactNode; label?: string }) {
  return <details className="accordion"><summary>{label && <span className="accordion-number label">{label}</span>}<span>{title}</span><Plus size={19} /></summary><div className="accordion-body">{children}</div></details>;
}

function Services() {
  return (
    <section className="services-section" id="servicios">
      <div className="shell section">
        <SectionTop index="02" title="Servicios" />
        <div className="editorial-split">
          <div><h2>De la idea <em>a la pantalla.</em></h2><p className="editorial-intro">Una mirada creativa y un proceso completo para dar forma al contenido que necesita tu negocio.</p><a className="text-link" href="#contacto">Hablemos de tu proyecto <ArrowUpRight size={16} /></a></div>
          <div className="accordion-list">{services.map(({ title, description }, index) => <Accordion key={title} title={title} label={number(index)}><p>{description}</p></Accordion>)}</div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const [stage, setStage] = useState(0);
  const reduce = useReducedMotion();
  return (
    <section className="process-section" id="proceso">
      <div className="shell section">
        <SectionTop index="03" title="Proceso creativo" />
        <div className="section-heading"><h2>Así toma forma <em>una historia.</em></h2><p>Del primer encuentro a la publicación. Cada fase prepara la siguiente.</p></div>
        <div className="process-layout">
          <div className="process-steps" aria-label="Fases del proceso">{processStages.map(({ title }, index) => <button key={title} className={index === stage ? 'active' : ''} aria-pressed={index === stage} onClick={() => setStage(index)} type="button"><span className="label">{number(index)}</span>{title}<ArrowRight size={14} /></button>)}</div>
          <div className="process-panel">
            <div className="label process-count"><span>Fase {number(stage)} / {processStages.length}</span><ScanLine size={18} /></div>
            <div className="process-stage" aria-live="polite">
              <AnimatePresence initial={false} mode="wait">
                <motion.div key={stage} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: reduce ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.18 }}>
                  <h3>{processStages[stage].title}</h3><p>{processStages[stage].text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="process-controls"><button className="icon-button" disabled={stage === 0} onClick={() => setStage(stage - 1)} aria-label="Fase anterior"><ArrowLeft size={19} /></button><button className="icon-button" disabled={stage === processStages.length - 1} onClick={() => setStage(stage + 1)} aria-label="Siguiente fase"><ArrowRight size={19} /></button></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const reduce = useReducedMotion();
  return (
    <section className="section shell" id="sobre-mi">
      <SectionTop index="04" title="Sobre mí" />
      <div className="about-layout">
        <figure>
          <motion.div className="about-image" initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)' }} whileInView={{ clipPath: 'inset(0 0 0% 0)' }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduce ? 0 : 0.65 }}>
            <img src={asset(identity.portrait)} alt="Escena de muestra de un rodaje en estudio" loading="lazy" decoding="async" />
          </motion.div>
          <figcaption className="label">{identity.portraitNote}</figcaption>
        </figure>
        <div>
          <h2>{identity.givenNames} <em>{identity.familyNames}.</em></h2>
          <p className="label about-role">{identity.role} · {identity.location}</p>
          {identity.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <a className="text-link" href="#curriculum">Ver mi perfil profesional <ArrowDownRight size={17} /></a>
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
        <SectionTop index="05" title="Currículum" />
        <div className="section-heading"><h2>Trayectoria <em>profesional.</em></h2><p>Currículum de demostración. La experiencia, la formación y los documentos se actualizarán con la información definitiva.</p></div>
        <div className="editorial-split resume-layout">
          <div>
            <h3>Experiencia profesional</h3>
            <div className="timeline">
              {resume.experiences.map((item: Experience, index) => (
                <details key={item.id} open={index === 0} className="timeline-entry">
                  <summary><span className="label">{item.period}</span><strong>{item.title}</strong><Plus size={18} /></summary>
                  <p>{item.organization}</p><p>{item.description}</p>
                  {item.documents?.map((document) => <button className="text-link" key={document.file} onClick={() => show(document)}><FileText size={17} /> Ver {document.title.toLowerCase()}</button>)}
                </details>
              ))}
            </div>
            <div className="button-row resume-actions">
              <button className="button button-dark" onClick={() => show(resume.document)}><FileText size={17} /> Ver currículum</button>
              <a className="button button-outline" href={asset(resume.document.file)} download><Download size={17} /> Descargar PDF</a>
            </div>
          </div>
          <div className="accordion-list">{resume.sections.map(({ title, entries }) => <Accordion key={title} title={title}><ul>{entries.map((entry) => <li key={entry}>{entry}</li>)}</ul></Accordion>)}</div>
        </div>
      </div>
      <DocumentViewer key={selected?.file} document={selected} open={open} onClose={() => setOpen(false)} />
    </section>
  );
}

function FrequentlyAsked() {
  return (
    <section className="section shell" id="preguntas">
      <SectionTop index="06" title="Preguntas frecuentes" />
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
          <nav aria-label="Navegación de pie de página">{navigation.slice(1).map(([label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}</nav>
          <div className="footer-contact"><a href="#contacto">{contact.email || 'Contacto'}</a>{contact.profiles.map(({ url, label }) => secureUrl(url) && <a href={url} key={label} target="_blank" rel="noreferrer">{label}</a>)}<p>{identity.location}</p></div>
        </div>
        <div className="footer-base label"><span>© {new Date().getFullYear()} {identity.name}</span><div>{secureUrl(contact.privacyUrl) && <a href={contact.privacyUrl}>Privacidad</a>}{secureUrl(contact.legalUrl) && <a href={contact.legalUrl}>Aviso legal</a>}<a href="#inicio">Volver arriba <ArrowUpRight size={14} /></a></div></div>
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
        <div className="capabilities"><div className="shell"><span><Aperture size={21} /> Dirección creativa</span><span><Clapperboard size={21} /> Producción audiovisual</span><span><ScanLine size={21} /> Contenido para redes</span></div></div>
        <Portfolio />
        <Services />
        <Process />
        <About />
        <Resume />
        <FrequentlyAsked />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
