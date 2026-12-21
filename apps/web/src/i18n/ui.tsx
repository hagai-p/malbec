import type { Locale } from "./config";

/**
 * Interface text for the public site (buttons, headings, labels) in both languages.
 * Spanish is Argentine (voseo). Longer copy about the firm, the portfolio and the team lives in
 * content/site.ts, content/portfolio.ts and content/team.ts, next to the English.
 * Strings may contain *one* pair of asterisks: the part inside is set in italics.
 */
const en = {
  skip: "Skip to content",
  nav: { home: "Home", portfolio: "Portfolio", team: "Team", contact: "Contact" },
  menu: "Menu",
  close: "Close",
  homeLabel: "Malbec Ventures — home",
  language: { label: "Language", switchTo: "Ver el sitio en español", short: "ES" },
  cities: "Tel Aviv — Buenos Aires",
  footer: {
    explore: "Explore",
    contact: "Contact",
    privacy: "Privacy",
    terms: "Terms",
    cookies: "Cookie settings",
    disclaimer:
      "This website is for general information only. Nothing on it is an offer to sell, or a solicitation of an offer to buy, any security or interest in any fund. Any such offer is made only to qualified investors through confidential offering documents.",
  },
  consent: {
    title: "Cookies on this site",
    body: "With your permission we use PostHog analytics cookies to understand how visitors use the site, such as which pages are read and which links are clicked. Nothing is set unless you accept, and you can change your mind at any time under Cookie settings at the bottom of each page.",
    more: "Privacy notice",
    accept: "Accept",
    decline: "Decline",
  },
  home: {
    heroAlt:
      "A field at sunset: Malbec vines heavy with grapes on the left below the Buenos Aires skyline, orange trees on the right below the Tel Aviv shoreline, and the sun setting over the water that joins the two cities",
    grape: "Buenos Aires · the grape",
    orange: "Tel Aviv · the orange",
    viewPortfolio: "View the portfolio",
    getInTouch: "Get in touch",
    whoWeAre: "Who we are",
    portfolioEyebrow: "Portfolio",
    portfolioTitle: "Founders we are proud to stand behind.",
    moreInOven: "More in the oven",
    bridgeEyebrow: "The bridge",
    bridgeTitle: "World-class talent on both sides, *and a hundredfold gap in financing.*",
    teamEyebrow: "Team",
    teamTitle: "Operators, investors, a banker and a surgeon.",
    meetTeam: "Meet the team",
    coInvestors: "Co-investors",
    collaborators: "Collaborators",
    ctaTitle: "Building between Israel and Latin America? *Pull up a chair.*",
  },
  portfolio: {
    eyebrow: "Portfolio",
    title: "Seven companies, *one bridge.*",
    lede: "Three flavours of the same idea. Every company here increases high-tech exports for both countries.",
    filterLabel: "Filter companies",
    all: "All",
    readMore: "Read more →",
    moreTitle: "More in the oven.",
    moreText: "Several more companies are on their way. We'll introduce them when the time is right.",
    back: "← Portfolio",
    country: "Country",
    sector: "Sector",
    visit: "Visit website ↗",
    logo: (name: string) => `${name} logo`,
  },
  team: {
    eyebrow: "Team",
    title: "People who have built, bought, sold and operated on both continents.",
    lede: "A small partnership and a hands-on circle of advisors, on the ground in Tel Aviv, Buenos Aires and Miami.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk.",
    lede: "Founders, co-investors, partners: we'd like to hear from you.",
    email: "Email",
    phone: "Phone",
    where: "Where",
    whereValue: ["Tel Aviv, Israel", "Buenos Aires, Argentina"],
    follow: "Follow",
    boxEyebrow: "Write to us",
    boxTitle: "The best conversations *start with a short note.*",
    boxText: "Tell us who you are and what you have in mind. We read every message ourselves and reply personally.",
    button: "Email us",
    subject: "Hello Malbec Ventures",
  },
  legal: {
    eyebrow: "Legal",
    draft: "Draft for review by counsel. Not final.",
    courtesy: "",
  },
  meta: {
    homeTitle: "Malbec Ventures — Israel–LATAM early-stage venture capital",
    homeDescription:
      "Malbec Ventures is the first and only Israel–LATAM cross-border VC. We back exceptional early-stage founders in Tel Aviv and Buenos Aires and help them scale globally.",
    portfolio: ["Portfolio", "The early-stage companies Malbec Ventures backs across Israel and Argentina."],
    team: ["Team", "The partners and advisors behind Malbec Ventures."],
    contact: ["Contact", "Get in touch with Malbec Ventures in Tel Aviv and Buenos Aires."],
  },
};

export type Ui = typeof en;

const es: Ui = {
  skip: "Ir al contenido",
  nav: { home: "Inicio", portfolio: "Portfolio", team: "Equipo", contact: "Contacto" },
  menu: "Menú",
  close: "Cerrar",
  homeLabel: "Malbec Ventures — inicio",
  language: { label: "Idioma", switchTo: "View the site in English", short: "EN" },
  cities: "Tel Aviv — Buenos Aires",
  footer: {
    explore: "Explorá",
    contact: "Contacto",
    privacy: "Privacidad",
    terms: "Términos",
    cookies: "Configuración de cookies",
    disclaimer:
      "Este sitio tiene fines exclusivamente informativos. Nada de lo que aquí se publica constituye una oferta de venta, ni una solicitud de oferta de compra, de valores negociables o participaciones en ningún fondo. Cualquier oferta de ese tipo se realiza únicamente a inversores calificados, mediante documentos de oferta confidenciales.",
  },
  consent: {
    title: "Cookies en este sitio",
    body: "Con tu permiso usamos cookies de analítica de PostHog para entender cómo se usa el sitio, por ejemplo qué páginas se leen y en qué enlaces se hace clic. No se guarda nada si no aceptás, y podés cambiar tu decisión cuando quieras desde Configuración de cookies, al pie de cada página.",
    more: "Aviso de privacidad",
    accept: "Aceptar",
    decline: "Rechazar",
  },
  home: {
    heroAlt:
      "Un campo al atardecer: viñedos de Malbec cargados de uvas a la izquierda, bajo el skyline de Buenos Aires; naranjos a la derecha, bajo la costa de Tel Aviv; y el sol poniéndose sobre el agua que une a las dos ciudades",
    grape: "Buenos Aires · la uva",
    orange: "Tel Aviv · la naranja",
    viewPortfolio: "Conocé el portfolio",
    getInTouch: "Contactanos",
    whoWeAre: "Quiénes somos",
    portfolioEyebrow: "Portfolio",
    portfolioTitle: "Fundadores que nos enorgullece acompañar.",
    moreInOven: "Más en el horno",
    bridgeEyebrow: "El puente",
    bridgeTitle: "Talento de primer nivel en ambos lados, *y una brecha de cien veces en financiamiento.*",
    teamEyebrow: "Equipo",
    teamTitle: "Operadores, inversores, un banquero y un cirujano.",
    meetTeam: "Conocé al equipo",
    coInvestors: "Co-inversores",
    collaborators: "Colaboradores",
    ctaTitle: "¿Construís entre Israel y América Latina? *Sumate a la mesa.*",
  },
  portfolio: {
    eyebrow: "Portfolio",
    title: "Siete compañías, *un puente.*",
    lede: "Tres variantes de la misma idea. Cada compañía de esta lista aumenta las exportaciones de alta tecnología de ambos países.",
    filterLabel: "Filtrar compañías",
    all: "Todas",
    readMore: "Leer más →",
    moreTitle: "Más en el horno.",
    moreText: "Hay varias compañías más en camino. Las vamos a presentar cuando llegue el momento.",
    back: "← Portfolio",
    country: "País",
    sector: "Sector",
    visit: "Visitar el sitio ↗",
    logo: (name: string) => `Logo de ${name}`,
  },
  team: {
    eyebrow: "Equipo",
    title: "Personas que construyeron, compraron, vendieron y gestionaron empresas en ambos continentes.",
    lede: "Una sociedad chica y un círculo de asesores que se involucran, presentes en Tel Aviv, Buenos Aires y Miami.",
  },
  contact: {
    eyebrow: "Contacto",
    title: "Hablemos.",
    lede: "Fundadores, co-inversores, socios: queremos escucharte.",
    email: "Email",
    phone: "Teléfono",
    where: "Dónde",
    whereValue: ["Tel Aviv, Israel", "Buenos Aires, Argentina"],
    follow: "Seguinos",
    boxEyebrow: "Escribinos",
    boxTitle: "Las mejores conversaciones *empiezan con un mensaje corto.*",
    boxText: "Contanos quién sos y qué tenés en mente. Leemos cada mensaje nosotros mismos y respondemos personalmente.",
    button: "Escribinos",
    subject: "Hola Malbec Ventures",
  },
  legal: {
    eyebrow: "Legal",
    draft: "Borrador sujeto a revisión legal. No es definitivo.",
    courtesy: "Traducción de cortesía. En caso de diferencias, prevalece la versión en inglés.",
  },
  meta: {
    homeTitle: "Malbec Ventures — Venture capital early-stage entre Israel y Latinoamérica",
    homeDescription:
      "Malbec Ventures es el primer y único VC transfronterizo entre Israel y Latinoamérica. Invertimos en fundadores excepcionales en etapa temprana en Tel Aviv y Buenos Aires, y los ayudamos a escalar globalmente.",
    portfolio: ["Portfolio", "Las compañías early-stage que Malbec Ventures respalda en Israel y Argentina."],
    team: ["Equipo", "Los socios y asesores detrás de Malbec Ventures."],
    contact: ["Contacto", "Contactá a Malbec Ventures en Tel Aviv y Buenos Aires."],
  },
};

export const ui: Record<Locale, Ui> = { en, es };

/** Render "plain *italic* plain" with the starred part in <em>. */
export function emph(text: string, emClass = "") {
  const [a, b, c] = text.split("*");
  if (b === undefined) return text;
  return (
    <>
      {a}
      <em className={emClass || undefined}>{b}</em>
      {c}
    </>
  );
}
