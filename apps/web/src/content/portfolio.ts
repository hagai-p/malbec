export type Company = {
  slug: string;
  name: string;
  country: "Israel" | "Argentina";
  sector: string;
  logo: string;
  logoWide?: boolean;
  oneLiner: string;
  description: string;
  bridge?: string;
  group: "il-ar-talent" | "ar-founders" | "il-for-latam";
  url: string;
  /** Spanish site (Argentine Spanish). Sector and country are translated in content/es.ts. */
  es?: { oneLiner: string; description: string; bridge?: string };
};

/** Public portfolio. Funding amounts are deliberately absent: they live in the LP content only. */
export const companies: Company[] = [
  {
    slug: "replace",
    group: "il-ar-talent",
    name: "REplace",
    country: "Israel",
    sector: "Energy & Climate",
    logo: "/portfolio/replace.png",
    logoWide: true,
    oneLiner: "AI-powered site selection for renewable energy and data centers.",
    description:
      "A GIS platform that helps renewable energy and data center developers identify optimal project sites in seconds, tackling the poor site selection behind most failed projects. Backed by Gravity Climate, Techstars and Malbec Ventures.",
    bridge: "An Israeli company powered by Argentine talent.",
    url: "https://www.renewableenergyplace.com",
    es: {
      oneLiner: "Selección de sitios con IA para energías renovables y centros de datos.",
      description:
        "Una plataforma GIS que ayuda a desarrolladores de energías renovables y de centros de datos a identificar en segundos los mejores sitios para sus proyectos, atacando la mala elección de sitios que está detrás de la mayoría de los proyectos fallidos. Respaldada por Gravity Climate, Techstars y Malbec Ventures.",
      bridge: "Una compañía israelí impulsada por talento argentino.",
    },
  },
  {
    slug: "nandi",
    group: "il-ar-talent",
    name: "Nandi",
    country: "Israel",
    sector: "Agri-Tech",
    logo: "/portfolio/nandi.jpg",
    oneLiner: "Data-driven herd management for livestock farmers.",
    description:
      "A SaaS platform that gives farmers real-time animal monitoring, AI-powered alerts and actionable insights to improve birth rates, reduce costs and optimize herd performance.",
    bridge: "An Israeli solution to an Argentine problem.",
    url: "https://www.nandi.ag",
    es: {
      oneLiner: "Gestión de rodeos basada en datos para productores ganaderos.",
      description:
        "Una plataforma SaaS que les da a los productores monitoreo animal en tiempo real, alertas con IA e información accionable para mejorar los índices de preñez, reducir costos y optimizar el rendimiento del rodeo.",
      bridge: "Una solución israelí para un problema argentino.",
    },
  },
  {
    slug: "dtect-vision",
    group: "il-for-latam",
    name: "Dtect Vision",
    country: "Israel",
    sector: "Cybersecurity",
    logo: "/portfolio/dtect.png",
    oneLiner: "Deepfake detection through motion-based biometrics.",
    description:
      "Patented motion-based biometric analysis that protects financial institutions and media from AI-generated fraud, misinformation and identity manipulation. Selected for Google's AI First Accelerator. Malbec Ventures led its bridge round to support early commercial agreements.",
    url: "https://www.dtectvision.ai",
    es: {
      oneLiner: "Detección de deepfakes mediante biometría basada en el movimiento.",
      description:
        "Análisis biométrico patentado, basado en el movimiento, que protege a instituciones financieras y medios del fraude generado con IA, la desinformación y la suplantación de identidad. Seleccionada para el AI First Accelerator de Google. Malbec Ventures lideró su ronda puente para apoyar sus primeros acuerdos comerciales.",
    },
  },
  {
    slug: "motivia",
    group: "ar-founders",
    name: "Motivia",
    country: "Argentina",
    sector: "Digital Health",
    logo: "/portfolio/motivia.jpeg",
    oneLiner: "Care management for people living with chronic disease.",
    description:
      "An AI-driven app for patients with diabetes, heart failure, COPD and other chronic conditions, combining personalized education, gamified tools and treatment monitoring. Clinical trials showed an 87% reduction in hospital readmissions. Seed round led by Alaya Capital and Sancor Seguros Ventures.",
    url: "https://www.motivia.co",
    es: {
      oneLiner: "Gestión del cuidado para personas con enfermedades crónicas.",
      description:
        "Una app basada en IA para pacientes con diabetes, insuficiencia cardíaca, EPOC y otras enfermedades crónicas, que combina educación personalizada, herramientas gamificadas y seguimiento del tratamiento. Los ensayos clínicos mostraron una reducción del 87% en las reinternaciones. Ronda seed liderada por Alaya Capital y Sancor Seguros Ventures.",
    },
  },
  {
    slug: "watchit",
    group: "il-for-latam",
    name: "WATCHIT",
    country: "Israel",
    sector: "AI",
    logo: "/portfolio/watchit.png",
    logoWide: true,
    oneLiner: "Collision and grounding prevention for recreational boats.",
    description:
      "Marine AI combined with 4D imaging radar brings automotive-grade driver assistance to the water, delivering timely, prioritized alerts to existing onboard displays. Trusted by leading boat builders including Ferretti Group and Azimut.",
    url: "https://watchit.ai/",
    es: {
      oneLiner: "Prevención de colisiones y varaduras para embarcaciones recreativas.",
      description:
        "IA marina combinada con radar de imágenes 4D que lleva al agua la asistencia a la conducción de nivel automotriz, con alertas oportunas y priorizadas en las pantallas que ya están a bordo. Elegida por astilleros líderes como Ferretti Group y Azimut.",
    },
  },
  {
    slug: "bloomx",
    group: "il-for-latam",
    name: "BloomX",
    country: "Israel",
    sector: "Agri-Tech",
    logo: "/portfolio/bloomx.svg",
    logoWide: true,
    oneLiner: "Robotic, AI-driven pollination for blueberries and avocados.",
    description:
      "Controlled pollination that reduces growers' dependence on increasingly unpredictable natural pollinators. Growers using its systems report average yield increases of around 20%. Series A led by the Elah Fund to expand in Latin America and enter the United States.",
    bridge: "Israeli technology scaling across Latin American orchards.",
    url: "https://bloomx.ag/",
    es: {
      oneLiner: "Polinización robótica con IA para arándanos y paltas.",
      description:
        "Polinización controlada que reduce la dependencia de los productores de polinizadores naturales cada vez más impredecibles. Quienes usan sus sistemas reportan aumentos de rendimiento de alrededor del 20% en promedio. Serie A liderada por el Elah Fund para expandirse en América Latina y entrar en Estados Unidos.",
      bridge: "Tecnología israelí que escala en las plantaciones de América Latina.",
    },
  },
  {
    slug: "zula",
    group: "ar-founders",
    name: "ZULA Cybersecurity",
    country: "Argentina",
    sector: "Cybersecurity",
    logo: "/portfolio/zula.png",
    oneLiner: "Reducing human risk in cybersecurity.",
    description:
      "A platform that helps companies and governments train, measure and reduce employee risk through realistic cyberattack simulations and security awareness programs.",
    url: "https://zula.lat/",
    es: {
      oneLiner: "Reducir el riesgo humano en ciberseguridad.",
      description:
        "Una plataforma que ayuda a empresas y gobiernos a capacitar, medir y reducir el riesgo de sus empleados mediante simulaciones realistas de ciberataques y programas de concientización en seguridad.",
    },
  },
];

export const coInvestors = [
  "Tech Angels", "10D", "Gravity Climate", "Alaya Capital", "TAU Ventures", "Techstars",
  "Sancor Seguros Ventures", "BAMCAP VC", "Streem VC", "Crescendo", "Don't Quit Ventures",
];

export const collaborators = [
  "Google for Startups",
  "IDB – Inter-American Development Bank",
  "Israel–Latin America Chamber of Commerce",
  "ARCAP – Argentine Association of Private Equity, Venture and Seed Capital",
  "INTA – National Institute of Agricultural Technology",
  "AMIT – Unit 81 Association",
  "Dolphin – S7 Submariners Association",
  "Migdalor – Naval Academy Association",
  "7Founders – S7 Entrepreneurs Community",
  "Latil.io",
  "IBI Capital",
  "Alto",
];

export const bridgeGroups = [
  { key: "il-ar-talent", title: "Israeli startups, powered by Argentine talent", titleEs: "Startups israelíes, impulsadas por talento argentino" },
  { key: "ar-founders", title: "Argentine startups, top-tier founders", titleEs: "Startups argentinas, fundadores de primer nivel" },
  { key: "il-for-latam", title: "Israeli deep tech, for Latin American customers", titleEs: "Deep tech israelí, para clientes de América Latina" },
] as const;
