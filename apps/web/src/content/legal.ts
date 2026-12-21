export type LegalDoc = { title: string; sections: { heading: string; body: string[] }[] };

/** DRAFT wording, to be reviewed and finalised by Hagai as counsel before launch. */
export const legal: Record<string, LegalDoc> = {
  privacy: {
    title: "Privacy notice",
    sections: [
      {
        heading: "Who we are",
        body: ["This website is operated by Malbec Ventures. You can reach us at hagai@malbec.ventures."],
      },
      {
        heading: "What we collect",
        body: [
          "When you send us a message or tell us about your company, we collect the details you choose to give us: your name, email address, organisation and the content of your message.",
          "We collect basic, aggregated usage information about visits to this site in order to keep it working and improve it.",
        ],
      },
      {
        heading: "Analytics",
        body: [
          "We measure how this site is used: which pages are visited, how long they are read, which links are clicked, and where visitors come from (for example a link we shared on LinkedIn). We use this only in aggregate, to understand what is useful and improve the site.",
          "For this basic measurement we do not use cookies or similar storage on your device, and we do not store your IP address. Each visit is counted with a code derived from your connection that changes every day, so visits cannot be linked from one day to the next or to you. We record only your country and the type of device.",
          "The site is hosted by Vercel, which also provides anonymous visit statistics on our behalf. Usage records are deleted after 13 months.",
          "Only if you accept on the cookie banner, we also use PostHog (PostHog Inc., with data stored in the European Union) for more detailed analytics: PostHog sets a cookie and uses your browser's local storage to recognise your browser across visits, records the pages you view and the links you click, and may record an anonymised replay of how you use the page, with anything typed into forms hidden. If you decline, PostHog is not loaded and nothing is stored. You can change your choice at any time under Cookie settings at the bottom of each page.",
        ],
      },
      {
        heading: "How we use it",
        body: [
          "We use your details to reply to you, to evaluate investment opportunities you share with us, and to keep a record of our correspondence. We do not sell personal information.",
          "We share information with service providers who host this site and store its data on our behalf, and where the law requires it.",
        ],
      },
      {
        heading: "Your choices",
        body: ["You can ask us to show you, correct or delete the personal information we hold about you by writing to the address above."],
      },
    ],
  },
  terms: {
    title: "Terms of use",
    sections: [
      {
        heading: "Information only",
        body: [
          "The content of this website is provided for general information. It is not investment, legal or tax advice, and you should not rely on it when making any decision.",
        ],
      },
      {
        heading: "No offer",
        body: [
          "Nothing on this website is an offer to sell, or a solicitation of an offer to buy, any security or any interest in any fund managed or advised by Malbec Ventures. Any such offer will be made only to qualified investors, only by means of confidential offering documents, and only in jurisdictions where it is lawful.",
        ],
      },
      {
        heading: "Portfolio companies",
        body: [
          "References to portfolio companies are for illustration and are not a recommendation of any company or security. Past performance is not a guide to future results.",
        ],
      },
      {
        heading: "Intellectual property",
        body: ["The content and design of this website belong to Malbec Ventures or its licensors. Company names and logos belong to their respective owners."],
      },
    ],
  },
};

/** Spanish courtesy translation (Argentine Spanish). The English version prevails. DRAFT, for counsel review. */
export const legalEs: Record<string, LegalDoc> = {
  privacy: {
    title: "Aviso de privacidad",
    sections: [
      {
        heading: "Quiénes somos",
        body: ["Este sitio es operado por Malbec Ventures. Podés escribirnos a hagai@malbec.ventures."],
      },
      {
        heading: "Qué datos recopilamos",
        body: [
          "Cuando nos enviás un mensaje o nos contás sobre tu compañía, recopilamos los datos que elegís darnos: tu nombre, dirección de email, organización y el contenido de tu mensaje.",
          "Recopilamos información básica y agregada sobre las visitas a este sitio, para que funcione correctamente y para mejorarlo.",
        ],
      },
      {
        heading: "Analítica",
        body: [
          "Medimos cómo se usa este sitio: qué páginas se visitan, cuánto tiempo se leen, en qué enlaces se hace clic y desde dónde llegan los visitantes (por ejemplo, un enlace que compartimos en LinkedIn). Usamos esta información solo de forma agregada, para entender qué resulta útil y mejorar el sitio.",
          "Para esta medición básica no usamos cookies ni almacenamiento similar en tu dispositivo, y no guardamos tu dirección IP. Cada visita se cuenta con un código derivado de tu conexión que cambia todos los días, de modo que las visitas no pueden vincularse de un día a otro ni con vos. Solo registramos tu país y el tipo de dispositivo.",
          "El sitio está alojado en Vercel, que también nos provee estadísticas anónimas de visitas. Los registros de uso se eliminan a los 13 meses.",
          "Solo si aceptás en el aviso de cookies, también usamos PostHog (PostHog Inc., con los datos alojados en la Unión Europea) para una analítica más detallada: PostHog guarda una cookie y usa el almacenamiento local de tu navegador para reconocerlo entre visitas, registra las páginas que ves y los enlaces en los que hacés clic, y puede grabar una reproducción anónima de cómo usás la página, ocultando todo lo que escribas en formularios. Si rechazás, PostHog no se carga y no se guarda nada. Podés cambiar tu decisión cuando quieras desde Configuración de cookies, al pie de cada página.",
        ],
      },
      {
        heading: "Cómo usamos los datos",
        body: [
          "Usamos tus datos para responderte, para evaluar las oportunidades de inversión que compartas con nosotros y para llevar un registro de nuestra correspondencia. No vendemos información personal.",
          "Compartimos información con los proveedores que alojan este sitio y almacenan sus datos por cuenta nuestra, y cuando la ley lo exige.",
        ],
      },
      {
        heading: "Tus opciones",
        body: ["Podés pedirnos que te mostremos, corrijamos o eliminemos la información personal que tenemos sobre vos, escribiendo a la dirección indicada arriba."],
      },
    ],
  },
  terms: {
    title: "Términos de uso",
    sections: [
      {
        heading: "Solo información",
        body: [
          "El contenido de este sitio se ofrece con fines informativos generales. No constituye asesoramiento de inversión, legal ni impositivo, y no debés basarte en él para tomar ninguna decisión.",
        ],
      },
      {
        heading: "No es una oferta",
        body: [
          "Nada de lo que se publica en este sitio constituye una oferta de venta, ni una solicitud de oferta de compra, de valores negociables o de participaciones en ningún fondo administrado o asesorado por Malbec Ventures. Cualquier oferta de ese tipo se hará únicamente a inversores calificados, solo mediante documentos de oferta confidenciales y solo en jurisdicciones donde sea legal.",
        ],
      },
      {
        heading: "Compañías del portfolio",
        body: [
          "Las referencias a compañías del portfolio son ilustrativas y no constituyen una recomendación de ninguna compañía ni valor negociable. Los resultados pasados no garantizan resultados futuros.",
        ],
      },
      {
        heading: "Propiedad intelectual",
        body: ["El contenido y el diseño de este sitio pertenecen a Malbec Ventures o a sus licenciantes. Los nombres y logos de las compañías pertenecen a sus respectivos titulares."],
      },
    ],
  },
};
