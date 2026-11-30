/**
 * Spanish (Argentine) versions of the firm-level copy in site.ts, for the public site under /es.
 * Keep the same shape as the English; anything left out here falls back to English.
 * People and companies are translated next to the English, in team.ts and portfolio.ts.
 */

export const siteEs = {
  headline: ["Los grandes emprendimientos", "empiezan con una copa de Malbec."],
  positioning: "El primer y único VC transfronterizo entre Israel y Latinoamérica.",
  intro:
    "Somos un fondo de venture capital early-stage que une los ecosistemas de innovación de Israel y América Latina. Invertimos en fundadores excepcionales en Tel Aviv y Buenos Aires y los ayudamos a escalar globalmente.",
  introSecondary:
    "Nuestros inversores son fundadores, operadores e inversores tecnológicos con trayectoria, que construyeron grandes compañías en ambos continentes. Aportan capital, contactos y convicción.",
  footerLine: "Invertimos en fundadores resilientes que generan impacto.",
} as const;

export const pillarsEs: { numeral: string; title: string; body: string }[] = [
  {
    numeral: "I",
    title: "El momento",
    body: "El cambio geopolítico y una nueva ola tecnológica están redibujando el mapa. Argentina se está abriendo; Israel se reconstruye con valuaciones atractivas. Los dos premian a quienes llegan temprano.",
  },
  {
    numeral: "II",
    title: "Lo mejor de los dos mundos",
    body: "El método israelí para llevar una startup del garaje al mundo, combinado con el talento profundo y eficiente de Argentina y sus mercados en rápido crecimiento.",
  },
  {
    numeral: "III",
    title: "De la semilla a la escala global",
    body: "Invertimos desde pre-seed hasta Serie A y acompañamos de cerca: estrategia de financiamiento, primeros clientes y contactos en dos continentes y en Estados Unidos.",
  },
];

export const bridgeStatsEs: { value: string; label: string; side: string }[] = [
  { value: ">100×", label: "de brecha en inversión de venture capital por persona entre Israel y Argentina", side: "La brecha" },
  { value: "85.000", label: "millones de dólares por año en exportaciones de alta tecnología: el 58% de todo lo que Israel vende al exterior", side: "Israel" },
  { value: "162.000", label: "profesionales del software, con el mejor nivel de inglés de América Latina", side: "Argentina" },
  { value: "12", label: "unicornios, el mejor registro per cápita de América Latina", side: "Argentina" },
];

export const backedByEs: { line: string; countries: { name: string; code: string }[] } = {
  line: "Nos respaldan fundadores, operadores, family offices e inversores tecnológicos de seis países.",
  countries: [
    { name: "Israel", code: "il" },
    { name: "Argentina", code: "ar" },
    { name: "Uruguay", code: "uy" },
    { name: "México", code: "mx" },
    { name: "Estados Unidos", code: "us" },
    { name: "Reino Unido", code: "gb" },
  ],
};

/** Sector and country names as they appear on portfolio cards and filters. */
export const termsEs: Record<string, string> = {
  "Energy & Climate": "Energía y clima",
  "Agri-Tech": "Agtech",
  Cybersecurity: "Ciberseguridad",
  "Digital Health": "Salud digital",
  AI: "IA",
  Fintech: "Fintech",
  Israel: "Israel",
  Argentina: "Argentina",
};

/** Collaborators whose names read differently in Spanish; others are shown as in English. */
export const collaboratorsEs: Record<string, string> = {
  "IDB – Inter-American Development Bank": "BID – Banco Interamericano de Desarrollo",
  "Israel–Latin America Chamber of Commerce": "Cámara de Comercio Israel–América Latina",
  "ARCAP – Argentine Association of Private Equity, Venture and Seed Capital": "ARCAP – Asociación Argentina de Capital Privado, Emprendedor y Semilla",
  "INTA – National Institute of Agricultural Technology": "INTA – Instituto Nacional de Tecnología Agropecuaria",
  "AMIT – Unit 81 Association": "AMIT – Asociación de la Unidad 81",
  "Dolphin – S7 Submariners Association": "Dolphin – Asociación de Submarinistas S7",
  "Migdalor – Naval Academy Association": "Migdalor – Asociación de la Academia Naval",
  "7Founders – S7 Entrepreneurs Community": "7Founders – Comunidad de Emprendedores S7",
};
