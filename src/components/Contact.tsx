import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Camera, BriefcaseBusiness, Mail, MessageCircle } from 'lucide-react';
import { contact } from '../content';
import { messageLinks, secureUrl } from '../links';

const links = [
  { label: 'Correo electrónico', href: contact.email ? `mailto:${contact.email}` : undefined, Icon: Mail },
  { label: 'WhatsApp', href: messageLinks('', contact.whatsapp, '', contact.whatsappMessage).whatsapp, Icon: MessageCircle },
  ...contact.profiles.map(({ label, url }) => ({ label, href: secureUrl(url), Icon: label === 'Instagram' ? Camera : label === 'LinkedIn' ? BriefcaseBusiness : ArrowUpRight })),
];

export function Contact() {
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState('');

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const get = (field: string) => String(form.get(field) || '').trim();
    const rows = [
      ['Nombre', get('name')], ['Correo', get('email')], ['Teléfono', get('phone')], ['Mensaje', get('message')],
    ];
    setDraft(`Hola, Antonio. Me gustaría solicitar información sobre un proyecto.\n\n${rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join('\n')}`);
    setStatus('Borrador preparado. Puedes revisarlo antes de compartirlo.');
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus('Borrador copiado.');
    } catch {
      setStatus('Selecciona el texto del borrador para copiarlo.');
    }
  }

  const delivery = messageLinks(contact.email, contact.whatsapp, 'Consulta sobre un proyecto audiovisual', draft);

  return (
    <section className="contact-section" id="contacto">
      <div className="shell contact-layout">
        <div>
          <div className="section-top"><span className="label"><span className="index">06 /</span> Contacto</span><ArrowUpRight size={19} /></div>
          <h2>¿Contamos la próxima <em>historia de tu negocio?</em></h2>
          <p>Cuéntame qué quieres comunicar y qué necesita tu marca. A partir de ahí podemos definir el formato y el alcance del proyecto.</p>
          <ul className="contact-links">
            {links.map(({ label, href, Icon }) => <li key={label}>
              {href ? <a href={href} target={href.startsWith('https:') ? '_blank' : undefined} rel="noreferrer"><Icon size={18} /> {label} <ArrowUpRight size={15} /></a> : <span><Icon size={18} /> {label} <small>Pendiente de configurar</small></span>}
            </li>)}
          </ul>
        </div>
        <form className="contact-form" onSubmit={prepare}>
          <h3>Consulta tu proyecto</h3>
          <div className="form-grid">
            <label>Nombre <input name="name" autoComplete="name" required maxLength={100} /></label>
            <label>Correo electrónico <input name="email" type="email" autoComplete="email" required maxLength={160} /></label>
          </div>
          <label>Teléfono <span>(opcional)</span><input name="phone" type="tel" autoComplete="tel" maxLength={35} /></label>
          <label>Mensaje <span>(opcional)</span><textarea name="message" rows={3} maxLength={600} placeholder="Cuéntame brevemente qué tienes en mente" /></label>
          <button type="submit" className="button button-dark">Preparar solicitud <ArrowRight size={17} /></button>
          <p className="form-note">{contact.email || contact.whatsapp ? 'Revisa tu mensaje y compártelo desde tu aplicación de correo o WhatsApp.' : 'El formulario aún no envía mensajes. Puedes preparar y copiar tu consulta.'}</p>
          <p className="form-status" role="status">{status}</p>
          {draft && <div className="draft">
            <label htmlFor="contact-draft">Borrador</label>
            <textarea id="contact-draft" value={draft} readOnly rows={7} />
            <div className="button-row">
              {delivery.email && <a className="button button-outline" href={delivery.email}><Mail size={16} /> Abrir correo</a>}
              {delivery.whatsapp && <a className="button button-outline" target="_blank" rel="noreferrer" href={delivery.whatsapp}><MessageCircle size={16} /> Abrir WhatsApp</a>}
              <button className="button button-outline" type="button" onClick={copyDraft}>{status === 'Borrador copiado.' ? <Check size={16} /> : <Copy size={16} />} Copiar borrador</button>
            </div>
          </div>}
        </form>
      </div>
    </section>
  );
}
