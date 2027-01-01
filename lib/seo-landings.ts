export type LandingLocale = "es" | "en" | "fr";
export type LandingId = "webapps" | "ai" | "consulting" | "remote";

export type FaqItem = { q: string; a: string };

export type LandingEntry = {
  id: LandingId;
  slug: Record<LandingLocale, string>;
  title: Record<LandingLocale, string>;
  description: Record<LandingLocale, string>;
  intro: Record<LandingLocale, string>;
  h2: Record<LandingLocale, string>;
  bulletPoints: Record<LandingLocale, string[]>;
  keywords: Record<LandingLocale, string[]>;
  faq: Record<LandingLocale, FaqItem[]>;
  /** Lowest entry price, used both for the on-page badge and the schema.org Offer. */
  priceUSD: number;
  priceUnit: "project" | "hour";
  /** Only set for the remote service, which also quotes a full-time monthly rate. */
  priceUSDMonthly?: number;
  priceLabel: Record<LandingLocale, string>;
};

export const landingEntries: LandingEntry[] = [
  {
    id: "webapps",
    slug: {
      es: "desarrollo-web-aplicaciones",
      en: "web-application-development",
      fr: "developpement-applications-web",
    },
    title: {
      es: "Desarrollo de aplicaciones web a medida | Lucas Riera",
      en: "Custom web application development | Lucas Riera",
      fr: "Developpement d'applications web sur mesure | Lucas Riera",
    },
    description: {
      es: "Programador full-stack para crear aplicaciones web escalables con enfoque en negocio, rendimiento y conversion.",
      en: "Full-stack developer building scalable web applications focused on business impact, performance and conversion.",
      fr: "Developpeur full-stack pour creer des applications web evolutives orientees business, performance et conversion.",
    },
    intro: {
      es: "Construyo aplicaciones web a medida. Suelen contratarme cuando ya probaron con una plantilla y se quedaron cortos.",
      en: "I build custom web applications. People usually come to me after a template got them halfway and then stopped.",
      fr: "Je crée des applications web sur mesure. On me contacte en général après qu'un template ait montré ses limites.",
    },
    h2: {
      es: "Que incluye el servicio",
      en: "What this service includes",
      fr: "Ce que ce service inclut",
    },
    bulletPoints: {
      es: [
        "Base de datos y arquitectura pensadas para cuando haya diez veces más usuarios",
        "Pantallas diseñadas alrededor de la acción que quieres que haga la gente",
        "SEO técnico resuelto antes del lanzamiento, no después",
      ],
      en: [
        "Database and architecture built for ten times the users you have now",
        "Screens designed around the one action you want people to take",
        "Technical SEO sorted before launch, not after",
      ],
      fr: [
        "Base de données et architecture prévues pour dix fois plus d'utilisateurs",
        "Des écrans conçus autour de l'action que vous voulez déclencher",
        "SEO technique réglé avant le lancement, pas après",
      ],
    },
    keywords: {
      es: [
        "desarrollador web",
        "programador full stack",
        "aplicaciones web a medida",
      ],
      en: [
        "web application developer",
        "full stack developer",
        "custom web app development",
      ],
      fr: [
        "developpeur web freelance",
        "developpeur full stack",
        "application web sur mesure",
      ],
    },
    faq: {
      es: [
        {
          q: "¿Cuánto cuesta una aplicación web a medida?",
          a: "Arranca desde 350 USD. Para algo más grande, con varias piezas como pagos o paneles de administración, el precio sube según el alcance, pero te paso el número concreto antes de empezar, no al final.",
        },
        {
          q: "¿Cuánto tarda el desarrollo?",
          a: "Un sitio simple puede estar en semanas; una plataforma con varias piezas (auth, base de datos, pagos) lleva más tiempo. Te doy un plazo concreto apenas sé qué vamos a construir, con fechas intermedias para que veas avance real.",
        },
        {
          q: "¿Qué diferencia hay entre usar una plantilla y una aplicación a medida?",
          a: "Una plantilla resuelve rápido el 80% genérico. El problema aparece cuando necesitas algo que la plantilla no previó: ahí es cuando la gente me contrata. Una aplicación a medida se diseña alrededor de cómo trabaja tu negocio, no al revés.",
        },
        {
          q: "¿Trabajas con empresas fuera de España?",
          a: "Sí. Trabajo en remoto con clientes en España, Argentina, Estados Unidos y Francia.",
        },
      ],
      en: [
        {
          q: "How much does a custom web application cost?",
          a: "Starts at $350 USD. For something bigger, with payments or an admin panel, the price goes up with scope, but you get a concrete number before we start, not at the end.",
        },
        {
          q: "How long does development take?",
          a: "A simple site can be ready in weeks; a platform with several moving pieces (auth, database, payments) takes longer. I give you a concrete timeline once I know what we're building, with milestones along the way so you see real progress.",
        },
        {
          q: "What's the difference between a template and a custom application?",
          a: "A template solves the generic 80% fast. The problem shows up when you need something the template didn't plan for — that's usually when people come to me. A custom application is designed around how your business works, not the other way around.",
        },
        {
          q: "Do you work with companies outside Spain?",
          a: "Yes. I work remotely with clients in Spain, Argentina, the United States and France.",
        },
      ],
      fr: [
        {
          q: "Combien coute une application web sur mesure ?",
          a: "À partir de 350 $ USD. Pour quelque chose de plus grand, avec des paiements ou un panneau d'administration, le prix augmente selon l'ampleur, mais vous avez un chiffre concret avant de commencer, pas à la fin.",
        },
        {
          q: "Combien de temps prend le développement ?",
          a: "Un site simple peut être prêt en quelques semaines ; une plateforme avec plusieurs briques (authentification, base de données, paiements) prend plus de temps. Je vous donne un délai concret une fois que je sais ce qu'on construit, avec des étapes intermédiaires pour voir une vraie progression.",
        },
        {
          q: "Quelle différence entre un template et une application sur mesure ?",
          a: "Un template résout rapidement les 80% génériques. Le problème apparaît quand vous avez besoin de quelque chose que le template n'a pas prévu — c'est en général là qu'on me contacte. Une application sur mesure est conçue autour de votre façon de travailler, pas l'inverse.",
        },
        {
          q: "Travaillez-vous avec des entreprises hors d'Espagne ?",
          a: "Oui. Je travaille en remote avec des clients en Espagne, en Argentine, aux États-Unis et en France.",
        },
      ],
    },
    priceUSD: 350,
    priceUnit: "project",
    priceLabel: {
      es: "Desde 350 USD",
      en: "From $350 USD",
      fr: "À partir de 350 $ USD",
    },
  },
  {
    id: "ai",
    slug: {
      es: "soluciones-ia-negocios",
      en: "ai-solutions-for-business",
      fr: "solutions-ia-pour-entreprises",
    },
    title: {
      es: "Soluciones con IA para negocios | Lucas Riera",
      en: "AI solutions for business | Lucas Riera",
      fr: "Solutions IA pour entreprises | Lucas Riera",
    },
    description: {
      es: "Integraciones y soluciones con IA para automatizar procesos, mejorar productividad y escalar operaciones.",
      en: "AI integrations and solutions to automate workflows, increase productivity and scale operations.",
      fr: "Integrations et solutions IA pour automatiser les processus, augmenter la productivite et scaler les operations.",
    },
    intro: {
      es: "Meto IA donde ahorra horas de verdad, no donde queda bien en una demo.",
      en: "I put AI where it actually saves hours, not where it looks good in a demo.",
      fr: "Je mets l'IA là où elle fait vraiment gagner des heures, pas là où elle fait joli en démo.",
    },
    h2: {
      es: "En que puedo ayudarte con IA",
      en: "How I help with AI",
      fr: "Comment je peux aider avec l'IA",
    },
    bulletPoints: {
      es: [
        "Procesos que hoy hace alguien a mano y podría hacer solos",
        "Asistentes internos entrenados con la documentación de tu empresa",
        "Modelos de IA metidos dentro del producto, no al costado",
      ],
      en: [
        "Processes someone does by hand today and could run on their own",
        "Internal assistants trained on your own company's documentation",
        "AI models built into the product, not bolted onto the side",
      ],
      fr: [
        "Des processus faits à la main aujourd'hui qui pourraient tourner seuls",
        "Des assistants internes entraînés sur la documentation de votre entreprise",
        "Des modèles d'IA intégrés au produit, pas posés à côté",
      ],
    },
    keywords: {
      es: ["soluciones IA", "automatizacion con IA", "consultor IA"],
      en: ["AI consultant", "AI solutions developer", "AI automation"],
      fr: ["consultant IA", "solutions IA entreprise", "automatisation IA"],
    },
    faq: {
      es: [
        {
          q: "¿Cuánto cuesta una solución con IA?",
          a: "Arranca desde 50 USD para una integración puntual. Un asistente interno completo o un modelo metido dentro del producto cuesta más según el alcance, pero te paso el número exacto después de ver qué necesitas.",
        },
        {
          q: "¿Qué tipo de proyectos de IA haces?",
          a: "Desde meter un asistente dentro de un producto (como el tutor de WebEducationLab o los planes que genera FitPlan AI) hasta automatizar un proceso interno que hoy hace alguien a mano. Lo decido según dónde ahorra horas de verdad, no según lo que esté de moda.",
        },
        {
          q: "¿Necesito ya tener una web o sistema para sumar IA?",
          a: "No. Puedo construir el producto desde cero con la IA integrada, o sumarla a algo que ya tienes funcionando.",
        },
        {
          q: "¿Qué modelos o herramientas de IA usas?",
          a: "Principalmente OpenAI, y herramientas como Claude Code, Cursor, n8n y Make según lo que haga falta automatizar.",
        },
        {
          q: "¿Cómo sé si mi empresa realmente necesita IA o es solo una moda?",
          a: "Si tienes un proceso repetitivo que alguien hace a mano todos los días, probablemente sí. Si lo que buscas es poder decir que 'usas IA', te lo voy a decir de frente: eso no te lo recomiendo.",
        },
      ],
      en: [
        {
          q: "How much does an AI solution cost?",
          a: "Starts at $50 USD for a single integration. A full internal assistant or a model built into the product costs more depending on scope, but you get the exact number after I see what you need.",
        },
        {
          q: "What kind of AI projects do you build?",
          a: "Everything from putting an assistant inside a product (like WebEducationLab's tutor or the plans FitPlan AI generates) to automating an internal process someone currently does by hand. I decide based on where it actually saves hours, not on what's trendy.",
        },
        {
          q: "Do I need an existing website or system to add AI to it?",
          a: "No. I can build the product from scratch with AI built in, or add it to something you already have running.",
        },
        {
          q: "Which AI models or tools do you use?",
          a: "Mainly OpenAI, plus tools like Claude Code, Cursor, n8n and Make depending on what needs automating.",
        },
        {
          q: "How do I know if my company actually needs AI or if it's just hype?",
          a: "If you have a repetitive process someone does by hand every day, probably yes. If what you're after is being able to say you 'use AI', I'll tell you straight: I wouldn't recommend that.",
        },
      ],
      fr: [
        {
          q: "Combien coûte une solution IA ?",
          a: "À partir de 50 $ USD pour une intégration ponctuelle. Un assistant interne complet ou un modèle intégré au produit coûte plus cher selon l'ampleur, mais vous avez le chiffre exact une fois que j'ai vu ce dont vous avez besoin.",
        },
        {
          q: "Quel type de projets IA réalisez-vous ?",
          a: "De l'intégration d'un assistant dans un produit (comme le tuteur de WebEducationLab ou les plans générés par FitPlan AI) à l'automatisation d'un processus interne qu'une personne fait aujourd'hui à la main. Je décide selon l'endroit où ça fait vraiment gagner des heures, pas selon la mode.",
        },
        {
          q: "Dois-je déjà avoir un site ou un système pour ajouter de l'IA ?",
          a: "Non. Je peux construire le produit depuis zéro avec l'IA intégrée, ou l'ajouter à quelque chose que vous avez déjà en fonctionnement.",
        },
        {
          q: "Quels modèles ou outils d'IA utilisez-vous ?",
          a: "Principalement OpenAI, plus des outils comme Claude Code, Cursor, n8n et Make selon ce qu'il faut automatiser.",
        },
        {
          q: "Comment savoir si mon entreprise a vraiment besoin d'IA ou si c'est juste une mode ?",
          a: "Si vous avez un processus répétitif qu'une personne fait à la main tous les jours, probablement oui. Si ce que vous cherchez c'est pouvoir dire que vous « utilisez l'IA », je vous le dirai franchement : je ne vous le recommande pas.",
        },
      ],
    },
    priceUSD: 50,
    priceUnit: "project",
    priceLabel: {
      es: "Desde 50 USD",
      en: "From $50 USD",
      fr: "À partir de 50 $ USD",
    },
  },
  {
    id: "consulting",
    slug: {
      es: "consultoria-tecnica-software",
      en: "technical-software-consulting",
      fr: "conseil-technique-logiciel",
    },
    title: {
      es: "Consultoria tecnica de software | Lucas Riera",
      en: "Technical software consulting | Lucas Riera",
      fr: "Conseil technique logiciel | Lucas Riera",
    },
    description: {
      es: "Consultoria tecnica para decisiones de arquitectura, rendimiento, calidad de codigo y escalabilidad.",
      en: "Technical consulting for architecture decisions, performance, code quality and scalability.",
      fr: "Conseil technique pour architecture, performance, qualite du code et scalabilite.",
    },
    intro: {
      es: "Te digo qué parte de tu sistema te va a doler en seis meses, y qué conviene hacer ahora.",
      en: "I tell you which part of your system will hurt in six months, and what's worth doing about it now.",
      fr: "Je vous dis quelle partie de votre système va poser problème dans six mois, et ce qu'il vaut mieux faire maintenant.",
    },
    h2: {
      es: "Consultoria para equipos y founders",
      en: "Consulting for teams and founders",
      fr: "Conseil pour equipes et fondateurs",
    },
    bulletPoints: {
      es: [
        "Revisión de arquitectura y del código que nadie quiere tocar",
        "Un plan de performance con números antes y después",
        "Segunda opinión cuando hay que decidir algo caro de revertir",
      ],
      en: [
        "A review of the architecture and the code nobody wants to touch",
        "A performance plan with numbers before and after",
        "A second opinion when the decision is expensive to undo",
      ],
      fr: [
        "Revue de l'architecture et du code que personne ne veut toucher",
        "Un plan de performance avec des chiffres avant et après",
        "Un deuxième avis quand la décision coûte cher à annuler",
      ],
    },
    keywords: {
      es: ["consultoria software", "consultor tecnico", "arquitectura de software"],
      en: ["technical consultant", "software architecture consulting", "code audit"],
      fr: ["conseil logiciel", "consultant technique", "architecture logicielle"],
    },
    faq: {
      es: [
        {
          q: "¿Cuánto cuesta una consultoría?",
          a: "Arranca desde 30 USD. Una revisión puntual de arquitectura o rendimiento se cobra desde ese piso; un acompañamiento más seguido se acuerda aparte.",
        },
        {
          q: "¿Para qué sirve una consultoría técnica si ya tengo un equipo de desarrollo?",
          a: "Para tener una segunda opinión sin el sesgo de quien escribió el código. Suele servir antes de una decisión cara de revertir: cambiar de arquitectura, migrar de base de datos, escalar a mucho más tráfico.",
        },
        {
          q: "¿Cómo es el proceso?",
          a: "Reviso el código y la arquitectura, te muestro qué parte va a doler en seis meses y qué conviene hacer ahora, con un plan concreto y, cuando aplica, números de rendimiento antes y después.",
        },
        {
          q: "¿Hacés auditorías puntuales o solo consultoría continua?",
          a: "Las dos. Una revisión puntual antes de una decisión importante, o acompañamiento más seguido si tu equipo está creciendo.",
        },
        {
          q: "¿Qué pasa si revisan todo y está bien?",
          a: "Te lo digo igual. No voy a inventar problemas para justificar el servicio.",
        },
      ],
      en: [
        {
          q: "How much does consulting cost?",
          a: "Starts at $30 USD. A one-off architecture or performance review is billed from that floor; more regular involvement is agreed on separately.",
        },
        {
          q: "What's the point of technical consulting if I already have a dev team?",
          a: "Getting a second opinion without the bias of whoever wrote the code. It's usually worth it before a decision that's expensive to undo: changing architecture, migrating databases, scaling to a lot more traffic.",
        },
        {
          q: "What does the process look like?",
          a: "I review the code and architecture, show you which part is going to hurt in six months and what's worth doing now, with a concrete plan and, when it applies, performance numbers before and after.",
        },
        {
          q: "Do you do one-off audits or only ongoing consulting?",
          a: "Both. A one-off review before a big decision, or more regular involvement if your team is growing.",
        },
        {
          q: "What happens if you review everything and it's fine?",
          a: "I'll tell you that too. I'm not going to invent problems to justify the service.",
        },
      ],
      fr: [
        {
          q: "Combien coûte le conseil technique ?",
          a: "À partir de 30 $ USD. Une revue ponctuelle d'architecture ou de performance est facturée à partir de ce tarif ; un accompagnement plus régulier se discute séparément.",
        },
        {
          q: "A quoi sert le conseil technique si j'ai déjà une équipe de développement ?",
          a: "A avoir un deuxième avis sans le biais de la personne qui a écrit le code. C'est surtout utile avant une décision coûteuse à annuler : changer d'architecture, migrer de base de données, passer à beaucoup plus de trafic.",
        },
        {
          q: "Comment se déroule le processus ?",
          a: "Je passe en revue le code et l'architecture, je vous montre quelle partie va poser problème dans six mois et ce qu'il vaut mieux faire maintenant, avec un plan concret et, quand c'est pertinent, des chiffres de performance avant et après.",
        },
        {
          q: "Faites-vous des audits ponctuels ou seulement du conseil continu ?",
          a: "Les deux. Une revue ponctuelle avant une décision importante, ou un accompagnement plus régulier si votre équipe grandit.",
        },
        {
          q: "Que se passe-t-il si tout est en ordre ?",
          a: "Je vous le dis quand même. Je n'invente pas de problèmes pour justifier le service.",
        },
      ],
    },
    priceUSD: 30,
    priceUnit: "project",
    priceLabel: {
      es: "Desde 30 USD",
      en: "From $30 USD",
      fr: "À partir de 30 $ USD",
    },
  },
  {
    id: "remote",
    slug: {
      es: "programador-freelance-remoto",
      en: "remote-freelance-developer",
      fr: "developpeur-freelance-remote",
    },
    title: {
      es: "Programador freelance remoto | Lucas Riera",
      en: "Remote freelance software developer | Lucas Riera",
      fr: "Developpeur freelance remote | Lucas Riera",
    },
    description: {
      es: "Servicios de programacion freelance remota para startups y empresas que buscan ejecucion rapida y calidad premium.",
      en: "Remote freelance software development services for startups and companies seeking fast execution and premium quality.",
      fr: "Services de developpement logiciel freelance remote pour startups et entreprises recherchant execution rapide et qualite premium.",
    },
    intro: {
      es: "Trabajo en remoto desde hace años con equipos en varios husos horarios. Viví en 16 países, así que la parte de coordinarse la tengo resuelta.",
      en: "I've worked remotely for years with teams across several time zones. I've lived in 16 countries, so the coordination part is already solved.",
      fr: "Je travaille en remote depuis des années avec des équipes sur plusieurs fuseaux horaires. J'ai vécu dans 16 pays, donc la coordination est déjà réglée.",
    },
    h2: {
      es: "Por que contratarme como freelance",
      en: "Why work with me as a freelancer",
      fr: "Pourquoi travailler avec moi en freelance",
    },
    bulletPoints: {
      es: [
        "Sabes en qué ando sin tener que preguntarme",
        "Me hago cargo desde la idea hasta que está en producción",
        "Código que el próximo que entre va a poder leer",
      ],
      en: [
        "You know what I'm working on without having to ask",
        "I own it from the idea through to production",
        "Code the next person on the project will be able to read",
      ],
      fr: [
        "Vous savez sur quoi j'avance sans avoir à demander",
        "Je prends en charge de l'idée jusqu'à la mise en production",
        "Du code que la personne suivante pourra lire",
      ],
    },
    keywords: {
      es: ["programador freelance remoto", "desarrollador remoto", "freelance software"],
      en: ["remote freelance developer", "hire software developer", "remote full stack developer"],
      fr: ["developpeur freelance remote", "developpeur logiciel freelance", "hire remote developer"],
    },
    faq: {
      es: [
        {
          q: "¿En qué husos horarios trabajas?",
          a: "Estoy en Madrid, pero viví en 16 países y ya coordiné con equipos en América y Europa. Si tu horario tiene al menos un par de horas de superposición con el mío, funciona.",
        },
        {
          q: "¿Facturas por hora o por proyecto?",
          a: "30 USD la hora, o 5.000 USD el mes si es full-time. Lo ajustamos según cómo te convenga facturar a ti.",
        },
        {
          q: "¿Te sumas a un equipo que ya existe o trabajas en proyectos independientes?",
          a: "Las dos cosas. Me puedo sumar al equipo que ya tienes, o hacerme cargo de un proyecto de punta a punta.",
        },
        {
          q: "¿Qué pasa si el alcance cambia a mitad de camino?",
          a: "Pasa casi siempre. Lo conversamos y ajustamos plazo o presupuesto antes de seguir, no después.",
        },
      ],
      en: [
        {
          q: "What time zones do you work in?",
          a: "I'm based in Madrid, but I've lived in 16 countries and already coordinated with teams across the Americas and Europe. If your schedule overlaps mine by even a couple of hours, it works.",
        },
        {
          q: "Do you bill hourly or per project?",
          a: "$30 USD per hour, or $5,000 USD per month for full-time. We adjust it to whatever billing setup works for you.",
        },
        {
          q: "Do you join an existing team or work on independent projects?",
          a: "Both. I can join the team you already have, or own a project end to end.",
        },
        {
          q: "What happens if the scope changes halfway through?",
          a: "It almost always does. We talk about it and adjust the timeline or budget before continuing, not after.",
        },
      ],
      fr: [
        {
          q: "Dans quels fuseaux horaires travaillez-vous ?",
          a: "Je suis basé à Madrid, mais j'ai vécu dans 16 pays et j'ai déjà coordonné avec des équipes en Amérique et en Europe. Si votre emploi du temps chevauche le mien d'au moins quelques heures, ça fonctionne.",
        },
        {
          q: "Facturez-vous à l'heure ou au projet ?",
          a: "30 $ USD de l'heure, ou 5 000 $ USD par mois en full-time. On l'ajuste selon ce qui vous convient le mieux.",
        },
        {
          q: "Rejoignez-vous une équipe existante ou travaillez-vous sur des projets indépendants ?",
          a: "Les deux. Je peux rejoindre l'équipe que vous avez déjà, ou prendre en charge un projet de bout en bout.",
        },
        {
          q: "Que se passe-t-il si le périmètre change en cours de route ?",
          a: "Ça arrive presque toujours. On en discute et on ajuste le délai ou le budget avant de continuer, pas après.",
        },
      ],
    },
    priceUSD: 30,
    priceUnit: "hour",
    priceUSDMonthly: 5000,
    priceLabel: {
      es: "30 USD/hora · 5.000 USD/mes",
      en: "$30/hour · $5,000/month",
      fr: "30 $ USD/heure · 5 000 $ USD/mois",
    },
  },
];

export function getLandingBySlug(locale: LandingLocale, slug: string) {
  return landingEntries.find((entry) => entry.slug[locale] === slug);
}

export function getLandingById(id: LandingId): LandingEntry {
  const entry = landingEntries.find((candidate) => candidate.id === id);
  if (!entry) throw new Error(`No landing entry registered for id "${id}"`);
  return entry;
}
