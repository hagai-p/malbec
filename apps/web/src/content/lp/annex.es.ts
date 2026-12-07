/**
 * LP-ONLY. The three annexes of the LP site, in Argentine Spanish. English: annex.ts (same shape).
 * Only human-readable text changes here; figures, hrefs and keys match annex.ts.
 * The Bezos quotation stays in its original English.
 */
import {
  annexVc as annexVcEn,
  annexEco as annexEcoEn,
  annexVision as annexVisionEn,
  annexNav as annexNavEn,
} from "./annex";

export const annexDisclaimer: string =
  "Solo a título informativo. Esto no constituye una oferta de venta ni una solicitud de compra de ningún valor. Las inversiones de venture capital son ilíquidas, de alto riesgo y pueden implicar la pérdida de la totalidad del monto invertido. El rendimiento histórico de la clase de activo no es una guía del rendimiento futuro de ningún vehículo de Malbec Ventures. Los datos de mercado provienen de las fuentes de terceros citadas y no fueron verificados de forma independiente. Las valuaciones del portafolio, cuando se muestran, no están realizadas ni auditadas.";

/* ------------------------------------------------------------------ Anexo 1 */
export const annexVc: typeof annexVcEn = {
  quote: {
    short: "We have the best risk capital system in the world, by far. ... You can raise $50 million of seed capital to do something that only has a 10% chance of working. That's crazy.",
    highlight: "10% chance of working",
    long: "We have the best risk capital system in the world, by far. So people get confused about why does the United States have so much venture success, so much entrepreneurial success? Why are the big tech companies here and not somewhere else? ... There are a bunch of reasons for that, but the biggest one, eight of 10 points there, is that we have better risk capital. ... It's not the banking system. We have a good banking system, but so does Europe. ... You can raise $50 million of seed capital to do something that only has a 10% chance of working. That's crazy.",
    longLabel: "Leer el pasaje completo (en inglés)",
    who: "Jeff Bezos",
    where: "New York Times DealBook Summit, 4 de diciembre de 2024",
    href: "https://www.nytimes.com/live/2024/12/04/business/dealbook-summit-news",
  },
  opening: {
    headline: "Las compañías más valiosas del mundo empezaron como la apuesta arriesgada de alguien.",
    body: [
      "Bezos explicaba por qué tantas de las grandes compañías tecnológicas del mundo son estadounidenses. Su respuesta no fue el talento, las universidades ni los bancos. Fue un capital dispuesto a equivocarse nueve veces para acertar en grande una vez.",
      "Ese capital tiene nombre: venture capital. Esta página explica cómo funciona, cuánto exige en riesgo y paciencia, y qué les devolvió a los inversores que lo hacen bien.",
    ],
  },
  what: {
    headline: "Capital paciente para compañías que todavía no existen.",
    body: [
      "El venture capital es financiamiento de capital para compañías jóvenes y privadas con potencial de crecer mucho. Un fondo de venture capital reúne dinero de inversores, llamados limited partners, y un administrador profesional, el general partner, lo invierte en un portafolio de startups a lo largo de varios años.",
      "Tres cosas lo distinguen de otras inversiones. Primero, el inversor compra propiedad, no deuda: no hay intereses, ni garantías, ni cronograma de devolución. El retorno llega solo si la compañía tiene éxito y se vende o sale a la bolsa. Segundo, el dinero queda inmovilizado. Un fondo suele durar entre ocho y diez años, y los inversores no pueden retirarse en el camino. Tercero, el administrador participa activamente. Los buenos inversores de venture capital abren puertas, reclutan ejecutivos, ayudan a levantar la siguiente ronda y forman parte de los directorios.",
      "A cambio del riesgo y la espera, los inversores de venture capital son dueños de una parte de las compañías antes que el resto del mercado.",
    ],
    stepsTitle: "Cómo funciona un fondo, en cinco pasos",
    steps: [
      { title: "Comprometer", text: "Los inversores comprometen capital en el fondo. El administrador invierte su propio dinero junto a ellos." },
      { title: "Invertir", text: "Durante los primeros tres o cuatro años, el fondo compra participaciones minoritarias en compañías early-stage." },
      { title: "Construir", text: "El administrador trabaja con los fundadores y reserva capital para volver a invertir en las compañías que están ganando." },
      { title: "Salir", text: "Las compañías se venden o cotizan en bolsa, en general entre cinco y diez años después de la primera inversión." },
      { title: "Distribuir", text: "Lo obtenido vuelve a los inversores. El administrador participa de la ganancia solo después de que los inversores recuperan su capital." },
    ],
    stagesTitle: "Las etapas",
    stagesHead: ["Etapa", "Qué tiene la compañía", "Para qué es el dinero"],
    stages: [
      ["Pre-seed", "Un equipo y una idea, a veces un prototipo", "Construir el primer producto"],
      ["Seed", "Un producto que funciona y los primeros clientes", "Demostrar que los clientes lo quieren"],
      ["Serie A", "Ingresos repetibles", "Armar el motor de ventas y el equipo"],
      ["Crecimiento (Serie B en adelante)", "Un negocio que escala", "Expandirse a nuevos mercados y productos"],
    ],
    malbecStages: "Malbec Ventures invierte en las tres primeras etapas, de pre-seed a Serie A, donde los precios de entrada son más bajos y el trabajo del administrador pesa más.",
  },
  powerLaw: {
    headline: "Unas pocas compañías marcan toda la diferencia.",
    body: [
      "En la mayoría de las inversiones, los resultados se agrupan alrededor de un promedio. En venture capital, no. La mayoría de las startups fracasan o devuelven poco. Un número pequeño devuelve diez, cincuenta o cien veces lo invertido, y esas pocas generan la mayor parte de la ganancia de todo el portafolio. Los inversores lo llaman la ley de potencia (power law).",
      "Los números son contundentes. En un estudio de más de 21.000 financiamientos de venture capital en Estados Unidos, casi dos tercios perdieron dinero y solo alrededor del 4% devolvió diez veces la inversión o más. Datos de Horsley Bridge, inversor en cientos de fondos de venture capital desde 1985, muestran que alrededor del 6% de las inversiones generó cerca del 60% de todos los retornos.",
      "Esto cambia cómo tiene que pensar un inversor de venture capital. El objetivo no es evitar pérdidas. Es asegurarse de que el portafolio esté en condiciones de tener uno o dos de esos casos excepcionales, y de tener una participación suficiente cuando aparezcan.",
    ],
    chartTitle: "100 financiamientos de venture capital, según resultado",
    groups: [
      { label: "Perdieron dinero (menos de 1x)", n: 65 },
      { label: "Devolvieron entre 1x y 10x", n: 31 },
      { label: "Devolvieron 10x o más", n: 4 },
    ],
    annotation: "Este 4% explica los retornos.",
    curves: {
      title: "Dos curvas con las que vive todo inversor de venture capital",
      illustrative: "Formas ilustrativas, no datos de Malbec.",
      tail: {
        title: "La cola larga",
        text: "Si se ordenan las compañías de un portafolio de la mejor a la peor, la primera o las dos primeras devuelven más que todas las demás juntas; el resto forma una cola larga y plana, cerca o por debajo de lo invertido. Por eso un fondo de venture capital necesita suficientes compañías para dar con un caso excepcional, y reservas para acompañarlo.",
        x: "Compañías, de la mejor a la peor", y: "Múltiplo devuelto",
      },
      j: {
        title: "La curva J",
        text: "El valor de un fondo suele bajar en sus primeros años: primero vienen las comisiones y los costos de armado, las compañías débiles se ajustan temprano y las ganadoras tardan años en revalorizarse. Después el valor sube, a medida que las mejores compañías levantan rondas más grandes y llegan a un exit. La paciencia es parte del retorno.",
        x: "Años desde el primer cierre", y: "Valor neto para los inversores", zero: "Capital invertido",
      },
    },
    caption: "Redondeado a partir de los dos hallazgos principales: casi dos tercios de los financiamientos perdieron dinero; alrededor del 4% devolvió 10x o más. El grupo del medio es el resto.",
    source: "Correlation Ventures, análisis de 21.640 financiamientos de venture capital en Estados Unidos con salida entre 2004 y 2013 (las actualizaciones de 2019 y 2023 encontraron la misma forma). Datos de Horsley Bridge publicados por Andreessen Horowitz, 2015.",
  },
  risks: {
    headline: "Alto riesgo, dicho con claridad.",
    intro: "El venture capital está en el extremo del espectro de riesgo. Un inversor debería entrar sabiendo exactamente cuáles son los riesgos.",
    items: [
      { title: "Pérdida de capital", text: "La mayoría de las compañías early-stage fracasan. En un portafolio típico, más de la mitad de las inversiones devuelve menos de lo invertido, y algunas no devuelven nada." },
      { title: "Iliquidez", text: "El capital queda inmovilizado durante la vida del fondo, en general entre ocho y diez años. No hay un mercado disponible donde vender." },
      { title: "Espera larga, tiempos desparejos", text: "Las pérdidas suelen aparecer temprano y las ganadoras tardan años en madurar. El valor reportado del fondo normalmente baja antes de subir (la curva J)." },
      { title: "Dispersión entre administradores", text: "La brecha entre los mejores y los peores fondos de venture capital es mucho más amplia que en los mercados públicos. Elegir al administrador importa más que elegir la clase de activo." },
      { title: "Concentración", text: "El resultado de un fondo depende de un puñado de compañías. Perderse las ganadoras, o tener muy poco de ellas, define el resultado." },
      { title: "Dilución", text: "Las rondas de financiamiento posteriores reducen la participación de los primeros inversores, salvo que vuelvan a invertir." },
      { title: "Incertidumbre de valuación", text: "Hasta que una compañía se vende, su valor es una estimación. Las valuaciones intermedias no están realizadas y pueden moverse en cualquier dirección." },
      { title: "Macroeconomía y moneda", text: "Las startups están expuestas a los ciclos de financiamiento, a las tasas de interés y, en la inversión transfronteriza, a las condiciones económicas y cambiarias locales." },
    ],
    closing: "Por estas razones, el venture capital es adecuado solo para inversores que pueden permitirse perder el monto invertido y dejarlo intacto durante muchos años. Normalmente es una parte pequeña de un portafolio diversificado.",
  },
  mitigation: {
    headline: "El riesgo no se puede eliminar.",
    headlineEm: "Se puede gestionar.",
    intro: "Los inversores de venture capital con experiencia no intentan evitar el fracaso. Arman una estructura en la que los fracasos son tolerables y las ganadoras se tienen en tamaño. Estas son las herramientas, y cómo las aplica Malbec Ventures.",
    head: ["Herramienta", "Cómo funciona", "En Malbec Ventures"],
    rows: [
      ["Diversificación", "Suficientes compañías para darle margen a la ley de potencia, en distintos sectores, etapas y añadas", "10–15 compañías en el POC y 20–25 en Malbec 1, en dos ecosistemas y varios sectores"],
      ["Selectividad", "Ver muchas compañías e invertir en muy pocas", "Más de 250 startups analizadas para armar un portafolio de 7"],
      ["Primeros tickets chicos, follow-ons reservados", "Empezar con poco y después poner más capital detrás de las compañías que demuestran su valor", "Alrededor del 35% del capital invertible de Malbec 1 reservado para inversiones de follow-on"],
      ["Precio de entrada", "Cuanto más baja la valuación de entrada, más margen para el múltiplo", "Entrada early-stage en Israel y en Argentina, donde las valuaciones seed están muy por debajo de los niveles de Estados Unidos"],
      ["Coinversores", "Invertir junto a fondos consolidados suma due diligence, capital y credibilidad", "Las compañías del portafolio tienen como coinversores a fondos reconocidos de Israel y América Latina"],
      ["Apoyo activo", "Contactos, contrataciones, rondas de follow-on, trabajo en directorios", "Socios en el terreno en los dos ecosistemas, con una red que abarca gobierno, academia, industria y egresados de la tecnología de defensa"],
      ["Estructura y moneda", "Una estructura de fondo conocida, gobierno profesional e inversiones en moneda dura", "Inversiones en dólares estadounidenses; el POC se mantiene en fideicomiso con IBI Capital como fiduciario"],
    ] as [string, string, string][],
  },
  delivered: {
    headline: "En el largo plazo, el venture capital pagó su riesgo. No de forma pareja, ni todos los años.",
    body: [
      "El índice de referencia del venture capital en Estados Unidos es el Cambridge Associates US Venture Capital Index, que agrupa los retornos netos de fondos institucionales de venture capital. En los 15 y 20 años hasta fines de 2025 rindió 15,5% y 12,9% anual, por encima de la inversión equivalente en el S&P 500. En los últimos 10 años quedó a la par del S&P 500, y en los últimos tres y cinco años quedó por detrás de un mercado público muy fuerte.",
      "De ahí salen dos lecciones. El venture capital premia la paciencia: su caso se demuestra en décadas, no en trimestres. Y el promedio esconde una dispersión amplia. Los mejores fondos rindieron mucho más que el índice y los más débiles perdieron dinero; por eso el acceso, la selección y el precio de entrada importan tanto.",
    ],
    chartTitle: "Retornos netos anualizados al 31 de diciembre de 2025",
    horizons: ["1 año", "3 años", "5 años", "10 años", "15 años", "20 años", "25 años"],
    series: [
      { name: "US Venture Capital Index", values: [21.1, 8.7, 10.2, 14.9, 15.5, 12.9, 8.1] },
      { name: "S&P 500 (equivalente de mercado público)", values: [18.0, 22.8, 14.8, 15.0, 14.2, 11.3, 9.9] },
      { name: "Nasdaq (equivalente de mercado público)", values: [21.3, 31.1, 14.0, 17.8, 16.7, 13.7, 11.7] },
      { name: "Russell 2000 (equivalente de mercado público)", values: [13.3, 13.8, 6.8, 9.7, 9.7, 8.6, 8.8] },
    ],
    chartHorizons: [2, 3, 4, 5], // 5, 10, 15 y 20 años en el gráfico; la tabla muestra todos
    tableLabel: "Ver la tabla completa",
    source: "Cambridge Associates, US PE/VC Benchmark Commentary, año calendario 2025 (publicado en julio de 2026). Retornos agrupados por horizonte, netos de comisiones, gastos y carried interest. Índices públicos sobre una base de equivalente de mercado público modificado (mPME). La cifra a 25 años arranca en el pico de la burbuja puntocom.",
    caveat: "Estas cifras describen la clase de activo en Estados Unidos en su conjunto. Son históricas, no son un pronóstico y no dicen nada sobre lo que rendirá ningún vehículo de Malbec Ventures.",
    tiles: [
      { value: "~US$320.000M", label: "inversión de venture capital en Estados Unidos en 2025, en más de 15.000 operaciones: el segundo año más alto registrado", note: "NVCA 2026 Yearbook; PitchBook-NVCA Venture Monitor" },
      { value: "US$515.800M", label: "inversión de venture capital en Estados Unidos en los primeros nueve meses de 2026, ya un récord; el 82,7% fue a compañías de IA", note: "PitchBook-NVCA Venture Monitor, Q3 2026" },
      { value: "859", label: "unicornios respaldados por venture capital en Estados Unidos, valuados en US$4,34 millones de millones", note: "NVCA 2026 Yearbook" },
    ],
  },
  economy: {
    headline: "Una clase de activo chica que construye una parte grande del futuro.",
    body: [
      "El venture capital es una parte chica del sistema financiero y una parte grande de cómo se construyen las nuevas industrias. Un estudio de Stanford sobre compañías públicas de Estados Unidos encontró que las respaldadas por venture capital eran menos de un quinto de las compañías cotizantes, pero explicaban el 42% de todo el gasto en investigación y desarrollo y empleaban a unos cuatro millones de personas. Entre las compañías fundadas desde 1979, las respaldadas por venture capital representaban el 57% del valor de mercado y el 82% del gasto en I+D.",
      "Apple, Amazon, Google, Nvidia y Tesla empezaron con financiamiento de venture capital. También la mayoría de las herramientas con las que funciona la economía moderna.",
      "Israel es el ejemplo nacional más claro. Un programa del gobierno llamado Yozma impulsó los primeros fondos de venture capital del país en 1993. Una generación después, la alta tecnología genera el 18,3% del PBI de Israel y el 58% de sus exportaciones, unos US$85.000 millones por año, y emplea a alrededor de 400.000 personas. En 2025 el sector aportó la mitad del crecimiento económico del país.",
      "Ese es el modelo que Malbec Ventures conoce desde adentro, y la razón por la que creemos que se puede volver a aplicar.",
    ],
    tiles: [
      { value: "42%", label: "del gasto en I+D de las compañías públicas de Estados Unidos viene de compañías respaldadas por venture capital", note: "Gornall y Strebulaev, Stanford GSB (datos hasta 2013)" },
      { value: "57%", label: "del valor de mercado entre las compañías públicas de Estados Unidos fundadas desde 1979", note: "Mismo estudio" },
      { value: "18,3%", label: "alta tecnología israelí como porcentaje del PBI, 2025", note: "Israel Innovation Authority, State of High-Tech 2026" },
      { value: "58%", label: "alta tecnología israelí como porcentaje de las exportaciones, 2025 (unos US$85.000 millones)", note: "Mismo informe" },
    ],
    timeline: [
      { year: "1993", text: "Yozma impulsa los primeros fondos de venture capital de Israel" },
      { year: "2025", text: "La alta tecnología es el 58% de las exportaciones de Israel" },
    ],
  },
  bridge: {
    headline: "El modelo funciona. La pregunta es dónde aplicarlo ahora.",
    body: "El venture capital construyó Silicon Valley y después construyó la economía de Israel. El próximo anexo compara a Israel con un país que tiene el talento y al que todavía le falta el capital: Argentina.",
    cta: "Comparar los dos ecosistemas",
  },
  heads: {
    what: "Qué es el venture capital", powerLaw: "La ley de potencia", risks: "El perfil de riesgo", mitigation: "Cómo se gestiona el riesgo",
    delivered: "Lo que rindió la clase de activo", economy: "Por qué importa para la economía",
  },
};

/* ------------------------------------------------------------------ Anexo 2 */
export const annexEco: typeof annexEcoEn = {
  opening: {
    subhead: "Israel construyó uno de los mercados de venture capital más profundos del mundo. Argentina construyó compañías de nivel mundial casi sin uno.",
    body: [
      "En el mapa, Israel y Argentina no se parecen en nada. Uno tiene diez millones de habitantes en el Mediterráneo oriental; la otra, cuarenta y seis millones en el extremo de América del Sur. Pero comparten algo que a un inversor early-stage le importa más que la geografía: una concentración inusual de ingenieros y fundadores que construyen para mercados globales desde el primer día.",
      "Lo que los separa es el capital. En 2025 las startups israelíes levantaron US$15.600 millones. Las argentinas, unos US$450 millones. Esa brecha es la oportunidad para la que se creó este fondo.",
    ],
    israel: { value: "US$15.600M", label: "levantados por startups israelíes en 2025" },
    argentina: { value: "~US$450M", label: "levantados por startups argentinas en 2025" },
  },
  scoreboard: {
    headline: "Los dos ecosistemas de un vistazo",
    head: ["Indicador", "Israel", "Argentina", "Fuente y período"],
    rows: [
      ["Población", "Unos 10 millones", "Unos 46 millones", "Estadísticas nacionales, redondeadas"],
      ["Financiamiento privado a tecnología, 2025", "US$15.600 millones", "Unos US$450 millones", "Startup Nation Central; estimación de Malbec"],
      ["Financiamiento por habitante, 2025", "Unos US$1.540", "Unos US$10", "Cálculo de Malbec a partir de las dos filas anteriores"],
      ["Financiamiento en lo que va de 2026", "US$12.800 millones, de enero a noviembre", "Más de US$400 millones en los primeros cinco meses", "IVC-LeumiTech vía Globes, 1 dic 2026; ARCAP vía La Nación, junio 2026"],
      ["Exits, 2025", "Unos US$74.000 millones en M&A", "99 operaciones de M&A por unos US$8.000 millones (2025)", "Startup Nation Central; informe Tech M&A de Valio Ventures"],
      ["Unicornios", "Más de 100 de fundadores israelíes, acumulados", "11 a 12 de fundadores argentinos", "Informe de ecosistemas de Malbec (feb 2026); listados de prensa"],
      ["Fondos de venture capital activos", "Unos 800", "Unos 30", "Cifras maestras de Malbec"],
      ["Ranking global de ecosistemas", "Tel Aviv: puesto 4 en el mundo, valuado en US$250.000 millones", "Fuera del top 40 global", "Startup Genome, Global Startup Ecosystem Report 2026"],
      ["Nuevas startups por año", "Unas 775 (2025)", "Unas 160", "Israel Innovation Authority; presentación de Malbec para la Embajada, con datos de Dealroom"],
      ["Compañía emblemática", "Wiz, adquirida por Google por US$32.000 millones", "MercadoLibre, la compañía más valiosa de América Latina", "Información pública"],
    ] as [string, string, string, string][],
    note: "Nota sobre el financiamiento de Israel en 2025: las fuentes difieren según el método. Startup Nation Central informa US$15.600 millones, la Israel Innovation Authority unos US$14.600 millones e IVC-LeumiTech US$10.700 millones. La cifra de 2026 en lo que va del año es de IVC-LeumiTech y no es directamente comparable con los US$15.600 millones.",
  },
  gap: {
    headline: "Más de cien a uno",
    body: [
      "Por habitante, Israel invirtió unos US$1.540 en sus startups en 2025. Argentina invirtió unos US$10. Ninguna diferencia de talento explica una brecha de ese tamaño. Es una diferencia en la oferta de venture capital.",
      "También se ve en la forma del mercado. En Argentina, el 88% de todas las rondas de 2025 fueron de menos de US$5 millones, y más de la mitad fueron pre-seed. El país tiene unos 30 fondos de venture capital activos; Israel, unos 800. En Tel Aviv, una buena compañía seed elige entre muchos inversores. En Buenos Aires, quizás conozca solo a unos pocos.",
      "Y la brecha empieza a cerrarse. Las startups argentinas levantaron más de US$400 millones solo en los primeros cinco meses de 2026.",
    ],
    chartTitle: "Financiamiento de venture capital por habitante, 2025",
    bars: [
      { label: "Israel", value: 1540, text: "~US$1.540", detail: "US$15.600M ÷ unos 10,1 millones de habitantes" },
      { label: "Argentina", value: 10, text: "~US$10", detail: "unos US$450M ÷ unos 46 millones de habitantes" },
    ],
    ratio: "más de 100×",
    source: "Startup Nation Central; estimación de Malbec para Argentina; estadísticas nacionales de población. Cálculo de Malbec.",
  },
  economy: {
    headline: "Lo que la tecnología ya significa para cada país",
    head: ["Indicador", "Israel", "Argentina", "Fuente"],
    rows: [
      ["Tecnología como porcentaje de las exportaciones", "58%, unos US$85.000 millones (2025)", "Servicios basados en conocimiento: US$9.600 millones en 2025 y US$10.100 millones en los 12 meses a marzo de 2026. El tercer complejo exportador del país", "Israel Innovation Authority 2026; Argencon"],
      ["Tecnología como porcentaje del PBI", "18,3% (2025)", "No se publica sobre una base comparable", "Israel Innovation Authority 2026"],
      ["Empleo en tecnología", "Unas 400.000 personas, el 11,4% de todos los empleos", "285.000 empleos en la economía del conocimiento; 162.598 profesionales de software, un récord", "Israel Innovation Authority 2026; Argencon; CESSI, Q1 2026"],
      ["Gasto en I+D", "6,8% del PBI, el más alto de la OCDE (2024)", "Sin comparación", "OCDE, marzo 2026"],
      ["Centros de I+D de multinacionales", "511", "Hubs de delivery global de Globant, Accenture, Google, SAP y otras", "Israel Innovation Authority 2026; informe de Malbec"],
      ["Participación extranjera en el financiamiento de venture capital", "Alrededor del 70%", "Alta; la mayoría de las rondas grandes se lideran desde el exterior", "Israel Innovation Authority 2026; ARCAP"],
    ] as [string, string, string, string][],
    closing: "La tecnología ya es la principal exportación de Israel. En Argentina es la tercera, detrás del agro y la energía, y crece a más del 10% anual.",
  },
  talent: {
    headline: "Dos escuelas distintas. Grandes fundadores en las dos.",
    rows: [
      ["Dónde se forma el talento", "Unidades militares de tecnología de élite (8200, 81, Talpiot) y universidades de investigación: Technion, Universidad Hebrea, Universidad de Tel Aviv, Instituto Weizmann", "Un sistema universitario público y gratuito con más de dos millones de estudiantes. Universidad de Buenos Aires, ITBA, UTN, Córdoba. La red de investigación del CONICET"],
      ["Conocido por", "Ciberseguridad, IA, semiconductores, tecnología de defensa, salud digital", "Fintech, e-commerce, servicios de software, biotecnología, agtech"],
      ["Inglés", "El inglés de nivel profesional es estándar en tecnología", "N.º 1 en América Latina y n.º 26 en el mundo en dominio del inglés (EF EPI 2026)"],
      ["Huso horario", "Siete horas por delante de Nueva York", "Una a dos horas por delante de Nueva York: una jornada laboral completa en común con Estados Unidos"],
      ["Prueba en el exterior", "Wiz, CyberArk, Mobileye, Check Point, monday.com", "MercadoLibre, Globant, Auth0 (adquirida por Okta por US$6.500 millones), Vercel, Ualá"],
      ["Perfil del fundador", "Técnico, rápido, global desde el primer día porque el mercado local es chico", "Ingenioso, eficiente con el capital, acostumbrado a construir en medio de la volatilidad"],
    ] as [string, string, string][],
    closing: "Los fundadores israelíes aprenden a construir bajo presión en el ejército. Los argentinos lo aprenden en la economía. Los dos producen gente que hace mucho con poco, que es exactamente lo que busca un inversor early-stage.",
  },
  cost: {
    headline: "El mismo dólar rinde más",
    body: [
      "Una compañía early-stage en Argentina puede operar con aproximadamente un tercio del costo de la misma compañía en Israel. Una ronda seed de US$1 millón que le da a una startup israelí alrededor de un año de runway le puede dar a un equipo argentino dos años o más.",
      "Los precios de entrada lo reflejan. Según nuestra estimación, una ronda seed típica en Israel se valúa entre US$7 y US$8 millones. En Argentina está más cerca de US$3 millones, y en Estados Unidos, muy por encima de US$12 millones.",
    ],
    runwayTitle: "Runway con una ronda seed de US$1 millón (estimaciones de Malbec)",
    runway: [
      { label: "Israel", lo: 10, hi: 16, mid: 13 },
      { label: "Argentina", lo: 25, hi: 47, mid: 36 },
    ],
    months: "meses",
    tableLabel: "Estimaciones de Malbec",
    head: ["Estimaciones de Malbec", "Israel", "Argentina", "Relación"],
    rows: [
      ["Desarrollador senior, costo anual", "US$100.000 a US$150.000", "US$48.000 a US$60.000", "unos 2,2 a 1"],
      ["Desarrollador promedio, costo anual", "US$84.000 a US$90.000", "US$30.000 a US$34.000", "unos 2,8 a 1"],
      ["Burn mensual, equipo de 8 a 10", "US$61.000 a US$96.500", "US$21.300 a US$40.000", "unos 2,5 a 3 a 1"],
      ["Runway con una ronda seed de US$1 millón", "10 a 16 meses", "25 a 47 meses", ""],
      ["Valuación seed típica", "US$7 a US$8 millones", "unos US$3 millones", ""],
    ] as [string, string, string, string][],
    source: "Malbec Ventures, Israel and Argentina Hi-Tech Ecosystem Comparative Report (febrero de 2026) y estimaciones de mercado de Malbec. Como comparación, valuación pre-money mediana de una ronda seed en Estados Unidos: US$18,3 millones en lo que va de 2026 (PitchBook-NVCA Venture Monitor, Q3 2026).",
  },
  mirror: {
    headline: "La Argentina de hoy se parece al Israel de hace una generación",
    body: [
      "En los años sesenta, tres cuartas partes de las exportaciones de Israel eran agrícolas, y la naranja de Jaffa era la cara del país ante el mundo. Hoy el agro es alrededor del 2% de las exportaciones y la alta tecnología, el 58%.",
      "Lo que cambió no fue el talento. Fue la llegada del venture capital, empezando por un programa del gobierno de US$100 millones en 1993 que impulsó los primeros fondos.",
      "La Argentina de hoy exporta sobre todo lo que produce la tierra: alrededor del 60% de sus exportaciones son agroindustriales. Pero los servicios basados en conocimiento ya llegaron a cerca del 10%, y son la parte que más crece. El talento está. Lo que falta es la capa de financiamiento, y eso es lo que Israel sabe construir.",
    ],
    bars: [
      { label: "Israel, años sesenta", agriculture: 75, tech: 0 },
      { label: "Israel, 2025", agriculture: 2, tech: 58 },
      { label: "Argentina, 2025", agriculture: 60, tech: 10 },
    ],
    arrow: "Una generación, un catalizador",
    regime: {
      title: "Argentina con Milei: el nuevo régimen económico",
      intro: "Desde diciembre de 2023, el gobierno del presidente Javier Milei llevó la economía hacia la estabilidad y la apertura.",
      points: [
        { value: "211% → 33%", text: "inflación anual, de diciembre de 2023 a octubre de 2026; inflación mensual de alrededor del 2%" },
        { value: "Superávit", text: "presupuesto nacional con superávit en 2024, el primero desde 2010" },
        { value: "Abril de 2025", text: "fin del cepo cambiario para personas, con un nuevo programa con el FMI" },
        { value: "RIGI", text: "30 años de estabilidad fiscal, aduanera y cambiaria para grandes inversiones en energía, minería, infraestructura y centros de datos" },
      ],
      caveat: "No todo está resuelto: la pobreza bajó del 41,7% (segundo semestre de 2023) al 28,2% (segundo semestre de 2025), volvió a subir al 32,3% en el primer semestre de 2026, y los salarios reales todavía se están recuperando.",
      source: "INDEC (precios al consumidor; pobreza e indigencia); Ministerio de Economía (resultado fiscal 2024); FMI (programa de abril de 2025); Ley 27.742 (RIGI).",
    },
    source: "Presentaciones de Malbec Ventures (agosto de 2026), con datos de Israel Innovation Authority State of High-Tech 2026, Argencon 2025 y datos históricos de exportaciones.",
  },
  fair: {
    headline: "Fortalezas y desafíos, de los dos lados",
    head: ["", "Fortalezas", "Desafíos"],
    rows: [
      ["Israel", "Mercados de capital profundos y fundadores seriales. Liderazgo mundial en ciberseguridad y una posición fuerte en IA. Exits récord en 2025. El financiamiento de 2026 va alrededor de un 50% por encima de 2025", "Costos altos y valuaciones exigentes. La cantidad de empleados en I+D cayó en 2025 por primera vez en una década. La creación de nuevas startups está en alrededor de la mitad de su pico de 2014. Mercado local chico. Riesgo político y de seguridad"],
      ["Argentina", "Talento de ingeniería abundante y accesible. Capacidad probada para construir compañías globales. Valuaciones de entrada bajas y poca competencia por las inversiones. La misma jornada laboral que Estados Unidos. Impulso en 2026", "Un mercado local de venture capital poco profundo, con pocos inversores de etapas avanzadas. Una historia de volatilidad macroeconómica y cambiaria. El financiamiento cayó en 2025 antes de recuperarse. Menos fundadores seriales con experiencia y menos exits hasta ahora"],
    ] as [string, string, string][],
    source: "Israel Innovation Authority, State of High-Tech 2026; IVC-LeumiTech (septiembre de 2026); ARCAP-EY Panorama 2026.",
  },
  fit: {
    headline: "Lo que uno tiene, el otro lo necesita",
    israelHead: "Israel aporta", argentinaHead: "Argentina aporta",
    rows: [
      ["Un modelo de venture capital de 35 años: cómo llevar una compañía de la idea a la adquisición o la IPO", "Fundadores e ingenieros de nivel mundial a una fracción del costo"],
      ["Tecnología profunda en ciberseguridad, IA, agro, energía y salud", "Grandes industrias tradicionales que la necesitan: agronegocios, energía, finanzas, salud"],
      ["Inversores, compradores y un camino hacia los mercados de capital de Estados Unidos", "Una base natural para vender en toda América Latina, en un huso horario compatible con Estados Unidos"],
      ["Compañías que necesitan bajar el burn y encontrar nuevos mercados", "Compañías que necesitan capital, gobierno corporativo y un camino hacia la escala global"],
    ] as [string, string][],
    body: "Malbec Ventures invierte en los dos lados de ese intercambio: startups israelíes que escalan con talento argentino y clientes latinoamericanos, y startups argentinas que crecen con capital y know-how israelíes.",
  },
  bridge: { headline: "Dos ecosistemas. Un puente.", cta: "Ver la visión" },
  heads: { scoreboard: "El tablero", gap: "La brecha de capital", economy: "La economía detrás de los números", talent: "Talento", cost: "Costo y precio de entrada", mirror: "El espejo", fair: "Un panorama justo", fit: "Por qué encajan" },
};

/* ------------------------------------------------------------------ Anexo 3 */
export const annexVision: typeof annexVisionEn = {
  hero: {
    subhead: "La firma de venture capital líder que une Israel y América Latina.",
    body: "El 29 de noviembre de 2026, El Al voló por primera vez sin escalas de Tel Aviv a Buenos Aires. Dieciséis horas, la ruta más larga en la historia de la aerolínea. Los dos países nunca estuvieron tan cerca. Estamos construyendo la firma que hace el mismo viaje para el capital, la tecnología y los fundadores.",
    mapAlt: "Mapa con las rutas aéreas que unen Tel Aviv, Buenos Aires y Miami.",
    cities: [
      { key: "tlv", name: "Tel Aviv", tz: "Asia/Jerusalem" },
      { key: "eze", name: "Buenos Aires", tz: "America/Argentina/Buenos_Aires" },
      { key: "mia", name: "Miami", tz: "America/New_York" },
    ],
    legs: [
      { from: "Tel Aviv", to: "Buenos Aires", km: "unos 12.250 km", label: "Tecnología y el modelo de venture capital" },
      { from: "Buenos Aires", to: "Miami", km: "unos 7.120 km", label: "Talento y compañías, rumbo al mercado de Estados Unidos" },
      { from: "Miami", to: "Tel Aviv", km: "unos 10.610 km", label: "Capital y clientes" },
    ],
    localTime: "hora local",
    source: "El primer vuelo sin escalas de El Al de Tel Aviv a Buenos Aires partió el 29 de noviembre de 2026 y aterrizó en Ezeiza el 30 de noviembre tras unas 16 horas (Times of Israel; VINnews, 30 de noviembre de 2026). Distancias ortodrómicas calculadas a partir de las coordenadas de los aeropuertos. Sin vinculación con El Al.",
  },
  manifesto: {
    headline: "Exportamos un modelo.",
    paragraphs: [
      "Israel alguna vez exportó naranjas. Después aprendió a exportar conocimiento, y un país sin recursos naturales se convirtió en una de las grandes economías tecnológicas del mundo. Lo que marcó la diferencia fue el venture capital.",
      "Argentina tomó una uva francesa a la que le costaba prosperar en su tierra y la convirtió en un ícono global. El Malbec es la prueba de que Argentina puede tomar conocimiento de otro lugar y llevarlo a nivel mundial.",
      "Le pusimos a la firma el nombre de esa uva. Nuestro trabajo es llevar el modelo de venture capital de Israel al talento de Argentina y, con Buenos Aires como puerta de entrada, a toda América Latina; y después llevar al mundo las compañías que construyan juntos.",
    ],
    last: "El próximo Malbec no va a crecer en una viña.",
  },
  cities: {
    headline: "Cada ciudad hace lo que mejor sabe hacer",
    items: [
      { key: "tlv", city: "Tel Aviv", role: "El modelo", text: "Treinta y cinco años convirtiendo startups en compañías globales. Tecnología profunda, inversores con experiencia y la costumbre de pensar en global desde el primer día." },
      { key: "eze", city: "Buenos Aires", role: "El talento", text: "Ingenieros y fundadores de nivel mundial, una cultura del ingenio y la puerta de entrada a las mayores industrias de América Latina." },
      { key: "mia", city: "Miami", role: "La puerta", text: "Donde América Latina se encuentra con el capital y los clientes de Estados Unidos. Nuestra base para la relación con inversores en todo el continente americano." },
    ],
  },
  offices: {
    headline: "Una firma, tres direcciones",
    body: "Donde sea que un fundador o un inversor nos encuentre, la experiencia es la misma: un equipo senior y chico, una conversación directa y una red que llega a las dos regiones.",
    illustrative: "Ilustrativo",
    views: { tlv: "El Mediterráneo y el skyline de Tel Aviv", eze: "Una calle arbolada con jacarandás en flor", mia: "La bahía de Biscayne y las torres de Brickell" },
  },
  founders: {
    headline: "Fundadores de todas las regiones, haciendo negocios juntos",
    body: [
      "El verdadero producto de una firma de venture capital es la mesa a la que sienta a la gente. Un fundador israelí de agritech conoce a un productor ganadero argentino. Un equipo de ingeniería de Buenos Aires desarrolla para una startup de energía de Tel Aviv. Un family office de Miami respalda a los dos.",
      "Cada compañía de nuestro portafolio ya vive sobre ese puente: tecnología israelí que resuelve problemas latinoamericanos, talento argentino que escala compañías israelíes y fundadores argentinos que construyen para el mundo.",
    ],
    seats: { il: "Desde Israel", ar: "Desde Argentina", us: "Desde Estados Unidos" },
    links: [
      "Tecnología israelí, clientes latinoamericanos",
      "Ingeniería argentina, compañías israelíes",
      "Capital de Estados Unidos, para los dos lados",
    ],
    portfolio: "Hoy sobre el puente",
  },
  building: {
    headline: "La firma que estamos construyendo",
    intro: "Queremos que Malbec Ventures sea la primera llamada para tres tipos de personas.",
    items: [
      { who: "Para los fundadores", text: "el inversor que puede abrirles Tel Aviv, Buenos Aires y el mercado de Estados Unidos al mismo tiempo." },
      { who: "Para los inversores", text: "una única vía, con administración profesional, hacia dos de los ecosistemas tecnológicos con más talento y menos conectados del mundo." },
      { who: "Para los dos países", text: "un puente que funciona y que convierte talento en compañías, compañías en exportaciones y exportaciones en empleos calificados." },
    ],
  },
  closing: { headline: "Donde Israel y América Latina innovan juntos.", body: "Sumate a la ruta.", cta: "Hablemos", subject: "Malbec Ventures — sumarme a la ruta" },
  imagesNote: "Las imágenes de esta página son ilustraciones.",
};

export const annexNav: typeof annexNavEn = { label: "Anexos", items: [
  { href: "/lp/annex/venture-capital", label: "El VC como clase de activo" },
  { href: "/lp/annex/israel-argentina", label: "Israel y Argentina" },
  { href: "/lp/annex/vision", label: "La visión" },
] };
