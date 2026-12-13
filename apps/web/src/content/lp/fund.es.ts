/**
 * LP-ONLY CONTENT, Argentine Spanish. Import only from src/app/lp.
 * Same exports and shapes as ./fund.ts; pages merge `{ ...en, ...es }` for locale "es".
 * Only human-readable text changes here; figures come from ./fund.ts.
 * Not here on purpose: `termsVersion` (the English one applies).
 */
import {
  holdings as holdingsEn,
  interestRanges as interestRangesEn,
  investorStatuses as investorStatusesEn,
  partnerRecords as partnerRecordsEn,
  portfolioTotals as portfolioTotalsEn,
  termsTable as termsTableEn,
  construction as constructionEn,
  vehicles as vehiclesEn,
  welcomeStats as welcomeStatsEn,
  performanceNotes as performanceNotesEn,
  paidIn as paidInEn,
  nextInvestments as nextInvestmentsEn,
} from "./fund";

export const TBC = "A confirmar";

export const lpNav = [
  { href: "/lp", label: "Bienvenida" },
  { href: "/lp/overview", label: "Panorama" },
  { href: "/lp/team", label: "Equipo" },
  { href: "/lp/opportunity", label: "Oportunidad" },
  { href: "/lp/thesis", label: "Tesis" },
  { href: "/lp/strategy", label: "Estrategia" },
  { href: "/lp/portfolio", label: "Portafolio y pipeline" },
  { href: "/lp/track-record", label: "Track record" },
  { href: "/lp/for-lps", label: "Para LPs" },
  { href: "/lp/path", label: "El camino" },
  { href: "/lp/terms", label: "Términos" },
  { href: "/lp/data-room", label: "Data room" },
  { href: "/lp/updates", label: "Novedades" },
  { href: "/lp/next-steps", label: "Preguntas y próximos pasos" },
  { href: "/lp/important-information", label: "Información importante" },
] as const;

export const snapshot = [
  { label: "Estrategia", value: "Early-stage, transfronteriza", note: "Israel 75% · América Latina 25%" },
  { label: "Etapa", value: "Pre-seed a Serie A", note: "B2B basado en datos" },
  { label: "Primer ticket", value: "US$50–150 mil · US$100–350 mil", note: "POC · Malbec 1 (follow-on de hasta US$1M)" },
  { label: "Portafolio", value: "10–15 · 20–25 compañías", note: "POC · Malbec 1" },
];

export const vehicles: typeof vehiclesEn = [
  {
    key: "poc",
    name: "Malbec POC",
    subtitle: "Prueba de concepto",
    size: "US$2M",
    status: "Abierto",
    open: true,
    summary: "La prueba de concepto. Un primer portafolio concentrado que muestra la tesis transfronteriza funcionando con compañías reales y coinversores reales.",
    proves: "Deal flow propio en los dos países, la capacidad de liderar y coinvertir, y las primeras revalorizaciones.",
    structure: "Un fideicomiso, con IBI Capital como fiduciario, que tiene las inversiones en nombre de los inversores",
    cheque: "US$50 mil – US$150 mil",
    followOn: "Sin reserva para follow-on; depende de los fondos disponibles",
    companies: "10–15 compañías",
  },
  {
    key: "malbec-1",
    name: "Malbec 1",
    size: "US$10M",
    status: "Abierto",
    open: true,
    summary: "El primer fondo institucional: 20–25 compañías desde pre-seed hasta Serie A, con alrededor de un tercio del capital invertible reservado para acompañar a las ganadoras.",
    proves: "El modelo a escala de fondo, con una estrategia completa de reservas y reportes institucionales.",
    structure: "Una limited partnership, con general partner y sociedad administradora israelíes",
    cheque: "US$100 mil – US$350 mil",
    followOn: "Hasta US$1M por compañía, nunca más del 10% del fondo en una sola compañía",
    companies: "20–25 compañías",
  },
  {
    key: "malbec-2",
    name: "Malbec 2",
    size: "US$25M",
    status: "Próximo",
    open: false,
    summary: "El fondo sucesor: primeros tickets más grandes y reservas más profundas para liderar las rondas de follow-on de las mejores compañías del portafolio.",
    proves: "Malbec como el puente permanente entre Israel y América Latina.",
    cheque: "Hasta US$500 mil",
    followOn: "Hasta US$2,5M por compañía (máx. 10% del fondo)",
    companies: "20–25 compañías",
  },
  {
    key: "malbec-3",
    name: "Malbec 3",
    size: "US$50M",
    status: "Futuro",
    open: false,
    summary: "El fondo insignia a escala institucional, que extiende el corredor a toda América Latina.",
    proves: "Una franquicia transfronteriza replicable, lista para limited partners institucionales.",
  },
];

/** Página de Términos: una fila por criterio, igual que `termsTable` en fund.ts. */
export const termsTable: typeof termsTableEn = [
  { label: "Tamaño", poc: "US$2M", m1: "US$10M objetivo" },
  { label: "Estructura", poc: "Fideicomiso; IBI Capital como fiduciario", m1: "Limited partnership; GP y sociedad administradora israelíes" },
  { label: "Estado", poc: "Abierto hoy", m1: "Primer cierre en 2027" },
  { label: "Etapa", poc: "De pre-seed a Serie A", m1: "De pre-seed a Serie A" },
  { label: "Portafolio", poc: "10–15 compañías", m1: "20–25 compañías" },
  { label: "Primer ticket", poc: "US$50 mil – US$150 mil por compañía", m1: "US$100 mil – US$350 mil por compañía" },
  { label: "Follow-on", poc: "Sin reserva para follow-on", pocNote: "Depende de los fondos disponibles", m1: "Hasta US$1M por compañía", m1Note: "Como máximo el 10% del fondo en una compañía" },
  { label: "Reservas", poc: "Ninguna", m1: "Alrededor del 35% del capital invertible" },
  { label: "Comisiones", poc: "Hasta un 12,5% + IVA, por única vez", pocNote: "Cubre estructuración legal, due diligence, transacciones, gastos del fiduciario y de administración", m1: "2% anual" },
  { label: "Carried interest", poc: "20%, después de un retorno preferido del 8% anual", m1: "20%, después de un retorno preferido del 8% anual" },
  { label: "Compromiso del GP", poc: "1% o más", m1: "1% o más" },
  { label: "Compromiso mínimo", poc: "US$50 mil", m1: "US$200 mil" },
  { label: "Pago", poc: "En su totalidad al suscribir", m1: "Llamados de capital según se necesite" },
  { label: "Plazo", poc: "Hasta el traspaso a Malbec 1", m1: "6 años, más dos prórrogas de un año" },
  { label: "Período de inversión", poc: "1 año", m1: "2 años" },
  { label: "Traspaso", poc: "Pasa a Malbec 1 sin costo adicional para los inversores", m1: "Recibe el portafolio del POC" },
];

export const termsNotes = {
  founding: "Hay condiciones preferenciales para los inversores fundadores en los primeros US$2M. Consultanos.",
  documents: "Solo un resumen. Los términos completos están en los documentos del fondo, que prevalecen.",
};

export const structure = [
  { name: "Limited partners", note: "Inversores globales e israelíes" },
  { name: "Malbec Ventures LP", note: "El fondo (Islas Caimán)" },
  { name: "Malbec Ventures GP", note: "General partner (Israel)" },
  { name: "Malbec Ventures Management Ltd", note: "Sociedad gestora (Israel)" },
  { name: "Fiduciario", note: "IBI Capital, que mantiene las inversiones realizadas en el período de warehousing" },
];

export const whyNow = [
  { title: "Argentina se está abriendo", body: "La inflación mensual bajó del 25,5% a cerca del 2,9%. El resultado fiscal pasó de un déficit del 4,6% a un superávit del 0,2%, el primero desde 2010. El riesgo país se comprimió un 77%." },
  { title: "Israel se está reconstruyendo", body: "Las valuaciones seed son atractivas después de la guerra, mientras los exits siguen llegando: unos US$74.000 millones en M&A en 2025." },
  { title: "Los exits son reales en los dos lados", body: "Argentina registró 99 operaciones por US$8.000 millones en 2025, el máximo en siete años. Auth0 se vendió a Okta por US$6.500 millones; Technisys a SoFi por cerca de US$1.000 millones; Ualá está valuada en US$3.200 millones." },
  { title: "Poco capital compitiendo", body: "En Israel operan unos 800 fondos y entidades de inversión; Argentina tiene alrededor de 30 fondos de venture capital activos. En Israel tenés que superar la oferta de cientos de fondos para conseguir una asignación en una ronda seed. En Argentina es distinto." },
];

/** Paired comparisons; `scale` is each side's share of the larger value, for bar length. */
export const comparisons = [
  { metric: "Venture capital invertido, 2025", israel: { text: "US$15.600M", scale: 1 }, argentina: { text: "~US$450M", scale: 0.029 } },
  { metric: "Inversión per cápita, 2025", israel: { text: "~US$1.540", scale: 1 }, argentina: { text: "~US$10", scale: 0.0065 } },
  { metric: "Unicornios por millón de habitantes", israel: { text: "13,76", scale: 1 }, argentina: { text: "0,28", scale: 0.02 } },
  { metric: "Ronda seed promedio", israel: { text: "~US$8M", scale: 1 }, argentina: { text: "~US$3M", scale: 0.375 } },
  { metric: "Valor de M&A, 2025", israel: { text: "~US$74.000M", scale: 1 }, argentina: { text: "~US$8.000M", scale: 0.11 } },
  { metric: "Fondos y entidades de inversión activas", israel: { text: "~800", scale: 1 }, argentina: { text: "~30", scale: 0.0375 } },
];

export const edge = [
  { title: "Deal flow propio en dos países", body: "Agencias gubernamentales de innovación, universidades, fondos locales, redes de ángeles y proveedores de servicios en Tel Aviv y Buenos Aires, además de las redes de egresados de las FDI (Armada, Fuerza Aérea, 8200, 81, Talpiot)." },
  { title: "El método israelí", body: "Treinta y cinco años de experiencia colectiva llevando startups del garaje a M&A e IPO, aplicados desde el primer ticket." },
  { title: "Eficiencia de capital", body: "La ingeniería argentina, entre un 50% y un 55% más barata que en Estados Unidos, extiende el runway y reduce la dilución: cada dólar compra más compañía." },
  { title: "Entrar antes que el resto", body: "Invertimos temprano, con valuaciones fijadas antes de que estas compañías aparezcan en el radar de los fondos más grandes." },
];

export const process = [
  "Búsqueda y filtrado",
  "Primera reunión con los fundadores",
  "Revisión del consejo asesor",
  "Due diligence de negocio y de tecnología",
  "Análisis de fortalezas y debilidades",
  "Decisión del comité de inversión",
];

export const construction: typeof constructionEn = [
  { label: "Compañías por fondo", rows: [["Malbec POC", "10–15"], ["Malbec 1", "20–25"]] },
  { label: "Distribución geográfica", value: "75% Israel · 25% América Latina", note: "Israel: valuaciones más altas e incentivos fiscales. América Latina: capital local escaso, así que nuestro ticket pesa más" },
  { label: "Primer ticket", rows: [["Malbec POC", "US$50–150 mil"], ["Malbec 1", "US$100–350 mil"]] },
  { label: "Follow-on", rows: [["Malbec POC", "Sin reserva"], ["Malbec 1", "Hasta US$1M por compañía"]], note: "Como máximo el 10% del fondo en una compañía" },
  { label: "Reservas", rows: [["Malbec POC", "Ninguna"], ["Malbec 1", "Alrededor del 35% del capital invertible"]] },
  { label: "Enfoque", value: "Coinvertir con fondos reconocidos; liderar cuando importa" },
];

/** `possibleBridge`: a company outside the corridor today that Malbec is helping into Latin America (LP site only). */
export const lpPortfolio: {
  name: string; country: string; sector: string; round: string; coInvestors: string; role: string; note: string; possibleBridge?: string;
}[] = [
  { name: "REplace", country: "Israel", sector: "Energía y clima", round: "US$2,1M levantados", coInvestors: "Gravity Climate, Techstars", role: "Inversor", note: "GIS con IA para elegir dónde instalar proyectos de energía renovable y centros de datos. Compañía israelí con un equipo de ingeniería argentino." },
  { name: "Nandi", country: "Israel", sector: "Agtech", round: "US$1,5M levantados", coInvestors: TBC, role: "Inversor", note: "SaaS de gestión de rodeos. Tecnología israelí pensada de lleno para la ganadería argentina." },
  { name: "Dtect Vision", country: "Israel", sector: "Ciberseguridad", round: "Puente de US$300 mil · US$5,4M levantados en total", coInvestors: TBC, role: "Lideró la ronda puente", note: "Detección patentada de deepfakes para instituciones financieras. Seleccionada para el AI First Accelerator de Google." },
  { name: "Motivia", country: "Argentina", sector: "Salud digital", round: "Seed de US$1,2M", coInvestors: "Alaya Capital, Sancor Seguros Ventures", role: "Inversor", note: "App de gestión de enfermedades crónicas; los ensayos clínicos mostraron un 87% menos de reinternaciones hospitalarias." },
  { name: "WATCHIT", country: "Israel", sector: "Tecnología marítima · IA física", round: "US$6M levantados", coInvestors: TBC, role: "Inversor", note: "Prevención de colisiones para embarcaciones, con Ferretti Group y Azimut como clientes.", possibleBridge: "Hoy vende en Europa y Estados Unidos. Malbec la está ayudando a expandirse a América Latina: presentaciones con astilleros, marinas, flotas y distribuidores de toda la región." },
  { name: "BloomX", country: "Israel", sector: "Agtech", round: "Serie A de US$13M · US$20M levantados en total", coInvestors: "Elah Fund (líder)", role: "Inversor", note: "Polinización robótica; en expansión en América Latina y entrando en Estados Unidos." },
  { name: "ZULA Cybersecurity", country: "Argentina", sector: "Ciberseguridad", round: "US$300 mil levantados", coInvestors: TBC, role: "Inversor", note: "Reducción del riesgo humano mediante simulación de ataques y capacitación en concientización." },
];

/** Next investments, from the Malbec Manager app (status "pipeline"), 4 Dec 2026. */
export const nextInvestments: typeof nextInvestmentsEn = [
  { name: "Propin", sector: "Geo-tech", stage: "Pre-seed", entry: "US$6M" },
  { name: "BiggerPicture.AI", sector: "SaaS", stage: "Seed", entry: "US$4M" },
  { name: "Sigma", sector: "Fintech", stage: "Pre-seed", entry: "US$10M" },
  { name: "AgriPass", sector: "", stage: "", entry: "US$18M" },
];

export const pipeline = [
  "Satellites on Fire", "Biomakers", "Propello",
  "Teamcubation", "Cydome Security", "ProScout",
];

/* ---------- Fund records: same numbers as ./fund.ts, Spanish labels. ---------- */

export const recordsAsOf = "4 de diciembre de 2026";

const monthsEs: Record<string, string> = {
  Jan: "ene", Feb: "feb", Mar: "mar", Apr: "abr", May: "may", Jun: "jun",
  Jul: "jul", Aug: "ago", Sep: "sep", Oct: "oct", Nov: "nov", Dec: "dic",
};
const holdingSectorsEs: Record<string, string> = {
  "Energy-tech": "Energía",
  Cyber: "Ciberseguridad",
  "Agri-tech": "Agtech",
  "Digital health": "Salud digital",
  "Marine-tech": "Tecnología marítima",
};
const holdingStagesEs: Record<string, string> = {
  Seed: "Seed",
  "Seed bridge": "Puente seed",
  "Pre-seed": "Pre-seed",
  "Series A": "Serie A",
};
const dateEs = (d: string) => d.replace(/^([A-Z][a-z]{2})/, (m) => monthsEs[m] ?? m);

export const holdings: typeof holdingsEn = holdingsEn.map((h) => ({
  ...h,
  date: dateEs(h.date),
  sector: holdingSectorsEs[h.sector] ?? h.sector,
  stage: holdingStagesEs[h.stage] ?? h.stage,
}));

/** Decimal comma: 1.56 -> "1,56". */
const dec = (n: number, digits: number) => n.toFixed(digits).replace(".", ",");

/** Compact amounts: "US$1,2M", "US$15M", "US$24 mil". */
export const money = (n: number) =>
  n >= 1_000_000 ? `US$${dec(n / 1_000_000, n % 1_000_000 ? 1 : 0)}M` : `US$${Math.round(n / 1000)} mil`;

export const portfolioTotals = portfolioTotalsEn;
const { invested, fairValue, moic } = portfolioTotalsEn;

export const trackRecord = [
  { value: "7", label: "compañías en el portafolio" },
  { value: "250+", label: "startups evaluadas" },
  { value: "11", label: "fondos coinversores" },
  { value: money(invested), label: "capital invertido a la fecha" },
];

/** Spanish of each partner's `record` line in team.ts, keyed by the English text (falls back to English). */
const recordsEs: Record<string, string> = {
  "Dozens of venture deals as counsel, $450M in total value, from pre-seed to round E and M&A.":
    "Decenas de operaciones de venture capital como abogado, por US$450M en total, desde pre-seed hasta ronda E y M&A.",
  "Advised Israeli VCs on health-tech investments worth $650M in total.":
    "Asesoró a fondos de VC israelíes en inversiones en salud digital por US$650M en total.",
  "30+ years in banking, fintech and digital assets; former CFO, CRO and Global VP of OTC at Ripio.":
    "Más de 30 años en banca, fintech y activos digitales; ex CFO, CRO y VP global de OTC en Ripio.",
};
export const partnerRecords = partnerRecordsEn.map((p) => ({ ...p, record: recordsEs[p.record] ?? p.record }));

export const lpValue = [
  "Acceso a deal flow transfronterizo en dos mercados desatendidos y de alto potencial",
  "Exposición diversificada entre geografías, sectores y monedas",
  "Oportunidades de coinversión junto a operadores y ángeles con trayectoria",
  "Gestión activa del portafolio, con apoyo práctico",
  "Reportes transparentes y acceso directo a los socios",
  "Potencial de retornos altos, al entrar en grandes compañías antes de que suban sus valuaciones",
  "Impacto: ser parte de la construcción de un puente entre dos ecosistemas",
];

export const investorBase = {
  intro: "A Malbec la respaldan referentes de la industria, inversores privados y family offices que comparten una convicción: el talento excepcional de los dos lados del océano tiene que estar junto.",
  stats: [
    { value: "23", label: "inversores" },
    { value: "6", label: "países" },
    { value: "~US$1,1M", label: "comprometidos, incluidos compromisos blandos" },
  ],
  countries: ["Israel", "Estados Unidos", "Argentina", "Panamá", "Reino Unido", "Portugal"],
  flags: ["il", "us", "ar", "pa", "gb", "pt"],
  note: "Según los registros del fondo, 4 de diciembre de 2026.",
};

export const faq = [
  { q: "¿A qué me puedo comprometer hoy?", a: "Hay dos vehículos abiertos: Malbec POC, de US$2M, y el fondo Malbec 1, de US$10M. Después vienen Malbec 2 (US$25M) y Malbec 3 (US$50M). Podés indicar tu interés en uno o en los dos vehículos abiertos más abajo; la indicación no es vinculante." },
  { q: "¿Cómo está estructurado el POC y qué pasa después?", a: "El POC es un fideicomiso. IBI Capital, como fiduciario, tiene las inversiones en nombre de los inversores. La comisión única de hasta 12,5% + IVA cubre estructuración legal, due diligence, transacciones y gastos del fiduciario y de administración. El POC pasa a Malbec 1 sin costo adicional para sus inversores." },
  { q: "¿Por qué invertir con un administrador nuevo, emergente?", a: "Un administrador emergente es lo bastante chico para entrar temprano con tickets que importan, tener una participación relevante desde la entrada y darle a cada limited partner acceso directo a los socios. La preocupación habitual es la falta de un track record a nivel de fondo. La nuestra la encaramos de frente: el POC ya tiene siete compañías, cinco revalorizadas y ninguna dada de baja; los socios suman treinta y cinco años de experiencia en operaciones de venture capital; las inversiones están en manos de un fiduciario independiente, IBI Capital; coinvertimos junto a fondos establecidos como Techstars, Gravity Climate, Alaya Capital y Elah Fund; y en este sitio ves todo lo que vemos nosotros. Como todo fondo early-stage, sigue siendo una inversión de alto riesgo." },
  { q: "¿Cómo distribuyen el capital entre las dos regiones?", a: "Alrededor del 75% en compañías israelíes, donde las valuaciones son más altas y hay incentivos fiscales, y el 25% en startups de América Latina. Ahí, el capital de un fondo extranjero, israelí, mueve la aguja, porque el venture capital local es escaso. Muchas compañías están en los dos lados: israelíes con equipos o mercados en América Latina, y al revés." },
  { q: "¿No es Argentina un país demasiado riesgoso para invertir?", a: "El riesgo país es real: hay una historia de defaults, inflación y controles cambiarios. Lo gestionamos de cuatro maneras. Alrededor del 75% del capital va a compañías israelíes y el 25% a América Latina; las compañías del portafolio están registradas en Delaware o en Israel, no en Argentina; invertimos en dólares; y apostamos por compañías que venden a clientes globales, muchas veces en dólares. Nuestros tickets son tempranos y chicos, así que ninguna compañía ni ningún país decide solo el resultado del fondo." },
  { q: "¿Y el peso y los controles cambiarios?", a: "Invertimos en dólares en compañías de Delaware o de Israel, así que el fondo no tiene pesos. Argentina levantó el cepo para personas en abril de 2025, pero las reglas pueden cambiar, y por eso también preferimos compañías con ingresos por exportaciones. La industria argentina del software ya vende alrededor de la mitad de sus exportaciones a Estados Unidos." },
  { q: "¿Y si se revierten las reformas?", a: "El riesgo político no se puede descartar; la próxima elección presidencial es en 2027. Nuestra tesis no depende de un gobierno. El talento y la ventaja de costos se sostuvieron a lo largo de muchos ciclos, y MercadoLibre, Globant y Auth0 fueron construidas por fundadores argentinos en medio de crisis. Las reformas (inflación de 211% a alrededor de 33%, superávit fiscal, mercados abiertos) mejoran el momento; no son la tesis." },
  { q: "¿Cómo está protegida la inversión?", a: "Cada inversión se hace bajo la ley de Delaware o de Israel, con los derechos habituales de un inversor de venture capital, en general junto a coinversores reconocidos. En el POC, IBI Capital tiene las inversiones como fiduciario en nombre de los inversores. El venture capital sigue siendo de alto riesgo, y un inversor puede perder todo el dinero invertido (ver Información importante)." },
  { q: "¿Lideran rondas?", a: "Coinvertimos con fondos reconocidos y lideramos cuando nuestra participación marca la diferencia, como hicimos en la ronda puente de Dtect Vision." },
  { q: "¿Qué reportes voy a recibir?", a: "Actualizaciones escritas periódicas en este sitio y acceso directo a los socios. El calendario de reportes se va a fijar en los documentos del fondo." },
  { q: "¿Puedo coinvertir directamente en compañías del portafolio?", a: "Sí. La coinversión junto al fondo se ofrece a los limited partners cuando la asignación lo permite." },
];

/** Labels shown on the form, same order as the English list. */
export const interestRanges = ["Hasta US$100 mil", "US$100 mil – US$250 mil", "US$250 mil – US$500 mil", "US$500 mil – US$1M", "Más de US$1M", "Todavía no lo sé"];
/** The values submitted and validated (lp-actions.ts checks against the English list). */
export const interestRangeValues = interestRangesEn;

export const confidentialityTerms = [
  "Los materiales de este sitio son confidenciales y se comparten con vos en forma personal. Te pedimos que no los reenvíes, copies ni publiques, y que no compartas tu acceso con nadie más.",
  "Nada de lo que figura acá constituye una oferta de venta ni una solicitud de compra de ningún valor negociable. Cualquier oferta se hará únicamente a través de los documentos formales de oferta del fondo, que prevalecen sobre cualquier contenido de este sitio.",
  "Los materiales incluyen declaraciones prospectivas y objetivos. No son garantías. Invertir en compañías en etapa temprana implica un alto grado de riesgo, incluida la pérdida de la totalidad de tu inversión.",
  "Tu actividad en este sitio queda registrada, incluidas las secciones y los documentos que ves y el tiempo que les dedicás. La usamos para hacerte el seguimiento y para mejorar estos materiales.",
];
/** Labels shown on the form, same order as the English list. */
export const investorStatuses = [
  "Inversor acreditado (Estados Unidos, Regulation D)",
  "Inversor calificado según la Ley de Valores de Israel",
  "Inversor profesional o calificado según las leyes de mi jurisdicción",
  "Inversor institucional o family office",
  "Omitir",
];
/** The values submitted and validated (lp-actions.ts checks against the English list). */
export const investorStatusValues = investorStatusesEn;

/* ---------- Narrative blocks ---------- */

export const welcomeStats: typeof welcomeStatsEn = [
  { value: "7", label: "inversiones, entre más de 250 startups evaluadas" },
  { value: "5 de 7", label: "ya revalorizadas desde la entrada" },
  { value: "US$2M · US$10M", label: "Malbec POC y Malbec 1, abiertos hoy" },
  { value: "75% / 25%", label: "Israel / América Latina" },
];

export const execSummary = [
  { lead: "Una brecha de más de 100×.", text: "Israel invierte unos US$1.540 por persona por año en venture capital. Argentina invierte unos US$10, con gran talento en los dos países." },
  { lead: "La misma jugada, una generación después.", text: "El venture capital convirtió a Israel de exportador de naranjas en un exportador de alta tecnología por US$85.000 millones. Argentina está hoy donde estuvo Israel." },
  { lead: "El precio de entrada.", text: "Las rondas seed se valúan en unos US$3M en Argentina, contra unos US$8M en Israel, y casi sin term sheets que compitan." },
  { lead: "El capital institucional ya se está moviendo.", text: "RIGI, Stargate Argentina, exits en su máximo en siete años y la primera línea de crédito a la exportación de Israel hacia Argentina en veinte años." },
  { lead: "Siete compañías, un puente.", text: "Más de 250 startups evaluadas, siete inversiones realizadas, junto a fondos como Techstars, Gravity Climate y Alaya Capital. Cinco ya se revalorizaron." },
];

export const glance = [
  { value: "US$2M", label: "Malbec POC", note: "Abierto" },
  { value: "US$10M", label: "Malbec 1", note: "Objetivo · abierto · después Malbec 2 (US$25M) y 3 (US$50M)" },
  { value: "Pre-seed → A", label: "Etapa", note: "B2B basado en datos" },
  { value: "10–25", label: "Compañías por fondo", note: "POC 10–15 · Malbec 1 20–25" },
  { value: "US$50–350 mil", label: "Primeros tickets", note: "POC US$50–150 mil · Malbec 1 US$100–350 mil" },
  { value: "7", label: "Inversiones hasta hoy", note: "Más de 250 startups evaluadas" },
];

export const chain = [
  { step: "La naranja", number: "75%", text: "de las exportaciones de Israel fueron alguna vez cítricos. Una exportación de la que estar orgulloso, con un techo que se podía tocar." },
  { step: "El giro", number: "58%", text: "de las exportaciones de Israel son hoy de alta tecnología: US$85.000 millones por año. Yozma (1993) sembró la industria de venture capital que lo hizo posible." },
  { step: "La uva", number: "1853", text: "el año en que el Malbec llegó desde Francia. Argentina lo convirtió en la referencia mundial." },
  { step: "El espejo", number: "60 / 10", text: "Argentina hoy: 60% agro, 10% conocimiento. Israel hace dos generaciones." },
  { step: "La brecha", number: ">100×", text: "de diferencia per cápita en financiamiento de venture capital.", punch: "Lo que falta es capital." },
];
export const chainSource = "Autoridad de Innovación de Israel, State of High-Tech 2026; OCDE sobre Yozma; Argencon 2025; análisis de Malbec Ventures.";

export const ecosystem = {
  stats: [
    { value: "11–12", label: "unicornios, el mejor registro per cápita de América Latina" },
    { value: "US$141.000M", label: "de valor combinado del ecosistema de startups, el n.º 19 del mundo" },
    { value: "470+", label: "startups financiadas, el 90% todavía entre pre-seed y Serie A; unas 160 se fundan cada año" },
    { value: "7,1×", label: "de crecimiento del valor del ecosistema en los últimos cinco años" },
  ],
  source: "Dealroom; análisis de Malbec Ventures.",
  takeaway: "El valor del ecosistema creció 7,1× en cinco años mientras los precios de entrada siguieron siendo atractivos. El noventa por ciento del mercado financiado está en etapa temprana: por construcción, es un mercado para inversores early-stage.",
};

export const signals = [
  { title: "La apuesta de Peter Thiel por Buenos Aires", body: "Compró una residencia de US$12 millones en Buenos Aires y se instaló con su familia (mayo de 2026); su fondo tomó una participación de US$76 millones en una compañía energética argentina.", highlight: true },
  { title: "RIGI y Stargate Argentina", body: "Un nuevo marco legal que protege la inversión extranjera en energía, minería e infraestructura, y el proyecto de centro de datos de IA de OpenAI en la Patagonia, de US$25.000 millones y 500 MW, junto a Sur Energy." },
  { title: "Exits en su máximo en siete años", body: "99 operaciones de M&A por US$8.000 millones en 2025, lideradas por tecnología. El gran precedente: Auth0, fundada por argentinos, adquirida por Okta por US$6.500 millones." },
  { title: "Israel está abriendo el camino", body: "La nueva línea de seguro de crédito de ASHRA hacia Argentina, de US$150 millones y con respaldo estatal, la primera en veinte años, reabre el comercio y reduce el riesgo del corredor." },
];
export const signalsSource = "Según lo presentado en “The Argentine Tech Opportunity”, agosto de 2026.";

export const gap = {
  israel: [
    { value: "US$12.000M+", label: "invertidos en startups cada año; US$15.600 millones en 2025" },
    { value: "~800", label: "fondos y entidades de inversión activas" },
    { value: "~US$1.540", label: "de inversión de venture capital per cápita (2025)" },
  ],
  argentina: [
    { value: "~US$450M", label: "invertidos en startups en 2025 (estimación de Malbec)" },
    { value: "~30", label: "fondos de venture capital activos" },
    { value: "~US$10", label: "de inversión de venture capital per cápita (2025)" },
  ],
  line: "Una brecha de financiamiento per cápita de más de 100× es la oportunidad.",
  body: "Fundadores de nivel mundial, US$9.600 millones en exportaciones de conocimiento que ya están fluyendo, 11–12 unicornios y casi nada de capital compitiendo en la etapa temprana.",
  source: "Autoridad de Innovación de Israel; Argencon; análisis de Malbec Ventures.",
};

export const acquirers = [
  { company: "Auth0", buyer: "Okta", value: "US$6.500M", note: "Plataforma de identidad fundada por argentinos, 2021" },
  { company: "Technisys", buyer: "SoFi", value: "~US$1.000M", note: "Core bancario fundado por argentinos, 2022" },
  { company: "MercadoLibre", buyer: "Cotiza en NASDAQ", value: "~US$98.000M", note: "La compañía más valiosa de América Latina" },
  { company: "Globant", buyer: "Cotiza en NYSE", value: "IPO 2014", note: "Nació en Buenos Aires; salió a cotizar en 2014" },
  { company: "Vercel", buyer: "Serie F, sept 2025 (Accel, GIC)", value: "US$9.300M", note: "Fundada por el argentino Guillermo Rauch; la plataforma en la nube sobre la que funciona este sitio. Valuación en su última ronda de financiamiento" },
];

export const alphaLevers = [
  { n: "01", title: "Entrar más barato", number: "~US$3M", text: "de entrada promedio en una ronda seed en Argentina, contra ~US$8M en Israel y más de US$12M en Estados Unidos." },
  { n: "02", title: "Construir por menos", number: "50–55%", text: "por debajo del costo de ingeniería en Estados Unidos: los hitos llegan con menos capital y menos dilución." },
  { n: "03", title: "Dos mercados desde el primer día", number: "2", text: "ecosistemas detrás de cada compañía: tecnología y método israelíes, talento y clientes argentinos." },
  { n: "04", title: "Elegir pocas", number: "7 de 250+", text: "startups evaluadas recibieron nuestro ticket." },
  { n: "05", title: "Salir donde los múltiplos son más altos", number: "US$8.000M", text: "de M&A en Argentina en 2025, el máximo en siete años." },
];

/** Opportunity page, first block: the access argument. Drafted Dec 2026; to approve (docs/open-items.md). */
export const access = {
  line: "En venture capital early-stage, los retornos siguen al acceso: ver primero a los mejores fundadores y ser el inversor que ellos eligen. El nuestro funciona en las dos direcciones entre Israel y América Latina.",
  advantages: [
    { title: "El primer llamado en dos ecosistemas", text: "Socios arraigados en Tel Aviv y en Buenos Aires: los fundadores de los dos lados nos conocen antes de salir al mercado." },
    { title: "Dentro de las redes de fundadores de Israel", text: "Redes de egresados de las FDI (Armada, Fuerza Aérea, 8200, 81, Talpiot), universidades y oficinas de transferencia tecnológica, agencias gubernamentales de innovación y la comunidad de ángeles de Israel." },
    { title: "Lo mejor de América Latina, antes que el resto", text: "ARCAP y fondos locales, los polos de investigación del INTA y el CONICET, embajadas y cámaras. Con unos 30 fondos de venture capital activos en Argentina contra unos 800 en Israel, nadie se disputa todavía a los mejores fundadores." },
    { title: "Los fundadores nos eligen por el otro lado", text: "Las startups israelíes quieren clientes e ingenieros latinoamericanos; las startups latinoamericanas quieren el método y los inversores israelíes. Somos el puente que necesitan, así que vemos la operación temprano y ganamos la asignación." },
    { title: "Justo antes de que suba la valuación", text: "Invertimos con tracción temprana, justo antes de que se espere un salto en la valuación de una compañía: en general acompañando rondas, y liderando cuando hace falta.", highlight: true },
    { title: "Un lugar en las rondas que importan", text: "Coinvertimos con fondos como Techstars, Gravity Climate, Alaya Capital y Elah Fund, y lideramos cuando marca la diferencia, como en la ronda puente de Dtect Vision." },
  ],
  proof: [
    { value: "250+", label: "startups evaluadas" },
    { value: "7", label: "inversiones realizadas" },
    { value: "11", label: "fondos coinversores" },
    { value: "~800 · ~30", label: "fondos que compiten, Israel · Argentina" },
  ],
};

export const israelEngine = {
  title: "Israel: el motor del deep tech",
  intro: "Israel es uno de los ecosistemas tecnológicos más densos del mundo, y el más fuerte justo en las tecnologías sobre las que funciona la IA física: visión por computadora, sensores, robótica, autonomía y ciberseguridad.",
  stats: [
    { value: "US$15.600M", label: "invertidos en startups israelíes en 2025" },
    { value: "~800", label: "fondos y entidades de inversión activas" },
    { value: "13,76", label: "unicornios por millón de habitantes" },
    { value: "US$85.000M", label: "de exportaciones de alta tecnología por año, el 58% del total" },
  ],
  points: [
    { title: "Formados en I+D de defensa", text: "Unidades tecnológicas de élite como 8200, 81 y Talpiot, y la industria de defensa, forman ingenieros en sensores, visión, autonomía y sistemas seguros, que después pasan a las startups." },
    { title: "Probado en IA física", text: "Mobileye, la compañía de asistencia a la conducción creada en Jerusalén, fue adquirida por Intel en 2017 por US$15.300 millones. Hoy los equipos israelíes construyen drones, robótica, agricultura de precisión y tecnología del agua." },
    { title: "Hecho para convertir investigación en compañías", text: "Universidades y sus oficinas de transferencia tecnológica, la Autoridad de Innovación de Israel y unos 800 fondos, con corporaciones globales que tienen centros de I+D en el país." },
  ],
  source: "Autoridad de Innovación de Israel; análisis de Malbec Ventures.",
};

export const physicalAiTheme = {
  title: "Nuestro tema principal: la IA física",
  text: "Un cambio atraviesa la mayor parte de lo que respaldamos: la IA que sale de la pantalla y se pone a trabajar en la economía física. Israel construye la percepción y la autonomía; los campos, la energía, la minería, las flotas y los hospitales de América Latina son donde se pone a prueba y encuentra a sus clientes.",
  rows: [
    { sector: "Agro y alimentos", how: "Robots, sensores y visión en campos, frutales y rodeos", companies: "BloomX · Nandi" },
    { sector: "Energía y clima", how: "IA que ubica, monitorea y opera infraestructura física", companies: "REplace" },
    { sector: "Movilidad y náutica", how: "Visión y radar para que embarcaciones y máquinas vean y esquiven", companies: "WATCHIT" },
    { sector: "Seguridad y confianza", how: "La capa que necesita la IA física: proteger a personas y sistemas del engaño y los ataques hechos por máquinas", companies: "Dtect Vision · ZULA" },
    { sector: "Salud", how: "Atención conectada que acompaña al paciente más allá del hospital", companies: "Motivia" },
  ],
  head: ["Sector", "Dónde aparece la IA física", "Nuestras compañías"],
};

export const contrast = {
  others: "Dos mercados lejanos, una moneda con historia y nadie a quien llamar en el terreno.",
  we: "Un solo corredor: la misma jugada que los inversores israelíes ya vieron funcionar, una generación después, al precio de entrada.",
};

export const whyThroughMalbec = [
  { title: "Acceso", text: "El primer llamado de los mejores fundadores de Israel y América Latina. El puente es nuestra tesis central, no un bolsillo lateral." },
  { title: "Selección", text: "Más de 250 startups evaluadas, siete elegidas." },
  { title: "Geografía", text: "Un VC israelí con presencia en el terreno en las dos regiones." },
  { title: "Gestión", text: "Originadas, analizadas y acompañadas hasta el follow-on." },
];

export const vehiclePillars = [
  { title: "VC transfronterizo early-stage", text: "Invertimos en fundadores de Israel y de América Latina, con foco en Argentina, desde pre-seed hasta Serie A." },
  { title: "Método israelí, ejecución argentina, mercados globales", text: "Treinta y cinco años llevando startups del garaje a M&A e IPO, aplicados al talento argentino, de nivel mundial y eficiente en costos." },
  { title: "Software B2B con datos únicos", text: "Productos para las industrias tradicionales que los dos países conocen a fondo: agro, energía y clima, ciberseguridad, fintech, salud digital." },
  { title: "En el terreno en los dos ecosistemas", text: "Deal flow propio desde Tel Aviv y Buenos Aires: operaciones que la mayoría de los fondos nunca ve." },
];

/** Strategy page: our value to Israeli startups, and the cross-border communities. Drafted Dec 2026; to approve. */
export const israeliValue = {
  title: "Lo que aportamos a las startups israelíes",
  note: "La mayoría de los inversores les ofrece capital a los fundadores israelíes. Nosotros sumamos un segundo mercado local.",
  items: [
    { title: "Un segundo mercado local", text: "Presentaciones con clientes, design partners y distribuidores en toda América Latina, empezando por los sectores agropecuario, energético, minero y financiero de Argentina." },
    { title: "Ingeniería entre un 50% y un 55% por debajo del costo en Estados Unidos", text: "Equipos de ingeniería argentinos que extienden el runway y reducen la dilución, como hace REplace con su equipo de ingeniería en Argentina." },
    { title: "Go-to-market en el terreno", text: "Socios que hablan el idioma, conocen la regulación y la cultura de negocios locales, y abren puertas en persona." },
    { title: "Capital y compradores latinoamericanos", text: "Coinversores regionales para la próxima ronda y un camino hacia los adquirentes estratégicos que ya están comprando en la región." },
    { title: "Un corredor con respaldo gubernamental", text: "Redes de embajadas y cámaras, y la nueva línea de seguro de crédito de ASHRA hacia Argentina, con respaldo estatal, la primera en veinte años." },
  ],
};

export const communities = {
  title: "Comunidades transfronterizas de fundadores e inversores",
  note: "Un fondo también es una red. La nuestra está pensada para conectar los dos lados, no para quedarse en uno.",
  items: [
    { title: "La comunidad de fundadores de Malbec", text: "Fundadores del portafolio de Tel Aviv y Buenos Aires que comparten clientes, contrataciones, proveedores y aprendizajes a lo largo del corredor." },
    { title: "La comunidad de inversores de Malbec", text: "Limited partners en seis países que coinvierten junto al fondo, abren puertas para el portafolio y conocen directamente a los fundadores." },
    { title: "Eventos y delegaciones del corredor", text: "Presentaciones como “VC as an Export?” en ASHRA y “The Argentine Tech Opportunity” en la residencia del Embajador, y delegaciones comerciales a Argentina." },
  ],
};

/** Strategy page, under "Where we invest". Drafted Dec 2026; company descriptions to approve. */
export const physicalAi = {
  title: "IA física: donde se encuentran nuestros dos países",
  text: "La IA está saliendo de la pantalla y entrando al mundo físico: máquinas, embarcaciones, robots y sensores que perciben y actúan. Necesita lo que tiene Israel, ingeniería deep-tech y visión y sensores de nivel defensa, y lo que tiene América Latina, una economía real de campos, flotas, energía y minas que produce los datos con los que estos sistemas aprenden y los clientes que los necesitan.",
  companies: [
    { name: "WATCHIT", text: "Visión con IA que previene colisiones en el mar, con Ferretti Group y Azimut como clientes." },
    { name: "BloomX", text: "Polinización robótica para montes frutales y cultivos, en expansión por América Latina y entrando en Estados Unidos." },
    { name: "REplace", text: "IA que elige dónde ubicar proyectos de energía renovable y centros de datos en el mundo físico." },
    { name: "Nandi", text: "Gestión de rodeos para la ganadería argentina, construida con datos del campo." },
  ],
  pipeline: "En el pipeline: Satellites on Fire, detección de incendios forestales desde el espacio.",
};

export const sourcingNetwork = [
  "Agencias gubernamentales de innovación", "Universidades y transferencia tecnológica", "Egresados de las FDI: Armada, 8200, 81, Talpiot", "ARCAP y fondos locales",
  "Redes de ángeles", "Nuestra red de LPs", "Polos del INTA y el CONICET", "Embajadas y cámaras", "Fundadores del portafolio",
];

export const processTimeline = [
  { title: "Búsqueda", text: "En los dos ecosistemas, a través de la red de arriba." },
  { title: "Primera reunión", text: "En persona cuando podemos. Una primera lectura rápida y honesta." },
  { title: "Revisión del consejo asesor", text: "Expertos del sector opinan antes de profundizar." },
  { title: "Due diligence", text: "De negocio y de tecnología, más nuestro cuestionario para fundadores." },
  { title: "Análisis", text: "Fortalezas y debilidades, por escrito." },
  { title: "Decisión", text: "Comité de inversión. Una respuesta clara, con sus razones." },
];

export const deployment = {
  note: "Esquema ilustrativo. El plan de Malbec 1 (inversión inicial vs. follow-on por año, ratio de reservas) está a confirmar.",
  years: [
    { year: "Año 1", initial: null, followOn: null },
    { year: "Año 2", initial: null, followOn: null },
    { year: "Año 3", initial: null, followOn: null },
    { year: "Año 4", initial: null, followOn: null },
    { year: "Año 5", initial: null, followOn: null },
  ] as { year: string; initial: number | null; followOn: number | null }[],
};

export const afterTheCheque = [
  "Estrategia de financiamiento y estructuración de rondas",
  "El camino al product-market fit",
  "Go-to-market en el otro hemisferio",
  "Presentaciones con clientes y design partners",
  "Contratación de ingenieros en Argentina",
  "Presentaciones con coinversores y para follow-on",
  "Estructuración legal y de operaciones, in-house",
  "Una red de fundadores en los dos países",
];

export const featuredCases = [
  { name: "REplace", tag: "Compañía israelí, ingeniería argentina", story: "GIS con IA para elegir dónde ubicar proyectos de energía renovable y centros de datos. Desarrollada en parte por un equipo argentino; invertimos junto a Gravity Climate y Techstars.", facts: [["Entrada", "Valuación de US$5,9M, mar 2025"], ["Ticket de Malbec", "US$24 mil"], ["Desde la entrada", "Valuada en US$15M (2,5x)"]] },
  { name: "Dtect Vision", tag: "Lideramos", story: "Detección patentada de deepfakes para instituciones financieras, seleccionada para el AI First Accelerator de Google. Malbec lideró la ronda puente que financió sus primeros acuerdos comerciales.", facts: [["Entrada", "Valuación de US$12M, ronda puente de ene 2026, liderada por Malbec"], ["Ticket de Malbec", "US$145 mil"], ["Desde la entrada", "Valuada en US$15M (1,25x)"]] },
  { name: "Motivia", tag: "Fundadores argentinos", story: "Gestión de enfermedades crónicas, con una reducción del 87% en las reinternaciones hospitalarias en ensayos clínicos. Ronda seed liderada por Alaya Capital y Sancor Seguros Ventures.", facts: [["Entrada", "Valuación de US$6M, abr 2026 (seed de US$1,2M)"], ["Ticket de Malbec", "US$50 mil"], ["Desde la entrada", "Valuada en US$15M (2,5x)"]] },
] as { name: string; tag: string; story: string; facts: [string, string][] }[];

export const scoreboard = [
  { value: "7", label: "inversiones", note: "de más de 250 startups evaluadas" },
  { value: money(invested), label: "capital invertido" },
  { value: money(fairValue), label: "valor razonable de las participaciones", note: `al ${recordsAsOf}` },
  { value: `${dec(moic, 2)}x`, label: "MOIC bruto", note: "valor razonable ÷ capital invertido en compañías" },
  { value: `${dec(portfolioTotals.tvpi, 2)}x`, label: "TVPI", note: "valor razonable ÷ capital aportado por los inversores; preliminar" },
  { value: `${portfolioTotals.upRounds} de 7`, label: "revalorizadas desde la entrada", note: `las otras ${portfolioTotals.atEntry}, invertidas en oct 2026, se mantienen al costo` },
  { value: "0", label: "write-offs" },
];

export const performanceNotes: typeof performanceNotesEn = {
  title: "Sobre estas cifras",
  items: [
    { lead: "Valuaciones, no ventas.", text: "Las últimas valuaciones son las registradas para cada compañía en los registros del fondo, en general el precio de su ronda de financiamiento más reciente. Las compañías sin una ronda nueva desde nuestra inversión se mantienen al costo. No son tasaciones independientes." },
    { lead: "No realizadas.", text: "No se vendió ninguna inversión ni se distribuyó ningún resultado (DPI 0,00x). Los valores podrían no realizarse nunca, y cualquier compañía puede perder todo su valor." },
    { lead: "No auditadas y brutas.", text: "Las cifras no fueron auditadas ni revisadas por un tercero independiente, y son antes de comisiones de administración, carried interest, impuestos y gastos, que reducen lo que reciben los inversores." },
    { lead: "El TVPI es preliminar.", text: `Valor razonable de las participaciones dividido por los ${money(paidInEn)} aportados por los inversores, sin incluir el efectivo disponible ni las comisiones devengadas. Prevalecen los estados contables del fideicomiso.` },
    { lead: "TIR.", text: `La TIR bruta desde el inicio es ${dec(portfolioTotals.irr * 100, 1)}%. No la presentamos como cifra principal: la mayor parte del capital lleva invertido menos de un año (alrededor de ${portfolioTotals.avgMonths} meses en promedio), y las rentabilidades anualizadas en un período tan corto no son significativas y pueden cambiar mucho con una sola ronda nueva.` },
    { lead: "Chico y temprano.", text: "Siete compañías son un portafolio chico y concentrado. Los resultados pasados no garantizan resultados futuros." },
  ],
};


export const quotes = {
  lp: { text: TBC, who: "Un limited partner actual", pending: true },
  founder: { text: TBC, who: "Un fundador del portafolio", pending: true },
};

export const founderStory = [
  "En noviembre de 2025 me sumé a una delegación económica a Argentina y Paraguay, y volví con una pregunta: Israel sabe exportar tecnología. ¿Puede exportar lo que hizo posible esa tecnología?",
  "Durante treinta y cinco años, los inversores israelíes vieron, o financiaron, la transformación de su país. Yo pasé buena parte de ese tiempo adentro de las operaciones: decenas de transacciones de venture capital, desde pre-seed hasta M&A. Argentina tiene el talento que tenía Israel. Lo que le falta es la industria de financiamiento que Israel aprendió a construir.",
  "Malbec Ventures es esa exportación. Conocimiento importado, ejecución local, ambición global. Como la uva.",
];

export const importantInformation = [
  { heading: "No constituye una oferta", body: ["Los materiales de este sitio se brindan únicamente con fines informativos y de discusión. No constituyen una oferta de venta, ni una solicitud de una oferta de compra, de ningún valor negociable ni de ninguna participación en ningún fondo o vehículo gestionado o asesorado por Malbec Ventures. Cualquier oferta se hará únicamente por medio de los documentos definitivos del fondo, y solo a las personas a las que pueda hacerse legalmente."] },
  { heading: "Prevalecen los documentos del fondo", body: ["Los términos y la estructura descritos acá son un resumen, están sujetos a cambios y quedan íntegramente sujetos al contrato de limited partnership y a los documentos de suscripción del vehículo correspondiente. Solo esos documentos obligan a los inversores y al general partner."] },
  { heading: "Ley de Valores de Israel", body: ["Cualquier propuesta de inversión podrá realizarse al amparo de una exención prevista en la Ley de Valores de Israel, 5728-1968. La inversión no fue aprobada por la Autoridad de Valores de Israel ni por ninguna otra autoridad gubernamental, y no está regulada por la Ley de Fondos Comunes de Inversión, 5754-1994."] },
  { heading: "Otras jurisdicciones", body: ["Estos materiales no están dirigidos a ninguna persona en ninguna jurisdicción en la que, por razón de su nacionalidad, residencia u otro motivo, su publicación o disponibilidad esté prohibida. Las participaciones no fueron registradas conforme a la Securities Act de 1933 de los Estados Unidos ni a las leyes de valores negociables de ninguna otra jurisdicción."] },
  { heading: "Riesgo", body: ["Invertir en compañías en etapa temprana es de alto riesgo e ilíquido, y puede resultar en la pérdida de la totalidad del monto invertido. Solo deberías invertir si sos un inversor sofisticado o acreditado en condiciones de soportar esa pérdida.", "El desempeño pasado no es una guía del desempeño futuro. Las valuaciones de inversiones no realizadas son estimaciones y pueden no alcanzarse."] },
  { heading: "Declaraciones prospectivas y datos de terceros", body: ["Estos materiales contienen objetivos, proyecciones y otras declaraciones prospectivas basadas en supuestos que pueden resultar erróneos; los resultados reales pueden diferir sustancialmente.", "Los datos de mercado provienen de fuentes de terceros que se consideran confiables, pero no se efectúa ninguna declaración sobre su exactitud o integridad."] },
  { heading: "No constituye asesoramiento", body: ["Nada de lo que figura acá constituye asesoramiento legal, impositivo, contable ni de inversión. Consultá con tus propios asesores antes de tomar cualquier decisión de inversión."] },
  { heading: "Confidencialidad", body: ["Estos materiales son estrictamente confidenciales y se pusieron a tu disposición en forma personal. Al usar este sitio aceptás no copiarlos, reenviarlos ni divulgarlos sin el consentimiento previo y por escrito de Malbec Ventures. Tu actividad en este sitio queda registrada, incluidas las secciones y los documentos que ves y el tiempo que les dedicás."] },
];

/* ---------- Spanish copies of the public-site objects the LP pages use (content/site.ts). ---------- */

export const story = {
  brands: [
    { name: "Naranjas Jaffa", line: "La cara de Israel ante el mundo, que llegó a ser el 75% de sus exportaciones." },
    { name: "Uvas Malbec", line: "La cara de Argentina ante el mundo, el 60% de sus exportaciones de vino." },
  ],
  brandsLine: "Las dos nacieron del suelo y del oficio. Las dos conquistaron el mundo. Las dos las cultiva un gran talento.",
  nameYear: "1853",
  nameYearLabel: "el año en que el Malbec llegó desde Francia",
  name: "Una uva francesa a la que le costaba en su tierra. El suelo, la altura y el oficio argentinos la convirtieron en la referencia mundial.",
  nameLine: "Argentina toma conocimiento importado y lo lleva a nivel mundial.",
  close: "Malbec exporta el método israelí de venture capital.",
} as const;

/** Share of exports (%), the "mirror" chart. */
export const mirror = {
  bars: [
    { label: "Israel · años 50", agriculture: 75, tech: 0 },
    { label: "Israel · 2025", agriculture: 2, tech: 58 },
    { label: "Argentina · 2025", agriculture: 60, tech: 10, question: true },
  ],
  points: [
    { title: "Israel dio vuelta este gráfico en una generación", text: "De las naranjas, con el 75% de las exportaciones, a la alta tecnología, con el 58%: US$85.000 millones por año, impulsados por la industria de venture capital que nació con el programa Yozma en 1993." },
    { title: "Argentina está hoy en el punto de inflexión", text: "El agro todavía lidera, con cerca del 60% de las exportaciones, pero los servicios basados en conocimiento alcanzaron un récord de US$9.600 millones en 2025 y ya son el tercer complejo exportador del país." },
    { title: "El venture capital impulsó la transición", text: "Lo que dio vuelta el gráfico de Israel no fue el talento. Los dos países lo tienen. Fue el financiamiento." },
  ],
  line: "El catalizador que da vuelta el gráfico es el financiamiento de venture capital.",
  source: "Autoridad de Innovación de Israel, State of High-Tech 2026; Argencon 2025; OCDE.",
} as const;

export const talent = {
  stats: [
    { value: "162.598", label: "profesionales de la industria del software, un récord histórico", source: "CESSI, 1.er trimestre de 2026" },
    { value: "285.000", label: "empleos en la economía del conocimiento; el 80% con título universitario", source: "Argencon" },
    { value: "N.º 1", label: "en dominio del inglés en América Latina, año tras año", source: "EF EPI" },
    { value: "US$2.850M", label: "de exportaciones récord de software, el 49% a Estados Unidos", source: "CESSI" },
  ],
  engine: [
    { title: "Más de 2 millones de estudiantes", text: "Más de dos millones de estudiantes universitarios en todo el país. Solo la Universidad de Buenos Aires tiene más de 105.000 y está entre las 100 mejores del mundo." },
    { title: "Gratuita, por ley", text: "Las universidades públicas son gratuitas desde 1949, abiertas a todo estudiante talentoso, cualesquiera sean sus recursos." },
    { title: "Cinco premios Nobel", text: "Cuatro de ellos estudiaron en la UBA, un récord sin igual en América Latina." },
    { title: "Polos de innovación más allá de la capital", text: "Córdoba, Mendoza, Rosario y Santa Fe tienen polos relevantes, con el INTA y el CONICET detrás." },
  ],
  proof: ["MercadoLibre", "Globant", "Auth0", "Vercel", "Mural", "Satellogic"],
  line: "El talento no es el cuello de botella. El acceso al capital, sí.",
} as const;

export const sectors = {
  core: [
    { name: "Energía y clima", note: "Ubicación de proyectos, redes, almacenamiento y el software que los hace funcionar." },
    { name: "Agtech", note: "Datos y robótica para los campos que alimentan al mundo." },
    { name: "Fintech", note: "Infraestructura, riesgo y confianza para las finanzas digitales." },
    { name: "Salud digital", note: "Gestión de pacientes y herramientas clínicas que cambian los resultados." },
  ],
  opportunistic: ["Ciberseguridad", "IA"],
  model: "B2B basado en datos",
  stage: "Pre-seed a Serie A",
} as const;
