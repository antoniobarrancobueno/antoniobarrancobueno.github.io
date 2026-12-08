export const identity = {
  initials: 'ABB',
  name: 'Antonio David Barranco Bueno',
  givenNames: 'Antonio David',
  familyNames: 'Barranco Bueno',
  role: 'Filmmaker & Creative Content Producer',
  location: 'Jaén, Andalucía',
  headline: 'Tu negocio tiene',
  headlineEmphasis: 'una historia.',
  tagline: 'Hagamos que la gente la vea.',
  bio: [
    'Con raíces en Jaén, trabajo con negocios y marcas para transformar sus ideas en historias que se entiendan y se recuerden. Desarrollo el concepto, escribo el guion y acompaño cada pieza hasta el rodaje, la edición y la publicación.',
    'Me interesa lo que hace reconocible a cada negocio. Escuchar antes de grabar me ayuda a encontrar los detalles que mejor cuentan quién está detrás de una marca.',
  ],
  introduction: 'Vídeo y contenido para marcas, de la primera idea a la publicación.',
  portraitNote: 'Monograma provisional. Retrato profesional pendiente.',
};

export const showreel = {
  full: 'videos/showreel.mp4?v=2',
  poster: 'videos/showreel-poster.webp?v=2',
};

export const contact = {
  email: '',
  whatsapp: '',
  whatsappMessage: 'Hola, Antonio. Me gustaría hablar contigo sobre un proyecto audiovisual.',
  profiles: [
    { label: 'Instagram', url: '' },
    { label: 'LinkedIn', url: '' },
  ],
  privacyUrl: '',
  legalUrl: '',
};

export const navigation = [
  ['Proyectos', 'proyectos'], ['Sobre mí', 'sobre-mi'], ['Servicios', 'servicios'],
  ['Trayectoria', 'curriculum'], ['Contacto', 'contacto'],
] as const;

export const serviceGroups = [
  {
    id: 'idea', title: 'Idea', summary: 'Antes de grabar, tenemos claro qué contar y a quién.',
    services: [
      { title: 'Dirección creativa y guion', description: 'Doy forma a tus ideas y las convierto en un concepto y un guion que suenen a tu marca. Cada pieza parte de lo que quieres comunicar y de a quién quieres llegar.' },
      { title: 'Estrategia de contenido', description: 'Traduzco tus objetivos en una línea editorial y un calendario que ayudan a decidir qué publicar, con qué enfoque y para quién.' },
    ],
  },
  {
    id: 'production', title: 'Rodaje y edición', summary: 'Imagen, sonido y montaje cuidados para cada formato.',
    services: [
      { title: 'Producción audiovisual', description: 'Planifico y grabo piezas para presentar tu negocio, mostrar un producto o explicar un servicio con imágenes que ayuden a entender su valor.' },
      { title: 'Edición y postproducción', description: 'Construyo el ritmo del vídeo en montaje, cuido el color y el sonido y preparo las versiones para cada formato y plataforma.' },
    ],
  },
  {
    id: 'social', title: 'Redes sociales', summary: 'Contenido que se publica con continuidad y coherencia.',
    services: [
      { title: 'Reels, TikToks y promocionales', description: 'Diseño y produzco Reels, TikToks y vídeos promocionales adaptados a cómo se descubre y se consume contenido en cada red.' },
      { title: 'Gestión de redes sociales', description: 'Organizo, creo y publico el contenido para que tu presencia digital mantenga un tono coherente con la identidad del negocio.' },
    ],
  },
] as const;

export const processStages = [
  { title: 'Conocer el negocio', text: 'Escucho cómo trabajas, qué te hace diferente y qué necesita saber tu público sobre ti.' },
  { title: 'Definir los objetivos', text: 'Acordamos qué queremos comunicar, a quién y qué papel tendrá cada pieza.' },
  { title: 'Desarrollar las ideas', text: 'Propongo conceptos creativos y una estrategia ajustada al propósito del proyecto.' },
  { title: 'Escribir y planificar', text: 'Preparo los guiones y organizo los planos, los recursos y las necesidades de rodaje.' },
  { title: 'Grabar el contenido', text: 'Trabajo la imagen, la luz y el sonido para dar forma al concepto durante el rodaje.' },
  { title: 'Editar y dar acabado', text: 'Monto las piezas, trato el color y el sonido y adapto las entregas a sus canales.' },
  { title: 'Publicar y gestionar', text: 'Cuando el proyecto lo incluye, organizo la publicación y preparo el contenido para cada red.' },
  { title: 'Analizar los resultados', text: 'Si el alcance lo contempla, revisamos los datos disponibles y qué podemos aprender para próximas piezas.' },
];

export const processGroups = [
  { title: 'Escucho', summary: 'Conozco tu negocio y acordamos objetivos.', stages: [0, 1] },
  { title: 'Planifico', summary: 'Concepto, guion y plan de rodaje.', stages: [2, 3] },
  { title: 'Grabo y monto', summary: 'Rodaje, edición, color y sonido.', stages: [4, 5] },
  { title: 'Publico', summary: 'Entrego o publico, y revisamos resultados.', stages: [6, 7] },
] as const;

export const categories = ['Producción audiovisual', 'Contenido para redes sociales', 'Publicidad', 'Gastronomía', 'Comercio y negocios locales', 'Contenido de marca', 'Reels y TikTok'] as const;
export type Category = typeof categories[number];

export type Publication = {
  platform: 'instagram' | 'tiktok' | 'youtube' | 'vimeo' | 'local';
  url: string;
  officialEmbedUrl?: string;
  account?: string;
  cover?: string;
  description?: string;
  date?: string;
  kind?: string;
  metrics?: Metric[];
  unavailable?: boolean;
};

export type Metric = { label: string; value: string };
export type ProjectClip = { title: string; file: string; poster?: string; format?: 'horizontal' | 'vertical' };
export type Project = {
  id: string;
  title: string;
  categories: Category[];
  cover: string;
  alt: string;
  format: 'horizontal' | 'vertical';
  featured?: boolean;
  demo?: boolean;
  publicationExampleCover?: string;
  client?: string;
  clientUrl?: string;
  clientLogo?: string;
  sector?: string;
  date?: string;
  description?: string;
  need?: string;
  objectives?: string;
  proposal?: string;
  workflow?: string;
  services?: string[];
  photos?: { src: string; alt: string }[];
  video?: string;
  clips?: ProjectClip[];
  publications?: Publication[];
  metrics?: Metric[];
  testimonial?: { quote: string; attribution: string };
};

const recreoInstagram = 'https://www.instagram.com/bar_recreo_cordoba/';
const recreoPaths = [
  'p/DgcssHOCNpY/',
  'reel/DgXifZ9IDnE/',
  'p/DgPySbGiDac/',
  'p/DgAOxM3CL6v/',
  'p/DeUJIlmiKwK/',
  'reel/DeeZcmOoYTi/',
  'p/DemLg3eiJE3/',
  'reel/DewfMggIQaK/',
  'p/De1jQ9JCAJM/',
  'reel/De__9i2o7f8/',
  'p/DfHwN8QCJln/',
  'reel/DfSB2-jIYSW/',
  'p/DfZssg4iBEV/',
  'reel/DfkGpJroWNQ/',
  'p/DfpN56hCN3y/',
  'reel/Df4q8F3IaTE/',
];

const limoneInstagram = 'https://www.instagram.com/limoneesaleesp/';
const limonePaths = [
  'reel/Dgkw4fKog4S/',
  'p/DgfRddcCJpu/',
  'reel/DgXjgPvoqIh/',
  'reel/DgSoNEboYa0/',
  'p/DgNQ894kSdQ/',
  'reel/DgIG_NGIjrc/',
  'reel/Df7OCDoIE-p/',
  'p/Df2FJJJkeyV/',
  'reel/DfruOFExhyr/',
  'reel/DfkESI6oMe-/',
  'p/Daut3s1jDgm/',
];

function instagramPublications(profile: string, account: string, paths: string[]): Publication[] {
  return paths.map((path, index) => ({
    platform: 'instagram',
    account,
    url: profile + path,
    kind: `${path.startsWith('reel/') ? 'Reel' : 'Publicación'} ${index + 1}`,
  }));
}

export const projects: Project[] = [
  {
    id: 'reel', title: 'Formato vertical', sector: 'Reel para redes', categories: ['Contenido para redes sociales', 'Reels y TikTok'],
    cover: 'media/projects/reel.svg', alt: 'Mockup de teléfono con una composición de círculos y tipografía', format: 'vertical', demo: true,
    description: 'Estudio de ritmo y jerarquía tipográfica para una pieza vertical.',
  },
  {
    id: 'bar-recreo', title: 'Bar Recreo Córdoba', sector: 'Hostelería',
    client: 'Bar Recreo Córdoba', clientUrl: recreoInstagram,
    categories: ['Contenido para redes sociales', 'Gastronomía', 'Reels y TikTok'],
    cover: 'media/projects/bar-recreo.svg', alt: '', format: 'horizontal', featured: true,
    description: 'Contenido realizado por Antonio para las redes sociales de Bar Recreo Córdoba, publicado en Instagram, Facebook y TikTok.',
    publications: instagramPublications(recreoInstagram, '@bar_recreo_cordoba', recreoPaths),
  },
  {
    id: 'limone-e-sale', title: 'Limone e Sale', sector: 'Redes sociales',
    client: 'Limone e Sale', clientUrl: limoneInstagram,
    categories: ['Contenido para redes sociales', 'Reels y TikTok'],
    cover: 'media/projects/limone-e-sale.svg', alt: '', format: 'horizontal',
    description: 'Publicaciones y vídeos realizados por Antonio para Limone e Sale y difundidos en Instagram, Facebook y TikTok.',
    publications: instagramPublications(limoneInstagram, '@limoneesaleesp', limonePaths),
  },
  {
    id: 'campana', title: 'Sistema visual', sector: 'Publicidad', categories: ['Publicidad', 'Gastronomía'],
    cover: 'media/projects/campana.svg', alt: 'Composición gráfica de campaña con círculos superpuestos', format: 'horizontal', demo: true,
    publicationExampleCover: 'media/projects/campana-publicacion.svg',
    description: 'Estudio de títulos y transiciones para adaptar un concepto de campaña a varias piezas.',
  },
  {
    id: 'marca', title: 'Títulos en movimiento', sector: 'Contenido de marca', categories: ['Contenido de marca', 'Comercio y negocios locales'],
    cover: 'media/projects/marca.svg', alt: 'Título sobre una trama de bandas diagonales', format: 'horizontal', demo: true,
    publicationExampleCover: 'media/projects/marca-publicacion.svg',
    description: 'Exploración de contraste, repetición y color para una secuencia de marca.',
  },
  {
    id: 'produccion', title: 'Encuadre', sector: 'Producción audiovisual', categories: ['Producción audiovisual'],
    cover: 'media/projects/produccion.svg', alt: 'Encuadre gráfico con marcas de enfoque y una estrella central', format: 'horizontal', demo: true,
    publicationExampleCover: 'media/projects/produccion-publicacion.svg',
    description: 'Composición experimental sobre encuadre y cambios de escala.',
  },
];

export type PortfolioDocument = { title: string; file: string; format: 'pdf' | 'image'; demo?: boolean };
export type Experience = { id: string; title: string; organization: string; period: string; description: string; documents?: PortfolioDocument[] };
export const resume = {
  document: { title: 'Currículum de demostración', file: 'media/curriculum/cv-demo.pdf', format: 'pdf', demo: true } satisfies PortfolioDocument,
  experiences: [
    { id: 'latest', title: 'Puesto por confirmar', organization: 'Empresa por confirmar', period: '2023–2025 · Fechas provisionales', description: 'Espacio para las responsabilidades, los proyectos y las aportaciones del último puesto.', documents: [{ title: 'Carta de recomendación', file: 'media/letters/carta-demo.pdf', format: 'pdf', demo: true }] },
    { id: 'previous', title: 'Experiencia anterior', organization: 'Empresa por confirmar', period: '2021–2023 · Fechas provisionales', description: 'Espacio para las funciones y proyectos de una experiencia anterior.' },
  ] satisfies Experience[],
  sections: [
    { title: 'Formación académica', entries: ['Titulaciones e instituciones pendientes de incorporar.'] },
    { title: 'Cursos y certificaciones', entries: ['Cursos y certificaciones pendientes de incorporar.'] },
    { title: 'Competencias profesionales', entries: ['Dirección creativa', 'Guionización', 'Producción audiovisual', 'Edición', 'Planificación de contenidos'] },
    { title: 'Herramientas', entries: ['Herramientas pendientes de confirmar.'] },
    { title: 'Idiomas', entries: ['Idiomas y niveles pendientes de confirmar.'] },
    { title: 'Otros méritos', entries: ['Información pendiente de incorporar.'] },
  ],
};

export const faq = [
  ['¿Te desplazas a otras ciudades?', 'Cuéntame dónde sería el rodaje. Podemos valorar el desplazamiento y la logística al preparar tu propuesta.'],
  ['¿Qué tipo de contenido puedes crear para mi negocio?', 'Vídeos de marca, piezas promocionales, contenido de producto y vídeos verticales para redes. El formato se decide en función del mensaje y del público al que quieres llegar.'],
  ['¿Puedes encargarte de todo el proceso creativo?', 'Sí. Puedo acompañarte desde las primeras ideas y el guion hasta el rodaje, la edición y la publicación, según lo que necesites.'],
  ['¿Trabajas con negocios pequeños?', 'Sí. La propuesta se puede adaptar a la escala del negocio y a los canales donde tenga sentido comunicar.'],
  ['¿Puedes crear contenido para Instagram y TikTok?', 'Sí. Puedo preparar vídeos verticales y adaptar su duración, encuadre y ritmo a cada plataforma.'],
  ['¿Cómo puedo solicitar un presupuesto?', 'Prepara tu consulta con tus datos de contacto. Si ya tienes una idea para tu proyecto, puedes añadir una nota breve.'],
  ['¿Es posible contratar servicios de forma recurrente?', 'Podemos plantear un calendario y un alcance recurrentes si necesitas mantener una línea de contenido a lo largo del tiempo.'],
];
