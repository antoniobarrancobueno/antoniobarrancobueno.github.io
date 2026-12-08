export const identity = {
  initials: 'ADB',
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
  introduction: 'Producción audiovisual y contenido para marcas que quieren conectar con su público. Desde la primera idea hasta la publicación final.',
  portrait: 'media/personal/rodaje.webp',
  portraitNote: 'Imagen editorial de muestra. Retrato profesional pendiente.',
  showreel: { poster: 'media/showreel/hero.webp', compactPoster: 'media/showreel/hero-800.webp', video: 'media/showreel/secuencia.mp4' },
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
  ['Inicio', 'inicio'], ['Servicios', 'servicios'], ['Proyectos', 'proyectos'],
  ['Sobre mí', 'sobre-mi'], ['Currículum', 'curriculum'], ['Contacto', 'contacto'],
] as const;

export const services = [
  { title: 'Dirección creativa y guionización', description: 'Doy forma a tus ideas y las convierto en un concepto y un guion que suenen a tu marca. Cada pieza parte de lo que quieres comunicar y de a quién quieres llegar.' },
  { title: 'Producción audiovisual', description: 'Planifico y grabo piezas para presentar tu negocio, mostrar un producto o explicar un servicio con imágenes que ayuden a entender su valor.' },
  { title: 'Edición y postproducción', description: 'Construyo el ritmo del vídeo en montaje, cuido el color y el sonido y preparo las versiones para cada formato y plataforma.' },
  { title: 'Creación de contenido para redes sociales', description: 'Diseño y produzco Reels, TikToks y vídeos promocionales adaptados a cómo se descubre y se consume contenido en cada red.' },
  { title: 'Estrategia de contenido', description: 'Traduzco tus objetivos en una línea editorial y un calendario que ayudan a decidir qué publicar, con qué enfoque y para quién.' },
  { title: 'Gestión de redes sociales', description: 'Organizo, creo y publico el contenido para que tu presencia digital mantenga un tono coherente con la identidad del negocio.' },
];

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
export type Project = {
  id: string;
  title: string;
  categories: Category[];
  cover: string;
  alt: string;
  format: 'horizontal' | 'vertical';
  demo?: boolean;
  client?: string;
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
  publications?: Publication[];
  metrics?: Metric[];
  testimonial?: { quote: string; attribution: string };
};

export const projects: Project[] = [
  {
    id: 'origen', title: 'El sabor del origen', categories: ['Producción audiovisual', 'Gastronomía', 'Publicidad'],
    cover: 'media/projects/origen.webp', alt: 'Aceite de oliva servido en un cuenco de cerámica', format: 'horizontal', demo: true,
    sector: 'Gastronomía', description: 'Un ejercicio visual sobre la forma de mostrar un producto a través de su luz, su textura y sus gestos cotidianos.',
    objectives: 'Explorar una presentación sensorial de producto para una pieza de marca.',
    proposal: 'Planos cercanos, una paleta ámbar y un montaje pausado que deja espacio para observar.', video: 'media/videos/origen.mp4',
    services: ['Dirección creativa', 'Montaje'],
  },
  {
    id: 'cotidiano', title: 'Rituales cotidianos', categories: ['Contenido para redes sociales', 'Comercio y negocios locales', 'Reels y TikTok'],
    cover: 'media/projects/cotidiano.webp', alt: 'Manos trabajando en la barra de una cafetería iluminada por el sol', format: 'vertical', demo: true,
    sector: 'Comercio local', description: 'Una pieza vertical de muestra inspirada en los pequeños gestos que dan personalidad a una cafetería.',
    proposal: 'Contar un momento reconocible mediante detalles cercanos y un encuadre pensado para móvil.',
    video: 'media/reels/cotidiano.mp4', services: ['Concepto creativo', 'Edición vertical'],
  },
  {
    id: 'materia', title: 'Materia y luz', categories: ['Publicidad', 'Contenido de marca'],
    cover: 'media/projects/materia.webp', alt: 'Frasco de vidrio ámbar entre luz y sombra sobre un pedestal', format: 'horizontal', demo: true,
    sector: 'Producto', description: 'Una exploración de luz y encuadre para comunicar el carácter de un objeto en pocos segundos.',
    video: 'media/videos/materia.mp4', services: ['Dirección creativa', 'Postproducción'],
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
  ['¿Qué tipo de contenido puedes crear para mi negocio?', 'Vídeos de marca, piezas promocionales, contenido de producto y vídeos verticales para redes. El formato se decide en función del mensaje y del público al que quieres llegar.'],
  ['¿Puedes encargarte de todo el proceso creativo?', 'Sí. Puedo acompañarte desde las primeras ideas y el guion hasta el rodaje, la edición y la publicación, según lo que necesites.'],
  ['¿Trabajas con negocios pequeños?', 'Sí. La propuesta se puede adaptar a la escala del negocio y a los canales donde tenga sentido comunicar.'],
  ['¿Puedes crear contenido para Instagram y TikTok?', 'Sí. Puedo preparar vídeos verticales y adaptar su duración, encuadre y ritmo a cada plataforma.'],
  ['¿Cómo puedo solicitar un presupuesto?', 'Cuéntame qué necesita tu negocio en el formulario de contacto. Si ya tienes un objetivo o un formato en mente, inclúyelo para que pueda entender el alcance.'],
  ['¿Es posible contratar servicios de forma recurrente?', 'Podemos plantear un calendario y un alcance recurrentes si necesitas mantener una línea de contenido a lo largo del tiempo.'],
];
