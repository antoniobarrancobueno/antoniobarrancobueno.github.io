import { ArrowUpRight, Camera, BriefcaseBusiness, Mail, MessageCircle } from 'lucide-react';
import { contact } from '../content';
import { messageLinks, secureUrl } from '../links';
import { FocusHeading } from './FocusHeading';

const contactRows = [
  { label: 'WhatsApp', value: contact.whatsapp || '+34 XXX XXX XXX', href: messageLinks('', contact.whatsapp, '', contact.whatsappMessage).whatsapp, Icon: MessageCircle },
  { label: 'Correo electrónico', value: contact.email || 'hola@example.com', href: contact.email ? `mailto:${contact.email}` : undefined, Icon: Mail },
  ...contact.profiles.map(({ label, url }) => {
    const href = secureUrl(url);
    const instagram = label === 'Instagram';
    return {
      label, href,
      value: href ? undefined : instagram ? '@tu.usuario' : 'Tu perfil profesional',
      Icon: instagram ? Camera : label === 'LinkedIn' ? BriefcaseBusiness : ArrowUpRight,
    };
  }),
];

export function Contact() {
  return (
    <section className="contact-section" id="contacto">
      <div className="shell contact-layout">
        <FocusHeading as="h2" effect="roll">¿Contamos la próxima <em>historia de tu negocio?</em></FocusHeading>
        <ul className="contact-links" aria-label="Vías de contacto">
          {contactRows.map(({ label, value, href, Icon }) => {
            const details = <><Icon size={18} aria-hidden="true" /><span>{label}</span>{value && <small>{value}</small>}</>;
            return href ? (
              <li key={label}>
                <a className={label === 'WhatsApp' ? 'contact-example contact-primary' : 'contact-example'} href={href} target={href.startsWith('https:') ? '_blank' : undefined} rel="noreferrer">
                  {details}
                  {label === 'WhatsApp' && <ArrowUpRight size={16} aria-hidden="true" />}
                </a>
              </li>
            ) : <li key={label} className="contact-example">{details}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}
