# Antonio David Barranco Bueno · Portfolio audiovisual

Portfolio de Antonio David Barranco Bueno, **Filmmaker & Creative Content Producer**. Presenta su showreel, proyectos, perfil, servicios y un formulario estático para preparar consultas comerciales.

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
| `src/content.ts` | Identidad, presentación, servicios, proyectos, publicaciones, contacto y datos de trayectoria reservados para una futura actualización. |
| `src/components/` | Portada, servicios, galería, reproductores, modales, visualizador de documentos y formulario. |
| `src/style.css` | Colores, tipografía, composición editorial y estilos responsive. |
| `src/links.ts` | Enlaces de contacto y adaptación de URLs oficiales para los reproductores. |
| `public/media/` | Portadas gráficas, currículum, carta de recomendación e identidad. |
| `public/videos/` | Showreel original y fotograma de portada. |
| `.github/workflows/deploy.yml` | Compilación, pruebas y despliegue automático en GitHub Pages. |

## Actualizar el portfolio

- Edita `identity` y `serviceGroups` en `src/content.ts`. Para cambiar los colores o la tipografía, ajusta las variables de `src/style.css`. Si cambia la identidad, actualiza el favicon y los metadatos de `index.html`.
- Para añadir un proyecto, crea una entrada en `projects` con un `id` único, título, categorías, portada, texto alternativo y formato (`horizontal` o `vertical`). Usa rutas como `media/projects/nuevo.webp`, sin barra inicial. Los datos del cliente, sector, fecha, objetivos, propuesta, servicios, fotos, vídeo, métricas y testimonio son opcionales. Usa únicamente nombres, logotipos, resultados y testimonios autorizados. Conserva `demo: true` mientras el material sea de muestra. Usa `featured: true` para destacar la pieza en el mosaico. `video` es el archivo principal y `clips` admite piezas adicionales con `title`, `file`, `poster` y `format`.
- Añade las publicaciones a `project.publications`. Usa un enlace público permanente de Instagram (`/p/` o `/reel/`, incluidos carruseles cuando la plataforma los permita), TikTok (`/@cuenta/video/…`), YouTube o Shorts, o Vimeo. Para un archivo local usa `platform: 'local'` y una ruta `media/…`. Puedes indicar cuenta, portada, descripción, fecha, tipo y métricas. Si el proveedor entrega código HTML, guarda únicamente la URL oficial del reproductor en `officialEmbedUrl`. Si la inserción está deshabilitada, usa `unavailable: true` y facilita una portada. El enlace original permanece disponible cuando se facilita una URL HTTPS. El carrusel de cada ficha presenta sus vídeos, fotos y publicaciones con navegación manual y carga cada pieza al mostrarla. El resultado depende de los permisos de la publicación y de las restricciones del proveedor, incluidos los bloqueos que solo se muestran dentro del iframe.
- Para publicar el CV definitivo, actualiza el archivo y el título de `resume.document` y quita su marca `demo`. El visor y la descarga de «Sobre mí» usan ese documento.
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


## Estructura del portfolio

- Una presentación inicial de tres segundos precede a la portada en la primera visita de la sesión cuando están permitidas las animaciones. Le siguen los proyectos publicados, «Sobre mí» con el CV, las tres tarjetas de servicios y el contacto.
- Cada ficha reúne sus piezas y puede mostrar resultados y testimonios. Si la portada ya incluye el nombre del cliente, `coverIncludesTitle: true` evita repetirlo debajo de la imagen.
- El showreel se reproduce en bucle y con audio cuando el navegador permite el inicio automático con sonido. Si requiere una interacción, comienza silenciado y dispone de un botón de sonido en el marco. El vídeo se ve en la pantalla integrada de la portada.

### Sustituir el showreel

En `public/videos/`, guarda el MP4 original en `showreel.mp4`. El reproductor de portada conserva el MP4 entregado byte por byte, incluidos sus 31 segundos, el audio y la resolución 1920 × 1080. Extrae un fotograma a `showreel-poster.webp` y actualiza la versión de las rutas en `src/content.ts` y la imagen Open Graph en `index.html`.

```bash
ffmpeg -ss 1 -i public/videos/showreel.mp4 -frames:v 1 -vf 'scale=-2:900' -c:v libwebp -quality 87 public/videos/showreel-poster.webp
```

Con la preferencia de movimiento reducido, la pantalla empieza detenida y se puede activar manualmente.
