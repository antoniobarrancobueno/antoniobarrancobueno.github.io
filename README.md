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
| `public/videos/` | Showreel original y fotograma de portada. |
| `.github/workflows/deploy.yml` | Compilación, pruebas y despliegue automático en GitHub Pages. |

## Actualizar el portfolio

- Edita `identity`, `serviceGroups`, `processGroups`, `processStages` y `faq` en `src/content.ts`. Para cambiar los colores o la tipografía, ajusta las variables de `src/style.css`. Si cambia la identidad, actualiza el favicon y los metadatos de `index.html`.
- Para añadir un proyecto, crea una entrada en `projects` con un `id` único, título, categorías, portada, texto alternativo y formato (`horizontal` o `vertical`). Usa rutas como `media/projects/nuevo.webp`, sin barra inicial. Los datos del cliente, sector, fecha, objetivos, propuesta, servicios, fotos, vídeo, métricas y testimonio son opcionales. Usa únicamente nombres, logotipos, resultados y testimonios autorizados. Conserva `demo: true` mientras el material sea de muestra. Usa `featured: true` para destacar la pieza en el mosaico. `video` es el archivo principal y `clips` admite piezas adicionales con `title`, `file`, `poster` y `format`.
- Añade las publicaciones a `project.publications`. Usa un enlace público permanente de Instagram (`/p/` o `/reel/`, incluidos carruseles cuando la plataforma los permita), TikTok (`/@cuenta/video/…`), YouTube o Shorts, o Vimeo. Para un archivo local usa `platform: 'local'` y una ruta `media/…`. Puedes indicar cuenta, portada, descripción, fecha, tipo y métricas. Si el proveedor entrega código HTML, guarda únicamente la URL oficial del reproductor en `officialEmbedUrl`. Si la inserción está deshabilitada, usa `unavailable: true` y facilita una portada. El enlace original permanece disponible cuando se facilita una URL HTTPS. Las publicaciones se cargan al mostrarse en la ficha o en el carrusel. El carrusel mezcla el orden en cada visita y distribuye las piezas de cada negocio a lo largo de la lista. El resultado depende de los permisos de la publicación y de las restricciones del proveedor, incluidos los bloqueos que solo se muestran dentro del iframe.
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

El repositorio `antoniobarrancobueno/antoniobarrancobueno.github.io` se publica en [antoniobarrancobueno.github.io](https://antoniobarrancobueno.github.io/). En **Settings → Pages → Source**, selecciona **GitHub Actions**. El workflow se ejecuta al actualizar `main` y también admite ejecución manual. Después de desplegar, comprueba la portada y los recursos en la URL raíz.

Vite utiliza `base: '/'`. Las fichas se abren en modales y las secciones usan anclas de la misma página. Si cambia el dominio, actualiza las URLs absolutas de las etiquetas canonical y Open Graph en `index.html`.

Para previsualizar la compilación en la raíz con Vite:

```bash
npm run build
npm run preview
```


## Cambios de la V0.3

- El menú y el orden de las secciones siguen la referencia HTML. La portada sitúa el texto junto a la pantalla del showreel. La galería usa un mosaico oscuro con una zona de publicaciones y muestra las fichas y los datos opcionales de resultados y testimonios.
- Los proyectos pendientes tienen portadas SVG propias y sus fichas admiten archivos y publicaciones reales. Los servicios se agrupan en tres tarjetas y el proceso conserva sus ocho fases en cuatro pasos desplegables. La trayectoria conserva las descargas y el visor PDF.
- El showreel se reproduce en bucle y con audio cuando el navegador permite el inicio automático con sonido. Si requiere una interacción, comienza silenciado y dispone de un botón de sonido en el marco. El reproductor ampliado también admite bucle y recupera el estado de la pantalla al cerrarlo. La duración mostrada procede de los metadatos del vídeo.

### Sustituir el showreel

En `public/videos/`, guarda el MP4 original en `showreel.mp4`. La portada y el reproductor comparten el mismo archivo. El actual conserva el MP4 entregado byte por byte, incluidos sus 31 segundos, el audio y la resolución 1920 × 1080. Extrae un fotograma a `showreel-poster.webp` y actualiza la versión de las rutas en `src/content.ts` y la imagen Open Graph en `index.html`.

```bash
ffmpeg -ss 1 -i public/videos/showreel.mp4 -frames:v 1 -vf 'scale=-2:900' -c:v libwebp -quality 87 public/videos/showreel-poster.webp
```

Con la preferencia de movimiento reducido, la pantalla empieza detenida y se puede activar manualmente.
