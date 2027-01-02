export type Locale = "es" | "en" | "fr";

export const locales: Locale[] = ["es", "en", "fr"];
export const defaultLocale: Locale = "es";

export interface Dictionary {
  nav: {
    location: string;
    roleBadge: string;
    futureRoleBadge: string;
    trabajos: string;
    experiencia: string;
    stack: string;
    sobreMi: string;
    proyectos: string;
    blog: string;
    contacto: string;
    openMenu: string;
    closeMenu: string;
    mainNav: string;
    mobileNav: string;
    skipToContent: string;
  };
  hero: {
    badge: string;
    location: string;
    h1: string;
    h1Accent: string;
    description: (years: number) => string;
    pitch: () => string;
    showcaseLabel: string;
    ctaPrimary: string;
    ctaSecondary: string;
    presence: string;
    videoAlt: string;
    currently: string;
    activity1: string;
    activity2: string;
    activity3: string;
    activity4: string;
    statCode: string;
    statYears: string;
    statProducts: string;
    statCreated: string;
    statCountries: string;
    statLived: string;
  };
  homeIntro: {
    title: string;
    paragraphs: string[];
  };
  works: {
    label: string;
    title: string;
    description: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaButton: string;
  };
  experience: {
    label: string;
    title: string;
    years3: string;
    years2: string;
    year1: string;
    months: string;
    present: string;
    srDescription: string;
  };
  stack: {
    label: string;
    title: string;
    description: string;
    aiTitle: string;
    aiDescription: string;
    coreTitle: string;
    coreDescription: string;
    backendTitle: string;
    backendDescription: string;
    mobileTitle: string;
    mobileDescription: string;
    paymentsTitle: string;
    paymentsDescription: string;
    mediaTitle: string;
    mediaDescription: string;
    integrationsTitle: string;
    integrationsDescription: string;
    testingTitle: string;
    testingDescription: string;
    analyticsTitle: string;
    analyticsDescription: string;
    infraTitle: string;
    infraDescription: string;
  };
  services: {
    label: string;
    title: string;
    description: string;
    saasTitle: string;
    saasDescription: string;
    systemsTitle: string;
    systemsDescription: string;
    websTitle: string;
    websDescription: string;
  };
  testimonials: {
    label: string;
    title: string;
    maryContext: string;
    maryRole: string;
    maryRelation: string;
    nicolasRole: string;
  };
  contact: {
    title: string;
    description: string;
    form: string;
    formSub: string;
    whatsappSub: string;
    scheduleCall: string;
    minutes: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    errorMinName: string;
    errorMaxName: string;
    errorEmail: string;
    errorMinMessage: string;
    errorMaxMessage: string;
  };
  footer: {
    rights: (year: number) => string;
    madeBy: string;
    privacy: string;
    legal: string;
    cookies: string;
  };
  scrollTop: string;
  about: {
    badge: string;
    title: string;
    subtitle: string;
    tabExperience: string;
    tabStack: string;
    tabServices: string;
    tabTestimonials: string;
  };
  proyectosPage: {
    count: (n: number) => string;
    title: string;
    description: string;
    goToFitTravel: string;
    backHome: string;
    inicio: string;
  };
  caseStudy: {
    problem: string;
    solution: string;
    techStack: string;
    screenshots: string;
    visitSite: string;
    contactCta: string;
    contactCtaSub: string;
    backToProjects: string;
    builtIn: string;
    createdBy: string;
    ownershipClient: string;
    ownershipOwn: string;
  };
  notFound: {
    title: string;
    description: string;
    backHome: string;
  };
  errorBoundary: {
    label: string;
    title: string;
    description: string;
    projectsDescription: string;
    tryAgain: string;
    goHome: string;
  };
  blogPage: {
    count: (n: number) => string;
    title: string;
    description: string;
    backHome: string;
  };
  articleView: {
    backToBlog: string;
    alsoPublishedOn: string;
    relatedCtaLabel: string;
    relatedCtaAction: string;
  };
  meta: {
    title: string;
    description: () => string;
    ogTitle: string;
    ogDescription: () => string;
    keywords: string[];
  };
  cookieBanner: {
    text: string;
    accept: string;
    decline: string;
    moreInfo: string;
  };
  legal: {
    privacyTitle: string;
    legalTitle: string;
    cookieTitle: string;
    backHome: string;
    lastUpdated: string;
  };
  fitTravel: {
    title: string;
    description: string;
  };
}

const es: Dictionary = {
  nav: {
    location: "Madrid, España",
    roleBadge: "Product Engineer",
    futureRoleBadge: "→ AI Trust Engineer",
    trabajos: "Trabajos",
    experiencia: "Experiencia",
    stack: "Stack",
    sobreMi: "Sobre mí",
    proyectos: "Proyectos",
    blog: "Blog",
    contacto: "Contacto",
    openMenu: "Abrir menú de navegación",
    closeMenu: "Cerrar menú de navegación",
    mainNav: "Navegación principal",
    mobileNav: "Navegación móvil",
    skipToContent: "Ir al contenido principal",
  },
  hero: {
    badge: "Product Engineer con IA · Madrid · Remoto",
    location: "España",
    h1: "Hago páginas web y sistemas para negocios,",
    h1Accent: " e implemento IA para automatizar los procesos.",
    description: (years) =>
      `${years} años construyendo software. Ahora me estoy metiendo en auditoría y seguridad de sistemas de IA.`,
    pitch: () =>
      "Desde 2020 construyendo reputación profesional nacional e internacional.",
    showcaseLabel: "Proyectos destacados",
    ctaPrimary: "Escríbeme",
    ctaSecondary: "Ver lo que construí",
    presence: "Presencia",
    videoAlt: "Video de Lucas Riera",
    currently: "Actualmente",
    activity1: "Product Engineering con IA",
    activity2: "Construyendo plataformas SaaS y sistemas web",
    activity3: "Explorando auditoría y seguridad de sistemas de IA",
    activity4:
      "Lic. Informática — UADE · Tec. Programación & Full Stack MERN — UTN",
    statCode: "construyendo",
    statYears: "+ años",
    statProducts: "en producción",
    statCreated: " productos",
    statCountries: "vividos",
    statLived: " países",
  },
  homeIntro: {
    title: "Páginas web, sistemas e IA para negocios",
    paragraphs: [
      "Trabajo con empresas en España, Argentina, Estados Unidos y Francia. Desde 2020 hago páginas web y sistemas a medida, e implemento inteligencia artificial para automatizar procesos que hoy hace alguien a mano. El encargo habitual es una herramienta interna, una plataforma con usuarios o una web que se quedó corta con una plantilla.",
      "Una página o un sistema arranca en 350 €. Entra la base de datos, las pantallas y la lógica del negocio. Si hace falta cobrar, un panel de administración o cuentas de usuario, el alcance crece y el precio se cierra antes de empezar. El código queda en un repositorio tuyo y el producto, online.",
      "Automatizar un proceso con IA arranca en 50 € cuando es una pieza concreta: un asistente sobre la documentación de la empresa, un flujo que clasifica mensajes, o un paso que hoy alguien copia de un sitio a otro. La consultoría técnica, para revisar arquitectura o rendimiento antes de una decisión cara, arranca en 30 €. En remoto trabajo por horas, desde 30 €, o a tiempo completo dentro de un equipo.",
      "Un sitio simple puede estar en semanas. Una plataforma con cuentas, base de datos y pagos lleva más. En la primera conversación digo qué entra, qué queda fuera, cuánto cuesta y en qué fecha se ve algo funcionando. Los productos que ya están online están en la página de proyectos. El recorrido laboral, con United Airlines, YPF, Synapsis y Scalian, está en la página de sobre mí.",
    ],
  },
  works: {
    label: "Trabajos",
    title: "Cosas que construí.",
    description:
      "Todos están online y funcionando. Los hice solo, de la base de datos al diseño.",
    ctaTitle: "El que falta es el tuyo",
    ctaDescription:
      "Si tienes algo en mente, cuéntame de qué se trata.",
    ctaButton: "Hablemos",
  },
  experience: {
    label: "Experiencia profesional",
    title: "Dónde trabajé.",
    years3: "3 años",
    years2: "2 años",
    year1: "1 año",
    months: "Meses",
    present: "hoy",
    srDescription:
      "Línea de tiempo profesional mostrando experiencia laboral desde 2019 hasta la actualidad.",
  },
  stack: {
    label: "Stack",
    title: "Con qué construyo.",
    description: "Ordenado por lo que más uso.",
    aiTitle: "IA en producto",
    aiDescription: "Modelos, editor, automatizaciones e infra.",
    coreTitle: "Core de producto",
    coreDescription: "Interfaz, estado y lógica de cliente.",
    backendTitle: "Backend y datos",
    backendDescription: "Autenticación, base de datos y tareas programadas.",
    mobileTitle: "Móvil",
    mobileDescription: "La misma base web empaquetada como app nativa.",
    paymentsTitle: "Pagos",
    paymentsDescription: "Cobros y suscripciones.",
    mediaTitle: "Media y generación de archivos",
    mediaDescription: "Proceso imágenes y genero documentos desde el producto.",
    integrationsTitle: "Integraciones",
    integrationsDescription: "Redes sociales, mensajería y email.",
    testingTitle: "Testing",
    testingDescription: "Pruebo lo que construyo antes de que lo pruebe el usuario.",
    analyticsTitle: "Analítica y SEO",
    analyticsDescription: "Mido uso y visibilidad en buscadores.",
    infraTitle: "Infraestructura",
    infraDescription: "Dónde vive el código y cómo se despliega.",
  },
  services: {
    label: "Servicios",
    title: "Lo que hago.",
    description:
      "Páginas web, sistemas para negocios e implementación de IA. Para empresas y para quien está empezando.",
    saasTitle: "Páginas web y sistemas",
    saasDescription:
      "Sitios, plataformas y paneles a medida: base de datos, lógica de negocio y diseño propio, de punta a punta.",
    systemsTitle: "IA y automatización",
    systemsDescription:
      "Procesos que hoy haces a mano, resueltos con modelos de IA metidos donde ahorran horas de verdad.",
    websTitle: "Consultoría técnica",
    websDescription:
      "Revisión de arquitectura y rendimiento, y una segunda opinión antes de una decisión cara de revertir.",
  },
  testimonials: {
    label: "Testimonios",
    title: "Gente con la que trabajé.",
    maryContext:
      "Mi supervisora en United Airlines. Trabajamos juntos en el Chase Partnership y en el portal Wi-Fi de Starlink, donde llevé el frontend y el equipo terminó un 13% más productivo.",
    maryRole: "Senior Analyst / Developer · United Airlines",
    maryRelation: "Supervisora directa de Lucas",
    nicolasRole: "Frontend Engineer · Compañero de equipo",
  },
  contact: {
    title: "¿Tienes algo en mente?",
    description:
      "Cuéntame qué necesitas y te digo si puedo ayudarte, cuánto cuesta y cuánto tardo. Si no es lo mío, también te lo digo.",
    form: "Formulario",
    formSub: "Cuéntame tu proyecto",
    whatsappSub: "Mensaje directo",
    scheduleCall: "Agendar llamada",
    minutes: "30 minutos",
    nameLabel: "Nombre",
    namePlaceholder: "Tu nombre",
    emailLabel: "Email",
    emailPlaceholder: "tu@email.com",
    messageLabel: "Mensaje",
    messagePlaceholder: "Cuéntame sobre tu proyecto...",
    send: "Enviar mensaje",
    sending: "Enviando...",
    success: "Mensaje enviado. Te respondo pronto.",
    error: "Error al enviar. Inténtalo de nuevo.",
    errorMinName: "El nombre debe tener al menos 2 caracteres.",
    errorMaxName: "El nombre es demasiado largo.",
    errorEmail: "Introduce un email válido.",
    errorMinMessage: "El mensaje debe tener al menos 10 caracteres.",
    errorMaxMessage: "El mensaje es demasiado largo.",
  },
  footer: {
    rights: (year) =>
      `© ${year} Lucas Riera. Todos los derechos reservados.`,
    madeBy: "Sitio web por Lucas Riera · Desarrollo & Diseño Web",
    privacy: "Privacidad",
    legal: "Aviso Legal",
    cookies: "Cookies",
  },
  scrollTop: "Volver arriba",
  about: {
    badge: "Sobre mí",
    title: "Dónde estuve y con qué trabajo.",
    subtitle: "Seis empresas, siete proyectos online y bastante código corriendo en producción.",
    tabExperience: "Experiencia",
    tabStack: "Stack",
    tabServices: "Servicios",
    tabTestimonials: "Testimonios",
  },
  proyectosPage: {
    count: (n) => `${n} proyectos`,
    title: "Cosas que construí.",
    description:
      "Todos están online y funcionando. Los hice solo, de la base de datos al diseño.",
    goToFitTravel: "Ir a FitTravel",
    backHome: "← Volver al inicio",
    inicio: "Inicio",
  },
  caseStudy: {
    problem: "El problema",
    solution: "La solución",
    techStack: "Stack técnico",
    screenshots: "El producto en acción",
    visitSite: "Visitar sitio",
    contactCta: "¿Quieres algo parecido?",
    contactCtaSub:
      "Lo que hice aquí puedo hacerlo para tu producto.",
    backToProjects: "← Todos los proyectos",
    builtIn: "Construido en",
    createdBy: "Creado por Lucas Riera",
    ownershipClient: "Proyecto de cliente",
    ownershipOwn: "Producto propio",
  },
  notFound: {
    title: "Página no encontrada",
    description:
      "La página que buscas no existe o se ha movido. Vuelve al inicio para seguir navegando.",
    backHome: "Volver al inicio",
  },
  errorBoundary: {
    label: "Error",
    title: "Algo salió mal",
    description: "Ocurrió un error inesperado. Inténtalo de nuevo.",
    projectsDescription: "No pudimos cargar este proyecto. Inténtalo de nuevo.",
    tryAgain: "Intentar de nuevo",
    goHome: "Ir al inicio",
  },
  blogPage: {
    count: (n) => `${n} artículos`,
    title: "Lo que escribo.",
    description:
      "Notas sobre IA, seguridad y automatización, de alguien que las construye, no que solo opina.",
    backHome: "← Volver al inicio",
  },
  articleView: {
    backToBlog: "← Todo el blog",
    alsoPublishedOn: "También publicado en",
    relatedCtaLabel: "¿Te encuentras con esto en tu negocio?",
    relatedCtaAction: "Ver servicio",
  },
  meta: {
    title: "Lucas Riera — Páginas web, sistemas e IA para negocios",
    description: () =>
      "Hago páginas web, sistemas a medida e implemento IA para automatizar procesos. Desde 2020 construyendo reputación profesional nacional e internacional.",
    ogTitle: "Lucas Riera — Páginas web, sistemas e IA para negocios",
    ogDescription: () =>
      "Desde 2020 construyendo reputación profesional nacional e internacional. Páginas web, sistemas para negocios e IA que automatiza procesos.",
    keywords: [
      "Lucas Riera",
      "product engineer",
      "product engineer con IA",
      "ingeniero de producto",
      "sistemas para negocios",
      "automatización de procesos",
      "automatización con IA",
      "implementación de IA para empresas",
      "sistemas a medida",
      "páginas web para empresas",
      "programador",
      "programador web",
      "programador Madrid",
      "programador Argentina",
      "programador remoto",
      "programador freelance",
      "programador freelance remoto",
      "informático",
      "informático Madrid",
      "ingeniero de software",
      "ingeniero informático",
      "software developer",
      "software developer remote",
      "software developer usa",
      "desarrollador",
      "desarrollador web",
      "desarrollador full-stack",
      "desarrollador frontend",
      "desarrollador backend",
      "desarrollador Madrid",
      "desarrollador España",
      "desarrollo web",
      "desarrollo web Madrid",
      "desarrollo web Argentina",
      "crear página web",
      "hacer página web",
      "diseño web",
      "soluciones IA",
      "consultoria tecnica software",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "portfolio developer",
      "Kolibrí",
      "Kolibrí Academy",
      "escuela de IA online",
      "WebFinanceLab",
      "FitPlan AI",
      "WebEducationLab",
      "Synapsis",
      "freelance developer",
      "plataformas SaaS",
      "sistemas web",
      "técnico en programación",
      "experto en programación",
      "developer España",
    ],
  },
  cookieBanner: {
    text: "Este sitio utiliza cookies funcionales para recordar tu preferencia de idioma.",
    accept: "Aceptar",
    decline: "Rechazar",
    moreInfo: "Más información",
  },
  legal: {
    privacyTitle: "Política de Privacidad",
    legalTitle: "Aviso Legal",
    cookieTitle: "Política de Cookies",
    backHome: "← Volver al inicio",
    lastUpdated: "Última actualización",
  },
  fitTravel: {
    title: "FitTravel",
    description:
      "Proyecto FitTravel. Aquí irá el contenido que definamos.",
  },
};

const en: Dictionary = {
  nav: {
    location: "Madrid, Spain",
    roleBadge: "Product Engineer",
    futureRoleBadge: "→ AI Trust Engineer",
    trabajos: "Work",
    experiencia: "Experience",
    stack: "Stack",
    sobreMi: "About",
    proyectos: "Projects",
    blog: "Blog",
    contacto: "Contact",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    skipToContent: "Skip to main content",
  },
  hero: {
    badge: "Product Engineer with AI · Madrid · Remote",
    location: "Spain",
    h1: "I build websites and systems for businesses,",
    h1Accent: " and I implement AI to automate processes.",
    description: (years) =>
      `${years} years building software. Lately I've been getting into AI systems auditing and security.`,
    pitch: () =>
      "Since 2020, building a professional reputation nationally and internationally.",
    showcaseLabel: "Featured work",
    ctaPrimary: "Write to me",
    ctaSecondary: "See what I built",
    presence: "Presence",
    videoAlt: "Video of Lucas Riera",
    currently: "Currently",
    activity1: "Product engineering with AI",
    activity2: "Building SaaS platforms and web systems",
    activity3: "Exploring AI systems auditing and security",
    activity4:
      "B.Sc. Computer Science — UADE · Software Dev & Full Stack MERN — UTN",
    statCode: "building",
    statYears: "+ years",
    statProducts: "in production",
    statCreated: " products",
    statCountries: "lived in",
    statLived: " countries",
  },
  homeIntro: {
    title: "Websites, systems and AI for businesses",
    paragraphs: [
      "I work with companies in Spain, Argentina, the United States and France. Since 2020 I have built custom websites and systems, and I implement artificial intelligence to automate processes someone still does by hand. A typical job is an internal tool, a platform with user accounts, or a site that outgrew a template.",
      "A website or a system starts at €350. That covers the database, the screens and the business logic. Payments, an admin panel or user accounts raise the scope, and the price is agreed before the work starts. The code stays in a repository you own, and the product goes live.",
      "Automating a process with AI starts at €50 when it is one concrete piece: an assistant over the company's own documents, a flow that sorts incoming messages, or a step someone currently copies from one place to another. Technical consulting, to review architecture or performance before an expensive decision, starts at €30. Remotely I work by the hour, from €30, or full time inside a team.",
      "A simple site can be ready in weeks. A platform with accounts, a database and payments takes longer. On the first call I say what is included, what is left out, what it costs and when something will actually be running. The products already online are on the projects page. The work history, including United Airlines, YPF, Synapsis and Scalian, is on the about page.",
    ],
  },
  works: {
    label: "Work",
    title: "Things I built.",
    description:
      "All of them are online and running. I built them alone, from the database to the design.",
    ctaTitle: "Yours is the one missing",
    ctaDescription:
      "If you have something in mind, tell me what it is.",
    ctaButton: "Let's talk",
  },
  experience: {
    label: "Professional experience",
    title: "Where I worked.",
    years3: "3 years",
    years2: "2 years",
    year1: "1 year",
    months: "Months",
    present: "now",
    srDescription:
      "Professional timeline showing work experience from 2019 to present.",
  },
  stack: {
    label: "Stack",
    title: "What I build with.",
    description: "Ordered by how much I actually use it.",
    aiTitle: "AI in product",
    aiDescription: "Models, editor, automations and infra.",
    coreTitle: "Product core",
    coreDescription: "Interface, state and client logic.",
    backendTitle: "Backend and data",
    backendDescription: "Authentication, database and scheduled jobs.",
    mobileTitle: "Mobile",
    mobileDescription: "The same web codebase packaged as a native app.",
    paymentsTitle: "Payments",
    paymentsDescription: "Charges and subscriptions.",
    mediaTitle: "Media and file generation",
    mediaDescription: "I process images and generate documents from the product.",
    integrationsTitle: "Integrations",
    integrationsDescription: "Social media, messaging and email.",
    testingTitle: "Testing",
    testingDescription: "I test what I build before the user does.",
    analyticsTitle: "Analytics and SEO",
    analyticsDescription: "I measure usage and search visibility.",
    infraTitle: "Infrastructure",
    infraDescription: "Where the code lives and how it ships.",
  },
  services: {
    label: "Services",
    title: "What I do.",
    description:
      "Websites, business systems and AI implementation. For companies and for people just starting out.",
    saasTitle: "Websites & systems",
    saasDescription:
      "Sites, platforms and admin panels built to order: database, business logic and your own design, end to end.",
    systemsTitle: "AI & automation",
    systemsDescription:
      "Processes you do by hand today, solved with AI models put where they actually save hours.",
    websTitle: "Technical consulting",
    websDescription:
      "Architecture and performance review, and a second opinion before a decision that's expensive to undo.",
  },
  testimonials: {
    label: "Testimonials",
    title: "People I've worked with.",
    maryContext:
      "My supervisor at United Airlines. We worked together on the Chase Partnership and the Starlink Wi-Fi portal, where I led the frontend and the team ended up 13% more productive.",
    maryRole: "Senior Analyst / Developer · United Airlines",
    maryRelation: "Lucas's direct supervisor",
    nicolasRole: "Frontend Engineer · Teammate",
  },
  contact: {
    title: "Got something in mind?",
    description:
      "Tell me what you need and I'll tell you if I can help, what it costs and how long it takes. If it's not my thing, I'll tell you that too.",
    form: "Form",
    formSub: "Tell me about your project",
    whatsappSub: "Direct message",
    scheduleCall: "Schedule a call",
    minutes: "30 minutes",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@email.com",
    messageLabel: "Message",
    messagePlaceholder: "Tell me about your project...",
    send: "Send message",
    sending: "Sending...",
    success: "Message sent. I'll get back to you soon.",
    error: "Failed to send. Please try again.",
    errorMinName: "Name must be at least 2 characters.",
    errorMaxName: "Name is too long.",
    errorEmail: "Please enter a valid email address.",
    errorMinMessage: "Message must be at least 10 characters.",
    errorMaxMessage: "Message is too long.",
  },
  footer: {
    rights: (year) =>
      `© ${year} Lucas Riera. All rights reserved.`,
    madeBy: "Website by Lucas Riera · Web Development & Design",
    privacy: "Privacy",
    legal: "Legal Notice",
    cookies: "Cookies",
  },
  scrollTop: "Back to top",
  about: {
    badge: "About me",
    title: "Where I've been and what I work with.",
    subtitle: "Six companies, seven projects online and a fair amount of code running in production.",
    tabExperience: "Experience",
    tabStack: "Stack",
    tabServices: "Services",
    tabTestimonials: "Testimonials",
  },
  proyectosPage: {
    count: (n) => `${n} projects`,
    title: "Things I built.",
    description:
      "All of them are online and running. I built them alone, from the database to the design.",
    goToFitTravel: "Go to FitTravel",
    backHome: "← Back to home",
    inicio: "Home",
  },
  caseStudy: {
    problem: "The problem",
    solution: "The solution",
    techStack: "Tech stack",
    screenshots: "The product in action",
    visitSite: "Visit site",
    contactCta: "Want something like this?",
    contactCtaSub:
      "What I did here I can do for your product.",
    backToProjects: "← All projects",
    builtIn: "Built in",
    createdBy: "Created by Lucas Riera",
    ownershipClient: "Client work",
    ownershipOwn: "Own product",
  },
  notFound: {
    title: "Page not found",
    description:
      "The page you're looking for doesn't exist or has been moved. Go back to the home page.",
    backHome: "Back to home",
  },
  errorBoundary: {
    label: "Error",
    title: "Something went wrong",
    description: "An unexpected error occurred. Please try again.",
    projectsDescription: "We couldn't load this project. Please try again.",
    tryAgain: "Try again",
    goHome: "Go home",
  },
  blogPage: {
    count: (n) => `${n} articles`,
    title: "What I write.",
    description:
      "Notes on AI, security and automation, from someone who builds them, not just talks about them.",
    backHome: "← Back to home",
  },
  articleView: {
    backToBlog: "← All articles",
    alsoPublishedOn: "Also published on",
    relatedCtaLabel: "Running into this in your own business?",
    relatedCtaAction: "View service",
  },
  meta: {
    title: "Lucas Riera — Websites, business systems and AI",
    description: () =>
      "I build websites, custom business systems and implement AI to automate processes. Since 2020, building a professional reputation nationally and internationally.",
    ogTitle: "Lucas Riera — Websites, business systems and AI",
    ogDescription: () =>
      "Since 2020, building a professional reputation nationally and internationally. Websites, business systems and AI that automates processes.",
    keywords: [
      "Lucas Riera",
      "product engineer",
      "AI product engineer",
      "business systems",
      "process automation",
      "AI automation for business",
      "AI implementation for companies",
      "custom business systems",
      "websites for companies",
      "software developer",
      "remote software developer",
      "hire software developer",
      "web developer",
      "programmer",
      "remote programmer",
      "software engineer",
      "full-stack developer",
      "frontend developer",
      "backend developer",
      "developer Madrid",
      "developer argentina",
      "developer united states",
      "developer Spain",
      "freelance developer",
      "freelance developer remote",
      "web development",
      "web application development",
      "ai solutions developer",
      "technical software consultant",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "portfolio developer",
      "Kolibrí",
      "Kolibrí Academy",
      "online AI school",
      "WebFinanceLab",
      "FitPlan AI",
      "WebEducationLab",
      "Synapsis",
      "SaaS platforms",
      "web systems",
      "web design",
      "Madrid developer",
    ],
  },
  cookieBanner: {
    text: "This site uses functional cookies to remember your language preference.",
    accept: "Accept",
    decline: "Decline",
    moreInfo: "Learn more",
  },
  legal: {
    privacyTitle: "Privacy Policy",
    legalTitle: "Legal Notice",
    cookieTitle: "Cookie Policy",
    backHome: "← Back to home",
    lastUpdated: "Last updated",
  },
  fitTravel: {
    title: "FitTravel",
    description: "FitTravel project. Content will be defined here.",
  },
};

const fr: Dictionary = {
  ...en,
  nav: {
    ...en.nav,
    location: "Madrid, Espagne",
    roleBadge: "Product Engineer",
    futureRoleBadge: "→ AI Trust Engineer",
    trabajos: "Travaux",
    experiencia: "Expérience",
    stack: "Stack",
    sobreMi: "À propos",
    proyectos: "Projets",
    contacto: "Contact",
    openMenu: "Ouvrir le menu de navigation",
    closeMenu: "Fermer le menu de navigation",
    mainNav: "Navigation principale",
    mobileNav: "Navigation mobile",
    skipToContent: "Aller au contenu principal",
  },
  hero: {
    ...en.hero,
    badge: "Product Engineer avec IA · Madrid · Remote",
    location: "Espagne",
    h1: "Je crée des sites et des systèmes pour les entreprises,",
    h1Accent: " et j'implémente l'IA pour automatiser les processus.",
    description: (years) =>
      `${years} ans à construire des logiciels. En ce moment je me plonge dans l'audit et la sécurité des systèmes d'IA.`,
    pitch: () =>
      "Depuis 2020, je construis une réputation professionnelle nationale et internationale.",
    showcaseLabel: "Projets phares",
    ctaPrimary: "Écrivez-moi",
    ctaSecondary: "Voir ce que j'ai construit",
    presence: "Présence",
    videoAlt: "Vidéo de Lucas Riera",
    currently: "Actuellement",
    activity1: "Product engineering avec IA",
    activity2: "Création de plateformes SaaS et systèmes web",
    activity3: "Exploration de l'audit et de la sécurité des systèmes d'IA",
    activity4:
      "Lic. en Informatique — UADE · Programmation & Full Stack MERN — UTN",
    statCode: "à construire",
    statYears: "+ ans",
    statProducts: "en production",
    statCreated: " produits",
    statCountries: "vécus",
    statLived: " pays",
  },
  homeIntro: {
    title: "Sites, systèmes et IA pour les entreprises",
    paragraphs: [
      "Je travaille avec des entreprises en Espagne, en Argentine, aux États-Unis et en France. Depuis 2020 je crée des sites et des systèmes sur mesure, et j'implémente l'intelligence artificielle pour automatiser des processus que quelqu'un fait encore à la main. La mission habituelle est un outil interne, une plateforme avec des comptes, ou un site qu'un template ne suffit plus à porter.",
      "Un site ou un système commence à 350 €. Cela comprend la base de données, les écrans et la logique métier. Les paiements, un panneau d'administration ou des comptes utilisateurs élargissent le périmètre, et le prix est fixé avant de commencer. Le code reste dans un dépôt qui vous appartient, et le produit est en ligne.",
      "Automatiser un processus avec l'IA commence à 50 € quand il s'agit d'une pièce concrète : un assistant sur la documentation de l'entreprise, un flux qui classe les messages, ou une étape que quelqu'un copie encore d'un endroit à un autre. Le conseil technique, pour revoir l'architecture ou la performance avant une décision coûteuse, commence à 30 €. En remote je travaille à l'heure, à partir de 30 €, ou à temps plein dans une équipe.",
      "Un site simple peut être prêt en quelques semaines. Une plateforme avec des comptes, une base de données et des paiements prend plus de temps. Dès le premier échange je dis ce qui entre, ce qui reste dehors, combien ça coûte et à quelle date quelque chose fonctionne vraiment. Les produits déjà en ligne sont sur la page des projets. Le parcours, avec United Airlines, YPF, Synapsis et Scalian, est sur la page à propos.",
    ],
  },
  works: {
    ...en.works,
    label: "Travaux",
    title: "Des choses que j'ai construites.",
    description:
      "Tous sont en ligne et fonctionnent. Je les ai construits seul, de la base de données au design.",
    ctaTitle: "Il ne manque que le vôtre",
    ctaDescription: "Si vous avez une idée, dites-moi de quoi il s'agit.",
    ctaButton: "Parlons",
  },
  experience: {
    label: "Expérience professionnelle",
    title: "Où j'ai travaillé.",
    years3: "3 ans",
    years2: "2 ans",
    year1: "1 an",
    months: "Mois",
    present: "aujourd'hui",
    srDescription:
      "Chronologie professionnelle montrant l'expérience de travail de 2019 à aujourd'hui.",
  },
  stack: {
    ...en.stack,
    label: "Stack",
    title: "Avec quoi je construis.",
    description: "Classé par ce que j'utilise le plus.",
    aiTitle: "IA en produit",
    aiDescription: "Modèles, éditeur, automatisations et infra.",
    coreTitle: "Cœur de produit",
    coreDescription: "Interface, état et logique client.",
    backendTitle: "Backend et données",
    backendDescription: "Authentification, base de données et tâches programmées.",
    mobileTitle: "Mobile",
    mobileDescription: "La même base web empaquetée comme application native.",
    paymentsTitle: "Paiements",
    paymentsDescription: "Paiements et abonnements.",
    mediaTitle: "Médias et génération de fichiers",
    mediaDescription: "Je traite les images et génère des documents depuis le produit.",
    integrationsTitle: "Intégrations",
    integrationsDescription: "Réseaux sociaux, messagerie et email.",
    testingTitle: "Tests",
    testingDescription: "Je teste ce que je construis avant que l'utilisateur ne le fasse.",
    analyticsTitle: "Analytique et SEO",
    analyticsDescription: "Je mesure l'usage et la visibilité dans les moteurs de recherche.",
    infraTitle: "Infrastructure",
    infraDescription: "Où vit le code et comment il est déployé.",
  },
  services: {
    ...en.services,
    label: "Services",
    title: "Ce que je fais.",
    description:
      "Sites web, systèmes pour entreprises et implémentation de l'IA. Pour les entreprises et pour ceux qui démarrent.",
    saasTitle: "Sites et systèmes",
    saasDescription:
      "Sites, plateformes et panneaux d'administration sur mesure : base de données, logique métier et design propre, de bout en bout.",
    systemsTitle: "IA et automatisation",
    systemsDescription:
      "Des processus que vous faites aujourd'hui à la main, résolus avec des modèles d'IA placés là où ils font vraiment gagner des heures.",
    websTitle: "Conseil technique",
    websDescription:
      "Revue d'architecture et de performance, et un deuxième avis avant une décision coûteuse à annuler.",
  },
  testimonials: {
    ...en.testimonials,
    label: "Témoignages",
    title: "Des gens avec qui j'ai travaillé.",
    maryContext:
      "Ma superviseure chez United Airlines. Nous avons travaillé ensemble sur le Chase Partnership et le portail Wi-Fi Starlink, où j'ai dirigé le frontend et l'équipe a fini 13 % plus productive.",
    maryRole: "Senior Analyst / Developer · United Airlines",
    maryRelation: "Superviseure directe de Lucas",
    nicolasRole: "Frontend Engineer · Coéquipier",
  },
  contact: {
    ...en.contact,
    title: "Vous avez une idée en tête ?",
    description:
      "Dites-moi ce dont vous avez besoin et je vous dirai si je peux aider, combien ça coûte et combien de temps ça prend. Si ce n'est pas pour moi, je vous le dirai aussi.",
    form: "Formulaire",
    formSub: "Parlez-moi de votre projet",
    whatsappSub: "Message direct",
    scheduleCall: "Planifier un appel",
    nameLabel: "Nom",
    namePlaceholder: "Votre nom",
    messageLabel: "Message",
    messagePlaceholder: "Parlez-moi de votre projet...",
    send: "Envoyer le message",
    sending: "Envoi...",
    success: "Message envoyé. Je vous réponds rapidement.",
    error: "Échec d'envoi. Réessayez.",
    errorMinName: "Le nom doit contenir au moins 2 caractères.",
    errorMaxName: "Le nom est trop long.",
    errorEmail: "Entrez un email valide.",
    errorMinMessage: "Le message doit contenir au moins 10 caractères.",
    errorMaxMessage: "Le message est trop long.",
  },
  footer: {
    ...en.footer,
    rights: (year) => `© ${year} Lucas Riera. Tous droits réservés.`,
    madeBy: "Site web par Lucas Riera · Développement & Design web",
    privacy: "Confidentialité",
    legal: "Mentions légales",
    cookies: "Cookies",
  },
  scrollTop: "Retour en haut",
  about: {
    badge: "À propos",
    title: "Où j'ai été et avec quoi je travaille.",
    subtitle: "Six entreprises, sept projets en ligne et pas mal de code qui tourne en production.",
    tabExperience: "Expérience",
    tabStack: "Stack",
    tabServices: "Services",
    tabTestimonials: "Témoignages",
  },
  proyectosPage: {
    ...en.proyectosPage,
    count: (n) => `${n} projets`,
    title: "Des choses que j'ai construites.",
    description:
      "Tous sont en ligne et fonctionnent. Je les ai construits seul, de la base de données au design.",
    goToFitTravel: "Aller à FitTravel",
    backHome: "← Retour à l'accueil",
    inicio: "Accueil",
  },
  caseStudy: {
    ...en.caseStudy,
    problem: "Le problème",
    solution: "La solution",
    techStack: "Stack technique",
    screenshots: "Le produit en action",
    visitSite: "Visiter le site",
    contactCta: "Vous voulez quelque chose de similaire ?",
    contactCtaSub: "Ce que j'ai fait ici, je peux le faire pour votre produit.",
    backToProjects: "← Tous les projets",
    builtIn: "Construit en",
    createdBy: "Créé par Lucas Riera",
    ownershipClient: "Projet client",
    ownershipOwn: "Produit personnel",
  },
  notFound: {
    ...en.notFound,
    title: "Page introuvable",
    description:
      "La page que vous cherchez n'existe pas ou a été déplacée. Revenez à l'accueil.",
    backHome: "Retour à l'accueil",
  },
  errorBoundary: {
    label: "Erreur",
    title: "Une erreur est survenue",
    description: "Une erreur inattendue s'est produite. Veuillez réessayer.",
    projectsDescription: "Impossible de charger ce projet. Veuillez réessayer.",
    tryAgain: "Réessayer",
    goHome: "Retour à l'accueil",
  },
  blogPage: {
    count: (n) => `${n} articles`,
    title: "Ce que j'écris.",
    description:
      "Notes sur l'IA, la sécurité et l'automatisation, par quelqu'un qui les construit, pas seulement qui en parle.",
    backHome: "← Retour à l'accueil",
  },
  articleView: {
    backToBlog: "← Tous les articles",
    alsoPublishedOn: "Également publié sur",
    relatedCtaLabel: "Vous retrouvez ça dans votre entreprise ?",
    relatedCtaAction: "Voir le service",
  },
  meta: {
    ...en.meta,
    title: "Lucas Riera — Sites web, systèmes et IA pour entreprises",
    description: () =>
      "Je crée des sites, des systèmes et j'implémente l'IA pour automatiser des processus, depuis 2020, avec une réputation professionnelle internationale.",
    ogTitle: "Lucas Riera — Sites web, systèmes et IA pour entreprises",
    ogDescription: () =>
      "Depuis 2020, je construis une réputation professionnelle nationale et internationale. Sites web, systèmes pour entreprises et IA qui automatise des processus.",
    keywords: [
      "Lucas Riera",
      "product engineer",
      "systèmes pour entreprises",
      "automatisation de processus",
      "automatisation IA entreprise",
      "implémentation IA entreprise",
      "systèmes sur mesure",
      "développeur logiciel",
      "développeur web freelance",
      "développeur full stack",
      "développeur remote",
      "consultant technique",
      "solutions IA",
      "application web sur mesure",
      "développement SaaS",
      "freelance developer",
      "Kolibrí",
      "Kolibrí Academy",
      "école IA en ligne",
    ],
  },
  cookieBanner: {
    ...en.cookieBanner,
    text: "Ce site utilise des cookies fonctionnels pour mémoriser votre langue.",
    accept: "Accepter",
    decline: "Refuser",
    moreInfo: "En savoir plus",
  },
  legal: {
    ...en.legal,
    privacyTitle: "Politique de confidentialité",
    legalTitle: "Mentions légales",
    cookieTitle: "Politique de cookies",
    backHome: "← Retour à l'accueil",
    lastUpdated: "Dernière mise à jour",
  },
  fitTravel: {
    ...en.fitTravel,
    description: "Projet FitTravel. Le contenu sera défini ici.",
  },
};

const dictionaries: Record<Locale, Dictionary> = { es, en, fr };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.es;
}
