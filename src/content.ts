export const identity = {
  initials: 'ABB',
  name: 'Antonio David Barranco Bueno',
  givenNames: 'Antonio David',
  familyNames: 'Barranco Bueno',
  role: 'Filmmaker & Creative Content Producer',
  headline: 'Tu negocio tiene',
  headlineEmphasis: 'una historia.',
  tagline: 'Hagamos que la gente la vea.',
  introduction: 'Vídeo y contenido para marcas, de la primera idea a la publicación.',
  bio: [
    'Trabajo con negocios y marcas para transformar sus ideas en historias que se entiendan y se recuerden. Desarrollo el concepto, escribo el guion y acompaño cada pieza hasta el rodaje, la edición y la publicación.',
    'Me interesa lo que hace reconocible a cada negocio. Escuchar antes de grabar me ayuda a encontrar los detalles que mejor cuentan quién está detrás de una marca.',
    'Me desplazo para rodajes según las necesidades del proyecto.',
  ],
};

export const showreel = {
  full: 'videos/showreel.mp4?v=2',
  poster: 'videos/showreel-poster.webp?v=2',
};

export const contact = {
  email: '',
  whatsapp: '+34 633830191',
  whatsappMessage: 'Hola, Antonio. Me gustaría hablar contigo sobre un proyecto audiovisual.',
  profiles: [
    { label: 'Instagram', url: '' },
    { label: 'LinkedIn', url: '' },
  ],
  privacyUrl: '',
  legalUrl: '',
};

export const navigation = [
  ['Proyectos', 'proyectos'], ['Sobre mí', 'sobre-mi'], ['CV', 'curriculum'], ['Servicios', 'servicios'],
  ['Contacto', 'contacto'],
] as const;

export const serviceGroups = [
  { id: 'idea', title: 'Dirección creativa', description: 'Convierto tus ideas en un concepto y un guion que suenan a tu marca.' },
  { id: 'production', title: 'Rodaje y edición', description: 'Grabo y monto tus vídeos cuidando ritmo, color y sonido.' },
  { id: 'social', title: 'Redes sociales', description: 'Reels y vídeos promocionales, con calendario y publicación.' },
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
  cover?: string;
  coverIncludesTitle?: boolean;
  alt?: string;
  format: 'horizontal' | 'vertical';
  featured?: boolean;
  demo?: boolean;
  client?: string;
  clientUrl?: string;
  clientLogo?: string;
  sector?: string;
  location?: string;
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
  'reel/DgsXZwPIS7G/',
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
  'reel/DgsWAtOIIEf/',
];

const tejaRojaInstagram = 'https://www.instagram.com/tejaroja.jaen/';
const tejaRojaPaths = [
  'reel/DgSGi1XvOHT/',
  'reel/Df9eUXkFAGJ/',
  'reel/DfcB6xwiTDW/',
  'reel/DfHe9Lwgdtr/',
  'reel/DdJvXfqDTKd/',
];

const capillaInstagram = 'https://www.instagram.com/capilla21.jaen/';
const capillaPaths = [
  'reel/DDcXbkYNCa2/',
  'reel/DECg2Khvqoo/',
  'reel/DFsI4LVCEfT/',
  'reel/DHYAmoKvV0p/',
  'reel/Dfwn-LAjTyL/',
  'reel/DfKbhi4CJ0U/',
  'reel/DeoXYURDllV/',
  'reel/Ddb0T-yjxvm/',
];

const tamesisInstagram = 'https://www.instagram.com/restaurantetamesis/';
const tamesisPaths = [
  'reel/Dge3WbKnBDy/',
  'reel/DgH9TxgHOM0/',
  'reel/DfZVOyOGas2/',
  'p/DeuJTsfFmEe/',
  'reel/DfCYj2GktVr/',
  'reel/Dd8pV_riWeP/',
  'reel/DdGkIhVFI85/',
];

const juliettaInstagram = 'https://www.instagram.com/cafegiulietta/';
const juliettaPaths = [
  'reel/DgkIPMTtgXq/',
  'reel/Dgfayg5phBL/',
  'reel/DeZpI9EsCTN/',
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
    id: 'bar-recreo', title: 'Bar Recreo Córdoba', sector: 'Hostelería', location: 'Córdoba',
    client: 'Bar Recreo', clientUrl: recreoInstagram,
    categories: ['Contenido para redes sociales', 'Gastronomía', 'Reels y TikTok'],
    cover: 'media/projects/bar-recreo.svg', coverIncludesTitle: true, alt: '', format: 'horizontal',
    description: 'Contenido realizado por Antonio para las redes sociales del restaurante Bar Recreo Córdoba, publicado en Instagram, Facebook y TikTok.',
    publications: instagramPublications(recreoInstagram, '@bar_recreo_cordoba', recreoPaths),
  },
  {
    id: 'limone-e-sale', title: 'Limone e Sale', sector: 'Hostelería',
    client: 'Limone e Sale', clientUrl: limoneInstagram,
    categories: ['Contenido para redes sociales', 'Reels y TikTok'],
    cover: 'media/projects/limone-e-sale.svg', coverIncludesTitle: true, alt: '', format: 'horizontal',
    description: 'Publicaciones y vídeos realizados por Antonio para la pizzería Limone e Sale y difundidos en Instagram, Facebook y TikTok.',
    publications: instagramPublications(limoneInstagram, '@limoneesaleesp', limonePaths),
  },
  {
    id: 'teja-roja', title: 'Teja Roja', sector: 'Hostelería', location: 'Jaén',
    client: 'Teja Roja', clientUrl: tejaRojaInstagram,
    categories: ['Contenido para redes sociales'], format: 'horizontal',
    description: 'Restaurante del Bulevar de Jaén, en el Paseo de España.',
    publications: instagramPublications(tejaRojaInstagram, '@tejaroja.jaen', tejaRojaPaths),
  },
  {
    id: 'real-jaen', title: 'Real Jaén', sector: 'Deporte', location: 'Jaén',
    client: 'Real Jaén C.F.', clientUrl: 'https://www.instagram.com/realjaencf/',
    categories: ['Contenido para redes sociales'], format: 'horizontal',
    description: 'Club de fútbol de la ciudad de Jaén.',
    publications: instagramPublications('https://www.instagram.com/mihuelladigital.es/', '@mihuelladigital.es', ['reel/DgpQhdAgahi/']),
  },
  {
    id: 'capilla-21', title: 'Capilla 21', sector: 'Hostelería', location: 'Jaén',
    client: 'Capilla 21', clientUrl: capillaInstagram,
    categories: ['Contenido para redes sociales'], format: 'horizontal',
    description: 'Gastroclub que combina restauración y copas.',
    publications: instagramPublications(capillaInstagram, '@capilla21.jaen', capillaPaths),
  },
  {
    id: 'tamesis', title: 'Támesis', sector: 'Hostelería', location: 'Jaén',
    client: 'Támesis', clientUrl: tamesisInstagram,
    categories: ['Contenido para redes sociales'], format: 'horizontal',
    description: 'Restaurante de cocina creativa y de autor.',
    publications: instagramPublications(tamesisInstagram, '@restaurantetamesis', tamesisPaths),
  },
  {
    id: 'la-cafetera', title: 'La Cafetera', sector: 'Hostelería', location: 'Jaén',
    client: 'La Cafetera',
    categories: ['Contenido para redes sociales'], format: 'horizontal',
    description: 'Cafetería especializada en desayunos en la avenida Eduardo García Maroto.',
  },
  {
    id: 'julietta', title: 'Julietta', sector: 'Hostelería', location: 'Jaén',
    client: 'Giulietta House Coffee', clientUrl: juliettaInstagram,
    categories: ['Contenido para redes sociales'], format: 'horizontal',
    description: 'Cafetería del centro comercial Jaén Plaza con cafés, tartas caseras, gofres, creps y muffins.',
    publications: instagramPublications(juliettaInstagram, '@cafegiulietta', juliettaPaths),
  },
  {
    id: 'clinica-dental-gonzalez-orta', title: 'Clínica Dental González Orta', sector: 'Salud', location: 'Jaén',
    client: 'Clínica Dental González Orta',
    categories: ['Contenido para redes sociales'], format: 'horizontal',
    description: 'Clínica especializada en salud bucodental, estética dental, ortodoncia e implantología.',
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
