import assert from 'node:assert/strict';
import test from 'node:test';
import { embedUrl, secureUrl, messageLinks } from '../src/links.ts';
import config from '../vite.config.ts';

test('Vite sirve el portfolio desde la raíz de GitHub Pages', () => {
  assert.equal(config.base, '/');
});

test('la galería acepta publicaciones oficiales y vídeos verticales', () => {
  const cases = [
    ['instagram', 'https://www.instagram.com/reel/Cod_01/?igsh=demo', 'https://www.instagram.com/reel/Cod_01/embed/'],
    ['instagram', 'https://www.instagram.com/p/Cod_02/', 'https://www.instagram.com/p/Cod_02/embed/'],
    ['instagram', 'https://www.instagram.com/bar_recreo_cordoba/p/DgcssHOCNpY/', 'https://www.instagram.com/p/DgcssHOCNpY/embed/'],
    ['instagram', 'https://www.instagram.com/bar_recreo_cordoba/reel/DgXifZ9IDnE/', 'https://www.instagram.com/reel/DgXifZ9IDnE/embed/'],
    ['tiktok', 'https://www.tiktok.com/@marca/video/123456789', 'https://www.tiktok.com/player/v1/123456789'],
    ['youtube', 'https://www.youtube.com/shorts/abcdefgh123', 'https://www.youtube-nocookie.com/embed/abcdefgh123'],
    ['youtube', 'https://youtu.be/abcdefgh123', 'https://www.youtube-nocookie.com/embed/abcdefgh123'],
    ['vimeo', 'https://vimeo.com/1234567/demoHash', 'https://player.vimeo.com/video/1234567?h=demoHash'],
  ] as const;
  for (const [platform, url, expected] of cases) assert.equal(embedUrl({ platform, url }), expected);
});

test('los reproductores rechazan URLs no oficiales y respetan publicaciones deshabilitadas', () => {
  assert.equal(embedUrl({ platform: 'youtube', url: 'https://youtube.com.example.org/watch?v=abcdefgh123' }), undefined);
  assert.equal(embedUrl({ platform: 'instagram', url: 'https://www.instagram.com/p/demo/', unavailable: true }), undefined);
  assert.equal(embedUrl({ platform: 'instagram', url: 'https://www.instagram.com/bar_recreo_cordoba/' }), undefined);
  assert.equal(embedUrl({ platform: 'local', url: 'media/reels/demo.mp4' }), undefined);
  assert.equal(embedUrl({ platform: 'vimeo', url: 'https://player.vimeo.com/video/12', officialEmbedUrl: 'javascript:alert(1)' }), undefined);
  assert.equal(secureUrl('javascript:alert(1)'), undefined);
});

test('el borrador se mantiene local hasta que se ofrece un canal configurado', () => {
  assert.deepEqual(messageLinks('', '', 'Proyecto', 'Sin enviar'), { email: undefined, whatsapp: undefined });
  const result = messageLinks('portfolio@example.org', '+34 600 000 000', 'Café & más', 'Línea 1\nLínea 2');
  assert.equal(new URL(result.email!).searchParams.get('subject'), 'Café & más');
  assert.equal(new URL(result.whatsapp!).pathname, '/34600000000');
  assert.equal(new URL(result.whatsapp!).searchParams.get('text'), 'Línea 1\nLínea 2');
});
