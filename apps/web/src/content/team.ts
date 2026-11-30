/**
 * THE TEAM — the one place to edit. Both sites (public and LP) read this file.
 *
 * To add a person:     add an entry to `people` with the `group` they belong to.
 * To remove a person:  delete the entry, or set `hidden: true` to keep it on file but off the sites.
 * To reorder:          move the entry; the order here is the order on the page.
 * To change a title:   edit `role`.
 * To move someone:     change their `group`.
 * To add a photo:      put a square image in `apps/web/public/team/` and set `photo: "/team/<file>"`.
 *                      Without a photo the site shows the person's initials.
 * To add a new group:  add a line to `teamGroups` (e.g. "Venture partners"), then use its `key`.
 * To edit a bio:       edit `highlights` (short parallel points) and the same points in `es.highlights`.
 * Spanish site:        each person has `es: { role, highlights }`; each group has `titleEs`. If missing, English shows.
 *
 * Sources: Malbec Ventures one-pagers (September and November 2026) and public LinkedIn profiles.
 */

export type TeamGroup = {
  key: string;
  /** Heading shown on the Team pages. */
  title: string;
  /** Heading on the Spanish site. */
  titleEs?: string;
  /** "large" = prominent cards (partners); "compact" = smaller rows. */
  size: "large" | "compact";
  /** Show this group in the team preview on the public home page. */
  onHome?: boolean;
};

export const teamGroups: TeamGroup[] = [
  { key: "partners", title: "Partners", titleEs: "Socios", size: "large", onHome: true },
  { key: "advisors", title: "Advisors", titleEs: "Asesores", size: "compact" },
];

export type Person = {
  name: string;
  role: string;
  /** Must match a `key` in `teamGroups`. */
  group: string;
  /**
   * The bio, as short parallel points (shown as a bulleted list on both sites).
   * Keep them short and similar in length: partners 3–4 points, advisors 2–3.
   */
  highlights: string[];
  photo?: string;
  linkedin?: string;
  location?: string;
  /** LP site only: one line for "The partners' own records". */
  record?: string;
  /** Keep on file but do not show on either site. */
  hidden?: boolean;
  /** Spanish site (Argentine Spanish): same points, same order. */
  es?: { role?: string; highlights?: string[] };
};

export const people: Person[] = [
  // ───────────────────────────── Partners
  {
    name: "Hagai Platin",
    role: "Managing Partner",
    group: "partners",
    highlights: [
      "Tech and startups lawyer",
      "Dozens of venture deals worth $450M in total, from pre-seed to round E and M&A",
      "Former operator and project manager",
      "Former Chief Engineer, IDF Navy",
    ],
    photo: "/team/hagai-platin.jpg",
    linkedin: "https://www.linkedin.com/in/hagai-platin-57620225/",
    record: "Dozens of venture deals as counsel, $450M in total value, from pre-seed to round E and M&A.",
    es: {
      role: "Socio Director",
      highlights: [
        "Abogado especializado en tecnología y startups",
        "Decenas de operaciones de venture capital por US$450 millones en total, desde pre-seed hasta Serie E y fusiones y adquisiciones",
        "Ex operador y gerente de proyectos",
        "Ex Ingeniero Jefe de la Armada de Israel",
      ],
    },
  },
  {
    name: "Dr. Franck Atlan",
    role: "Partner, Head of Malbec Health",
    group: "partners",
    highlights: [
      "Orthopedic and hand surgeon, board-certified in Israel, France and Europe",
      "Advised Israeli VCs on health-tech investments worth $650M in total",
      "Former Medical Scientist for digital health, Microsoft Israel",
      "Member, The Israeli Society for Health-Tech",
    ],
    photo: "/team/franck-atlan.jpg",
    linkedin: "https://www.linkedin.com/in/docatlan/",
    record: "Advised Israeli VCs on health-tech investments worth $650M in total.",
    es: {
      role: "Socio, Director de Malbec Health",
      highlights: [
        "Cirujano ortopédico y de mano, certificado en Israel, Francia y Europa",
        "Asesoró a fondos israelíes en inversiones en salud digital por US$650 millones en total",
        "Ex Científico Médico de salud digital en Microsoft Israel",
        "Miembro de la Sociedad Israelí de Health-Tech",
      ],
    },
  },
  {
    name: "Matias Dajcz",
    role: "Partner, Head of US & Latin America Investor Relations",
    group: "partners",
    highlights: [
      "30+ years in banking, fintech and digital assets across Latin America and the US",
      "Former CFO, CRO and Global VP of OTC at Ripio",
      "Based in Miami",
    ],
    photo: "/team/matias-dajcz.jpg",
    linkedin: "https://www.linkedin.com/in/mat%C3%ADas-dajcz-2031603/",
    location: "Miami",
    record: "30+ years in banking, fintech and digital assets; former CFO, CRO and Global VP of OTC at Ripio.",
    es: {
      role: "Socio, Director de Relaciones con Inversores para EE. UU. y América Latina",
      highlights: [
        "Más de 30 años en banca, fintech y activos digitales en América Latina y Estados Unidos",
        "Ex CFO, CRO y Global VP of OTC de Ripio",
        "Vive en Miami",
      ],
    },
  },

  // ───────────────────────────── Advisors
  {
    name: "Ido Almany",
    role: "Advisory Board",
    group: "advisors",
    highlights: ["CEO of Zoomd (TSXV: ZOMD)", "Former CEO of American Express Israel"],
    photo: "/team/ido-almany.jpg",
    linkedin: "https://www.linkedin.com/in/ido-almany/",
    es: {
      role: "Consejo Asesor",
      highlights: ["CEO de Zoomd (TSXV: ZOMD)", "Ex CEO de American Express Israel"],
    },
  },
  {
    name: "Javier Shocron",
    role: "Strategic Advisor",
    group: "advisors",
    highlights: ["Engineer and VC investor", "Chairman of the Unit 81 alumni association (AMIT)"],
    photo: "/team/javier-shocron.jpg",
    linkedin: "https://www.linkedin.com/in/javiershocron/",
    es: {
      role: "Asesor Estratégico",
      highlights: ["Ingeniero e inversor de venture capital", "Presidente de la asociación de egresados de la Unidad 81 (AMIT)"],
    },
  },
  {
    name: "Alejandro Stivelman",
    role: "Strategic Advisor",
    group: "advisors",
    highlights: [
      "Senior product leader at Latil.io; intelligence veteran",
      "Guides startups from MVP to exit across Argentina and Israel",
      "MBA, Tel Aviv University; founding investor in Malbec Ventures",
    ],
    photo: "/team/alejandro-stivelman.jpg",
    linkedin: "https://www.linkedin.com/in/alejandro-stivelman/",
    es: {
      role: "Asesor Estratégico",
      highlights: [
        "Líder de producto senior en Latil.io; veterano de inteligencia",
        "Acompaña startups desde el MVP hasta la salida en Argentina e Israel",
        "MBA de la Universidad de Tel Aviv; inversor fundador de Malbec Ventures",
      ],
    },
  },
  {
    name: "Dan Block",
    role: "Strategic Advisor",
    group: "advisors",
    highlights: [
      "Leads Catalytic Investing at Prime Coalition",
      "Former Partner at Mercy Corps Ventures",
      "Began his career at Goldman Sachs",
    ],
    photo: "/team/dan-block.jpg",
    linkedin: "https://www.linkedin.com/in/dan-block/",
    es: {
      role: "Asesor Estratégico",
      highlights: [
        "Lidera Catalytic Investing en Prime Coalition",
        "Ex Partner de Mercy Corps Ventures",
        "Comenzó su carrera en Goldman Sachs",
      ],
    },
  },
];

/** People in a group, in file order, without hidden entries. */
export const peopleIn = (groupKey: string): Person[] => people.filter((p) => p.group === groupKey && !p.hidden);

/** Groups that have at least one visible person, each with its people. */
export const team = teamGroups
  .map((g) => ({ ...g, people: peopleIn(g.key) }))
  .filter((g) => g.people.length > 0);

/** People shown in the team preview on the public home page. */
export const homeTeam: Person[] = team.filter((g) => g.onHome).flatMap((g) => g.people);
