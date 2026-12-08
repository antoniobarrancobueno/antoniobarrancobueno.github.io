# Antonio David Barranco Bueno · Portfolio audiovisual

Portfolio de Antonio David Barranco Bueno, **Filmmaker & Creative Content Producer** con raíces en Jaén, Andalucía. Presenta sus servicios, el proceso creativo, una galería audiovisual, su currículum y un formulario estático para preparar consultas comerciales.

## Desarrollo local

Requiere Node.js 24 y npm. El proyecto utiliza React, Vite, TypeScript, CSS, Framer Motion, iconos Lucide, fuentes locales de Fontsource y PDF.js.

```bash
npm ci
npm run dev
npm test
npm run build
npm run preview
```

`npm test` comprueba las rutas base, la normalización de enlaces de redes y los borradores de contacto. `npm run build` ejecuta TypeScript y genera `dist/`.

## Organización

| Ruta | Contenido |
| --- | --- |
| `src/content.ts` | Identidad, presentación, servicios, proceso, proyectos, publicaciones, currículum, FAQ y contacto. |
| `src/components/` | Portada, servicios, galería, reproductores, modales, visualizador de documentos y formulario. |
| `src/style.css` | Colores, tipografía, composición editorial y estilos responsive. |
| `src/links.ts` | Enlaces de contacto y adaptación de URLs oficiales para los reproductores. |
| `public/media/` | Portadas gráficas, currículum, carta de recomendación e identidad. |
| `public/videos/` | Showreel original, vídeo silencioso de fondo y fotograma de portada. |
| `.github/workflows/deploy.yml` | Compilación, pruebas y despliegue automático en GitHub Pages. |

## Actualizar el portfolio

- Edita `identity`, `serviceGroups`, `processGroups`, `processStages` y `faq` en `src/content.ts`. Para cambiar los colores o la tipografía, ajusta las variables de `src/style.css`. Si cambia la identidad, actualiza el favicon y los metadatos de `index.html`.
- Para añadir un proyecto, crea una entrada en `projects` con un `id` único, título, categorías, portada, texto alternativo y formato (`horizontal` o `vertical`). Usa rutas como `media/projects/nuevo.webp`, sin barra inicial. Los datos del cliente, sector, fecha, objetivos, propuesta, servicios, fotos, vídeo, métricas y testimonio son opcionales. Usa únicamente nombres, logotipos, resultados y testimonios autorizados. Conserva `demo: true` mientras el material sea de muestra. Usa `featured: true` para destacar la pieza en el mosaico. `video` es el archivo principal y `clips` admite piezas adicionales con `title`, `file`, `poster` y `format`.
- Añade las publicaciones a `project.publications`. Usa un enlace público permanente de Instagram (`/p/` o `/reel/`, incluidos carruseles cuando la plataforma los permita), TikTok (`/@cuenta/video/…`), YouTube o Shorts, o Vimeo. Para un archivo local usa `platform: 'local'` y una ruta `media/…`. Puedes indicar cuenta, portada, descripción, fecha, tipo y métricas. Si el proveedor entrega código HTML, guarda únicamente la URL oficial del reproductor en `officialEmbedUrl`. Si la inserción está deshabilitada, usa `unavailable: true` y facilita una portada. El enlace original permanece disponible cuando se facilita una URL HTTPS. El visitante debe activar cada reproductor externo individualmente. El resultado depende de los permisos de la publicación y de las restricciones del proveedor, incluidos los bloqueos que solo se muestran dentro del iframe.
- Actualiza `resume.experiences` y `resume.sections` con los datos definitivos. Sustituye el PDF enlazado desde `resume.document`. En cualquier experiencia puedes añadir uno o varios `documents` con título, archivo y formato `pdf` o `image`. Revisa los datos personales del documento antes de publicarlo.
- En `contact`, configura el correo real, el número de WhatsApp con prefijo internacional, los perfiles y las URLs legales. El formulario pide nombre y correo, con teléfono y mensaje opcionales. Prepara la consulta en el navegador para copiarla o abrirla en correo o WhatsApp si se han configurado esos canales. El envío se confirma en la aplicación elegida. Para añadir un sistema de envío en el futuro, usa el controlador del formulario en `src/components/Contact.tsx` como punto de integración.
- Sustituye las portadas vectoriales de los proyectos por contenido propio o con licencia y permisos adecuados. Los PDF se han creado para esta demo y no contienen una recomendación ni un historial profesional real. Para mantener rápida la carga, exporta portadas WebP y vídeos H.264 en MP4 optimizados para web. Si un vídeo incluye voz o información sonora relevante, acompáñalo de subtítulos o una transcripción.

Ejemplo para una entrada de `publications`. Los valores ilustran el formato y deben sustituirse por datos reales autorizados.

```ts
{
  platform: 'instagram',
  url: 'https://www.instagram.com/reel/CODIGO_PUBLICO/',
  kind: 'Reel',
  account: '@cuenta',
  cover: 'media/projects/portada.webp',
}
```

## GitHub Pages

En el repositorio `antoniobarrancobueno/antoniobarranco.github.io`, selecciona **Settings → Pages → Source → GitHub Actions**. El workflow se ejecuta al incorporar cambios a `main` y también admite ejecución manual. Tras desplegar, comprueba los tres recursos del showreel en la URL pública de Pages.

Aunque el repositorio termina en `.github.io`, su nombre no coincide con `antoniobarrancobueno.github.io`. GitHub Pages lo sirve como sitio de proyecto bajo `/antoniobarranco.github.io/`. Vite distingue automáticamente ambos casos con `GITHUB_REPOSITORY`. Las fichas se abren en modales y las secciones usan anclas de la misma página, por lo que Pages no necesita redirecciones especiales.

Para previsualizar con la misma ruta de producción:

```bash
GITHUB_REPOSITORY=antoniobarrancobueno/antoniobarranco.github.io npm run build
GITHUB_REPOSITORY=antoniobarrancobueno/antoniobarranco.github.io npm run preview
```

Abre la ruta `/antoniobarranco.github.io/` que indica Vite. Si trasladas el proyecto a otro dominio o repositorio, actualiza las URLs absolutas de las etiquetas canonical y Open Graph en `index.html`.


## Cambios de la V0.3

- La portada a pantalla completa, el menú y el orden de las secciones siguen la referencia HTML. La galería usa un mosaico oscuro con una zona de publicaciones y conserva los filtros, las fichas y los datos opcionales de resultados y testimonios.
- Los proyectos pendientes tienen portadas SVG propias y sus fichas admiten archivos y publicaciones reales. Los servicios se agrupan en tres tarjetas y el proceso conserva sus ocho fases en cuatro pasos desplegables. La trayectoria conserva las descargas y el visor PDF.
- El showreel se reproduce como fondo silenciado con opción de pausa. El botón abre el original con controles nativos, y al cerrar el reproductor se recupera el estado del fondo. La duración mostrada procede de los metadatos del vídeo.

### Sustituir el showreel

En `public/videos/`, deja el MP4 original en `showreel.mp4`. El actual conserva el archivo entregado byte por byte, incluidos sus 31 segundos, el audio y la resolución 1920 × 1080. Genera `showreel-background.mp4` con la misma duración y encuadre, a menor resolución y sin audio, y extrae un fotograma a `showreel-poster.webp`. La versión actual de fondo pesa unos 1,3 MB.

Estos comandos de FFmpeg regeneran el fondo y el fotograma.

```bash
ffmpeg -i public/videos/showreel.mp4 -map 0:v:0 -an -vf 'scale=-2:720' -c:v libx264 -preset slow -crf 26 -maxrate 1150k -bufsize 2300k -pix_fmt yuv420p -movflags +faststart public/videos/showreel-background.mp4
ffmpeg -ss 1 -i public/videos/showreel.mp4 -frames:v 1 -vf 'scale=-2:900' -c:v libwebp -quality 87 public/videos/showreel-poster.webp
```

La portada carga la versión ligera. El original empieza a descargarse al abrir el reproductor. Con la preferencia de movimiento reducido, el fondo empieza detenido y se puede activar manualmente.
