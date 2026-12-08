import type { Publication } from './content.ts';

export function embedUrl(publication: Publication): string | undefined {
  if (publication.platform === 'local' || publication.unavailable) return;
  let url: URL;
  try {
    url = new URL(publication.officialEmbedUrl || publication.url);
  } catch {
    return;
  }
  if (url.protocol !== 'https:' || url.username || url.password) return;
  const host = url.hostname.replace(/^www\./, '');
  const [, section, id, third] = url.pathname.split('/');

  if (publication.platform === 'instagram' && host === 'instagram.com') {
    const match = url.pathname.match(/^\/(?:[A-Za-z0-9._]+\/)?(p|reel|tv)\/([\w-]+)(?:\/embed)?\/?$/);
    if (match) return `https://www.instagram.com/${match[1]}/${match[2]}/embed/`;
  }
  if (publication.platform === 'tiktok' && host === 'tiktok.com') {
    const video = section === 'player' && id === 'v1' ? third : id === 'video' && section.startsWith('@') ? third : '';
    if (/^\d+$/.test(video ?? '')) return `https://www.tiktok.com/player/v1/${video}`;
  }
  if (publication.platform === 'youtube' && ['youtube.com', 'm.youtube.com', 'youtu.be', 'youtube-nocookie.com'].includes(host)) {
    const video = host === 'youtu.be' ? section : ['shorts', 'embed'].includes(section) ? id : url.searchParams.get('v');
    if (/^[\w-]{11}$/.test(video ?? '')) return `https://www.youtube-nocookie.com/embed/${video}`;
  }
  if (publication.platform === 'vimeo' && ['vimeo.com', 'player.vimeo.com'].includes(host)) {
    const video = section === 'video' ? id : section;
    const hash = url.searchParams.get('h') || (section === 'video' ? third : id);
    if (/^\d+$/.test(video ?? '')) return `https://player.vimeo.com/video/${video}${hash && /^[\w-]+$/.test(hash) ? `?h=${hash}` : ''}`;
  }
}

export function secureUrl(value: string) {
  try {
    const { protocol, username, password } = new URL(value);
    if (protocol === 'https:' && !username && !password) return value;
  } catch {
    return;
  }
}

export function messageLinks(email: string, phone: string, subject: string, body: string) {
  const cleanPhone = phone.replace(/[^\d]/g, '');
  return {
    email: email ? `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` : undefined,
    whatsapp: cleanPhone ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(body)}` : undefined,
  };
}
