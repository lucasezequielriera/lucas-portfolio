import type { Locale } from "./dictionaries";
import type { LandingId } from "./seo-landings";

export type ArticleTextLocale = Exclude<Locale, "fr">;

export type ExternalPost = {
  platform: "LinkedIn" | "Dev.to" | "Medium";
  url: string;
};

export type Article = {
  slug: string;
  date: string;
  tags: string[];
  title: Record<ArticleTextLocale, string>;
  excerpt: Record<ArticleTextLocale, string>;
  body: Record<ArticleTextLocale, string[]>;
  externalPosts: ExternalPost[];
  /** Which service page this article's CTA should point to. */
  relatedService: LandingId;
};

// Newest first.
export const articles: Article[] = [
  {
    slug: "la-parte-de-la-ia-que-nadie-revisa",
    date: "2026-12-28",
    tags: ["IA", "Seguridad", "Automatización"],
    title: {
      es: "La parte de la IA que nadie revisa antes de conectarla a tu negocio",
      en: "The part of AI nobody checks before connecting it to their business",
    },
    excerpt: {
      es: "Antes de meter IA en un sistema real, hay tres preguntas que casi nadie se hace: qué puede leer, qué puede escribir, y quién se entera si algo sale mal.",
      en: "Before connecting AI to a real system, there are three questions almost nobody asks: what it can read, what it can write, and who finds out if something goes wrong.",
    },
    body: {
      es: [
        "Cuando alguien me pide meter IA en su empresa, la primera pregunta que hago no es qué modelo usar. Es qué va a pasar con los datos que le vas a dar de comer.",
        "La mayoría de los negocios que conozco ya probaron algo: un chatbot de atención al cliente, un asistente interno conectado al CRM, algo que resume reuniones o responde mails. Lo que casi nadie revisa antes de prender eso es adónde va la información que entra ahí.",
        "Si conectás tu CRM a un modelo de IA de terceros, los datos de tus clientes están pasando por un servidor que no es tuyo. Puede estar perfectamente bien: las APIs serias no entrenan modelos con tus datos salvo que lo aceptes explícitamente. Pero \"puede estar bien\" no es lo mismo que \"lo revisé\". Casi nadie lee la política de retención de datos del proveedor antes de conectar algo a producción. Es la clase de cosa que se termina mirando recién cuando ya hay un problema, no antes.",
        "Lo segundo que falta casi siempre es un límite claro entre lo que la IA puede leer y lo que puede hacer. Hay una diferencia enorme entre un asistente que lee tu base de datos para responder preguntas y uno que puede escribir en ella, mandar un email o cobrar una tarjeta sin que nadie lo revise antes. La mayoría de los problemas reales que vi no vinieron de que la IA \"se volviera loca\". Vinieron de que alguien le dio permiso de escritura a algo que solo necesitaba permiso de lectura, y un día hizo algo que nadie esperaba porque nadie puso un paso intermedio de revisión.",
        "Lo tercero es más simple y más ignorado: nadie audita qué hizo la IA después del hecho. Si un empleado manda un mail que no debía, queda un registro: se puede rastrear, alguien lo puede corregir. Si un agente de IA mandó cien mails automáticos esta semana, ¿quién revisó alguno? La mayoría de las integraciones que veo no tienen ni un log legible de qué decidió el sistema y por qué. Cuando algo sale mal, nadie puede reconstruir qué pasó.",
        "Nada de esto significa que haya que frenar. Significa que conectar IA a un sistema real no es un enchufe que prendés y te olvidás: es una pieza más de tu infraestructura, y se trata con el mismo cuidado que le pondrías a cualquier otra cosa que toca datos de clientes o dinero real. Antes de prenderla, preguntate qué puede leer, qué puede escribir, y quién se entera si algo sale mal. Si no tenés una respuesta clara a esas tres, todavía no está lista para producción.",
      ],
      en: [
        "When someone asks me to add AI to their business, the first question I ask isn't which model to use. It's what's going to happen to the data they're about to feed it.",
        "Most businesses I know have already tried something: a customer service chatbot, an internal assistant hooked up to the CRM, something that summarizes meetings or answers emails. What almost nobody checks before turning that on is where the information going in actually ends up.",
        "If you connect your CRM to a third-party AI model, your customers' data is passing through a server that isn't yours. That can be perfectly fine: serious APIs don't train models on your data unless you explicitly opt in. But \"that's probably fine\" isn't the same as \"I checked.\" Almost nobody reads the provider's data retention policy before wiring something into production. It's the kind of thing that only gets looked at once there's already a problem, not before.",
        "The second thing that's almost always missing is a clear line between what the AI can read and what it can do. There's a huge difference between an assistant that reads your database to answer questions and one that can write to it, send an email, or charge a card without anyone reviewing it first. Most of the real problems I've seen didn't come from AI \"going rogue.\" They came from someone giving write access to something that only needed read access, and one day it did something nobody expected because nobody put a review step in between.",
        "The third thing is simpler and gets ignored even more: nobody audits what the AI actually did after the fact. If an employee sends an email they shouldn't have, there's a trail: it can be traced, someone can fix it. If an AI agent sent a hundred automated emails this week, who reviewed any of them? Most of the integrations I see don't have a readable log of what the system decided and why. When something goes wrong, nobody can reconstruct what happened.",
        "None of this means you should stop. It means connecting AI to a real system isn't a switch you flip and forget about. It's one more piece of your infrastructure, and it deserves the same care you'd give anything else that touches customer data or real money. Before you turn it on, ask what it can read, what it can write, and who finds out if something goes wrong. If you don't have a clear answer to those three, it isn't ready for production yet.",
      ],
    },
    externalPosts: [
      { platform: "LinkedIn", url: "https://www.linkedin.com/pulse/seguridad-en-ia-lucas-riera-rmwre" },
      { platform: "Dev.to", url: "https://dev.to/lucasezequielriera/la-parte-de-la-ia-que-nadie-revisa-antes-de-conectarla-a-tu-negocio-369n" },
      { platform: "Medium", url: "https://medium.com/@lucasezequielriera/la-parte-de-la-ia-que-nadie-revisa-antes-de-conectarla-a-tu-negocio-29aed8aee0e3" },
    ],
    relatedService: "ai",
  },
  {
    slug: "la-automatizacion-que-se-ve-bien-en-una-demo",
    date: "2026-12-28",
    tags: ["IA", "Automatización"],
    title: {
      es: "La automatización con IA que sirve no es la que se ve bien en una demo",
      en: "The AI automation that works isn't the one that looks good in a demo",
    },
    excerpt: {
      es: "La automatización que de verdad ahorra horas casi nunca es la más vistosa. Es la que nadie nota, porque saca para siempre una tarea de la lista de alguien.",
      en: "The automation that actually saves hours is almost never the flashiest one. It's the one nobody notices, because it takes a task off someone's plate for good.",
    },
    body: {
      es: [
        "Casi todos los pedidos de automatización con IA que recibo arrancan igual: alguien vio una demo impresionante y quiere \"algo así\" para su negocio. El problema es que una demo está diseñada para impresionar en cinco minutos, no para sobrevivir seis meses de uso real con datos reales y clientes reales.",
        "La automatización que de verdad ahorra horas casi nunca es la más vistosa. Es la que agarra un proceso que alguien hace a mano todos los días: cargar un dato de un sistema a otro, responder la misma pregunta por décima vez, generar el mismo reporte cada lunes. Y lo saca de la lista de tareas de esa persona para siempre. No tiene nada de espectacular. Por eso no se ve en las demos.",
        "Hay una pregunta que uso para filtrar qué automatizar y qué no: ¿esto se repite seguido, y el costo de equivocarse una vez es bajo? Si la respuesta a las dos es sí, automatizalo. Si el proceso casi no se repite, no vale la pena el tiempo de construirlo. Y si el costo de un error es alto (mandar plata, borrar algo, prometerle a un cliente algo que no se puede cumplir), necesita a alguien revisando antes de que pase, no una IA decidiendo sola.",
        "Lo que veo fallar más seguido no es la tecnología. Es que alguien automatiza un proceso que todavía no entiende bien a mano. Si tres personas del equipo hacen la misma tarea de tres formas distintas, meter IA ahí no ordena nada: solo hace tres cosas distintas más rápido. Antes de automatizar algo, hay que poder explicarlo en un párrafo. Si no se puede, el problema no es la herramienta.",
        "Lo otro que falta casi siempre es un plan para cuando se rompe. Ninguna automatización funciona el cien por ciento de las veces para siempre: un formato de archivo cambia, una API deja de responder, aparece un caso raro que nadie previó. La pregunta no es si se va a romper, es quién se entera cuando pasa y qué tan rápido lo puede arreglar. Las automatizaciones que duran tienen a alguien mirando qué hacen, aunque sea una vez por semana. Las que se abandonan a su suerte terminan fallando en silencio durante meses, y alguien se entera recién cuando un cliente se queja.",
        "Automatizar bien no es correr a meter IA en todo lo que se pueda. Es elegir con cuidado las pocas cosas que de verdad se repiten, se entienden y valen la pena, y dejar todo lo demás como está.",
      ],
      en: [
        "Almost every AI automation request I get starts the same way: someone saw an impressive demo and wants \"something like that\" for their business. The problem is a demo is built to impress in five minutes, not to survive six months of real use with real data and real customers.",
        "The automation that actually saves hours is almost never the flashiest one. It's the one that takes a process someone does by hand every day: moving a piece of data from one system to another, answering the same question for the tenth time, generating the same report every Monday. And takes it off that person's plate for good. There's nothing spectacular about it. That's exactly why it never shows up in demos.",
        "There's a question I use to filter what's worth automating: does this happen often, and is the cost of getting it wrong once low? If the answer to both is yes, automate it. If the process barely repeats, it's not worth the time to build. And if the cost of a mistake is high (sending money, deleting something, promising a customer something that can't be delivered), it needs a person reviewing it before it happens, not an AI deciding on its own.",
        "What I see fail most often isn't the technology. It's that someone automates a process they don't fully understand by hand yet. If three people on a team do the same task three different ways, adding AI to that doesn't fix anything: it just does three different things faster. Before automating something, you should be able to explain it in one paragraph. If you can't, the tool isn't the problem.",
        "The other thing that's almost always missing is a plan for when it breaks. No automation works a hundred percent of the time forever: a file format changes, an API stops responding, a weird edge case nobody planned for shows up. The question isn't whether it'll break, it's who finds out when it does and how fast they can fix it. Automations that last have someone checking in on them, even once a week. The ones left to run unsupervised tend to fail silently for months, and someone only finds out when a customer complains.",
        "Automating well isn't about rushing to add AI to everything you can. It's about carefully picking the few things that genuinely repeat, that you understand, and that are worth it, and leaving everything else alone.",
      ],
    },
    externalPosts: [
      { platform: "Dev.to", url: "https://dev.to/lucasezequielriera/la-automatizacion-con-ia-que-sirve-no-es-la-que-se-ve-bien-en-una-demo-4e3h" },
      { platform: "Medium", url: "https://medium.com/@lucasezequielriera/la-automatizaci%C3%B3n-con-ia-que-sirve-no-es-la-que-se-ve-bien-en-una-demo-73252df2f39b" },
    ],
    relatedService: "ai",
  },
];

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug);
}
