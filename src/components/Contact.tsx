import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Camera, BriefcaseBusiness, Mail, MessageCircle } from 'lucide-react';
import { contact } from '../content';
import { messageLinks, secureUrl } from '../links';
import { FocusHeading } from './FocusHeading';

const links = [
  { label: 'Correo electrónico', href: contact.email ? `mailto:${contact.email}` : undefined, Icon: Mail },
  { label: 'WhatsApp', href: messageLinks('', contact.whatsapp, '', contact.whatsappMessage).whatsapp, Icon: MessageCircle },
  ...contact.profiles.map(({ label, url }) => ({ label, href: secureUrl(url), Icon: label === 'Instagram' ? Camera : label === 'LinkedIn' ? BriefcaseBusiness : ArrowUpRight })),
].flatMap(({ href, ...link }) => href ? [{ ...link, href }] : []);

const examples = [
  { label: 'Correo electrónico', value: 'hola@example.com', Icon: Mail },
  { label: 'WhatsApp', value: '+34 XXX XXX XXX', Icon: MessageCircle },
  { label: 'Instagram', value: '@tu.usuario', Icon: Camera },
  { label: 'LinkedIn', value: 'Tu perfil profesional', Icon: BriefcaseBusiness },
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
          <FocusHeading as="h2">¿Contamos la próxima <em>historia de tu negocio?</em></FocusHeading>
          <p>Cuéntame qué quieres comunicar y qué necesita tu marca. A partir de ahí podemos definir el formato y el alcance del proyecto.</p>
          {links.length > 0 ? (
            <ul className="contact-links">
              {links.map(({ label, href, Icon }) => <li key={label}>
                <a href={href} target={href.startsWith('https:') ? '_blank' : undefined} rel="noreferrer"><Icon size={18} aria-hidden="true" /> {label}</a>
              </li>)}
            </ul>
          ) : (
            <>
              <p className="label" id="contact-examples">Datos de ejemplo</p>
              <ul className="contact-links" aria-labelledby="contact-examples">
                {examples.map(({ label, value, Icon }) => <li key={label} className="contact-example">
                  <Icon size={18} aria-hidden="true" />
                  <span>{label}</span>
                  <small>{value}</small>
                </li>)}
              </ul>
            </>
          )}
        </div>
        <form className="contact-form" aria-label="Consulta de proyecto" onSubmit={prepare}>
          <div className="form-grid">
            <label>Nombre <input name="name" autoComplete="name" required maxLength={100} /></label>
            <label>Correo electrónico <input name="email" type="email" autoComplete="email" required maxLength={160} /></label>
          </div>
          <label>Teléfono <span>(opcional)</span><input name="phone" type="tel" autoComplete="tel" maxLength={35} /></label>
          <label>Mensaje <span>(opcional)</span><textarea name="message" rows={3} maxLength={600} placeholder="Cuéntame brevemente qué tienes en mente" /></label>
          <button type="submit" className="button button-dark">Preparar solicitud <ArrowRight size={17} /></button>
          {(contact.email || contact.whatsapp) && (
            <p className="form-note">Revisa tu mensaje y compártelo desde tu aplicación de correo o WhatsApp.</p>
          )}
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
