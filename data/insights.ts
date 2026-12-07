import { knowledgeRagAgentforce } from "./insightKnowledgeRag";

export type InsightBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string; id?: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | {
      type: "callout";
      tone: "info" | "warning" | "success" | "critical" | "note";
      title?: string;
      text: string;
    }
  | { type: "ascii"; title?: string; content: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "quote"; text: string; author?: string }
  | {
      type: "image";
      src: string;
      alt: string;
      caption?: string;
      source?: { label: string; url: string };
      tone?: "light" | "dark";
      maxWidth?: "narrow" | "regular" | "wide";
    }
  | {
      type: "cards";
      columns?: 2 | 3;
      items: Array<{
        title: string;
        description: string;
        tone?: "primary" | "neutral" | "warn" | "success" | "violet";
        eyebrow?: string;
      }>;
    }
  | { type: "kpis"; items: Array<{ value: string; label: string }> }
  | { type: "divider" }
  | { type: "statement"; text: string }
  | { type: "sources"; items: Array<{ label: string; url: string }> };

export type InsightSection = {
  id: string;
  eyebrow?: string;
  title: string;
  blocks: InsightBlock[];
};

export type InsightAudience = "executive" | "architect" | "deep";

export type InsightRegion = "LATAM" | "Mexico" | "Colombia" | "Centroamérica" | "Global";

export type Insight = {
  slug: string;
  topic: string;
  audience: InsightAudience[];
  industry: string[];
  products: string[];
  region: InsightRegion[];
  title: string;
  subtitle: string;
  summary: string;
  heroEyebrow: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  tags: string[];
  coverImage?: {
    src: string;
    alt: string;
    source?: { label: string; url: string };
  };
  externalDeckUrl?: string;
  externalDeckLabel?: string;
  presenterDeckRoute?: string;
  presenterDeckLabel?: string;
  sections: InsightSection[];
  hidden?: boolean;
};

const multiAgent: Insight = {
  slug: "salesforce-multi-agent-orchestrator",
  topic: "Arquitectura multiagente",
  audience: ["executive", "architect", "deep"],
  industry: ["Cross-industry"],
  products: ["Agentforce", "MuleSoft", "Data Cloud"],
  region: ["Global"],
  heroEyebrow: "Postura técnica · Arquitectura empresarial",
  title:
    "Salesforce como actor principal en arquitecturas multiagente empresariales",
  subtitle:
    "Cuándo Agentforce debe ser el orquestador, cuándo solo el cerebro de experiencia y cuándo conviene posicionarlo como un participante de primera clase dentro de un ecosistema gobernado por MuleSoft, Data Cloud, MCP y A2A. Documento escrito para usted, desde la mirada de un arquitecto técnico en IA y Agentforce.",
  summary:
    "Una arquitectura multiagente que pone a Salesforce en el centro funciona cuando el proceso de su organización gira alrededor del cliente, los datos transaccionales viven en la plataforma y la experiencia se entrega por canales digitales. Fuera de ese eje, Salesforce debe ser un participante de primera clase, no un cerebro forzado. Este documento desarrolla la postura, distingue claramente entre agente, herramienta / acción y proceso, recorre cinco opciones de arquitectura realistas, explica la diferencia entre MCP y A2A, propone una arquitectura de referencia accionable, criterios de decisión, recomendaciones consultivas y un modelo de madurez de tres niveles para su organización.",
  author: "Jonathan Gomez",
  authorRole: "Arquitecto técnico · IA & Agentforce",
  publishedAt: "2026-06-23",
  updatedAt: "2026-06-23",
  readingMinutes: 28,
  tags: [
    "Agentforce",
    "MuleSoft",
    "Data Cloud",
    "MCP",
    "A2A",
    "Multiagente",
    "Gobierno de IA",
  ],
  coverImage: {
    src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/05/AFDC-Overview-Story-TransformAnyTeam-Complete-Enterprise-Agentic-Platform.webp",
    alt: "Plataforma agéntica empresarial completa de Salesforce: Agentforce sobre Data 360 y Customer 360.",
    source: {
      label: "Salesforce — Agentforce platform overview",
      url: "https://www.salesforce.com/agentforce/",
    },
  },
  sections: [
    {
      id: "resumen-ejecutivo",
      eyebrow: "Statement ejecutivo",
      title: "La tesis en una página",
      blocks: [
        {
          type: "statement",
          text: "Salesforce debe ser el orquestador de experiencia, contexto y acción cuando el proceso de su organización gira alrededor del cliente. Agentforce maneja conversación, intención y delegación a especialistas. MuleSoft es la capa de interoperabilidad, gobierno y observabilidad cuando el ecosistema incluye agentes y herramientas / acciones de múltiples plataformas. Data Cloud aporta contexto unificado. Flow y Apex controlan lo determinístico. MCP se usa para herramientas / acciones. A2A se reserva para colaboración real entre agentes autónomos.",
        },
        {
          type: "paragraph",
          text: "Este documento está escrito desde la mirada de un arquitecto técnico especializado en IA y Agentforce, dirigido a usted como responsable de la decisión — sea un líder de negocio, un CIO o un equipo de arquitectura empresarial. No es un manifiesto de producto. Es una postura consultiva: hay escenarios en los que Salesforce debe ser el cerebro de su arquitectura, otros en los que conviene que sea un especialista invocado por otros agentes, y otros en los que forzarlo como único orquestador sería un error de diseño que pagará caro más adelante. Aquí desarrollamos cuál es cuál y por qué.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Cómo leer este documento",
          text: "Cada sección es autocontenida. Con 5 minutos basta el statement, la postura estratégica y la conclusión. Con 30 minutos recorre las opciones A–E, la arquitectura de referencia y la matriz de decisión. Para llevar la conversación a un comité o a una reunión de negocio, las recomendaciones y el modelo de madurez funcionan como hoja de ruta para su equipo.",
        },
      ],
    },
    {
      id: "postura-estrategica",
      eyebrow: "Parte 1 · Postura",
      title: "¿Qué debe ser Salesforce dentro de una arquitectura multiagente?",
      blocks: [
        {
          type: "paragraph",
          text: "Existen cinco lecturas posibles y todas son válidas en distintos contextos de su organización. El error no es elegir mal entre ellas: es asumir que solo una es correcta para todos los casos de uso. Como arquitecto, mi recomendación es que evalúe cada una de las cinco contra su propio mapa de procesos antes de comprometer una arquitectura objetivo.",
        },
        {
          type: "image",
          src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/05/AFDC-Overview-Story-TransformAnyTeam-Complete-Enterprise-Agentic-Platform.webp",
          alt: "Plataforma agéntica empresarial de Salesforce: Agentforce, Data 360 y Customer 360 como tres capas integradas.",
          caption:
            "La promesa nativa de Salesforce: una sola plataforma donde agentes, datos y CRM comparten contexto, seguridad y observabilidad. Esa es la base sobre la que se discuten las cinco lecturas que siguen.",
          source: {
            label: "Salesforce · Agentforce platform overview",
            url: "https://www.salesforce.com/agentforce/",
          },
          maxWidth: "wide",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Lectura A",
              title: "Orquestador principal de todos los agentes",
              description:
                "Agentforce coordina agentes propios y externos como subagentes o herramientas. Tiene sentido cuando el flujo de valor está dominado por procesos CRM (servicio, ventas, loyalty, field service) y el ecosistema externo es secundario.",
              tone: "primary",
            },
            {
              eyebrow: "Lectura B",
              title: "Front door de experiencia",
              description:
                "Salesforce concentra el canal (Service Cloud, Digital Engagement, Experience Cloud, WhatsApp, Slack) pero delega razonamiento o ejecución a otros orquestadores. Útil cuando la inversión en canal y CRM está hecha pero el cerebro de IA vive en otra plataforma.",
              tone: "neutral",
            },
            {
              eyebrow: "Lectura C",
              title: "Sistema de contexto y acción transaccional",
              description:
                "Salesforce aporta el Customer 360, los objetos transaccionales y la capacidad de ejecutar cambios reales (crear caso, modificar póliza, generar cotización). Otro agente conversa, Salesforce ejecuta.",
              tone: "success",
            },
            {
              eyebrow: "Lectura D",
              title: "Participante en un ecosistema mayor",
              description:
                "Un orquestador corporativo (frecuentemente construido sobre MuleSoft, una capa propia o un hub multiagente) coordina muchos agentes, y Salesforce es uno más, especializado en dominio comercial. Realista en grandes corporaciones reguladas.",
              tone: "violet",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Cuándo Salesforce debe ser el centro",
        },
        {
          type: "list",
          items: [
            "El cliente, el caso, el contrato o la oportunidad son el objeto central de la conversación.",
            "El canal de interacción (chat, voz, WhatsApp, portal) vive en Service Cloud, Digital Engagement o Experience Cloud.",
            "El equipo de negocio que adopta la solución es comercial, de servicio o de field service — no un equipo de plataforma corporativa.",
            "El Customer 360 unificado, las reglas de elegibilidad, los SLAs y la trazabilidad CRM son críticos para el caso de uso.",
            "El cliente ya tiene Salesforce como sistema de registro de la interacción y no quiere fragmentar la verdad operativa.",
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Cuándo NO forzar a Salesforce como único cerebro",
        },
        {
          type: "list",
          items: [
            "El proceso es de back-office puro: ETL, conciliaciones, reporting financiero, riesgo de crédito a gran escala.",
            "La fuente de verdad y la lógica de negocio principal viven en el ERP, el core bancario, el sistema de billing, el WMS o el LIMS.",
            "Existe ya un orquestador corporativo (interno, sobre MuleSoft, Camunda, Azure o un hub propio) y su organización decidió que la IA empresarial se gobierna desde ahí.",
            "El caso de uso no es centrado en cliente — por ejemplo, un asistente para ingeniería, devops, finanzas internas o un copiloto de Microsoft 365.",
            "El cliente no tiene una historia de canal en Salesforce y forzar la conversación en Service Cloud sería sobre-ingeniería.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Honestidad consultiva",
          text: "Como arquitecto, mi trabajo no es defender a Salesforce en todos los escenarios. Es ayudarle a posicionarlo donde claramente gana — y decirle abiertamente dónde es mejor que sea un participante de primera clase dentro de algo mayor. Esa franqueza es lo que protege la inversión de su organización a tres años, no la elegancia del diagrama del día uno.",
        },
      ],
    },
    {
      id: "agente-herramienta-proceso",
      eyebrow: "Parte 2 · Conceptos",
      title: "Agente, herramienta / acción y proceso: tres cosas distintas",
      blocks: [
        {
          type: "paragraph",
          text: "Una de las disciplinas más importantes al diseñar arquitecturas con LLMs es no convertir todo en agente. La mayoría de los problemas que vemos en sus mesas de discovery no necesitan un agente: necesitan una herramienta / acción bien definida, un proceso determinístico o una composición de ambos. Cuándo introducir razonamiento autónomo no es una decisión estética; es una decisión de costo, riesgo y gobernanza que conviene tomar con criterio arquitectónico.",
        },
        {
          type: "callout",
          tone: "note",
          title: "Por qué la terminología importa",
          text: "Aquí usamos 'herramienta / acción' (en lugar de solo 'herramienta') para alinear con la terminología de Agentforce, donde una Action es exactamente eso: una función determinística — Flow, Apex, Prompt Template, External Service, MCP — que el agente puede invocar. Esto deja claro qué la separa de un Proceso: la acción es la unidad de ejecución; el proceso es la orquestación de varias acciones a lo largo del tiempo, con estado, transaccionalidad y reglas de negocio.",
        },
        {
          type: "image",
          src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/05/AFDC-Overview-Story-TransformAnyTeam-Relevant-Accurate-Results.webp",
          alt: "Atlas Reasoning Engine: ciclo de entendimiento, decisión y acción de Agentforce.",
          caption:
            "El motor de razonamiento de Agentforce entiende la intención, decide qué acción invocar y actúa. Ese ciclo es lo que distingue a un agente — y lo que justifica su costo. Si su caso no necesita esos tres pasos, probablemente lo que busca no es un agente, sino una acción o un proceso.",
          source: {
            label: "Salesforce · Atlas Reasoning Engine",
            url: "https://www.salesforce.com/agentforce/",
          },
        },
        {
          type: "table",
          headers: ["Pieza", "Definición operativa", "Cuándo aplica", "Cuándo NO"],
          rows: [
            [
              "Agente",
              "Componente que recibe una intención en lenguaje natural, planifica, decide qué acciones invocar, mantiene contexto y puede delegar a otros agentes.",
              "Cuando la entrada es ambigua, el camino no es predecible y necesita razonamiento, planificación o redacción.",
              "Cuando el proceso es fijo, regulado o el costo de un error semántico del LLM es alto sin supervisión humana.",
            ],
            [
              "Herramienta / Acción",
              "Función determinística que el agente o un proceso invoca: Apex, Flow, Prompt Template, External Service, MCP server, API REST. En Agentforce se modela explícitamente como Action.",
              "Cuando la operación tiene parámetros claros, resultados verificables y reglas de negocio explícitas. Es atómica: una entrada, una salida, sin estado a largo plazo.",
              "Cuando intenta que la acción reemplace al razonamiento o que oculte ambigüedad. Y cuando la operación requiere coordinar varios pasos con estado — eso ya es un proceso.",
            ],
            [
              "Proceso",
              "Orquestación determinística que compone varias acciones a lo largo del tiempo, con estado, transacciones y compensaciones: Flow Orchestration, Apex Queueable, OmniStudio, BPMN, MuleSoft flow.",
              "Procesos regulados, transaccionales, con SLAs, ramas de excepción y necesidad de auditoría punto-a-punto.",
              "Cuando la entrada es naturalmente conversacional y la lógica no se puede codificar como árbol de decisión.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "La diferencia que más se confunde",
          text: "Herramienta / Acción ≠ Proceso. La acción es la unidad atómica que el agente invoca (un Flow simple, un Apex, una llamada a una API). El proceso compone varias acciones con estado, reintentos y reglas — eso ya pide gobernanza de proceso (Flow Orchestration, MuleSoft, BPMN). Mantener esta separación clara en su diseño le ahorra discusiones de ownership y debates de 'esto debería ser un agente' que en realidad eran 'esto debería ser un proceso'.",
        },
        {
          type: "heading",
          level: 3,
          text: "Regla práctica para evitar agentes innecesarios",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Si la entrada se puede normalizar a parámetros y la salida se valida con reglas, es una herramienta / acción — no un agente.",
            "Si el flujo tiene pasos fijos, transacciones y rollback, es un proceso — Flow o Apex, no LLM.",
            "Si lo único que aporta el LLM es redactar la respuesta final, el supuesto agente es un wrapper sobre Prompt Templates, no un agente autónomo.",
            "Si necesita planificar, descomponer, elegir acciones distintas según el contexto, mantener memoria de la conversación o delegar a otro especialista — entonces sí, es un agente.",
          ],
        },
        {
          type: "callout",
          tone: "critical",
          title: "Anti-patrón frecuente",
          text: "Convertir en agente lo que era un Flow con buenas etiquetas. El resultado es un componente más caro, más lento, más difícil de auditar y con menor cobertura de pruebas que la versión determinística que ya funcionaba en su organización. La regla de oro: si no necesita razonamiento, no pague por razonamiento.",
        },
      ],
    },
    {
      id: "opciones-arquitectura",
      eyebrow: "Parte 3 · Opciones",
      title: "Cinco arquitecturas reales con Salesforce como actor principal",
      blocks: [
        {
          type: "paragraph",
          text: "No hay una única topología correcta. Hay cinco patrones que cubren la mayoría de los escenarios empresariales. Las opciones no son excluyentes: en organizaciones maduras suele convivir una combinación de A + B + C, y las más grandes incorporan D y E para escalar. Le recomiendo leerlas como un menú, no como una secuencia.",
        },
        {
          type: "heading",
          level: 3,
          text: "Opción A · Agentforce como orquestador nativo (primary + secondary)",
        },
        {
          type: "paragraph",
          text: "Un agente primario en Agentforce recibe la intención del usuario y delega a agentes secundarios especializados por dominio (servicio, ventas, loyalty, claims). El primary mantiene contexto y handoff, los secondary tienen topics y actions propios. Es el patrón nativo más limpio dentro de Salesforce: comparten Trust Layer, Data Cloud, observabilidad y modelo de seguridad.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Cuándo recomendarlo",
              title: "Equipos por dominio dentro del mismo cliente",
              description:
                "Cuando hay agentes propios de servicio, ventas, marketing o field service que ya tienen ownership claro. Cada dominio mantiene su agente; el primary los compone.",
              tone: "success",
            },
            {
              eyebrow: "Ventajas",
              title: "Gobierno y trazabilidad de fábrica",
              description:
                "Einstein Trust Layer, mascarado de PII, auditoría unificada, métricas en Agentforce Analytics y permisos heredados del modelo Salesforce.",
              tone: "primary",
            },
            {
              eyebrow: "Riesgos",
              title: "Mega-agente disfrazado",
              description:
                "Cuando un equipo decide que el primary haga todo y los secondary se vuelven cosméticos. Resultado: pérdida de mantenibilidad y conflictos de topic.",
              tone: "warn",
            },
            {
              eyebrow: "Ejemplo",
              title: "Servicio bancario",
              description:
                "Primary: 'Banking Concierge'. Secondary: 'Card Servicing', 'Lending Status', 'Wealth Inquiry'. Cada uno con topics propios; el primary delega y mantiene la conversación.",
              tone: "neutral",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Opción B · Agentforce como orquestador de herramientas / acciones",
        },
        {
          type: "paragraph",
          text: "El agente principal no delega a otros agentes; consume herramientas / acciones — Flow, Apex, Prompt Templates, External Services, MuleSoft API, MCP servers. Es la arquitectura más simple y la que mejor resultado entrega en la mayoría de los casos: una sola superficie conversacional y muchas Actions bien definidas detrás. En el modelo de Agentforce, estas Actions son la unidad de trabajo que el agente conoce, prueba y audita.",
        },
        {
          type: "callout",
          tone: "success",
          title: "Cuándo una acción vence a un agente",
          text: "Cuando la operación es 'consulta este sistema y devuélveme estos campos', 'crea este registro con estos datos', 'calcula esta elegibilidad con estas reglas'. No hay ambigüedad, no hay planificación, no hay razonamiento. Ahí no quiere un agente — quiere una herramienta / acción confiable, idempotente y auditable.",
        },
        {
          type: "list",
          items: [
            "Flow Actions cuando la lógica vive en Salesforce y debe respetar reglas de negocio declarativas.",
            "Apex Invocable Actions cuando hay SOQL/DML complejo, validaciones cruzadas o lógica que ya está implementada en su organización.",
            "Prompt Templates cuando la acción es 'redacta', 'resume', 'clasifica' o 'extrae' usando contexto CRM.",
            "External Services / Named Credentials para APIs corporativas con OpenAPI definido.",
            "MuleSoft API como acción cuando el dato vive fuera de Salesforce y necesita reuso, gobierno y rate limiting transversales.",
            "MCP server como acción cuando la fuente externa expone una superficie estandarizada (documentos, inventario, conocimiento, sistemas legacy con wrapper MCP).",
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Opción C · Proceso determinístico al mando, agente como componente inteligente",
        },
        {
          type: "paragraph",
          text: "Aquí Flow, Apex Orchestrator o MuleSoft son los que conducen el proceso, y Agentforce participa solo en los pasos donde se necesita razonamiento: clasificar, redactar, recomendar, interpretar lenguaje natural. El proceso mantiene la transaccionalidad y el agente aporta inteligencia donde aporta valor real. Es la opción que solemos recomendar cuando su organización tiene compromisos regulatorios o transaccionales que no admiten un LLM al volante.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "El proceso manda",
              description:
                "Flow / Apex / MuleSoft definen pasos, estados, transacciones, reintentos y compensaciones.",
              tone: "primary",
            },
            {
              title: "El agente interpreta",
              description:
                "Llamadas puntuales para clasificar intención, redactar comunicaciones, resumir contexto o recomendar próximo paso.",
              tone: "success",
            },
            {
              title: "El humano supervisa",
              description:
                "Human-in-the-loop obligatorio en pasos sensibles: aprobación de pago, modificación contractual, escalamiento legal.",
              tone: "warn",
            },
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Cuándo elegir esta opción",
          text: "Procesos regulados (banca, seguros, salud, energía), transaccionales (pagos, claims, billing) o con SLAs duros. Aquí el LLM no puede ser quien decida la transacción — debe ser el proceso. El agente solo aporta donde el lenguaje natural es valor (clasificación, redacción, explicación).",
        },
        {
          type: "heading",
          level: 3,
          text: "Opción D · MuleSoft como control plane del ecosistema multiagente",
        },
        {
          type: "paragraph",
          text: "Cuando su organización tiene muchos agentes — propios y de terceros — la conversación deja de ser 'qué agente uso' y pasa a ser 'cómo los gobierno'. Ahí entra MuleSoft como capa transversal: registro de agentes y herramientas / acciones, descubrimiento, control de acceso, observabilidad, métricas, políticas de uso y rate limiting. En 2025 Salesforce posicionó esta capa con MuleSoft Agent Fabric y el soporte de MCP server en Anypoint.",
        },
        {
          type: "image",
          src: "https://www.salesforce.com/news/wp-content/uploads/sites/3/2025/09/MuleSoft-Visualizer_UPDATED.png?w=1024",
          alt: "MuleSoft Agent Visualizer: mapa visual de la red de agentes con interacciones, dependencias y flujos de decisión.",
          caption:
            "MuleSoft Agent Visualizer le da al arquitecto un mapa en tiempo real de cómo interactúan los agentes, qué dependencias tienen y dónde están los cuellos de botella. Sin esta visibilidad, el ecosistema multiagente se vuelve una caja negra costosa.",
          source: {
            label: "Salesforce News · MuleSoft Agent Fabric",
            url: "https://www.salesforce.com/news/press-releases/2025/05/28/mulesoft-agent-fabric-announcement/",
          },
          maxWidth: "wide",
        },
        {
          type: "image",
          src: "https://www.salesforce.com/news/wp-content/uploads/sites/3/2025/09/MuleSoft-Agent-Broker_UPDATED.png?w=1024",
          alt: "MuleSoft Agent Broker: enrutamiento dinámico de tareas hacia los agentes y MCP servers más adecuados.",
          caption:
            "MuleSoft Agent Broker estructura agentes y MCP servers en dominios de negocio y rutea cada solicitud al mejor agente o herramienta disponible. Es el ‘policy & discovery layer’ que permite escalar de tres agentes a treinta sin perder gobernanza.",
          source: {
            label: "Salesforce News · MuleSoft Agent Fabric",
            url: "https://www.salesforce.com/news/press-releases/2025/05/28/mulesoft-agent-fabric-announcement/",
          },
          maxWidth: "wide",
        },
        {
          type: "list",
          items: [
            "Registry: catálogo único de agentes y MCP servers disponibles, con metadata de dominio, owner, versión y SLA.",
            "Discovery: cómo un agente encuentra otro agente o una herramienta / acción sin acoplarse a su endpoint físico.",
            "Policy enforcement: quién puede llamar qué, con qué datos, bajo qué condiciones (PII, compliance, geografía).",
            "Observabilidad: logs unificados de invocaciones, costos por token, latencia, tasa de error, hand-offs.",
            "API management: rate limiting, versionado, depreciación, contratos OpenAPI y MCP estables.",
            "Control plane: cambios de comportamiento (rutas, modelos, políticas) sin redeploy de cada agente.",
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "Realidad de campo",
          text: "En la mayoría de los proyectos que vemos, los equipos inician sin esta capa y la introducen cuando llegan al tercer o cuarto agente y se les hace inmanejable la gobernanza. Mi recomendación: si su roadmap apunta a más de tres agentes en dos años, planee esta capa desde el día uno, aunque no se construya completa en la primera ola.",
        },
        {
          type: "heading",
          level: 3,
          text: "Opción E · Agentforce como agente headless invocado desde otro orquestador",
        },
        {
          type: "paragraph",
          text: "Su organización ya tiene un orquestador corporativo, un copiloto de Microsoft, un asistente en Vertex AI o un hub propio. Salesforce no controla el canal — pero sí los datos CRM, los procesos transaccionales y los objetos de negocio. La respuesta correcta no es pelear el canal: es exponer Agentforce como un agente especializado invocable, a través de Agentforce API, MCP server o A2A.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Vía Agentforce API",
              title: "Invocación directa al agente",
              description:
                "Un orquestador externo llama al agente con sesiones autenticadas y consume su respuesta. Útil cuando su organización quiere mantener su shell pero usar el cerebro CRM.",
              tone: "primary",
            },
            {
              eyebrow: "Vía MCP server",
              title: "Salesforce como herramienta / acción estandarizada",
              description:
                "Agentforce expone capacidades como tools MCP — consulta de cuenta, creación de caso, actualización de oportunidad — invocables por cualquier agente compatible.",
              tone: "success",
            },
            {
              eyebrow: "Vía A2A",
              title: "Agente especializado en un protocolo agente-a-agente",
              description:
                "El agente externo y Agentforce se descubren, negocian capacidades y colaboran. Patrón realista para ecosistemas multiplataforma maduros.",
              tone: "violet",
            },
            {
              eyebrow: "Riesgo",
              title: "Pérdida de control de experiencia",
              description:
                "Su organización pierde la oportunidad de unificar canal y datos. Útil técnicamente, pero obliga a una conversación de negocio honesta sobre dónde vive realmente la experiencia.",
              tone: "warn",
            },
          ],
        },
      ],
    },
    {
      id: "mcp-vs-a2a",
      eyebrow: "Parte 4 · Protocolos",
      title: "MCP vs A2A: cuándo usar cada uno",
      blocks: [
        {
          type: "paragraph",
          text: "Son dos protocolos abiertos que la industria adoptó en 2024–2025 para resolver problemas distintos. Confundirlos es una de las fuentes más comunes de mala arquitectura multiagente.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "MCP — Model Context Protocol",
              title: "Agente ↔ Herramienta / Acción",
              description:
                "Estandariza cómo un agente descubre, autentica y consume herramientas / acciones, recursos y prompts expuestos por un servidor. Es 'USB-C para agentes': el agente pide; el servidor responde. No hay razonamiento del otro lado.",
              tone: "primary",
            },
            {
              eyebrow: "A2A — Agent-to-Agent",
              title: "Agente ↔ Agente",
              description:
                "Estandariza cómo dos agentes autónomos se descubren, negocian capacidades, delegan tareas y reportan resultados. El otro lado sí razona, planifica y puede rechazar. Es protocolo entre pares.",
              tone: "violet",
            },
          ],
        },
        {
          type: "table",
          headers: ["Dimensión", "MCP", "A2A"],
          rows: [
            [
              "Relación",
              "Cliente–servidor (agente → herramienta / acción).",
              "Par–par (agente ↔ agente).",
            ],
            [
              "El otro lado razona",
              "No. Ejecuta acciones determinísticas o expone recursos.",
              "Sí. Planifica, decide, puede delegar a su vez.",
            ],
            [
              "Caso típico",
              "Consultar documentos, inventario, ubicación, póliza, sistema externo.",
              "Delegar a un especialista de riesgo, legal, pricing, compliance, claims.",
            ],
            [
              "Estado de conversación",
              "Stateless por invocación (con session opcional).",
              "Stateful: ambas partes mantienen contexto de la tarea.",
            ],
            [
              "Cuándo prefiero MCP",
              "Operación clara, parametrizable, idempotente, validable.",
              "—",
            ],
            [
              "Cuándo prefiero A2A",
              "—",
              "Cuando la sub-tarea requiere razonamiento propio del otro agente.",
            ],
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Ejemplos concretos",
        },
        {
          type: "list",
          items: [
            "Agentforce llama a un MCP server para consultar el estado de un envío en el WMS → es MCP, no necesita razonamiento del otro lado.",
            "Agentforce llama a un MCP server expuesto por MuleSoft para obtener la póliza vigente del cliente → es MCP, herramienta / acción determinística.",
            "Agentforce delega a un agente de riesgo crediticio en Vertex AI que evalúa probabilidad de default → es A2A, el otro lado razona.",
            "Agentforce delega a un agente legal interno que decide si una cláusula es aceptable → es A2A, el especialista tiene su propio criterio.",
            "Agentforce delega a un agente de pricing dinámico que evalúa elasticidad y devuelve oferta → es A2A.",
            "Agentforce consulta un repositorio de conocimiento expuesto por un MCP server con búsqueda semántica → es MCP, recurso de lectura.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Trampa común",
          text: "Exponer como A2A lo que en realidad es una herramienta / acción. Síntoma: la 'parte agente' del otro lado solo formatea respuestas. Si no hay razonamiento real, es MCP — más simple, más rápido, más auditable. Reserve A2A para cuando el otro lado verdaderamente piensa.",
        },
      ],
    },
    {
      id: "arquitectura-referencia",
      eyebrow: "Parte 5 · Arquitectura",
      title: "Arquitectura de referencia",
      blocks: [
        {
          type: "paragraph",
          text: "Esta arquitectura de referencia está pensada para una organización empresarial donde Salesforce es el actor principal y conviven agentes, herramientas / acciones y sistemas externos. El diagrama no muestra todos los productos posibles — muestra los roles y las fronteras de responsabilidad. Le sugiero usarlo como base para mapear su propia realidad antes de elegir su arquitectura objetivo.",
        },
        {
          type: "ascii",
          title: "Vista lógica · Salesforce como actor principal en ecosistema multiagente",
          content: String.raw`
┌──────────────────────────────────────────────────────────────────────────────┐
│  CANALES                                                                     │
│  WhatsApp · Web · App · Portal · Slack · Contact Center · Email · Voz        │
└────────────────────────────────┬─────────────────────────────────────────────┘
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│  AGENTFORCE  ·  Primary Agent (front door · intención · delegación)          │
│  Topics · Actions · Reasoning · Einstein Trust Layer · Audit                 │
└─┬────────────────┬─────────────────────┬──────────────────────┬──────────────┘
  │ A2A            │ A2A                 │ Tools                │ Tools
  ▼                ▼                     ▼                      ▼
┌──────────┐   ┌──────────┐    ┌──────────────────────┐   ┌────────────────────┐
│ Service  │   │ Sales    │    │ Flow · Apex          │   │ Prompt Templates   │
│ Agent    │   │ Agent    │    │ Orchestration        │   │ + Data Cloud RAG   │
│ (SF 2°)  │   │ (SF 2°)  │    │ (proceso determ.)    │   │                    │
└──────────┘   └──────────┘    └─────────┬────────────┘   └────────────────────┘
                                         │
                                         ▼
                              ┌──────────────────────┐
                              │ MULESOFT             │
                              │ · API Mgmt           │
                              │ · Agent Fabric       │
                              │ · MCP Servers        │
                              │ · Policy & Observ.   │
                              │ · Registry/Discovery │
                              └─────────┬────────────┘
                                        │
            ┌───────────────┬───────────┼────────────┬────────────────┐
            ▼               ▼           ▼            ▼                ▼
       ┌─────────┐    ┌──────────┐ ┌─────────┐ ┌──────────┐    ┌──────────────┐
       │ ERP /   │    │ Core     │ │ Billing │ │ Docs /   │    │ Agentes ext. │
       │ Inv.    │    │ Bancario │ │ / WMS   │ │ KB / Leg.│    │ Vertex /     │
       │ Legacy  │    │          │ │         │ │ MCP      │    │ Bedrock /    │
       └─────────┘    └──────────┘ └─────────┘ └──────────┘    │ Azure / Own  │
                                                                └──────────────┘
                                        ▲                              ▲
                                        │ MCP (herramientas)           │ A2A (agentes)
                                        │                              │
┌────────────────────────────────────────┴──────────────────────────────┴──────┐
│  DATA CLOUD  ·  Unified Profile · Data Spaces · Zero Copy · Activation       │
│  Contexto compartido para todos los agentes (interno y externo)              │
└──────────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────────┐
│  GOVERNANCE LAYER  (transversal a todo)                                      │
│  Einstein Trust Layer · Audit Trail · PII Masking · Toxicity Filter ·        │
│  Agent Analytics · Cost & Token Telemetry · Policy Engine · Human-in-Loop    │
└──────────────────────────────────────────────────────────────────────────────┘
`,
        },
        {
          type: "heading",
          level: 3,
          text: "Lectura del diagrama",
        },
        {
          type: "list",
          items: [
            "Los canales convergen en un primary agent en Agentforce. El cliente vive una sola conversación.",
            "El primary delega vía A2A a agentes secundarios de Salesforce por dominio (servicio, ventas, etc.).",
            "Las herramientas determinísticas (Flow, Apex, Prompt Templates) viven dentro de Salesforce y se invocan como tools.",
            "Para acciones que tocan sistemas externos, el agente nunca llama el endpoint corporativo directo: pasa por MuleSoft.",
            "MuleSoft es la capa de gobierno, control y observabilidad para todo lo que cruza la frontera de Salesforce.",
            "Agentes externos (Vertex, Bedrock, Azure, propios) participan vía A2A — colaboran, no son consumidos como APIs.",
            "Data Cloud da contexto unificado a todos los agentes: el agente interno y el externo ven el mismo perfil de cliente.",
            "El Governance Layer es transversal: aplica a Trust Layer dentro de Salesforce y a políticas dentro de MuleSoft.",
            "Human-in-the-loop es explícito en pasos sensibles (no asumido).",
          ],
        },
      ],
    },
    {
      id: "criterios-decision",
      eyebrow: "Parte 6 · Decisión",
      title: "Matriz de decisión: qué patrón recomendar según el escenario",
      blocks: [
        {
          type: "paragraph",
          text: "Use esta matriz como filtro inicial al evaluar un caso de uso concreto en su organización. Identifique el escenario que más se parezca al suyo y empiece la conversación de arquitectura desde el patrón recomendado, en lugar de partir desde una página en blanco.",
        },
        {
          type: "table",
          headers: ["Escenario de su organización", "Patrón recomendado", "Por qué"],
          rows: [
            [
              "Todo el caso vive dentro de Salesforce.",
              "Opción A o B — Agentforce orquesta agentes propios o herramientas / acciones.",
              "No hay ecosistema externo significativo; introducir MuleSoft o A2A sería sobre-ingeniería.",
            ],
            [
              "Salesforce + sistemas externos vía APIs.",
              "Opción B + MuleSoft como capa de tools / acciones.",
              "Necesita gobierno y reuso de APIs; A2A todavía es prematuro.",
            ],
            [
              "Salesforce + agentes de otras plataformas (Vertex / Bedrock / Azure).",
              "Opción A para Salesforce + A2A para colaborar con externos.",
              "Hay razonamiento del otro lado; A2A respeta autonomía y permite gobernanza.",
            ],
            [
              "Su organización ya tiene un orquestador corporativo.",
              "Opción E — Agentforce headless, invocado vía API/MCP/A2A.",
              "No vale la pena pelear el canal; gana exponiendo capacidades CRM.",
            ],
            [
              "Proceso regulado o financiero.",
              "Opción C — proceso determinístico al mando, agente como componente.",
              "El LLM no puede ser quien decida la transacción; el proceso protege auditoría.",
            ],
            [
              "Muchos agentes creados por áreas distintas dentro de su organización.",
              "Opción D — MuleSoft Agent Fabric como control plane.",
              "Sin gobernanza transversal, el ecosistema se vuelve inmanejable.",
            ],
            [
              "Servicio al cliente conversacional.",
              "Opción A o B sobre Service Cloud + Digital Engagement.",
              "Es el sweet spot de Agentforce: canal, contexto y acción nativos.",
            ],
            [
              "Asistente interno para empleados.",
              "Opción B o E según su realidad: Slack + Agentforce, o copiloto corporativo + Agentforce headless.",
              "Depende de dónde viva la productividad del empleado en su día a día.",
            ],
            [
              "Caso transaccional crítico (pagos, claims, contratos).",
              "Opción C con human-in-the-loop obligatorio.",
              "Riesgo de error alto; el LLM solo asiste, nunca decide la transacción.",
            ],
            [
              "Caso de conocimiento / documentos.",
              "Opción B con Data Cloud RAG y/o MCP server de documentos.",
              "Es razonamiento + lookup; no necesita agentes especialistas externos.",
            ],
          ],
        },
      ],
    },
    {
      id: "recomendaciones",
      eyebrow: "Parte 7 · Recomendaciones",
      title: "Recomendaciones consultivas para su organización",
      blocks: [
        {
          type: "paragraph",
          text: "Estas recomendaciones funcionan como contrato de diseño y, también, como brújula para una conversación de negocio. Si una propuesta concreta para su organización rompe tres o más, vale la pena pausarla y revisarla — sea cual sea la plataforma o el proveedor que la presente.",
        },
        {
          type: "image",
          src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/05/AFDC-Overview-Story-TransformAnyTeam-Trust-Guardrails.webp",
          alt: "Einstein Trust Layer y guardrails de Agentforce: capas de protección de datos, masking de PII y políticas de uso.",
          caption:
            "Einstein Trust Layer y los guardrails de Agentforce dan auditoría, masking de PII y políticas de uso ‘de fábrica’. Por eso la recomendación 06 — gobernar desde el día uno — no es opcional: la gobernanza no se agrega después, se diseña desde el primer agente.",
          source: {
            label: "Salesforce · Einstein Trust Layer",
            url: "https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm",
          },
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "01",
              title: "No crear agentes por moda",
              description:
                "Si la tarea se resuelve con una herramienta / acción (Flow, Apex, Prompt Template), ahí termina. Un agente añade costo, latencia y superficie de error sin valor proporcional.",
              tone: "primary",
            },
            {
              eyebrow: "02",
              title: "Nunca un mega-agente que lo haga todo",
              description:
                "El primary debe componer, no concentrar. Un agente con 30 topics se vuelve impredecible, difícil de evaluar y de evolucionar.",
              tone: "warn",
            },
            {
              eyebrow: "03",
              title: "Diseñar agentes por dominio",
              description:
                "Servicio, ventas, claims, pricing, legal — cada uno con su agente, su owner, su backlog y su modelo de evaluación.",
              tone: "success",
            },
            {
              eyebrow: "04",
              title: "Definir contratos entre agentes",
              description:
                "Inputs esperados, outputs garantizados, errores manejados, SLA. Si no hay contrato, no hay colaboración estable.",
              tone: "neutral",
            },
            {
              eyebrow: "05",
              title: "Separar razonamiento de ejecución transaccional",
              description:
                "El agente razona y recomienda; el proceso ejecuta y persiste. El LLM no debe ser quien escriba el commit de una transacción crítica.",
              tone: "violet",
            },
            {
              eyebrow: "06",
              title: "Gobernar desde el día uno",
              description:
                "Trust Layer, auditoría, PII masking, telemetría de tokens, métricas de comportamiento. No se agrega después: se diseña desde el primer agente.",
              tone: "primary",
            },
            {
              eyebrow: "07",
              title: "Trazabilidad, ownership y observabilidad",
              description:
                "Cada agente tiene un dueño, cada acción deja huella, cada conversación es auditable. Sin esto, el ecosistema se vuelve frágil bajo escrutinio regulatorio.",
              tone: "neutral",
            },
            {
              eyebrow: "08",
              title: "Humano en el loop donde haya riesgo",
              description:
                "No es debilidad del agente; es diseño responsable. Aprobaciones, escalamientos y revisiones explícitas en pasos sensibles.",
              tone: "warn",
            },
            {
              eyebrow: "09",
              title: "Empezar por alto valor y bajo riesgo",
              description:
                "Servicio asistido, resumen de casos, recomendación al asesor, preparación de reuniones. Allí se construye confianza antes de tocar transacciones críticas.",
              tone: "success",
            },
            {
              eyebrow: "10",
              title: "Evolucionar por niveles de madurez",
              description:
                "Ninguna organización seria llega a Nivel 3 en seis meses. Defina etapas y comunique honestamente al negocio cuándo cada capacidad se vuelve realista para su realidad.",
              tone: "violet",
            },
          ],
        },
      ],
    },
    {
      id: "modelo-madurez",
      eyebrow: "Parte 8 · Madurez",
      title: "Modelo de madurez de tres niveles",
      blocks: [
        {
          type: "paragraph",
          text: "Este modelo no es de marketing — es operativo. Le ayuda a entender en qué nivel está hoy su organización, qué capacidades necesita para subir y cuáles son los riesgos de saltar etapas.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Nivel 1 · Foundational",
              title: "Agentforce como agente principal",
              description:
                "Conectado a CRM, Knowledge, Flow y algunas APIs. Un solo agente o un primary con uno o dos secondary. Trust Layer activo. Casos de uso de alto valor y bajo riesgo: servicio asistido, recomendación, resumen.",
              tone: "primary",
            },
            {
              eyebrow: "Nivel 2 · Composable",
              title: "Agentforce orquesta agentes especializados",
              description:
                "Primary + secondary por dominio. Herramientas / acciones robustas vía Flow/Apex/External Services. Data Cloud como contexto compartido. Métricas operativas, evaluación continua, governance del catálogo de topics y actions.",
              tone: "success",
            },
            {
              eyebrow: "Nivel 3 · Ecosystem",
              title: "Ecosistema multiagente gobernado",
              description:
                "MuleSoft Agent Fabric como control plane. MCP para herramientas / acciones, A2A para agentes externos. Observabilidad transversal, policy engine, registry, discovery. Agentes propios y de terceros coexisten con seguridad y trazabilidad.",
              tone: "violet",
            },
          ],
        },
        {
          type: "table",
          headers: ["Nivel", "Capacidades clave", "Beneficios", "Riesgos"],
          rows: [
            [
              "1 · Foundational",
              "Agentforce, Trust Layer, Flow/Apex, Data Cloud básico, Knowledge.",
              "Tiempo a valor corto, ROI rápido en servicio/ventas, baja superficie de riesgo.",
              "Quedarse aquí cuando el negocio necesita más; subestimar el cambio organizacional.",
            ],
            [
              "2 · Composable",
              "Primary+secondary, Data Cloud unificado, evaluación, governance interno.",
              "Escalabilidad, ownership por dominio, evolución por roadmap, evaluación continua.",
              "Mega-agente disfrazado, conflictos de topics, deuda técnica si no hay disciplina.",
            ],
            [
              "3 · Ecosystem",
              "MuleSoft Agent Fabric, MCP, A2A, registry, policy engine, observabilidad transversal.",
              "Interoperabilidad real, gobierno corporativo, reuso entre áreas, cumplimiento regulatorio.",
              "Complejidad alta, costo de governance, riesgo de over-engineering si no hay caso real.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Salto típico mal hecho",
          text: "Saltar de Nivel 1 directo a Nivel 3 'porque suena más moderno'. Resultado: control plane sin agentes maduros que gobernar, gasto en MuleSoft Agent Fabric sin ROI y un equipo abrumado. El nivel 2 — composabilidad sólida dentro de Salesforce — es donde la mayoría de las organizaciones deben vivir uno o dos años antes de pensar en ecosistema.",
        },
      ],
    },
    {
      id: "casos-uso",
      eyebrow: "Parte 9 · Casos de uso",
      title: "Ejemplos empresariales concretos",
      blocks: [
        {
          type: "paragraph",
          text: "Casos típicos donde Salesforce orquesta agentes o herramientas / acciones con resultado defendible. Cada uno indica el patrón recomendado y por qué — para que pueda contrastarlos con los suyos.",
        },
        {
          type: "table",
          headers: ["Caso de uso", "Patrón", "Por qué"],
          rows: [
            [
              "Consulta de contratos del cliente",
              "B · Acciones + Data Cloud + MCP de documentos",
              "Es razonamiento + lookup; no necesita un segundo agente.",
            ],
            [
              "Cambio de reserva (viajes)",
              "A + C · Primary delega a Servicio, proceso determinístico ejecuta la modificación",
              "Conversación + transacción regulada. El agente conversa; el proceso modifica.",
            ],
            [
              "Atención de reclamos / siniestros",
              "C · Proceso determinístico al mando, agente clasifica e interpreta",
              "Caso regulado con auditoría obligatoria. El LLM no decide el pago.",
            ],
            [
              "Facturación / billing",
              "C · Proceso determinístico, agente solo redacta y explica",
              "Es lógica determinística pura. El LLM aporta solo en la explicación al cliente.",
            ],
            [
              "Loyalty",
              "A + B · Primary + acciones de loyalty",
              "Personalización + acción sobre miembro. CRM y loyalty viven en Salesforce.",
            ],
            [
              "Servicio al cliente por WhatsApp",
              "A · Primary Agentforce + secondary por dominio",
              "Caso sweet spot. Canal, contexto y acción nativos.",
            ],
            [
              "Asistente de ventas",
              "A + B · Primary + acciones de oportunidad, lead, conocimiento",
              "Aumenta capacidad del vendedor sin reemplazar su criterio.",
            ],
            [
              "Preparación de reuniones",
              "B · Acciones sobre cuenta, oportunidad, historial, Data Cloud, MCP de documentos",
              "Razonamiento + síntesis; un solo agente con herramientas / acciones.",
            ],
            [
              "Resolución de casos",
              "A · Primary delega a secondary por producto / tipo",
              "Domain-specific reasoning con mantenibilidad.",
            ],
            [
              "Consulta de pólizas",
              "B + D · Acción sobre core de pólizas vía MuleSoft",
              "El core no es Salesforce; MuleSoft gobierna el acceso.",
            ],
            [
              "Pricing / elegibilidad",
              "A + A2A · Primary delega a agente externo de pricing",
              "Si el motor de pricing razona, A2A respeta su autonomía.",
            ],
            [
              "Claims",
              "C + A2A · Proceso determinístico, agente legal externo vía A2A para cláusulas",
              "Regulado en el corazón; razonamiento legal especializado donde aporta.",
            ],
            [
              "Field service",
              "A + B · Agentforce sobre Field Service + acciones de scheduling y inventario",
              "Caso nativo de Salesforce con extensiones externas vía MuleSoft.",
            ],
            [
              "Procesos financieros / regulados",
              "C + governance · Proceso al mando, evaluación continua, HITL",
              "Riesgo regulatorio; el LLM solo asiste donde no compromete control.",
            ],
          ],
        },
      ],
    },
    {
      id: "conclusion",
      eyebrow: "Cierre",
      title: "Conclusión",
      blocks: [
        {
          type: "paragraph",
          text: "Una arquitectura multiagente con Salesforce no se evalúa por cuántos agentes tiene ni por qué tan vistoso es el diagrama. Se evalúa por tres preguntas que, como arquitecto, le invito a hacerse cuando reciba cualquier propuesta: ¿su cliente final recibe una sola experiencia coherente?, ¿su negocio entiende quién es dueño de cada agente y qué garantías ofrece?, ¿su área de tecnología puede auditar, evolucionar y desactivar componentes sin pedir permiso a un proveedor? Si las tres respuestas son sí, la arquitectura está sana — independientemente de su sofisticación.",
        },
        {
          type: "paragraph",
          text: "Salesforce gana cuando el proceso de su organización gira alrededor del cliente, el canal y el contexto. Pierde cuando se le pide ser el cerebro de procesos que no son suyos. La elegancia consultiva está en saber cuándo defenderlo como centro y cuándo posicionarlo como participante de primera clase dentro de algo mayor.",
        },
        {
          type: "statement",
          text: "Salesforce debe ser el orquestador de experiencia, contexto y acción cuando el proceso gira alrededor del cliente. Agentforce maneja conversación, intención y delegación a especialistas. MuleSoft es la capa de interoperabilidad, gobierno y observabilidad cuando el ecosistema incluye agentes y herramientas / acciones de múltiples plataformas. Data Cloud aporta contexto unificado. Flow y Apex controlan procesos determinísticos. MCP se usa para herramientas / acciones. A2A se reserva para colaboración real entre agentes autónomos.",
        },
      ],
    },
    {
      id: "fuentes",
      eyebrow: "Referencias",
      title: "Fuentes oficiales y de alta confiabilidad",
      blocks: [
        {
          type: "paragraph",
          text: "Esta postura está construida sobre documentación oficial y materiales de plataforma. Quien quiera profundizar puede ir directamente a las fuentes: las especificaciones evolucionan rápido y la lectura primaria es la mejor defensa contra desactualización.",
        },
        {
          type: "sources",
          items: [
            {
              label:
                "Agentforce · Salesforce Help (Topics, Actions, Primary/Secondary Agents)",
              url: "https://help.salesforce.com/s/articleView?id=sf.agentforce.htm",
            },
            {
              label: "Agentforce Developer Guide · Building Agents",
              url: "https://developer.salesforce.com/docs/einstein/genai/guide/agent-overview.html",
            },
            {
              label:
                "Einstein Trust Layer · Architecture and Data Protection",
              url: "https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm",
            },
            {
              label: "Data Cloud · Unified Profile and Data Spaces",
              url: "https://help.salesforce.com/s/articleView?id=sf.c360_a_data_cloud.htm",
            },
            {
              label: "MuleSoft Anypoint Platform · API Manager and Governance",
              url: "https://docs.mulesoft.com/general/",
            },
            {
              label: "MuleSoft · Agent Fabric / AI Agents",
              url: "https://www.mulesoft.com/platform/ai-agents",
            },
            {
              label: "Model Context Protocol (MCP) · Specification",
              url: "https://modelcontextprotocol.io/",
            },
            {
              label: "Agent2Agent (A2A) Protocol · Specification",
              url: "https://google.github.io/A2A/",
            },
            {
              label: "Flow Orchestration · Salesforce Help",
              url: "https://help.salesforce.com/s/articleView?id=sf.flow_orchestrator.htm",
            },
            {
              label: "Apex Developer Guide",
              url: "https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/",
            },
            {
              label: "External Services and Named Credentials",
              url: "https://help.salesforce.com/s/articleView?id=sf.external_services.htm",
            },
            {
              label: "Salesforce Architects · Well-Architected Framework",
              url: "https://architect.salesforce.com/well-architected",
            },
          ],
        },
      ],
    },
  ],
};

const customerFeedback: Insight = {
  slug: "customer-feedback-strategy-salesforce",
  topic: "Customer Feedback",
  audience: ["executive", "architect", "deep"],
  industry: ["Cross-industry"],
  products: ["Feedback Management", "Customer Signals", "Agentforce", "Data Cloud"],
  region: ["Global"],
  heroEyebrow: "Postura técnica · Voz del cliente",
  title:
    "Estrategia de Customer Feedback con Salesforce: de la encuesta puntual al sistema continuo de voz del cliente",
  subtitle:
    "Cómo combinar Surveys, Feedback Management, Customer Signals Intelligence y Agentforce for Service para pasar de medir satisfacción a actuar sobre la experiencia. Documento escrito para usted, desde la mirada de un arquitecto técnico en IA y Agentforce.",
  summary:
    "Capturar feedback hoy no es enviar una encuesta — es operar un sistema continuo que combina señales activas (encuestas) y pasivas (sentiment) a lo largo de todo el ciclo del cliente, las analiza con IA, las conecta al perfil unificado y dispara acciones reales en el CRM. Salesforce ofrece tres bloques vigentes que, bien combinados, cubren todo el espectro: Salesforce Surveys (incluido en Service Cloud), Feedback Management (add-on) y Customer Signals Intelligence (consumo). Sobre eso, una estrategia consultiva — qué medir, cuándo medir, cómo no quemar al cliente con encuestas y cómo cerrar el loop — define si la inversión genera valor real o si se convierte en otra carpeta de dashboards que nadie mira.",
  author: "Jonathan Gomez",
  authorRole: "Arquitecto técnico · IA & Agentforce",
  publishedAt: "2026-06-26",
  updatedAt: "2026-06-26",
  readingMinutes: 24,
  tags: [
    "Feedback Management",
    "Salesforce Surveys",
    "Customer Signals",
    "Agentforce",
    "CSAT",
    "NPS",
    "Sentiment",
    "Voice of Customer",
  ],
  coverImage: {
    src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/05/AFDC-Overview-Story-TransformAnyTeam-Trust-Guardrails.webp",
    alt: "Capa de confianza y observabilidad de Agentforce, base sobre la que se gobiernan los datos de feedback del cliente.",
    source: {
      label: "Salesforce · Agentforce / Trust Layer",
      url: "https://www.salesforce.com/agentforce/",
    },
  },
  sections: [
    {
      id: "resumen",
      eyebrow: "Statement ejecutivo",
      title: "La tesis en una página",
      blocks: [
        {
          type: "statement",
          text: "Una estrategia de Customer Feedback madura combina señales activas (encuestas) y pasivas (sentiment de interacciones) a lo largo del ciclo del cliente, las unifica con el perfil 360, las analiza con IA y cierra el loop con acciones en el CRM. En Salesforce eso se construye sobre tres bloques vigentes: Salesforce Surveys (incluido), Feedback Management (add-on Starter o Growth) y Customer Signals Intelligence (consumo). La parte difícil no es comprar la licencia — es decidir qué medir, en qué momento, cómo evitar la fatiga de encuestas, y cómo asegurarse de que cada respuesta dispare una acción.",
        },
        {
          type: "paragraph",
          text: "Este documento está escrito desde la mirada de un arquitecto técnico especializado en IA y Agentforce, dirigido a usted como responsable de la decisión — sea un líder de CX, un director de servicio, un CMO o un equipo de arquitectura. No vengo a venderle encuestas: vengo a ayudarle a diseñar un sistema de voz del cliente que su organización pueda operar, medir y evolucionar durante años.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Cómo leer este documento",
          text: "Con 5 minutos basta el statement, el mapa de productos y la conclusión. Con 25 minutos recorre los siete momentos del ciclo, la diferencia entre señales activas y pasivas, las recomendaciones consultivas, el modelo de madurez y las trampas más comunes que vemos en campo.",
        },
      ],
    },
    {
      id: "por-que-hoy",
      eyebrow: "Parte 1 · Contexto",
      title: "Por qué la conversación de Customer Feedback cambió",
      blocks: [
        {
          type: "paragraph",
          text: "Durante años, capturar la experiencia del cliente significó enviarle una encuesta NPS al final del trimestre y agregar los resultados en un PowerPoint. Ese modelo no escala, no es accionable y, peor, le pide al cliente trabajo sin devolverle nada. Lo que cambió en los últimos dos años — y por qué esta entrada existe — es que ya tenemos las piezas para hacerlo distinto: encuestas dinámicas asistidas por IA, análisis de sentimiento sobre cada interacción, perfil unificado del cliente en Data Cloud y agentes que pueden actuar sobre lo que la voz del cliente revela.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "El problema que casi todas las organizaciones tienen",
          text: "Encuestas dispersas en tres herramientas distintas, sin trazabilidad al cliente, con tasas de respuesta cayendo, sin conexión al CRM, sin disparo de acciones cuando la respuesta es mala. Resultado: la dirección recibe un NPS agregado, pero el agente de servicio no sabe que su cliente de hoy lleva tres encuestas mal calificadas en un mes. Eso es exactamente lo que esta estrategia busca evitar.",
        },
        {
          type: "list",
          items: [
            "Tasas de respuesta a encuestas en caída: el cliente no diferencia entre una encuesta corporativa y un spam.",
            "Métricas agregadas (NPS, CSAT, CES) que no se conectan al registro del cliente — imposible accionarlas a nivel individual.",
            "Análisis de comentarios abiertos que vive en una hoja de cálculo, no en el CRM — los temas críticos se pierden.",
            "Falta de coordinación entre 'medir' y 'actuar': las áreas que envían encuestas no son las mismas que pueden cerrar el loop.",
          ],
        },
      ],
    },
    {
      id: "que-ofrece-salesforce",
      eyebrow: "Parte 2 · Productos vigentes",
      title: "Qué ofrece hoy Salesforce para capturar la experiencia del cliente",
      blocks: [
        {
          type: "paragraph",
          text: "Antes de hablar de estrategia, conviene aclarar qué piezas tiene Salesforce hoy en producción y cuál es el rol de cada una. Existen tres bloques vigentes — más una capa transversal de inteligencia — que cubren el espectro completo de Customer Feedback.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Bloque 1 · Base incluida",
              title: "Salesforce Surveys",
              description:
                "Capacidad de encuestas básica incluida con Service Cloud y otras ediciones. Permite crear encuestas, distribuirlas por email, comunidad o link directo, y registrar las respuestas como objetos estándar en el CRM. Ideal para empezar a medir sin licencia adicional.",
              tone: "success",
            },
            {
              eyebrow: "Bloque 2 · Add-on Feedback Management",
              title: "Salesforce Feedback Management",
              description:
                "Add-on profesional con dos niveles: Starter y Growth. Habilita encuestas dinámicas asistidas por IA, traducción a 18 idiomas, summarization, merge fields personalizados, Data Mapper para automatizar acciones, Customer Lifecycle Maps (en Growth) y los dashboards de Customer Lifecycle Analytics.",
              tone: "primary",
            },
            {
              eyebrow: "Bloque 3 · Consumo",
              title: "Customer Signals Intelligence",
              description:
                "Captura sentimiento y señales pasivas de cada interacción de servicio 24/7, sin pedirle nada al cliente. Genera Experience Signals que alimentan los mismos dashboards y el contexto de Agentforce. Modelo de consumo, no de suscripción.",
              tone: "violet",
            },
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "Cómo se relacionan",
          text: "Surveys es la base; Feedback Management es la herramienta profesional que la mayoría de las organizaciones empresariales necesitan; Customer Signals Intelligence agrega la dimensión pasiva (sentimiento de interacciones) que las encuestas por sí solas nunca capturarán. Agentforce for Service es la capa transversal que resume issues, sugiere acciones y entrega guía a los representantes y a la dirección — funciona encima de los tres bloques anteriores.",
        },
        {
          type: "heading",
          level: 3,
          text: "Capacidades clave de Salesforce Feedback Management (vigentes)",
        },
        {
          type: "list",
          items: [
            "AI Survey Generation — generación de encuestas adaptadas al público, industria y objetivos del negocio.",
            "AI Survey Translation — traducción automática a 18 idiomas para encuestas multinacionales.",
            "AI Survey Summarization — resúmenes individuales o por grupo para extraer insights sin leer respuesta por respuesta.",
            "Dynamic Surveys — encuestas con ramificación condicional en tiempo real según las respuestas previas.",
            "Data Mapper — workflows no-code para automatizar follow-up de casos, escalaciones y disparos en el CRM.",
            "Merge Fields — personalización con datos del CRM (número de caso, agente que atendió, producto, etc.).",
            "Customer Lifecycle Analytics — dashboards prebuilt de CSAT y NPS a lo largo del journey del cliente.",
            "Customer Lifecycle Maps (Growth tier) — mapeo de momentos clave del ciclo del cliente con disparo automático de encuestas.",
            "Intelligent Survey Reminders — recordatorios adaptativos según el nivel de engagement de cada participante.",
            "Prebuilt Reports & Dashboards — biblioteca de reportes listos para usar.",
            "My Service Journey — guía de mejores prácticas de implementación.",
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Capacidades de Customer Signals Intelligence",
        },
        {
          type: "list",
          items: [
            "AI-Powered Sentiment Analytics — análisis continuo del sentimiento de cada interacción de servicio.",
            "24/7 Omnichannel Sentiment Analysis — análisis transversal de canales, no solo de un canal aislado.",
            "Customer Experience Analytics out-of-the-box — patrones surgidos automáticamente, sin construir reportes a mano.",
            "AI-Powered Recommendations and Actions — sugerencias de próximo paso integradas al Service Console.",
            "Agentforce for Service — summarization de issues, generación de artículos de Knowledge, guía a representantes y líderes.",
            "Customer 360 Data — integración nativa con el perfil unificado: el sentiment vive junto al historial de engagement y a las respuestas de encuesta.",
          ],
        },
        {
          type: "table",
          headers: ["Producto", "Tipo de señal", "Modelo comercial", "Cuándo es el adecuado"],
          rows: [
            [
              "Salesforce Surveys",
              "Activa (el cliente responde).",
              "Incluido con Service Cloud (y otras ediciones).",
              "Punto de partida cuando el feedback es esporádico, simple y no requiere ramificación dinámica ni IA.",
            ],
            [
              "Feedback Management — Starter",
              "Activa, dinámica, multicanal.",
              "Add-on por org/mes + Survey Response Pack por consumo.",
              "Organizaciones que necesitan encuestas profesionales, dinámicas, post-chat y dashboards listos.",
            ],
            [
              "Feedback Management — Growth",
              "Activa + lifecycle journey orquestado.",
              "Add-on por org/mes (tier superior).",
              "Cuando se opera un journey completo con Customer Lifecycle Maps y volumen alto de respuestas.",
            ],
            [
              "Customer Signals Intelligence",
              "Pasiva (sentiment de cada interacción).",
              "Consumo por Experience Signals.",
              "Cuando ya hay flujo conversacional alto en Service Cloud y se quiere medir sin pedir nada al cliente.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Una nota sobre licenciamiento",
          text: "Los modelos comerciales evolucionan. Antes de tomar cualquier decisión, valide la lista de precios y SKUs vigentes con su cuenta de Salesforce: lo que aquí se describe es la combinación funcional, no una propuesta comercial. El valor estratégico está en cómo combina las piezas, no en cuál SKU compra primero.",
        },
      ],
    },
    {
      id: "senales-activas-pasivas",
      eyebrow: "Parte 3 · Modelo conceptual",
      title: "Señales activas y señales pasivas: por qué necesita ambas",
      blocks: [
        {
          type: "paragraph",
          text: "Toda estrategia de feedback se mueve en dos ejes. Las señales activas son las que su organización solicita explícitamente (encuestas, NPS, CSAT, CES, feedback in-app). Las señales pasivas son las que el cliente emite sin saber que las está emitiendo (tono de la llamada, lenguaje del chat, tiempo de resolución, abandono del journey). Una sola dimensión nunca alcanza.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Señales activas",
              title: "Encuestas — voz declarada",
              description:
                "El cliente responde lo que dice pensar. Son específicas, controladas y permiten comparación estructurada (NPS, CSAT, CES). Costo: la fatiga si abusa de ellas. Limitación: el cliente que más sufre rara vez responde.",
              tone: "primary",
            },
            {
              eyebrow: "Señales pasivas",
              title: "Sentiment — voz observada",
              description:
                "Captura sentimiento desde llamadas, chats, emails y casos. No requiere acción del cliente. Costo: no se pueden hacer preguntas específicas. Limitación: necesita volumen y calidad de transcripción.",
              tone: "violet",
            },
          ],
        },
        {
          type: "callout",
          tone: "success",
          title: "La combinación que sí funciona",
          text: "Use señales pasivas (Customer Signals Intelligence) para detectar quién necesita atención y por qué. Use señales activas (Feedback Management) para confirmar la hipótesis con el cliente y para medir el cierre del loop. Cuando ambas se cruzan en el mismo perfil, el agente de servicio y la dirección ven la misma realidad — y pueden actuar sin pelear con interpretaciones distintas.",
        },
      ],
    },
    {
      id: "siete-momentos",
      eyebrow: "Parte 4 · Diseño del ciclo",
      title: "Los siete momentos donde tiene sentido capturar feedback",
      blocks: [
        {
          type: "paragraph",
          text: "Una estrategia de Customer Feedback no es 'mandar más encuestas'. Es elegir bien los momentos. Estos son los siete que cubren al menos el 80% del valor en una organización empresarial. Cada uno tiene una métrica de referencia, un canal sugerido y un disparador natural dentro del CRM.",
        },
        {
          type: "table",
          headers: ["Momento", "Métrica típica", "Canal sugerido", "Disparo en Salesforce"],
          rows: [
            [
              "Post-interacción de servicio (caso cerrado)",
              "CSAT + CES",
              "Email, post-chat survey, SMS",
              "Workflow al cerrar el caso · Customer Lifecycle Map con Data Mapper.",
            ],
            [
              "Post-onboarding (primeros 30–60 días)",
              "Onboarding Score + comentario abierto",
              "Email + in-app",
              "Customer Lifecycle Map al alcanzar hito de onboarding.",
            ],
            [
              "Post-compra / post-entrega",
              "CSAT producto + recomendación",
              "Email, WhatsApp, in-app",
              "Disparo al cambiar estado de pedido a 'Entregado'.",
            ],
            [
              "Renewal / aniversario de contrato",
              "Relationship NPS",
              "Email programado",
              "Customer Lifecycle Map en fecha aniversario.",
            ],
            [
              "Churn anunciado o detectado",
              "Exit survey + razón estructurada",
              "Email + entrevista cualitativa",
              "Disparo cuando la oportunidad cambia a 'Closed Lost' o el cliente pide cancelar.",
            ],
            [
              "Eventos críticos (incidente, escalación, queja)",
              "Recovery survey",
              "Email + llamada de seguimiento",
              "Disparo desde Case con severidad alta o desde escalación.",
            ],
            [
              "Relacional periódica (semestral / anual)",
              "Relationship NPS + drivers",
              "Email, in-app",
              "Customer Lifecycle Map con ventana configurable, respetando fatiga.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Regla práctica de fatiga",
          text: "Un cliente no debería recibir más de una encuesta cada 30–45 días, salvo eventos críticos que justifiquen una recovery survey adicional. Las Intelligent Survey Reminders de Feedback Management ayudan, pero no reemplazan la disciplina de no sobre-medir. Si su estrategia genera tres encuestas por mes al mismo cliente, no tiene estrategia: tiene spam corporativo.",
        },
      ],
    },
    {
      id: "arquitectura-referencia",
      eyebrow: "Parte 5 · Arquitectura",
      title: "Arquitectura de referencia de Customer Feedback",
      blocks: [
        {
          type: "paragraph",
          text: "Esta es una arquitectura realista para una organización empresarial que decide operar Customer Feedback como un sistema continuo, no como un proyecto de encuestas. El diagrama muestra roles y fronteras de responsabilidad — no productos puntuales.",
        },
        {
          type: "ascii",
          title: "Vista lógica · Customer Feedback como sistema continuo",
          content: String.raw`
┌──────────────────────────────────────────────────────────────────────────────┐
│  TOUCHPOINTS  ·  Donde el cliente interactúa                                 │
│  Web · App · Email · WhatsApp · Chat · Voz · Tienda · Field · Portal         │
└────────────────────────────────┬─────────────────────────────────────────────┘
                                 │
            ┌────────────────────┴────────────────────┐
            ▼                                         ▼
┌──────────────────────────┐               ┌──────────────────────────┐
│  SEÑALES ACTIVAS         │               │  SEÑALES PASIVAS         │
│  Salesforce Surveys      │               │  Customer Signals        │
│  Feedback Management     │               │  Intelligence            │
│  · AI Survey Gen/Trans   │               │  · Sentiment 24/7        │
│  · Dynamic + Merge       │               │  · Omnichannel           │
│  · Lifecycle Maps        │               │  · Experience Signals    │
└────────────┬─────────────┘               └────────────┬─────────────┘
             │                                          │
             └──────────────────┬───────────────────────┘
                                ▼
                ┌──────────────────────────────────┐
                │  DATA CLOUD  ·  Perfil unificado │
                │  Survey responses + Sentiment +  │
                │  Engagement history + CRM data   │
                └──────────────┬───────────────────┘
                               │
              ┌────────────────┼────────────────┐
              ▼                ▼                ▼
       ┌────────────┐   ┌────────────┐   ┌────────────────┐
       │ Agentforce │   │ Customer   │   │ Service Cloud  │
       │ for        │   │ Lifecycle  │   │ + Data Mapper  │
       │ Service    │   │ Analytics  │   │ (cerrar loop)  │
       │ summariza  │   │ CSAT · NPS │   │ acciones reales│
       │ recomienda │   │ trends     │   │ en el CRM      │
       └────────────┘   └────────────┘   └────────────────┘
                               │
                               ▼
                ┌──────────────────────────────────┐
                │  ACCIÓN  ·  Cierre del loop      │
                │  Caso · Tarea · Escalación ·     │
                │  Journey de recuperación · KPI   │
                └──────────────────────────────────┘
`,
        },
        {
          type: "list",
          items: [
            "Los touchpoints son cualquier canal donde el cliente interactúa — algunos generan señales activas, otros pasivas, varios ambas.",
            "Las señales activas pasan por Surveys o Feedback Management. Las pasivas son producidas continuamente por Customer Signals Intelligence.",
            "Ambas convergen en Data Cloud como perfil unificado — el sentiment de la llamada de ayer vive junto al CSAT de la encuesta de la semana pasada.",
            "Agentforce for Service consume el perfil para resumir, recomendar y entregar guía al agente humano y a la dirección.",
            "Customer Lifecycle Analytics es la vista ejecutiva — CSAT y NPS por canal, por momento del ciclo, por industria.",
            "El cierre del loop ocurre en el CRM: Data Mapper convierte una respuesta mala en un caso, una tarea o una journey de recuperación.",
          ],
        },
      ],
    },
    {
      id: "buenas-practicas",
      eyebrow: "Parte 6 · Buenas prácticas",
      title: "Diez recomendaciones consultivas para su estrategia",
      blocks: [
        {
          type: "paragraph",
          text: "Estas diez recomendaciones funcionan como contrato de diseño y como brújula para una conversación con su comité ejecutivo. Si su programa actual rompe tres o más, vale la pena pausarlo y rediseñarlo antes de seguir invirtiendo en licencias adicionales.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "01",
              title: "Mida solo lo que vaya a accionar",
              description:
                "Antes de lanzar una pregunta, defina quién hará algo distinto si la respuesta sale mal. Si nadie hace nada, la pregunta sobra — y le cuesta credibilidad con el cliente.",
              tone: "primary",
            },
            {
              eyebrow: "02",
              title: "Diseñe el cierre del loop antes que la encuesta",
              description:
                "Una respuesta de 2/5 debería disparar un caso, una llamada o una journey de recuperación. Use Data Mapper para automatizarlo desde el día uno — no a los seis meses.",
              tone: "primary",
            },
            {
              eyebrow: "03",
              title: "No mezcle relacional con transaccional",
              description:
                "Un Relationship NPS pregunta por la marca. Un CSAT post-interacción pregunta por el caso. Confundirlos contamina las métricas y desorienta al cliente.",
              tone: "neutral",
            },
            {
              eyebrow: "04",
              title: "Cuide la fatiga como cuida la conversión",
              description:
                "Aplique una regla de exclusión: máximo una encuesta cada 30–45 días por cliente, salvo evento crítico. Documente quién no encuestar (clientes inactivos, vips en riesgo, etc.).",
              tone: "warn",
            },
            {
              eyebrow: "05",
              title: "Trabaje con preguntas cortas y ramificación",
              description:
                "Las Dynamic Surveys de Feedback Management permiten que la encuesta cambie según la respuesta. Empiece con dos preguntas — luego profundice solo si la respuesta lo amerita.",
              tone: "success",
            },
            {
              eyebrow: "06",
              title: "Combine activo + pasivo desde el inicio",
              description:
                "No espere a estar 'maduro' en Surveys para empezar con Signals. El valor real está en cruzar ambos sobre el mismo perfil — y eso se diseña, no se improvisa.",
              tone: "violet",
            },
            {
              eyebrow: "07",
              title: "Use IA para leer comentarios abiertos",
              description:
                "AI Survey Summarization convierte miles de comentarios en clusters accionables. Sin IA, el comentario abierto se queda en un Excel que nadie procesa.",
              tone: "success",
            },
            {
              eyebrow: "08",
              title: "Mida 'tiempo a cierre de loop', no solo el score",
              description:
                "El KPI que diferencia un programa serio de un dashboard es: ¿cuánto tarda su organización en responder a una respuesta mala? Si la respuesta es 'no sabemos', empiece por ahí.",
              tone: "warn",
            },
            {
              eyebrow: "09",
              title: "Defina ownership claro por dominio",
              description:
                "Cada momento del ciclo tiene un dueño: servicio, ventas, producto, marketing. Si todos miden y nadie actúa, el programa muere por anemia organizacional.",
              tone: "neutral",
            },
            {
              eyebrow: "10",
              title: "Cierre el loop con el cliente, no solo con la dirección",
              description:
                "Cuando un cliente reportó algo y alguien actuó, dígaselo. 'Gracias a su feedback hicimos X.' Ese mensaje vale más que diez campañas de retención.",
              tone: "primary",
            },
          ],
        },
      ],
    },
    {
      id: "modelo-madurez",
      eyebrow: "Parte 7 · Madurez",
      title: "Modelo de madurez de tres niveles",
      blocks: [
        {
          type: "paragraph",
          text: "Este modelo es operativo. Le ayuda a entender en qué nivel está hoy su organización, qué capacidades necesita para subir y cuáles son los riesgos de saltar etapas.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Nivel 1 · Foundational",
              title: "Encuestas estándar conectadas al CRM",
              description:
                "Salesforce Surveys activo. CSAT post-caso enviado por email. Respuestas registradas en el cliente. Reportes básicos. Cierre del loop manual en los casos con peor score.",
              tone: "primary",
            },
            {
              eyebrow: "Nivel 2 · Lifecycle",
              title: "Feedback Management orquestado por ciclo",
              description:
                "Customer Lifecycle Maps activos para 3–5 momentos. Encuestas dinámicas con ramificación. Data Mapper cierra loop automáticamente. Dashboards de Customer Lifecycle Analytics en producción.",
              tone: "success",
            },
            {
              eyebrow: "Nivel 3 · Continuous Signals",
              title: "Activas + pasivas unificadas con Agentforce",
              description:
                "Customer Signals Intelligence en producción 24/7. Sentiment integrado al perfil unificado. Agentforce for Service resume issues y sugiere acciones a representantes y líderes. Programa medido por 'tiempo a cierre de loop', no solo por NPS.",
              tone: "violet",
            },
          ],
        },
        {
          type: "table",
          headers: ["Nivel", "Capacidades clave", "Beneficios", "Riesgos"],
          rows: [
            [
              "1 · Foundational",
              "Salesforce Surveys, CSAT post-caso, reportes básicos, cierre del loop manual.",
              "Tiempo a valor corto, baja inversión, primer baseline de CSAT y NPS.",
              "Quedarse aquí cuando el negocio necesita más; encuestas estáticas; tasa de respuesta sin gestión activa.",
            ],
            [
              "2 · Lifecycle",
              "Feedback Management, Customer Lifecycle Maps, Dynamic Surveys, Data Mapper, dashboards prebuilt.",
              "Orquestación real del ciclo, cierre del loop automatizado, métricas por momento del journey.",
              "Sobre-medir si no se gestiona fatiga; dashboards que nadie mira si falta ownership.",
            ],
            [
              "3 · Continuous Signals",
              "Customer Signals Intelligence, Agentforce for Service, perfil unificado en Data Cloud, KPI de tiempo de cierre.",
              "Visión 360 real, intervención proactiva, voz del cliente conectada a la acción del agente.",
              "Costo de consumo de Experience Signals; requiere volumen conversacional para que el ROI sea claro.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Salto típico mal hecho",
          text: "Saltar de Nivel 1 directo a Nivel 3 'porque suena más moderno'. Resultado: sentiment captado sin un proceso de acción detrás, agentes que reciben alertas que no saben cómo gestionar y una dirección que pierde confianza en el programa. El Nivel 2 — Lifecycle bien operado — es donde la mayoría de las organizaciones deben vivir un año antes de añadir señales pasivas.",
        },
      ],
    },
    {
      id: "trampas",
      eyebrow: "Parte 8 · Trampas comunes",
      title: "Cinco errores que vemos en campo (y cómo evitarlos)",
      blocks: [
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Error 01",
              title: "Convertir el NPS en un objetivo, no en una métrica",
              description:
                "Cuando el bonus depende de subir el NPS, los equipos aprenden a 'gestionar la encuesta', no la experiencia. Use NPS como termómetro, no como meta de venta interna.",
              tone: "warn",
            },
            {
              eyebrow: "Error 02",
              title: "Encuestas larguísimas 'porque ya tenemos al cliente'",
              description:
                "Si tarda más de 90 segundos en responder, la tasa de respuesta cae y los datos se sesgan al cliente sobre-comprometido. Use ramificación dinámica, no longitud.",
              tone: "warn",
            },
            {
              eyebrow: "Error 03",
              title: "Comentarios abiertos sin lectura",
              description:
                "Capturar texto libre sin AI Survey Summarization es decirle al cliente que no le importa lo suficiente como para leerlo. Léalo todo, o no lo pida.",
              tone: "warn",
            },
            {
              eyebrow: "Error 04",
              title: "Programas duplicados entre áreas",
              description:
                "Servicio envía su CSAT, marketing su NPS, producto su feedback in-app. Sin governance, el cliente recibe tres encuestas en una semana de tres áreas distintas de la misma empresa.",
              tone: "warn",
            },
            {
              eyebrow: "Error 05",
              title: "No medir el cierre del loop",
              description:
                "El KPI más importante no es el score. Es el porcentaje de respuestas malas que terminaron en una acción documentada y el tiempo promedio para hacerlo. Si no lo mide, no lo gestiona.",
              tone: "warn",
            },
          ],
        },
      ],
    },
    {
      id: "casos-uso",
      eyebrow: "Parte 9 · Casos de uso",
      title: "Ejemplos empresariales concretos",
      blocks: [
        {
          type: "paragraph",
          text: "Casos típicos donde Salesforce orquesta una estrategia de Customer Feedback con resultado defendible. Cada uno indica el bloque recomendado y por qué.",
        },
        {
          type: "table",
          headers: ["Caso de uso", "Bloque recomendado", "Por qué"],
          rows: [
            [
              "Servicio al cliente: CSAT post-caso",
              "Surveys (base) + Data Mapper en Feedback Management",
              "Volumen alto, pregunta simple, requiere cerrar el loop sobre el caso mismo.",
            ],
            [
              "Banca: relación post-onboarding",
              "Feedback Management — Growth (Lifecycle Maps)",
              "Momento crítico con ramificación según producto contratado; valor alto del primer mes.",
            ],
            [
              "Seguros: post-claim experience",
              "Feedback Management + Customer Signals Intelligence",
              "Encuesta corta + sentimiento de la llamada de claims juntos dan la imagen real.",
            ],
            [
              "Retail: post-compra y post-entrega",
              "Feedback Management (Dynamic Surveys multicanal)",
              "Personalización por producto + canal preferido del cliente (email, WhatsApp, in-app).",
            ],
            [
              "Telco / utilities: voz de contact center",
              "Customer Signals Intelligence + Agentforce for Service",
              "El volumen conversacional justifica medir 24/7 sin pedirle al cliente otra encuesta.",
            ],
            [
              "B2B SaaS: renewal y health score",
              "Feedback Management — Growth + Data Cloud",
              "Lifecycle Map para renewal + cruce con uso del producto = health score real.",
            ],
            [
              "Salud / pacientes: post-consulta",
              "Surveys + Data Mapper",
              "Volumen alto, pregunta corta, regulación que pide trazabilidad — cierre del loop manual o semi.",
            ],
            [
              "Sector público: experiencia de trámite",
              "Feedback Management + Customer Lifecycle Analytics",
              "Procesos largos con varios momentos clave — mapeo de ciclo y reporte público.",
            ],
            [
              "Industria / B2B field service",
              "Feedback Management + Service Cloud Mobile",
              "Encuesta corta al finalizar el work order; el técnico recibe el resultado en su perfil.",
            ],
            [
              "Programas de fidelización / loyalty",
              "Feedback Management — Growth + Agentforce",
              "Lifecycle Map cruzado con tier de loyalty; Agentforce alerta al gestor de cuenta cuando un VIP baja.",
            ],
          ],
        },
      ],
    },
    {
      id: "conclusion",
      eyebrow: "Cierre",
      title: "Conclusión",
      blocks: [
        {
          type: "paragraph",
          text: "Una estrategia de Customer Feedback no se evalúa por el NPS que se publica en el reporte trimestral. Se evalúa por tres preguntas: ¿cuántas respuestas malas terminaron en una acción documentada el mismo mes?, ¿el agente que atiende a un cliente sabe lo que ese cliente ha dicho los últimos 90 días?, ¿la dirección decide en función de patrones reales — sentiment + encuestas — o solo de un score agregado? Si las tres respuestas son sí, el programa está sano.",
        },
        {
          type: "paragraph",
          text: "Salesforce tiene hoy las piezas para construirlo: Surveys como base, Feedback Management como orquestador de ciclo, Customer Signals Intelligence como sensor continuo y Agentforce for Service como capa que conecta voz del cliente con acción concreta. La parte técnica es la fácil. La difícil es decidir qué medir, cuándo medir, cómo no quemar al cliente y cómo asegurarse de que cada respuesta dispare una acción — y eso es exactamente lo que esta postura busca dejar claro.",
        },
        {
          type: "statement",
          text: "Customer Feedback debe operarse como un sistema continuo, no como un proyecto de encuestas. Combine señales activas (Surveys + Feedback Management) y pasivas (Customer Signals Intelligence), unifíquelas en Data Cloud, conviértalas en acción con Agentforce y Data Mapper, y mida el programa por tiempo a cierre del loop — no solo por el score que aparece en el dashboard.",
        },
      ],
    },
    {
      id: "fuentes",
      eyebrow: "Referencias",
      title: "Fuentes oficiales",
      blocks: [
        {
          type: "paragraph",
          text: "Esta postura está construida sobre páginas oficiales de Salesforce vigentes a la fecha de publicación. Las capacidades y nombres de producto evolucionan rápido: confirme con su cuenta de Salesforce la lista exacta de SKUs y precios antes de cualquier decisión comercial.",
        },
        {
          type: "sources",
          items: [
            {
              label: "Salesforce Feedback Management — página de producto",
              url: "https://www.salesforce.com/products/feedback-management/",
            },
            {
              label:
                "Salesforce Feedback Management dentro de Service Cloud Operations",
              url: "https://www.salesforce.com/service/customer-service-operations/feedback-management/",
            },
            {
              label:
                "Service Intelligence y Customer Signals Intelligence",
              url: "https://www.salesforce.com/service/customer-service-operations/",
            },
            {
              label: "Service Cloud — visión general",
              url: "https://www.salesforce.com/service/cloud/",
            },
            {
              label: "Agentforce for Service",
              url: "https://www.salesforce.com/agentforce/",
            },
            {
              label: "Data Cloud — perfil unificado",
              url: "https://www.salesforce.com/data/",
            },
            {
              label: "State of Service Report — Salesforce Research",
              url: "https://www.salesforce.com/resources/research-reports/state-of-service/",
            },
            {
              label: "Pricing · Service Cloud",
              url: "https://www.salesforce.com/service/pricing/",
            },
            {
              label: "Valoir CX Intelligence — white paper",
              url: "https://www.salesforce.com/form/service-cloud/valoir-customer-signals-intelligence-report/",
            },
            {
              label: "Salesforce Architects · Well-Architected Framework",
              url: "https://architect.salesforce.com/well-architected",
            },
          ],
        },
      ],
    },
  ],
};

const retailAiMexico: Insight = {
  slug: "retail-ia-mexico-salesforce",
  topic: "IA en Retail",
  audience: ["executive", "architect", "deep"],
  industry: ["Retail"],
  products: ["Agentforce", "Commerce Cloud", "Data Cloud", "Marketing Cloud", "Service Cloud"],
  region: ["Mexico", "LATAM"],
  heroEyebrow: "Postura de industria · Retail & IA",
  title:
    "IA en la industria Retail: del mandato global a la oportunidad mexicana con Salesforce",
  subtitle:
    "Hacia dónde va la industria retail bajo la ola de agentic AI, cómo se está redistribuyendo el liderazgo entre los retailers que adoptaron IA a tiempo y qué debe hacer un retailer mexicano hoy para no quedarse atrás. Escrito desde la mirada de un Industry Advisor especializado en Retail.",
  summary:
    "Entramos a 2026 con la IA agentica como prioridad ejecutiva #1 del retail global — 91% de los CIOs de la industria (Gartner) y 75% de los retailers (Salesforce Connected Shoppers Report) la consideran esencial. Amazon superó a Walmart como #1 retailer de EE.UU. por primera vez en décadas gracias a su stack de IA y datos. Latinoamérica crecerá 54% en e-commerce hacia 2028 con WhatsApp Commerce como diferenciador único de la región. México llega a este punto con 88.2% de sus internautas comprando en línea, ANTAD reportando +6.7% de crecimiento nominal en abril 2026 y una brecha ensanchándose entre los tres grandes (Walmex, Liverpool, FEMSA) y el resto. En ese contexto, Salesforce empaquetó su respuesta bajo Agentforce 360 for Retail: un stack unificado — Commerce, Service, Marketing, Data 360, Retail Cloud con Modern POS — que ya tiene métricas duras verificables (Pandora: 60% de casos deflectados y +10 NPS; SharkNinja: +6% conversión y 20K chats/semana automatizados; Williams-Sonoma: implementación en 7.5 meses y 21M nuevos suscriptores).",
  author: "Industry Advisor · Retail",
  authorRole: "Consultor especializado en industria Retail · IA & CX",
  publishedAt: "2026-07-02",
  updatedAt: "2026-07-02",
  readingMinutes: 30,
  tags: [
    "Retail",
    "IA generativa",
    "Agentic AI",
    "México",
    "LATAM",
    "Agentforce",
    "Commerce Cloud",
    "Data 360",
    "Omnicanalidad",
    "WhatsApp Commerce",
  ],
  coverImage: {
    src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/05/AFDC-Overview-Story-TransformAnyTeam-Complete-Enterprise-Agentic-Platform.webp",
    alt: "Agentforce 360 sobre Data 360 y Customer 360: el stack agentico completo aplicado a retail.",
    source: {
      label: "Salesforce · Agentforce platform overview",
      url: "https://www.salesforce.com/agentforce/",
    },
  },
  externalDeckUrl: "/presentations/retail-ia-mexico-ted.html",
  externalDeckLabel: "Presentación ejecutiva · 20 min",
  presenterDeckRoute: "deck-ted",
  presenterDeckLabel: "Modo presentador",
  sections: [
    {
      id: "resumen-ejecutivo",
      eyebrow: "Statement ejecutivo",
      title: "La tesis en una página",
      blocks: [
        {
          type: "statement",
          text: "La industria retail entró en la fase donde la IA dejó de ser diferenciador y pasó a ser condición de supervivencia. El 91% de los CIOs de retail (Gartner) y el 75% de los retailers (Salesforce Connected Shoppers Report) declaran que los agentes de IA son esenciales para 2026. Amazon superó a Walmart como #1 retailer de EE.UU. gracias a su stack de IA y datos. En México, con 88.2% de los internautas ya comprando en línea (AMVO) y ANTAD reportando +6.7% de crecimiento nominal en abril 2026, la ventana para adoptar IA con retorno claro se cierra rápido — y la brecha entre los tres grandes (Walmex, Liverpool, FEMSA) y el resto se ensancha cada trimestre. Salesforce respondió con Agentforce 360 for Retail: Commerce + Service + Marketing + Data 360 + Modern POS sobre un solo modelo de datos, con Trust Layer nativo, Zero Copy hacia el data lake que el retailer ya tiene y agentes retail-tuned (Personal Shopper, Merchandiser, Buyer, Service, Help). Los casos con métricas duras públicas — Pandora, SharkNinja, Williams-Sonoma — muestran que la promesa se materializa cuando el stack está unificado, no cuando la IA se compra por piezas.",
        },
        {
          type: "paragraph",
          text: "Este documento está escrito desde la mirada de un Industry Advisor especializado en Retail y dirigido a usted como responsable de la decisión — CEO, CIO, CDO, VP Comercial, Director de CX o de Tecnología. No es una defensa de una plataforma: es una lectura consultiva del momento que vive la industria, con datos verificables de fuentes de primera confiabilidad (Gartner, Forrester, McKinsey, ANTAD, AMVO, INEGI, cartas al accionista de Amazon y Walmart, y páginas oficiales de Salesforce) y una postura clara sobre qué debe hacer hoy un retailer mexicano para capitalizar la ola de IA con retorno defendible en 12–24 meses.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Formatos disponibles",
          text: "Este insight tiene tres formatos complementarios. (1) La presentación ejecutiva de 20 min — charla estilo TED para audiencias de CEO / CMO / CFO — construida con Inspiration → Information → Inspiration y handoff a demo en vivo. Se puede abrir pública (para la audiencia y para descargar) o en modo presentador con notas embebidas. (2) Este documento extenso funciona como material de referencia — el deep dive con desglose de soluciones, casos verificables y hoja de ruta para comité ejecutivo. (3) Una versión ampliada del deck original (formato consultivo, 15 min) accesible en /presentations/retail-ia-mexico-salesforce.html sirve como material de apoyo post-sesión.",
        },
      ],
    },
    {
      id: "estado-global",
      eyebrow: "Parte 1 · Estado global",
      title: "Dónde está la industria retail hoy y por qué la IA ya no espera",
      blocks: [
        {
          type: "paragraph",
          text: "La industria retail vive un punto de inflexión. Después de dos años de pilotos de IA generativa, 2026 es el año donde los retailers que adoptaron temprano están cosechando ventaja competitiva medible — y donde los que se quedaron mirando empiezan a pagar la factura. Los datos que siguen no son marketing: son la lectura consolidada de Gartner, Forrester, McKinsey, Salesforce Connected Shoppers Report, cartas al accionista de Amazon y Walmart, y comunicados oficiales.",
        },
        {
          type: "kpis",
          items: [
            { value: "91%", label: "CIOs de retail que priorizan IA como su tecnología #1 para 2026 (Gartner)" },
            { value: "75%", label: "Retailers que consideran los AI agents esenciales para 2026 (Salesforce)" },
            { value: "88%", label: "Retailers que dicen que unified commerce impactará significativamente sus objetivos" },
            { value: "$234B", label: "Gasto en software empresarial en riesgo por disrupción de agentic AI (Gartner)" },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Cinco frentes donde la IA está generando ventaja hoy",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Frente 1",
              title: "Personalización hiper-contextual",
              description:
                "El descubrimiento migra de la búsqueda tradicional a la conversación: 53% de los consumidores ya descubre productos en canales sociales y agénticos (vs 46% en 2023). Los retailers ganadores unifican perfil, contexto de sesión, historial de compra y stock en tiempo real para servir la oferta correcta en el canal correcto.",
              tone: "primary",
            },
            {
              eyebrow: "Frente 2",
              title: "Servicio al cliente autónomo",
              description:
                "Gartner proyecta que para 2029 el 80% de las consultas comunes de servicio se resolverán con agentes AI sin humano, con -30% en costos operativos. Los casos ya en producción hoy (Pandora 60% deflection, SharkNinja 20K chats/semana automatizados) muestran que la promesa es real cuando el agente está grounded en datos de negocio.",
              tone: "success",
            },
            {
              eyebrow: "Frente 3",
              title: "Forecasting, precios y merchandising",
              description:
                "Amazon Same-Day de perishables creció 40x apoyado en forecasting AI. Home Depot desplegó Magic Apron (DIY) y Blueprint Takeoffs (Pros). Walmart desplegó AI copilots a 750,000 asociados. La IA se corre profundo en la operación, no solo en la vitrina.",
              tone: "violet",
            },
            {
              eyebrow: "Frente 4",
              title: "Operaciones de tienda y última milla",
              description:
                "Amazon opera 1 millón+ de robots en fulfillment centers, superó a USPS/FedEx/UPS como mayor carrier de EE.UU. en 2025 con ~13,000 millones de paquetes/año, y Sam's Club eliminó el checkout de salida con computer vision. La ventaja física ahora se construye con IA.",
              tone: "neutral",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Empresas que ya monetizaron la IA (con números públicos)",
        },
        {
          type: "table",
          headers: ["Empresa", "Iniciativa de IA", "Impacto medible publicado"],
          rows: [
            [
              "Amazon",
              "Rufus / Alexa for Shopping (renombrado mayo 2026): asistente agentic con price history, auto-buy, visual search y fit review.",
              "50M+ usuarios activos de price history desde 2024; 3x más compras por usuario en Alexa+ vs Alexa clásico; 600M endpoints activos globalmente (Andy Jassy, 2024–2025 Letters).",
            ],
            [
              "Amazon Grocery",
              "Forecasting AI sobre catálogo perecedero + red de 85+ SSDs para Same-Day.",
              "$150B+ ventas grocery 2025 (#2 grocer de EE.UU.); 40x growth en perishables Same-Day.",
            ],
            [
              "Walmart",
              "Sparky (asistente GenAI de compras) + super agents + AI copilots + framework Adaptive Retail.",
              "750,000 asociados con acceso a AI copilots en 2025. Framework 'Governable Agents' publicado en abril 2026 como referencia de industria.",
            ],
            [
              "Sam's Club (Walmart)",
              "AI Exit Technology: computer vision para eliminar checkout de salida.",
              "Despliegue nacional US; reducción de fricción de salida documentada en Walmart Global Tech como caso emblema.",
            ],
            [
              "Home Depot",
              "Magic Apron (marzo 2025) para DIYers; Blueprint Takeoffs (nov 2025) y Pro AI Tools (marzo 2026) para Pros.",
              "Expansión trimestral sostenida del stack GenAI a segmentos Pro y DIY (comunicados oficiales de IR).",
            ],
            [
              "Amazon como #1 retailer USA",
              "Stack integrado AI + data brokerage aplicado a discovery, precio, logística y retail media.",
              "Superó a Walmart como #1 retailer de EE.UU. por GMV en 2025 (J.P. Morgan). Primer cambio de liderazgo en décadas.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "La otra cara: >40% de los proyectos agentic se cancelarán",
          text: "Gartner alertó (junio 2025) que más del 40% de los proyectos agentic AI serán cancelados antes de fin de 2027 por costos escalantes, ROI no probado y controles de riesgo insuficientes. Esta cifra no debería frenar la adopción — debería obligarla a diseñarse con métricas de negocio desde el día uno, arquitectura de gobernanza clara y un plan de retiro para casos que no muestren valor en 6 meses. El error no es adoptar IA: es adoptarla sin marco de decisión.",
        },
        {
          type: "heading",
          level: 3,
          text: "Cómo se ve el futuro cercano (2026–2027) y mediano plazo (2028–2030)",
        },
        {
          type: "table",
          headers: ["Horizonte", "Predicción", "Fuente"],
          rows: [
            [
              "2026–2027",
              "Los agentes de IA pasan de piloto a componente esencial del stack retail. El sitio web tradicional inicia su declive frente a interfaces conversacionales y answer engines. Los presupuestos de display advertising caen ~30% mientras el retail media se rebalancea hacia formatos agénticos.",
              "Forrester Predictions 2026 · Gartner CIO Agenda",
            ],
            [
              "2026–2027",
              "El agentic commerce enfrentará un cuello de botella de confianza: los consumidores no están listos para delegar pagos completos. OpenAI ya retiró instant-checkout en marzo 2026. La adopción crecerá en discovery/asistencia; el checkout autónomo se rezagará.",
              "Forrester (Lily Varon, junio 2026)",
            ],
            [
              "2028",
              "33% de las aplicaciones empresariales tendrán agentic AI embebida (vs <1% en 2024). 15% de las decisiones diarias se tomarán autónomamente por IA (vs 0% en 2024).",
              "Gartner (2025)",
            ],
            [
              "2029",
              "80% de las consultas comunes de servicio al cliente en retail se resolverán por agentes AI sin humano, con -30% en costos operativos de contact center.",
              "Gartner (octubre 2024)",
            ],
            [
              "2030",
              "75% del trabajo IT (y por extensión, la mayoría del trabajo de merchandising, planning y CX en retail) será humanos aumentados con IA + 25% completamente autónomo.",
              "Gartner · Daryl Plummer",
            ],
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "Lectura consultiva",
          text: "La conversación de tablero cambió. Ya no es 'debemos usar IA'; es 'qué haremos si en tres años el 33% del stack de nuestros competidores ya tiene agentes embebidos y nosotros seguimos con dashboards y automatizaciones aisladas'. El costo de esperar dejó de ser cero.",
        },
      ],
    },
    {
      id: "latam",
      eyebrow: "Parte 2 · Latinoamérica",
      title: "Cómo aterriza esta ola en Latinoamérica",
      blocks: [
        {
          type: "paragraph",
          text: "Latinoamérica no es una versión atrasada del mercado norteamericano — es un mercado distinto con dinámicas propias. Aquí la IA se adopta bajo condiciones que en EE.UU. no existen: informalidad económica alta, bancarización parcial, WhatsApp como canal transaccional dominante y una red de comercio de proximidad (convenience, farmacia, autoservicio) sin paralelo. Entender esas diferencias es lo que separa una estrategia con retorno de una réplica costosa que no aterriza.",
        },
        {
          type: "kpis",
          items: [
            { value: "USD 232B", label: "E-commerce LATAM proyectado 2028 (vs USD 151B en 2023, +54%)" },
            { value: "USD 28.9B", label: "Ingresos Mercado Libre 2025 (+39% YoY), 174M+ usuarios" },
            { value: "83M", label: "MAU de Mercado Pago (54.5% lo tuvieron como primer método digital)" },
            { value: "1M+", label: "Empresas usando un agente comercial de Meta en WhatsApp/Messenger (junio 2026)" },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Tres dinámicas que definen la adopción de IA en la región",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "WhatsApp como canal primario",
              description:
                "Meta reporta 1M+ empresas ya usando un agente comercial en WhatsApp/Messenger. Brasil es uno de solo dos mercados globales con WhatsApp Pay integrado. Cualquier estrategia de comercio conversacional en LATAM que no arranque por WhatsApp está mal diseñada.",
              tone: "primary",
            },
            {
              title: "Retail-as-a-Bank",
              description:
                "La brecha de bancarización (México: 50% con cuenta bancaria, <20% con tarjeta de crédito) crea una oportunidad única para retail-fintech: 79% de comercios experimentan caída en uso de efectivo tras adoptar pagos digitales (Mercado Pago). Coppel, Elektra, OXXO ya lo entendieron.",
              tone: "success",
            },
            {
              title: "Retail media subpenetrado",
              description:
                "Penetración regional 'mid-teens' vs 22% global. Mercado Libre proyecta duplicar retail media a USD 6B para 2029. OXXO-Retina Media, Mercado Ads y Walmart Connect capturan la mayor parte del crecimiento — con IA como palanca clave de activación de 1P data.",
              tone: "violet",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Casos regionales que marcan pauta",
        },
        {
          type: "table",
          headers: ["Actor", "Movida con IA", "Escala"],
          rows: [
            [
              "Mercado Libre",
              "Ecosistema integrado de recomendación, fraud detection, credit scoring en Mercado Pago/Crédito y logística en Mercado Envíos. USD 2.6B invertidos en Argentina 2025 (+53% YoY) para expandir capacidades tecnológicas.",
              "USD 28.9B ingresos 2025; 174M+ usuarios; retorno accionario a 5 años 'similar a las Magnificent 7'.",
            ],
            [
              "Rappi",
              "Adquirió Fountain9 (India) en septiembre 2024 para fortalecer forecasting AI en dark stores y last-mile.",
              "USD 800M ingresos 2023; 12 países; 350,000 repartidores.",
            ],
            [
              "OXXO / FEMSA / Retina Media",
              "Red física convertida en plataforma de pagos, remesas y retail media DOOH. Coca-Cola FEMSA implementando 'omnicanalidad con propósito' con tecnología para potenciar factor humano.",
              "23,206+ tiendas México; 11 países LATAM; USD 46.7B ingresos FEMSA 2024.",
            ],
            [
              "Grupo Bimbo",
              "Rol ejecutivo dedicado ('Global VP of Information and Transformation'). Optimización de rutas AI sobre 57,000 rutas activas.",
              "USD 17.1B ingresos; 3M puntos de venta; 196 plantas; 33+ países.",
            ],
            [
              "Meta (WhatsApp) – habilitador",
              "Agente comercial lanzado en Conversations 2026: recomienda catálogo, califica leads, cierra ventas, transfiere a humano.",
              "1M+ empresas ya lo usan. 1,000M personas se conectan con empresas en apps Meta diariamente.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "El diferencial regional real",
          text: "En LATAM, un agente de IA que no habla WhatsApp, no maneja crédito informal y no entiende el modelo de tiendas de proximidad tiene un techo de valor muy bajo. Los ganadores serán quienes integren IA sobre esas tres realidades — no quienes copien la arquitectura de un retailer norteamericano.",
        },
      ],
    },
    {
      id: "mexico",
      eyebrow: "Parte 3 · México",
      title: "México: el mercado retail y su ventana de adopción de IA",
      blocks: [
        {
          type: "paragraph",
          text: "México es el segundo mercado retail más grande de Latinoamérica y tiene una peculiaridad estratégica: sus tres grandes retailers (Walmex, Liverpool, FEMSA) ya operan a escala global y compiten con MercadoLibre y Amazon en cada categoría, mientras que el resto del mercado — Chedraui, Soriana, Coppel, farmacias, tiendas de proximidad — enfrenta una brecha digital que se ensancha cada trimestre. La adopción de IA en México no es un 'nice to have': es la línea que separará a los que sobreviven la próxima década de los que serán adquiridos, replegados o disueltos.",
        },
        {
          type: "kpis",
          items: [
            { value: "55,000+", label: "Tiendas bajo ANTAD (125 marcas, 90% de municipios de México)" },
            { value: "88.2%", label: "Internautas mexicanos que ya compran en línea (AMVO 2026)" },
            { value: "6.4%", label: "E-commerce como % del PIB de México (vs 3.3% en 2013, INEGI)" },
            { value: "MXN 42,725M", label: "Ventas Hot Sale 2025 (+23.7% YoY, AMVO)" },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Segmentación del retail mexicano por vertical y madurez digital",
        },
        {
          type: "table",
          headers: ["Segmento", "Actores clave", "Escala México", "Madurez digital / IA"],
          rows: [
            [
              "Autoservicio y grocery",
              "Walmart de México (Walmex), Chedraui, Soriana, La Comer, HEB México, Casa Ley. Disruptor: Tiendas 3B.",
              "Walmex ~2,291 tiendas + Bodega Aurrera Express; Chedraui 262; Soriana 804.",
              "Walmex lidera (Cashi, Bait, marketplace propio). Chedraui invierte MXN 7,800M en Edomex. Soriana subutiliza su Tarjeta Recompensas Payback.",
            ],
            [
              "Departamentales y moda",
              "Liverpool, El Palacio de Hierro, Coppel, Suburbia, Sanborns/Sears.",
              "Liverpool 125 + Suburbia 195; Palacio 15+; Coppel 1,800+; Sears MX 97.",
              "Liverpool es el más avanzado (omnicanal profundo, adquirió 49.9% de Nordstrom en 2025). Palacio con Palacio Rewards. Coppel entra a 'un nuevo Coppel' con Diego Coppel Sullivan (jul 2025).",
            ],
            [
              "Convenience y proximidad",
              "OXXO (FEMSA), 7-Eleven, Círculo K, Tiendas 3B.",
              "OXXO 23,206 en México; Tiendas 3B superó a Bodega Aurrera Express en 2026.",
              "OXXO es plataforma de pagos y remesas más que conveniencia pura (Spin, Loop, corresponsalía). 3B invierte MXN 5,000M+ en logística y tech.",
            ],
            [
              "Farmacia",
              "Farmacias Similares (Dr. Simi), Farmacias del Ahorro, Farmacias Guadalajara (Fragua), Benavides (Walgreens Boots).",
              "Similares 6,000+ (~25% del mercado); Guadalajara 1,725+; Benavides 1,100+.",
              "Segmento con mayor upside de IA: triage clínico + adherencia + consulta remota. Fragua y Benavides con mayor músculo tech; Similares con mayor red de consultorios (potencial de scale-up).",
            ],
            [
              "Home, electrónica y multi-categoría",
              "Elektra, Home Depot México, Office Depot, Sears, Sanborns.",
              "Elektra 7,700+ puntos, 23M clientes; Home Depot MX presencia consolidada.",
              "Elektra/Banco Azteca: >60% de préstamos originados vía app en 2025 (retail-fintech híbrido más maduro de México).",
            ],
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Necesidades puntuales del retail mexicano frente a la IA",
        },
        {
          type: "list",
          items: [
            "Conversión sobre tráfico existente — el 88.2% de internautas ya compra en línea (AMVO). El reto ya no es captar: es convertir y personalizar sobre quien ya está adentro.",
            "Servicio conversacional en WhatsApp — 32M mexicanos usan apps móviles (ENDUTIH 2024, INEGI); 8M ya compran vía app. WhatsApp es el canal más natural para agentes de servicio, no la app propia del retailer.",
            "Crédito embebido con scoring alternativo — 50% con cuenta bancaria y <20% con tarjeta de crédito abren un mercado gigante para retail-fintech con IA (Coppel, Elektra, Cashi ya operan aquí).",
            "Personalización sobre programas de lealtad ya existentes — Loop (OXXO), Palacio Rewards, Recompensas Payback (Soriana), Livertu (Liverpool), Cashi (Walmex): datos históricos abundantes que hoy están subutilizados para IA.",
            "Última milla y omnicanalidad — 90% de municipios con presencia ANTAD, pero fragmentación logística; Coca-Cola FEMSA y Motive lideran adopción de IA en operaciones físicas.",
            "Cumplimiento LFPDPPP y seguridad — el incidente de ciberseguridad de Coppel (abril 2024) establece un precedente: la IA sin trust layer y sin gobierno de datos es un riesgo legal y reputacional real, no hipotético.",
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Oportunidades claras según el contexto regional",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Oportunidad 1",
              title: "Comercio conversacional WhatsApp-first",
              description:
                "El retailer mexicano promedio puede construir un agente de compra-servicio-crédito en WhatsApp más rápido que un e-commerce con app propia — y con mejor tasa de adopción. Es la oportunidad más grande y menos aprovechada de la industria.",
              tone: "primary",
            },
            {
              eyebrow: "Oportunidad 2",
              title: "Servicio autónomo en contact center",
              description:
                "Los benchmarks internacionales (Pandora 60% deflection, SharkNinja 20K chats/semana) muestran que se puede automatizar 50–70% del contact center en 6–12 meses con retorno directo en costo por interacción. El ROI en México es aún más atractivo por la relación costo/hora.",
              tone: "success",
            },
            {
              eyebrow: "Oportunidad 3",
              title: "Merchandising y forecasting sobre catálogo local",
              description:
                "El retailer con marca propia (Chedraui Selecto, Liverpool moda, Farmacias Similares) tiene el dataset ideal para IA de merchandising: catálogo controlado, historial de venta local, elasticidad por sucursal. Forecast accuracy de +10 puntos se traduce directo a menos merma y sell-through.",
              tone: "violet",
            },
            {
              eyebrow: "Oportunidad 4",
              title: "Retail media network sobre 1P data",
              description:
                "OXXO-Retina Media ya lo hizo — pero la oportunidad se abre para Walmex, Liverpool, Chedraui, Coppel y Farmacias Guadalajara. Cada uno con audiencias primarias monetizables. La IA activa la segmentación; el retailer captura el margen que hoy va a Meta/Google.",
              tone: "neutral",
            },
          ],
        },
        {
          type: "callout",
          tone: "critical",
          title: "La ventana se cierra",
          text: "Tres grandes (Walmex, Liverpool, FEMSA) dominarán la adopción de IA en pricing dinámico, forecasting y last-mile. El resto tiene 12–24 meses para reaccionar antes de que la brecha se vuelva estructural. Los que esperen 'a que madure el mercado' descubrirán que el mercado ya maduró — sin ellos.",
        },
      ],
    },
    {
      id: "salesforce-general",
      eyebrow: "Parte 4 · Postura Salesforce",
      title: "Cómo Salesforce acompaña al retail mexicano en esta transición",
      blocks: [
        {
          type: "paragraph",
          text: "Antes de entrar al detalle producto por producto, conviene fijar la postura. La ventaja de Salesforce para retail no es un modelo de IA propietario ni un algoritmo particular — es la arquitectura vertical que integra los cuatro elementos que hoy separan una implementación con retorno de un piloto costoso: (1) una capa de confianza nativa que resuelve gobierno, PII y auditabilidad de fábrica; (2) un data layer con zero-copy que ancla los agentes en la verdad operativa del retailer sin obligar a mover el data lake; (3) una plataforma de agentes retail-tuned con motor de razonamiento y agent script para composición híbrida; y (4) comercio + servicio + marketing + operaciones de tienda sobre un solo modelo de metadatos.",
        },
        {
          type: "statement",
          text: "En una industria donde el 40% de los proyectos agentic AI se cancelará antes de 2027 (Gartner), lo que importa no es qué modelo se usa — es qué tan rápido pasa un caso de uso de piloto a producción con métricas duras. Salesforce compite en esa dimensión con evidencia pública: Pandora 60% de casos deflectados y +10 NPS; SharkNinja 14 países en vivo con +6% conversión; Williams-Sonoma implementación en 7.5 meses y 21M nuevos suscriptores.",
        },
        {
          type: "image",
          src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/05/AFDC-Overview-Story-TransformAnyTeam-Complete-Enterprise-Agentic-Platform.webp",
          alt: "Plataforma agentic empresarial completa de Salesforce: Agentforce sobre Data 360 y Customer 360.",
          caption:
            "La promesa nativa de Salesforce para retail: una sola plataforma donde agentes, datos, comercio, servicio y marketing comparten contexto, seguridad y observabilidad. Esa unidad es la que reduce el time-to-value de meses a semanas.",
          source: {
            label: "Salesforce · Agentforce platform overview",
            url: "https://www.salesforce.com/agentforce/",
          },
          maxWidth: "wide",
        },
        {
          type: "heading",
          level: 3,
          text: "Cinco diferenciadores frente a la oferta alternativa del mercado",
        },
        {
          type: "table",
          headers: ["Diferenciador", "Por qué importa para retail", "Frente a"],
          rows: [
            [
              "Einstein Trust Layer nativo (PII masking + zero retention + grounding + toxicity + audit)",
              "Retail maneja loyalty, PCI, LFPDPPP, LGPD. Salesforce entrega gobierno de fábrica; competidores lo dejan como implementación custom.",
              "AWS Bedrock (guardrails sueltos), Google Vertex (safety filters), Microsoft Copilot (Azure Content Safety).",
            ],
            [
              "Data 360 con Zero Copy a Snowflake, Databricks, BigQuery, Redshift",
              "El retailer mantiene su data lake y aún así grounded los agentes sobre él. Elimina meses de ETL y reduce riesgo de fuga.",
              "Adobe Real-Time CDP y Microsoft Customer Insights (dependen de ingest-and-store); Shopify (locked-in).",
            ],
            [
              "Commerce + Service + Marketing + Modern POS sobre un solo modelo de metadatos",
              "Un agente puede leer el perfil, colocar la orden, escalar el caso y disparar la journey sin integraciones brokered.",
              "Adobe (Magento + Experience Platform + Journey Optimizer stitched); Microsoft (D365 modules); Oracle Retail (Xstore + Merchandising + Retail Cloud).",
            ],
            [
              "Agent Script + Atlas Reasoning: determinístico + LLM híbrido",
              "Compliance-critical (price-check, tax, refund cap) se codifica determinístico; el LLM razona lo abierto. Predecibilidad para transacciones sensibles.",
              "Shopify Sidekick (prompt-driven, scoped a admin); Amazon Q y Bedrock (orquestación por prompts).",
            ],
            [
              "AgentExchange + MCP + BYOM + interoperabilidad Google Cloud (abril 2026)",
              "El retailer no queda locked-in: puede usar OpenAI, Anthropic, Google, o hacer handoff a agentes externos vía MCP/A2A.",
              "Shopify (locked al admin); Amazon Q/Bedrock (AWS-native); Microsoft Copilot (Azure-bias).",
            ],
          ],
        },
        {
          type: "callout",
          tone: "success",
          title: "Reconocimientos que importan",
          text: "Salesforce es Leader en Gartner MQ Digital Commerce por 10 años consecutivos (furthest en Completeness of Vision), Leader en Gartner MQ Multichannel Marketing Hubs por 8 años, Leader en Gartner CDP por 3 años, IDC MarketScape Leader B2C/B2B/Mobile POS Fashion Retail, IHL Tier 1 para Order Management y Forrester TEI de 289% ROI con 6 meses de payback en B2B Commerce. Es la única plataforma que puede reclamar liderazgo simultáneo en las cuatro grillas que un retailer evalúa para consolidar stack.",
        },
      ],
    },
    {
      id: "salesforce-desglose",
      eyebrow: "Parte 5 · Desglose de soluciones",
      title: "Qué ofrece Salesforce para retail en concreto y cómo aporta a cada frente",
      blocks: [
        {
          type: "paragraph",
          text: "Bajo el paraguas de Agentforce 360 for Retail, Salesforce empaqueta diez piezas activas que se pueden adoptar por fases. No es necesario comprar todo el stack: sí es necesario entender cómo se conectan y qué caso de uso resuelve cada una para no invertir sobre la pieza equivocada. Este desglose combina la ficha oficial de cada producto con la lectura consultiva de dónde aporta más valor en el contexto de un retailer mexicano.",
        },
        {
          type: "heading",
          level: 3,
          text: "1 · Agentforce 360 for Retail — la plataforma agéntica",
        },
        {
          type: "paragraph",
          text: "Es la plataforma unificada que combina workflows retail-nativos, contexto profundo de cliente/negocio y orquestación de agentes de IA. Sobre esta base se instancian agentes específicos: Personal Shopper, Merchandiser Agent, Buyer Agent (B2B), Service Agent, Help Agent y Retail Industry Agent. Utiliza el Atlas Reasoning Engine para descomponer intención, planear pasos y ejecutar, con Agent Script para fusionar reglas determinísticas con razonamiento LLM.",
        },
        {
          type: "list",
          items: [
            "Aporta al frente 'servicio autónomo': Pandora reporta 60% de casos deflectados; Williams-Sonoma anticipa autónomamente 60%+ de chat inquiries en sus 9 marcas.",
            "Aporta al frente 'conversión': 53% de lift en conversión atribuido a Agentforce Commerce (dato oficial en la página de retail).",
            "Aporta al frente 'costo operativo': pricing outcome-based en Agentforce Help Agent — el retailer paga por resolución exitosa, no por token ni por asiento.",
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "2 · Commerce Cloud — B2C, B2B y D2C sobre un motor común",
        },
        {
          type: "paragraph",
          text: "Plataforma discovery-to-checkout que soporta storefronts templated, headless o híbridos. Powered by 2 billion shoppers según Salesforce; Leader en Gartner MQ Digital Commerce por 10 años consecutivos. Sobre ella corren Cimulate AI-native search, Guided Shopping, Einstein Product Recommendations y los agentes Personal Shopper, Merchandiser y Buyer.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "Cimulate AI-native search",
              description:
                "Búsqueda semántica grounded sobre catálogo real + datos simulados. Impacto oficial: +13% conversión, +17% add-to-cart.",
              tone: "primary",
            },
            {
              title: "Agentforce Personal Shopper",
              description:
                "Concierge conversacional en site y apps de mensajería. Razona, aprende y adapta. En LATAM: aterrizable en WhatsApp como canal primario.",
              tone: "success",
            },
            {
              title: "Storefront composable",
              description:
                "+20% conversión en storefronts composable; +29% digital revenue vs commerce legacy; 99.99% uptime histórico.",
              tone: "violet",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "3 · Retail Cloud con Modern POS — tienda física + IA en el piso de venta",
        },
        {
          type: "paragraph",
          text: "Punto de venta móvil cloud-native que unifica online y offline sobre el AI CRM de Salesforce. Nombrado IDC MarketScape Leader para Mobile POS Fashion Retail. Convierte dispositivos handheld en POS funcional con clienteling, endless aisle, y fulfillment de tienda. Janie and Jack lo desplegó en 106 tiendas en 18 semanas — dato oficial en la página de retail.",
        },
        {
          type: "list",
          items: [
            "POS voice assistant integrado — útil en tiendas mexicanas donde el asociado tiene ambas manos ocupadas (moda, home, jugueterías).",
            "Return fraud analysis — reduce merma por devoluciones fraudulentas, problema crítico en departamentales.",
            "Recomendaciones personalizadas en el POS — clienteling sobre el perfil unificado del shopper (Palacio Rewards, Livertu, Loop).",
            "Tableau Pulse GenAI para líderes de tienda — analítica en lenguaje natural sin depender del área de BI central.",
            "BOPIS, ship-from-store, curbside — casos donde ANTAD tiene ventaja estructural sobre marketplaces puros.",
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "4 · Order Management (OMS) — el nervio central de la omnicanalidad",
        },
        {
          type: "paragraph",
          text: "Módulo dentro de Commerce Cloud que centraliza órdenes, workflows de fulfillment, promesa de entrega y visibilidad de inventario omni-canal en tiempo real. Salesforce es IHL Tier 1 vendor para Order Management. Incluye Agentic Order Routing (resolución dinámica de excepciones), Agentic Order Support (self-service de status/cancel/return) y Order-on-Behalf-Of desde el service console.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Por qué importa en México",
          text: "Un retailer con 262 tiendas físicas (Chedraui) o 1,800 sucursales (Coppel) tiene un OMS como oportunidad #1 de eficiencia. La promesa 'ship-from-store' o 'pick-up-in-store' sin OMS moderno se convierte en incumplimientos que erosionan NPS. OMS + Modern POS + Agentforce Service resuelven el triángulo entrega-consulta-devolución sobre el mismo modelo de datos.",
        },
        {
          type: "heading",
          level: 3,
          text: "5 · Data 360 (antes Data Cloud) — la fundación de datos para todo lo demás",
        },
        {
          type: "paragraph",
          text: "Motor de datos en tiempo real, renombrado Data 360 en 2025, con integraciones Zero Copy a Snowflake, Databricks, BigQuery, AWS e IBM. Salesforce lo describe explícitamente como 'the essential data foundation for Agentforce'. Leader en Gartner CDP MQ por 3 años consecutivos.",
        },
        {
          type: "list",
          items: [
            "Identity Resolution + Unified Data Model — un solo perfil de shopper cruzando ecommerce, POS, servicio y loyalty.",
            "Predictive Models — Propensity to Buy, Customer Lifetime Value, Engagement, Disengagement risk.",
            "AI Tagging & Classification — clasifica automáticamente datos sensibles (crítico para LFPDPPP).",
            "Intelligent Context — extrae insights de imágenes, tablas y documentos (útil para catálogos, facturas, contratos).",
            "Activación a Google, Meta y ad platforms — el motor del retail media network sobre 1P data.",
            "Fisher & Paykel (retail electrodomésticos) reporta +33% en conversión de órdenes al unificar 100K+ perfiles con Agentforce Marketing + Data 360.",
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "6 · Agentforce Marketing (Marketing Cloud Next) — journeys que la IA genera y optimiza",
        },
        {
          type: "paragraph",
          text: "Plataforma de marketing rebrandeada como Agentforce Marketing / Marketing Cloud Next, cubriendo Engagement, Personalization, Data 360 for Marketing, Marketing Intelligence, Loyalty Management y Retail Media. Leader en Gartner MQ Multichannel Marketing Hubs por 8 años consecutivos (furthest en Completeness of Vision).",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Agentforce Campaign Optimizer",
              description:
                "Automatiza el ciclo completo de campaña: brief → segmento → creativo → send-time → medición.",
              tone: "primary",
            },
            {
              title: "Einstein Marketing Insights + lookalikes",
              description:
                "Análisis siempre-encendido de KPIs y expansión de audiencias con IA sobre 1P data.",
              tone: "success",
            },
            {
              title: "Segmentación GenAI en lenguaje natural",
              description:
                "'Clientes VIP inactivos de Palacio Polanco con ticket >$5,000 último trimestre' se convierte en segmento sin SQL.",
              tone: "violet",
            },
            {
              title: "Impacto reportado",
              description:
                "+32% marketing ROI, +34% customer lifetime value, +32% engagement, -27% CAC (métricas oficiales en marketing.com).",
              tone: "neutral",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "7 · Customer Loyalty Platform (Loyalty Management + Offer Management + Referral)",
        },
        {
          type: "paragraph",
          text: "Plataforma B2C y B2B de lealtad configurable — puntos, tiers, cash-back, punch cards, referidos, vouchers — nativa a Salesforce y con integración CRM. Aporta al segmento donde México tiene mayor sub-utilización de datos: los programas de lealtad ya existentes (Loop, Palacio Rewards, Recompensas Payback, Livertu, DILISA, Cashi) rara vez aplican IA para personalización real.",
        },
        {
          type: "list",
          items: [
            "Agentforce next-best-offer — la oferta correcta al miembro correcto en el momento correcto.",
            "Predictive disengagement risk — dispara journey de recuperación antes de que el cliente se caiga.",
            "AI offer-to-intent matching — cruza canal, engagement y comportamiento para servir la promo adecuada.",
            "Non-purchase rewards — reviews, referrals, actividad social, in-app (clave para Gen Z, 3x más probable que boomers de valorar experiencias exclusivas).",
            "Shared-currency y partner joint promotions — Liverpool + Suburbia + moda; Grupo Sanborns + Telcel; alianzas cross-marca sobre la misma plataforma.",
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "8 · Agentforce for Service (Service Cloud) — servicio autónomo 24/7",
        },
        {
          type: "paragraph",
          text: "Service Cloud acoplado a Agentforce, incluyendo Agentforce Service Agent, Help Agent (outcome-based pricing), Agentforce Contact Center y Agentforce Voice. Posicionado como 'the only contact center solution that unifies voice, digital channels, CRM data, and AI agents natively in a single system'. Forrester TEI: 125% ROI, hasta 50% de casos movidos a canales digitales de menor costo, +40% retención de agentes, -30% onboarding time.",
        },
        {
          type: "callout",
          tone: "success",
          title: "El caso Pandora — números duros",
          text: "Dos agentes en producción: 'Gemma' (personal shopper) y 'Clara' (servicio: tracking, FAQs, escalamiento con resumen a humanos). Stack: Agentforce + Data 360 + Commerce Cloud + Service Cloud + Loyalty Management + Trust Layer con zero-retention para cumplimiento europeo. Resultado publicado: 40,000 conversaciones/mes, 60% de casos deflectados autónomamente, +10 puntos en NPS, 22% de las ventas totales vía Commerce Cloud, cobertura en 100+ países / 6,800 puntos de venta.",
        },
        {
          type: "heading",
          level: 3,
          text: "9 · Agentforce Commerce — la IA del comercio conversacional",
        },
        {
          type: "paragraph",
          text: "Conjunto de agentes generativos dentro de Commerce Cloud: Agentforce Personal Shopper, Merchant/Merchandiser Agent, Buyer Agent (B2B), Guided Shopping con visual product search y AI-generated product descriptions grounded en catálogo. Salesforce cita +53% de lift en conversión atribuido a Agentforce Commerce en la página oficial de retail.",
        },
        {
          type: "callout",
          tone: "success",
          title: "El caso SharkNinja — dos marcas de $3B unificadas",
          text: "'Agentic Enterprise' unificando marcas Shark y Ninja: shopping agent pre/post-compra, agentic unboxing (setup interactivo de electrodomésticos), Agentforce Commerce en storefront único. Stack: Agentforce + Agentforce Commerce + Data 360. Resultado: 14 países en producción, +6% tasa de conversión anual, +14% items al carrito anualmente, 20K chats/semana automatizados.",
        },
        {
          type: "heading",
          level: 3,
          text: "10 · Salesforce for Retail Media + Shopping Insights HQ",
        },
        {
          type: "paragraph",
          text: "Dos piezas complementarias que capturan el margen que hoy se fuga a Meta/Google. Advertising Sales Management habilita al retailer a operar su propia retail media network sobre 1P data y activarla a partners. Shopping Insights HQ entrega forecasts de tendencias apoyados en señal agregada de 1.5B global shoppers sobre Commerce Cloud — el caso Cyber Week 2022: retailers de Commerce Cloud crecieron +11% vs +2% de la industria (5x el promedio).",
        },
        {
          type: "table",
          headers: ["Pieza", "Aporta principalmente a", "Métrica pública citada"],
          rows: [
            [
              "Agentforce 360 for Retail",
              "Orquestación transversal de agentes retail",
              "60% autonomous service resolution · 53% conversion lift · 10% NPS lift",
            ],
            [
              "Commerce Cloud",
              "Discovery, conversión y comercio conversacional",
              "+13% conversión / +17% ATC (Cimulate); +29% digital revenue vs legacy; +20% en composable",
            ],
            [
              "Retail Cloud + Modern POS",
              "Tienda física y clienteling",
              "106 tiendas Janie and Jack en 18 semanas (caso oficial)",
            ],
            [
              "Order Management",
              "Omnicanalidad y promesa de entrega",
              "IHL Tier 1 vendor para OMS",
            ],
            [
              "Data 360 (Data Cloud)",
              "Fundación de datos + zero-copy + activación",
              "Fisher & Paykel +33% conversión de órdenes",
            ],
            [
              "Agentforce Marketing",
              "Journeys personalizados y loyalty triggers",
              "+32% ROI marketing / +34% CLV / -27% CAC",
            ],
            [
              "Customer Loyalty Platform",
              "Personalización de programas de lealtad",
              "Gartner MMH Leader 8 años (furthest Vision)",
            ],
            [
              "Agentforce for Service",
              "Servicio autónomo 24/7 y contact center",
              "Forrester TEI 125% ROI · Williams-Sonoma 60%+ deflection anticipado",
            ],
            [
              "Agentforce Commerce",
              "Comercio conversacional y merchandising GenAI",
              "+53% conversión (dato oficial retail); SharkNinja +6% conversión, 20K chats/sem",
            ],
            [
              "Retail Media + Shopping Insights HQ",
              "Retail media sobre 1P data y forecasting de tendencias",
              "1.5B global shoppers en la red; Cyber Week 5x industria",
            ],
          ],
        },
      ],
    },
    {
      id: "recomendaciones",
      eyebrow: "Parte 6 · Recomendaciones consultivas",
      title: "Diez movimientos para un retailer mexicano en los próximos 12–24 meses",
      blocks: [
        {
          type: "paragraph",
          text: "Estas recomendaciones no son una lista de compras — son un marco de decisión. Si su plan actual rompe tres o más, vale la pena pausarlo y revisarlo antes de aprobar la siguiente ronda de inversión, sea cual sea la plataforma o el proveedor que la presente.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "01",
              title: "Empiece por servicio, no por comercio",
              description:
                "El servicio autónomo tiene el ROI más rápido y menor superficie de riesgo. Pandora y SharkNinja lo probaron. Un caso piloto de 6 meses con Agentforce Service sobre WhatsApp o web chat entrega números duros al comité en el primer trimestre.",
              tone: "primary",
            },
            {
              eyebrow: "02",
              title: "Diseñe WhatsApp-first, no app-first",
              description:
                "En México WhatsApp es el canal transaccional dominante. Salesforce lo trata como canal de primera clase en Agentforce; la mayoría de plataformas competidoras lo tratan como integración de terceros.",
              tone: "success",
            },
            {
              eyebrow: "03",
              title: "Unifique datos antes de comprar más IA",
              description:
                "Sin Data 360 (o equivalente), cada nuevo agente es una integración custom. Los que compraron IA por piezas antes de resolver el data layer llevan 18 meses sin ROI. Empiece por la fundación.",
              tone: "primary",
            },
            {
              eyebrow: "04",
              title: "Aplique Trust Layer desde el primer piloto",
              description:
                "PII, LFPDPPP, PCI, loyalty data — no son 'add-ons de compliance'. Un incidente como el de Coppel (abril 2024) borra el ROI de 3 años de IA. Trust Layer nativo, no bolt-on.",
              tone: "warn",
            },
            {
              eyebrow: "05",
              title: "Active loyalty existente antes de rediseñar el programa",
              description:
                "Loop, Palacio Rewards, Livertu, Recompensas Payback ya tienen los datos. Falta la IA que los active — next-best-offer, disengagement risk, tier upgrades disparados. No hace falta rediseñar el programa: hace falta cablearle un cerebro.",
              tone: "violet",
            },
            {
              eyebrow: "06",
              title: "Piense el POS como plataforma, no como caja registradora",
              description:
                "Modern POS + clienteling + endless aisle + BOPIS es la ventaja competitiva estructural que ANTAD tiene sobre marketplaces puros. Explotarla es una decisión de negocio, no una decisión de TI.",
              tone: "neutral",
            },
            {
              eyebrow: "07",
              title: "Construya retail media sobre su 1P data",
              description:
                "OXXO-Retina Media ya lo hizo. Para Walmex, Liverpool, Chedraui, Coppel y Farmacias Guadalajara es la oportunidad de captar margen que hoy se fuga a Meta y Google. IA + Data 360 + Advertising Sales Management es el trío que lo habilita.",
              tone: "success",
            },
            {
              eyebrow: "08",
              title: "Elija el modelo, no lo case",
              description:
                "Bring Your Own Model (OpenAI, Anthropic, Google) e interoperabilidad MCP evitan lock-in. Cualquier plataforma que le obligue a un único proveedor de LLM va a envejecer mal — la industria de modelos se está moviendo demasiado rápido.",
              tone: "primary",
            },
            {
              eyebrow: "09",
              title: "Métrica de negocio en cada caso, o cancele",
              description:
                "Gartner: >40% de proyectos agentic se cancelarán antes de 2027. La mejor prevención es la métrica de negocio desde el día uno: costo por interacción, conversión, forecast accuracy, tiempo a resolución. Sin métrica, no hay caso.",
              tone: "warn",
            },
            {
              eyebrow: "10",
              title: "No espere a 2027 para empezar",
              description:
                "Las tres grandes de México (Walmex, Liverpool, FEMSA) ya están en producción. La ventana para el resto es 12–24 meses. Después, cerrar la brecha se vuelve un problema de M&A, no de tecnología.",
              tone: "warn",
            },
          ],
        },
      ],
    },
    {
      id: "modelo-madurez",
      eyebrow: "Parte 7 · Modelo de madurez",
      title: "Ruta de tres niveles para el retailer mexicano",
      blocks: [
        {
          type: "paragraph",
          text: "Este modelo es operativo, no de marketing. Le ayuda a ubicar en qué nivel está hoy su organización, qué capacidades necesita para subir y cuáles son los riesgos de saltar etapas.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Nivel 1 · Foundational",
              title: "Servicio y comercio digital unificados",
              description:
                "Data 360 en producción con las fuentes core (ecommerce, POS, loyalty, servicio). Agentforce Service en un canal (WhatsApp o web chat). Commerce Cloud con Cimulate y product recommendations. Trust Layer activo. KPIs de línea base establecidos.",
              tone: "primary",
            },
            {
              eyebrow: "Nivel 2 · Composable",
              title: "Omnicanal + loyalty + retail media activo",
              description:
                "Modern POS en tiendas piloto. Agentforce Personal Shopper en producción. Loyalty Management activa disengagement risk y next-best-offer. Retail media network lanzada con 1P data. Agentic Order Routing gestionando excepciones.",
              tone: "success",
            },
            {
              eyebrow: "Nivel 3 · Autonomous",
              title: "Ecosistema agentico gobernado",
              description:
                "Agentes de merchandising, pricing, forecasting y planning en producción. MCP + AgentExchange abren interoperabilidad con socios (bancos, telcos, marketplaces). Governance transversal con métricas de negocio y evaluación continua. Voice + WhatsApp + web + tienda como un solo canal.",
              tone: "violet",
            },
          ],
        },
        {
          type: "table",
          headers: ["Nivel", "Capacidades clave", "Beneficios", "Riesgos"],
          rows: [
            [
              "1 · Foundational",
              "Data 360, Agentforce Service (1 canal), Commerce Cloud, Trust Layer, KPIs base.",
              "Time-to-value en 6–9 meses. ROI defendible en costo de servicio y conversión digital.",
              "Quedarse aquí cuando el negocio necesita más. Subestimar la disciplina de datos.",
            ],
            [
              "2 · Composable",
              "Modern POS, Personal Shopper, Loyalty AI, Retail Media, Agentic OMS.",
              "Omnicanalidad real; captura del margen de retail media; loyalty finalmente accionable.",
              "Sobre-medir sin gobierno; mega-agentes sin ownership de dominio; deuda técnica.",
            ],
            [
              "3 · Autonomous",
              "Merchandising/Pricing/Forecast agents, MCP interoperabilidad, gobernanza transversal.",
              "Ventaja estructural: forecast accuracy, margen, velocidad de decisión.",
              "Complejidad; costo de gobernanza; riesgo de over-engineering si no hay caso real.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Salto típico mal hecho",
          text: "Saltar de Nivel 1 directo a Nivel 3 'porque el CEO leyó un informe de McKinsey'. Resultado: agentes desplegados sobre datos fragmentados, control plane sin agentes maduros que gobernar, gasto sin ROI y un equipo abrumado. El Nivel 2 — composabilidad sólida con loyalty y retail media activos — es donde la mayoría de los retailers mexicanos debe vivir 12–24 meses antes de pensar en ecosistema agentico completo.",
        },
      ],
    },
    {
      id: "conclusion",
      eyebrow: "Cierre",
      title: "Conclusión",
      blocks: [
        {
          type: "paragraph",
          text: "La industria retail vive un cambio de era, no una moda tecnológica. Amazon superó a Walmart en EE.UU. gracias a su stack de IA y datos. El 75% de los retailers globales declara que los agentes son esenciales para 2026. En México, con 88.2% de internautas comprando en línea y ANTAD sosteniendo crecimientos nominales de un dígito medio, la ventana para adoptar IA con retorno claro se cierra rápido. Los tres grandes ya se movieron; el resto tiene 12–24 meses para reaccionar antes de que la brecha se vuelva estructural.",
        },
        {
          type: "paragraph",
          text: "Salesforce responde con Agentforce 360 for Retail: no un modelo de IA propietario, sino la arquitectura vertical que integra Trust Layer nativo, Data 360 con Zero Copy, agentes retail-tuned y comercio + servicio + marketing + operaciones de tienda sobre un solo modelo de metadatos. Los casos con métricas duras públicas — Pandora, SharkNinja, Williams-Sonoma, Fisher & Paykel, Janie and Jack, PepsiCo — muestran que el retorno es real cuando el stack está unificado, no cuando la IA se compra por piezas.",
        },
        {
          type: "paragraph",
          text: "La decisión de un retailer mexicano hoy no es 'adoptar o no adoptar IA'. Es 'construir la arquitectura correcta o pagar dos veces el costo de la primera versión mal diseñada'. Ese es el trabajo del comité ejecutivo en los próximos seis meses — y ese es exactamente el rol de un Industry Advisor: darle el marco para decidirlo con datos, no con marketing.",
        },
        {
          type: "statement",
          text: "La IA en retail dejó de ser diferenciador y pasó a ser condición de supervivencia. En México, con 88.2% de internautas ya comprando en línea, los tres grandes ya en producción y una brecha que se ensancha cada trimestre, el retailer que quiera seguir compitiendo en cinco años tiene 12–24 meses para construir tres cosas: fundación de datos unificada, un primer agente en producción con métrica de negocio, y una arquitectura que le permita escalar sin recomprarse a sí mismo. Ese es el marco. Todo lo demás es ejecución.",
        },
      ],
    },
    {
      id: "fuentes",
      eyebrow: "Referencias",
      title: "Fuentes oficiales y de alta confiabilidad",
      blocks: [
        {
          type: "paragraph",
          text: "Este documento está construido sobre reportes de industria, comunicados oficiales, cartas al accionista, páginas oficiales de Salesforce y estadísticas de organismos mexicanos. Las cifras y capacidades evolucionan rápido — se recomienda revisar la fuente primaria antes de decisiones de inversión.",
        },
        {
          type: "sources",
          items: [
            {
              label: "Salesforce · Sixth Edition Connected Shoppers Report",
              url: "https://www.salesforce.com/resources/research-reports/connected-shoppers-report/",
            },
            {
              label: "Salesforce for Retail (Agentforce 360 for Retail)",
              url: "https://www.salesforce.com/industries/retail/",
            },
            {
              label: "Salesforce · Agentforce platform overview",
              url: "https://www.salesforce.com/agentforce/",
            },
            {
              label: "Salesforce · Commerce Cloud",
              url: "https://www.salesforce.com/commerce/",
            },
            {
              label: "Salesforce · Data 360 (formerly Data Cloud)",
              url: "https://www.salesforce.com/data/",
            },
            {
              label: "Salesforce · Marketing / Agentforce Marketing",
              url: "https://www.salesforce.com/marketing/",
            },
            {
              label: "Salesforce · Service Cloud / Agentforce for Service",
              url: "https://www.salesforce.com/service/",
            },
            {
              label: "Salesforce · Retail Operations Software (Retail Cloud with Modern POS)",
              url: "https://www.salesforce.com/retail/operations-software/",
            },
            {
              label: "Salesforce · Order Management",
              url: "https://www.salesforce.com/commerce/order-management/",
            },
            {
              label: "Salesforce · Customer Loyalty Platform",
              url: "https://www.salesforce.com/marketing/loyalty-management/",
            },
            {
              label: "Salesforce · Einstein Trust Layer",
              url: "https://www.salesforce.com/artificial-intelligence/trusted-ai/",
            },
            {
              label: "Pandora + Salesforce (customer story oficial)",
              url: "https://www.salesforce.com/customer-stories/pandora/",
            },
            {
              label: "SharkNinja + Salesforce (customer story oficial)",
              url: "https://www.salesforce.com/customer-stories/sharkninja/",
            },
            {
              label: "Williams-Sonoma + Salesforce (customer story oficial)",
              url: "https://www.salesforce.com/customer-stories/williams-sonoma/",
            },
            {
              label: "PepsiCo + Salesforce (customer story oficial)",
              url: "https://www.salesforce.com/customer-stories/pepsico/",
            },
            {
              label: "Saks + Salesforce (press release, sept 2024)",
              url: "https://www.salesforce.com/news/press-releases/2024/09/17/saks-data-cloud-agentforce-ecommerce/",
            },
            {
              label: "Gartner · Retail Industry Insights",
              url: "https://www.gartner.com/en/industries/retail",
            },
            {
              label: "Gartner · Newsroom (agentic AI predictions, $234B at risk)",
              url: "https://www.gartner.com/en/newsroom",
            },
            {
              label: "Forrester · Predictions 2026 · Retail",
              url: "https://www.forrester.com/predictions/",
            },
            {
              label: "Andy Jassy · Amazon 2024 & 2025 Letters to Shareholders",
              url: "https://www.aboutamazon.com/news/company-news/amazon-ceo-andy-jassy-2025-letter-to-shareholders",
            },
            {
              label: "Walmart Global Tech Blog (Sparky, Agents, AI operations)",
              url: "https://tech.walmart.com/content/walmart-global-tech/en_us/blog.html",
            },
            {
              label: "Home Depot Investor Relations · News Releases",
              url: "https://ir.homedepot.com/news-releases",
            },
            {
              label: "ANTAD · Crecimiento Nominal en Ventas",
              url: "https://antad.net/indicadores/crecimiento-nominal-en-ventas/",
            },
            {
              label: "ANTAD · Portal institucional",
              url: "https://antad.net/",
            },
            {
              label: "AMVO · Asociación Mexicana de Venta Online",
              url: "https://www.amvo.org.mx/",
            },
            {
              label: "INEGI · Comercio electrónico y ENDUTIH 2024",
              url: "https://www.inegi.org.mx/temas/comercio/",
            },
            {
              label: "Mercado Libre · Investor Relations",
              url: "https://investor.mercadolibre.com/",
            },
            {
              label: "Meta LATAM · Conversations 2026 (agente comercial)",
              url: "https://about.fb.com/ltam/news/2026/06/conversations-2026-presentamos-el-agente-comercial-de-meta/",
            },
            {
              label: "IAB México · Ecosistema retail media",
              url: "https://www.iabmexico.com/",
            },
            {
              label: "Capgemini Research Institute · Generative AI in Organizations",
              url: "https://www.capgemini.com/insights/research-library/generative-ai-in-organizations/",
            },
          ],
        },
      ],
    },
  ],
};

const retailAiColombia: Insight = {
  slug: "retail-ia-colombia-salesforce",
  topic: "IA en Retail",
  audience: ["executive", "architect", "deep"],
  industry: ["Retail"],
  products: ["Agentforce", "Commerce Cloud", "Data Cloud", "Marketing Cloud", "Service Cloud"],
  region: ["Colombia", "LATAM"],
  heroEyebrow: "Postura de industria · Retail & IA · Colombia",
  title:
    "IA en la industria Retail de Colombia: del mandato global al momento colombiano con Salesforce",
  subtitle:
    "Hacia dónde va la industria retail bajo la ola de agentic AI, cómo se está redistribuyendo el liderazgo entre los retailers que adoptaron IA a tiempo y qué debe hacer un retailer colombiano hoy para capitalizar el punto de inflexión. Escrito desde la mirada de un Industry Advisor especializado en Retail.",
  summary:
    "Entramos a 2026 con la IA agentica como prioridad ejecutiva #1 del retail global — 91% de los CIOs de la industria (Gartner) y 75% de los retailers (Salesforce Connected Shoppers Report) la consideran esencial. Amazon superó a Walmart como #1 retailer de EE.UU. por primera vez en décadas gracias a su stack de IA y datos. Colombia llega a este punto con señales macro fuertes: el retail físico creció +11,7% real en 2025 (DANE) y aceleró a +14,9% real en abril 2026; el e-commerce local alcanzó COP $145,4 billones y 684,6M de transacciones en 2025 (+11,1% y +19,9% YoY respectivamente, CCCE) con 9,3M compradores digitales y una participación que empezó a inflectar de 2,4% a 2,6% del retail en febrero 2026 — el primer movimiento estructural en años. La inclusión financiera es casi universal (96,3% de adultos con al menos un producto, Superfinanciera 2024) pero la tarjeta de crédito sigue en 23,3%, lo que consolida a Nequi, Daviplata (18,7M clientes) y a las financieras retail como el crédito más cercano al consumidor. Rappi (adquisición de Fountain9 en septiembre 2024) es el caso latinoamericano más maduro de IA en supply chain retail. En ese contexto, Salesforce empaquetó su respuesta bajo Agentforce 360 for Retail: un stack unificado — Commerce, Service, Marketing, Data 360, Retail Cloud con Modern POS — con métricas duras verificables en Pandora (60% deflection, +10 NPS), SharkNinja (+6% conversión, 20K chats/sem), Williams-Sonoma (7,5 meses, 21M suscriptores) y Fisher & Paykel (+33% conversión).",
  author: "Industry Advisor · Retail",
  authorRole: "Consultor especializado en industria Retail · IA & CX",
  publishedAt: "2026-07-13",
  updatedAt: "2026-07-13",
  readingMinutes: 30,
  tags: [
    "Retail",
    "IA generativa",
    "Agentic AI",
    "Colombia",
    "LATAM",
    "Agentforce",
    "Commerce Cloud",
    "Data 360",
    "Omnicanalidad",
    "WhatsApp Commerce",
  ],
  coverImage: {
    src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/05/AFDC-Overview-Story-TransformAnyTeam-Complete-Enterprise-Agentic-Platform.webp",
    alt: "Agentforce 360 sobre Data 360 y Customer 360: el stack agentico completo aplicado a retail.",
    source: {
      label: "Salesforce · Agentforce platform overview",
      url: "https://www.salesforce.com/agentforce/",
    },
  },
  externalDeckUrl: "/presentations/retail-ia-colombia-ted.html",
  externalDeckLabel: "Presentación ejecutiva · 20 min",
  presenterDeckRoute: "deck-ted",
  presenterDeckLabel: "Modo presentador",
  sections: [
    {
      id: "resumen-ejecutivo",
      eyebrow: "Statement ejecutivo",
      title: "La tesis en una página",
      blocks: [
        {
          type: "statement",
          text: "La industria retail entró en la fase donde la IA dejó de ser diferenciador y pasó a ser condición de supervivencia. El 91% de los CIOs de retail (Gartner) y el 75% de los retailers (Salesforce Connected Shoppers Report) declaran que los agentes de IA son esenciales para 2026. Amazon superó a Walmart como #1 retailer de EE.UU. gracias a su stack de IA y datos. En Colombia, con el retail físico creciendo +11,7% real en 2025 (DANE) y acelerando a +14,9% en abril 2026, con 9,3M compradores digitales y la participación e-commerce inflectando de 2,4% a 2,6% del retail (CCCE, feb-2026), la ventana para adoptar IA con retorno claro se acaba de abrir — y la brecha entre los que se movieron (Rappi con Fountain9, Falabella, Bancolombia/Nequi, Grupo Éxito) y el resto se ensancha cada trimestre. Salesforce respondió con Agentforce 360 for Retail: Commerce + Service + Marketing + Data 360 + Modern POS sobre un solo modelo de datos, con Trust Layer nativo, Zero Copy hacia el data lake que el retailer ya tiene y agentes retail-tuned (Personal Shopper, Merchandiser, Buyer, Service, Help). Los casos con métricas duras públicas — Pandora, SharkNinja, Williams-Sonoma — muestran que la promesa se materializa cuando el stack está unificado, no cuando la IA se compra por piezas.",
        },
        {
          type: "paragraph",
          text: "Este documento está escrito desde la mirada de un Industry Advisor especializado en Retail y dirigido a usted como responsable de la decisión — CEO, CIO, CDO, VP Comercial, Director de CX o de Tecnología. No es una defensa de una plataforma: es una lectura consultiva del momento que vive la industria, con datos verificables de fuentes de primera confiabilidad (Gartner, Forrester, McKinsey, DANE, CCCE, Superfinanciera, MinTIC, CONPES 4144, Oxford Insights, cartas al accionista de Amazon y Walmart, y páginas oficiales de Salesforce) y una postura clara sobre qué debe hacer hoy un retailer colombiano para capitalizar la ola de IA con retorno defendible en 12–24 meses.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Formatos disponibles",
          text: "Este insight tiene dos formatos complementarios. (1) La presentación ejecutiva de 20 min — charla estilo TED para audiencias de CEO / CMO / CFO — construida con Inspiration → Information → Inspiration y handoff a demo en vivo. Se puede abrir pública (para la audiencia y para descargar) o en modo presentador con notas embebidas. (2) Este documento extenso funciona como material de referencia — el deep dive con desglose de soluciones, casos verificables y hoja de ruta para comité ejecutivo.",
        },
      ],
    },
    {
      id: "estado-global",
      eyebrow: "Parte 1 · Estado global",
      title: "Dónde está la industria retail hoy y por qué la IA ya no espera",
      blocks: [
        {
          type: "paragraph",
          text: "La industria retail vive un punto de inflexión. Después de dos años de pilotos de IA generativa, 2026 es el año donde los retailers que adoptaron temprano están cosechando ventaja competitiva medible — y donde los que se quedaron mirando empiezan a pagar la factura. Los datos que siguen no son marketing: son la lectura consolidada de Gartner, Forrester, McKinsey, Salesforce Connected Shoppers Report, cartas al accionista de Amazon y Walmart, y comunicados oficiales.",
        },
        {
          type: "kpis",
          items: [
            { value: "91%", label: "CIOs de retail que priorizan IA como su tecnología #1 para 2026 (Gartner)" },
            { value: "75%", label: "Retailers que consideran los AI agents esenciales para 2026 (Salesforce)" },
            { value: "88%", label: "Retailers que dicen que unified commerce impactará significativamente sus objetivos" },
            { value: "$234B", label: "Gasto en software empresarial en riesgo por disrupción de agentic AI (Gartner)" },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Cinco frentes donde la IA está generando ventaja hoy",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Frente 1",
              title: "Personalización hiper-contextual",
              description:
                "El descubrimiento migra de la búsqueda tradicional a la conversación: 53% de los consumidores ya descubre productos en canales sociales y agénticos (vs 46% en 2023). Los retailers ganadores unifican perfil, contexto de sesión, historial de compra y stock en tiempo real para servir la oferta correcta en el canal correcto.",
              tone: "primary",
            },
            {
              eyebrow: "Frente 2",
              title: "Servicio al cliente autónomo",
              description:
                "Gartner proyecta que para 2029 el 80% de las consultas comunes de servicio se resolverán con agentes AI sin humano, con -30% en costos operativos. Los casos ya en producción hoy (Pandora 60% deflection, SharkNinja 20K chats/semana automatizados) muestran que la promesa es real cuando el agente está grounded en datos de negocio.",
              tone: "success",
            },
            {
              eyebrow: "Frente 3",
              title: "Forecasting, precios y merchandising",
              description:
                "Amazon Same-Day de perishables creció 40x apoyado en forecasting AI. Home Depot desplegó Magic Apron (DIY) y Blueprint Takeoffs (Pros). Walmart desplegó AI copilots a 750,000 asociados. La IA se corre profundo en la operación, no solo en la vitrina.",
              tone: "violet",
            },
            {
              eyebrow: "Frente 4",
              title: "Operaciones de tienda y última milla",
              description:
                "Amazon opera 1 millón+ de robots en fulfillment centers, superó a USPS/FedEx/UPS como mayor carrier de EE.UU. en 2025 con ~13,000 millones de paquetes/año, y Sam's Club eliminó el checkout de salida con computer vision. La ventaja física ahora se construye con IA.",
              tone: "neutral",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "La otra cara: >40% de los proyectos agentic se cancelarán",
          text: "Gartner alertó (junio 2025) que más del 40% de los proyectos agentic AI serán cancelados antes de fin de 2027 por costos escalantes, ROI no probado y controles de riesgo insuficientes. Esta cifra no debería frenar la adopción — debería obligarla a diseñarse con métricas de negocio desde el día uno, arquitectura de gobernanza clara y un plan de retiro para casos que no muestren valor en 6 meses. El error no es adoptar IA: es adoptarla sin marco de decisión.",
        },
      ],
    },
    {
      id: "latam",
      eyebrow: "Parte 2 · Latinoamérica",
      title: "Cómo aterriza esta ola en Latinoamérica",
      blocks: [
        {
          type: "paragraph",
          text: "Latinoamérica no es una versión atrasada del mercado norteamericano — es un mercado distinto con dinámicas propias. Aquí la IA se adopta bajo condiciones que en EE.UU. no existen: informalidad económica alta, bancarización parcial, WhatsApp como canal transaccional dominante y una red de comercio de proximidad (convenience, farmacia, tenderos, hard discount en Colombia) sin paralelo. Entender esas diferencias es lo que separa una estrategia con retorno de una réplica costosa que no aterriza.",
        },
        {
          type: "kpis",
          items: [
            { value: "USD 232B", label: "E-commerce LATAM proyectado 2028 (vs USD 151B en 2023, +54%)" },
            { value: "USD 28.9B", label: "Ingresos Mercado Libre 2025 (+39% YoY), 174M+ usuarios" },
            { value: "83M", label: "MAU de Mercado Pago (54.5% lo tuvieron como primer método digital)" },
            { value: "1M+", label: "Empresas usando un agente comercial de Meta en WhatsApp/Messenger (junio 2026)" },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Tres dinámicas que definen la adopción de IA en la región",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "WhatsApp como canal primario",
              description:
                "Meta reporta 1M+ empresas ya usando un agente comercial en WhatsApp/Messenger. Brasil es uno de solo dos mercados globales con WhatsApp Pay integrado. Cualquier estrategia de comercio conversacional en LATAM que no arranque por WhatsApp está mal diseñada.",
              tone: "primary",
            },
            {
              title: "Retail-as-a-Bank",
              description:
                "La brecha entre acceso financiero universal y crédito bajo abre una oportunidad única para retail-fintech. En Colombia: 96,3% de adultos con producto financiero pero sólo 23,3% con tarjeta de crédito (Superfinanciera 2024). Daviplata alcanza 18,7M clientes (Q1 2025). Nequi supera los 26M de usuarios. El retailer con red física es la financiera más cercana al consumidor.",
              tone: "success",
            },
            {
              title: "Retail media subpenetrado",
              description:
                "Penetración regional 'mid-teens' vs 22% global. Mercado Libre proyecta duplicar retail media a USD 6B para 2029. Mercado Ads y Rappi Ads capturan buena parte del crecimiento — con IA como palanca clave de activación de 1P data.",
              tone: "violet",
            },
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "El diferencial regional real",
          text: "En LATAM, un agente de IA que no habla WhatsApp, no maneja crédito informal y no entiende el modelo de tiendas de proximidad y hard discount tiene un techo de valor muy bajo. Los ganadores serán quienes integren IA sobre esas tres realidades — no quienes copien la arquitectura de un retailer norteamericano.",
        },
      ],
    },
    {
      id: "colombia",
      eyebrow: "Parte 3 · Colombia",
      title: "Colombia: el mercado retail y su ventana de adopción de IA",
      blocks: [
        {
          type: "paragraph",
          text: "Colombia entra a 2026 con una combinación macro que no había tenido antes: el comercio minorista físico se expandió +11,7% real en 2025 (DANE) y aceleró a +14,9% real en abril 2026 — la cifra más alta de la década. Al mismo tiempo, el e-commerce local llegó a COP $145,4 billones en 2025 con 684,6M transacciones (+19,9% YoY) y consolidó una base de 9,3M compradores digitales (CCCE). La participación e-commerce sobre el retail, que llevaba tres años estabilizada en 2,4%, empezó a inflectar en el Q1 2026 (2,6% en febrero, +22,2% en transacciones). Es el punto de inflexión estructural — y coincide exactamente con el momento en que la IA agéntica pasa de piloto a producción a nivel global.",
        },
        {
          type: "kpis",
          items: [
            { value: "+11.7%", label: "Crecimiento real del comercio minorista 2025 (DANE); +14,9% real en abril 2026" },
            { value: "$145.4B", label: "COP en e-commerce Colombia 2025 (+11,1% YoY, CCCE)" },
            { value: "9.3M", label: "Compradores digitales activos al cierre de 2025 (CCCE)" },
            { value: "96.3%", label: "Adultos con producto financiero — pero sólo 23,3% con tarjeta de crédito (Superfinanciera)" },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Segmentación del retail colombiano por vertical y madurez digital",
        },
        {
          type: "table",
          headers: ["Segmento", "Actores clave", "Escala Colombia", "Madurez digital / IA"],
          rows: [
            [
              "Autoservicio y grocery formal",
              "Grupo Éxito (Éxito, Carulla, Surtimax, Surtimayorista, Súper Inter), Cencosud (Jumbo, Metro), Olímpica, Alkosto, La 14.",
              "Grupo Éxito ~600 tiendas totales; Cencosud Colombia con presencia en autoservicio + financial services (EBITDA margin 2,1% Q2 2025).",
              "Grupo Éxito publica reportes anuales y lleva años en unified commerce; Cencosud rediseña estrategia en Colombia. Ninguno con caso público de IA con métricas duras — oportunidad abierta.",
            ],
            [
              "Hard discount (fenómeno colombiano único)",
              "Tiendas D1, Ara (Jerónimo Martins), Tostao'. Justo & Bueno en reorganización.",
              "D1 lidera con COP $19–21 billones en ingresos 2025, ~2,600 tiendas en ~550 municipios. Ara con 1,447 puntos de venta (marzo 2025) y crecimiento +9,1% YoY.",
              "Hard discount capturó ~25% del retail (Kantar 2023). Estudio Banco de la República: municipios con hard discount tienen +4 pp de ocupación laboral vs sin él. Segmento con menor adopción de IA por diseño operativo — pero mayor oportunidad de forecasting.",
            ],
            [
              "Departamentales y moda",
              "Falabella Colombia, Homecenter Sodimac, Éxito Wow.",
              "Falabella con presencia consolidada; Homecenter Sodimac líder en home.",
              "Falabella lidera adopción de IA en LATAM (asistente conversacional Falabella IA anunciado). Homecenter Sodimac con marketplace y stack digital maduro.",
            ],
            [
              "Convenience y proximidad",
              "Tiendas de barrio (fenómeno estructural: 700K+ nacionales), Justo & Bueno, Tostao', 7-Eleven en expansión.",
              "Las tiendas de barrio son ~30-40% del consumo masivo. OXXO no opera en Colombia.",
              "Sub-utilizadas para retail media y datos. Rappi Turbo compite con dark stores + IA (Fountain9).",
            ],
            [
              "Farmacia",
              "Cruz Verde, Farmatodo, Locatel, Cafam, Copidrogas (cooperativa), Colsubsidio, Drogas La Rebaja.",
              "Copidrogas con red masiva vía droguerías afiliadas; Cruz Verde consolidada; Farmatodo con formato moderno.",
              "Segmento con mayor upside de IA en LATAM: triage clínico + adherencia + consulta remota. Poca adopción pública hasta 2026.",
            ],
            [
              "Home, electrónica y multi-categoría",
              "Alkosto, Ktronix, Falabella, Homecenter Sodimac, Panamericana.",
              "Alkosto ~65 tiendas; Ktronix con presencia en categoría electrónica; Falabella multi-categoría.",
              "Alkosto reconocido por ejecución omnicanal en apps y web. Retail-fintech con crédito propio maduro. Oportunidad clara de agentes conversacionales.",
            ],
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Necesidades puntuales del retail colombiano frente a la IA",
        },
        {
          type: "list",
          items: [
            "Conversión sobre tráfico existente — 9,3M de compradores digitales ya establecidos, con la participación e-commerce en inflexión estructural (2,4% → 2,6%). El reto ya no es sólo captar: es convertir sobre quien está entrando.",
            "Servicio conversacional en WhatsApp — Colombia es un mercado móvil-primero. WhatsApp es el canal dominante para servicio B2C — no la app propia del retailer.",
            "Crédito embebido con scoring alternativo — 96,3% de acceso financiero pero sólo 23,3% con tarjeta de crédito y 35,5% con acceso al sistema financiero formal. Nequi (26M+ usuarios), Daviplata (18,7M, Q1 2025) y las financieras retail son la vía práctica.",
            "Personalización sobre tenderos y hard discount — dos canales masivos (700K+ tiendas de barrio y D1/Ara con 25% de share) que hoy no se activan con datos primarios. Oportunidad estructural para retailers con visibilidad en ambos.",
            "Última milla y omnicanalidad — Colombia tiene geografía fragmentada (regiones andina, caribe, pacífico) y logística compleja. Rappi con Fountain9 ya lidera la carrera de IA operacional.",
            "Cumplimiento Ley 1581 y postura SIC — la Ley Estatutaria de Protección de Datos Personales de 2012 y la Superintendencia de Industria y Comercio vigilan decisiones automatizadas. La IA sin trust layer y sin gobierno de datos es un riesgo legal y reputacional real.",
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Oportunidades claras según el contexto local",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Oportunidad 1",
              title: "Comercio conversacional WhatsApp-first",
              description:
                "El retailer colombiano promedio puede construir un agente de compra-servicio-crédito en WhatsApp más rápido que un e-commerce con app propia — y con mejor tasa de adopción. Es la oportunidad más grande y menos aprovechada de la industria.",
              tone: "primary",
            },
            {
              eyebrow: "Oportunidad 2",
              title: "Servicio autónomo en contact center",
              description:
                "Los benchmarks internacionales (Pandora 60% deflection, SharkNinja 20K chats/semana) muestran que se puede automatizar 50–70% del contact center en 6–12 meses con retorno directo en costo por interacción. El ROI en Colombia es competitivo por la relación costo/hora.",
              tone: "success",
            },
            {
              eyebrow: "Oportunidad 3",
              title: "Forecasting sobre catálogo local + hard discount",
              description:
                "El retailer con marca propia (Éxito, Carulla, Alkosto) tiene el dataset ideal para IA de merchandising: catálogo controlado, historial local, elasticidad por sucursal. Y hard discount (D1/Ara) tiene el mayor upside por su modelo de rotación acelerada.",
              tone: "violet",
            },
            {
              eyebrow: "Oportunidad 4",
              title: "Retail media network sobre 1P data",
              description:
                "Mercado Libre y Rappi lideran retail media en LATAM. Grupo Éxito, Falabella, Homecenter Sodimac y Alkosto tienen audiencias primarias monetizables aún sin activar. La IA activa la segmentación; el retailer captura el margen que hoy va a Meta/Google.",
              tone: "neutral",
            },
          ],
        },
        {
          type: "callout",
          tone: "critical",
          title: "La ventana se abre y se cierra rápido",
          text: "Rappi ya se movió (adquirió Fountain9 en sept-2024 para IA de supply chain), Falabella lanzó su asistente conversacional, y los grandes bancos con productos retail (Bancolombia/Nequi, Davivienda/Daviplata) tienen 18–24 meses de ventaja en datos y modelos. El retailer colombiano tiene 12–24 meses para reaccionar antes de que la brecha se vuelva estructural. Los que esperen 'a que madure el mercado' descubrirán que el mercado ya maduró — sin ellos.",
        },
      ],
    },
    {
      id: "salesforce-general",
      eyebrow: "Parte 4 · Postura Salesforce",
      title: "Cómo Salesforce acompaña al retail colombiano en esta transición",
      blocks: [
        {
          type: "paragraph",
          text: "Antes de entrar al detalle producto por producto, conviene fijar la postura. La ventaja de Salesforce para retail no es un modelo de IA propietario ni un algoritmo particular — es la arquitectura vertical que integra los cuatro elementos que hoy separan una implementación con retorno de un piloto costoso: (1) una capa de confianza nativa que resuelve gobierno, PII y auditabilidad de fábrica; (2) un data layer con zero-copy que ancla los agentes en la verdad operativa del retailer sin obligar a mover el data lake; (3) una plataforma de agentes retail-tuned con motor de razonamiento y agent script para composición híbrida; y (4) comercio + servicio + marketing + operaciones de tienda sobre un solo modelo de metadatos.",
        },
        {
          type: "statement",
          text: "En una industria donde el 40% de los proyectos agentic AI se cancelará antes de 2027 (Gartner), lo que importa no es qué modelo se usa — es qué tan rápido pasa un caso de uso de piloto a producción con métricas duras. Salesforce compite en esa dimensión con evidencia pública: Pandora 60% de casos deflectados y +10 NPS; SharkNinja 14 países en vivo con +6% conversión; Williams-Sonoma implementación en 7.5 meses y 21M nuevos suscriptores.",
        },
        {
          type: "image",
          src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/05/AFDC-Overview-Story-TransformAnyTeam-Complete-Enterprise-Agentic-Platform.webp",
          alt: "Plataforma agentic empresarial completa de Salesforce: Agentforce sobre Data 360 y Customer 360.",
          caption:
            "La promesa nativa de Salesforce para retail: una sola plataforma donde agentes, datos, comercio, servicio y marketing comparten contexto, seguridad y observabilidad. Esa unidad es la que reduce el time-to-value de meses a semanas.",
          source: {
            label: "Salesforce · Agentforce platform overview",
            url: "https://www.salesforce.com/agentforce/",
          },
          maxWidth: "wide",
        },
        {
          type: "callout",
          tone: "success",
          title: "Reconocimientos que importan",
          text: "Salesforce es Leader en Gartner MQ Digital Commerce por 10 años consecutivos, Leader en Gartner MQ Multichannel Marketing Hubs por 8 años, Leader en Gartner CDP por 3 años, IDC MarketScape Leader B2C/B2B/Mobile POS Fashion Retail, IHL Tier 1 para Order Management y Forrester TEI de 289% ROI con 6 meses de payback en B2B Commerce. Es la única plataforma que puede reclamar liderazgo simultáneo en las cuatro grillas que un retailer evalúa para consolidar stack.",
        },
      ],
    },
    {
      id: "recomendaciones",
      eyebrow: "Parte 5 · Recomendaciones consultivas",
      title: "Diez movimientos para un retailer colombiano en los próximos 12–24 meses",
      blocks: [
        {
          type: "paragraph",
          text: "Estas recomendaciones no son una lista de compras — son un marco de decisión. Si su plan actual rompe tres o más, vale la pena pausarlo y revisarlo antes de aprobar la siguiente ronda de inversión, sea cual sea la plataforma o el proveedor que la presente.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "01",
              title: "Empiece por servicio, no por comercio",
              description:
                "El servicio autónomo tiene el ROI más rápido y menor superficie de riesgo. Pandora y SharkNinja lo probaron. Un caso piloto de 6 meses con Agentforce Service sobre WhatsApp o web chat entrega números duros al comité en el primer trimestre.",
              tone: "primary",
            },
            {
              eyebrow: "02",
              title: "Diseñe WhatsApp-first, no app-first",
              description:
                "En Colombia WhatsApp es el canal dominante para servicio B2C. Salesforce lo trata como canal de primera clase en Agentforce; la mayoría de plataformas competidoras lo tratan como integración de terceros.",
              tone: "success",
            },
            {
              eyebrow: "03",
              title: "Unifique datos antes de comprar más IA",
              description:
                "Sin Data 360 (o equivalente), cada nuevo agente es una integración custom. Los que compraron IA por piezas antes de resolver el data layer llevan 18 meses sin ROI. Empiece por la fundación.",
              tone: "primary",
            },
            {
              eyebrow: "04",
              title: "Aplique Trust Layer desde el primer piloto",
              description:
                "PII, Ley 1581, PCI, datos de programas de lealtad — no son 'add-ons de compliance'. La SIC vigila decisiones automatizadas de IA. Un incidente de datos borra el ROI de 3 años de IA. Trust Layer nativo, no bolt-on.",
              tone: "warn",
            },
            {
              eyebrow: "05",
              title: "Active loyalty existente antes de rediseñar el programa",
              description:
                "Puntos Colombia (Bancolombia), programas de Grupo Éxito, Falabella y Alkosto ya tienen datos abundantes. Falta la IA que los active — next-best-offer, disengagement risk, tier upgrades disparados. No hace falta rediseñar el programa: hace falta cablearle un cerebro.",
              tone: "violet",
            },
            {
              eyebrow: "06",
              title: "Piense el POS como plataforma, no como caja registradora",
              description:
                "Modern POS + clienteling + endless aisle + BOPIS es la ventaja competitiva estructural que un retailer con red física tiene sobre marketplaces puros. Colombia con hard discount y tiendas de barrio hace esta oportunidad más grande, no más pequeña.",
              tone: "neutral",
            },
            {
              eyebrow: "07",
              title: "Construya retail media sobre su 1P data",
              description:
                "Mercado Libre y Rappi ya monetizan retail media en Colombia. Para Grupo Éxito, Falabella, Alkosto, Homecenter Sodimac y farmacias es la oportunidad de captar margen que hoy se fuga a Meta y Google. IA + Data 360 + Advertising Sales Management es el trío que lo habilita.",
              tone: "success",
            },
            {
              eyebrow: "08",
              title: "Elija el modelo, no lo case",
              description:
                "Bring Your Own Model (OpenAI, Anthropic, Google) e interoperabilidad MCP evitan lock-in. Cualquier plataforma que le obligue a un único proveedor de LLM va a envejecer mal — la industria de modelos se está moviendo demasiado rápido.",
              tone: "primary",
            },
            {
              eyebrow: "09",
              title: "Métrica de negocio en cada caso, o cancele",
              description:
                "Gartner: >40% de proyectos agentic se cancelarán antes de 2027. La mejor prevención es la métrica de negocio desde el día uno: costo por interacción, conversión, forecast accuracy, tiempo a resolución. Sin métrica, no hay caso.",
              tone: "warn",
            },
            {
              eyebrow: "10",
              title: "No espere a 2027 para empezar",
              description:
                "Rappi, Falabella, Bancolombia/Nequi ya están en producción. La ventana para el resto es 12–24 meses. Después, cerrar la brecha se vuelve un problema de M&A, no de tecnología.",
              tone: "warn",
            },
          ],
        },
      ],
    },
    {
      id: "modelo-madurez",
      eyebrow: "Parte 6 · Modelo de madurez",
      title: "Ruta de tres niveles para el retailer colombiano",
      blocks: [
        {
          type: "paragraph",
          text: "Este modelo es operativo, no de marketing. Le ayuda a ubicar en qué nivel está hoy su organización, qué capacidades necesita para subir y cuáles son los riesgos de saltar etapas.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Nivel 1 · Foundational",
              title: "Servicio y comercio digital unificados",
              description:
                "Data 360 en producción con las fuentes core (ecommerce, POS, loyalty, servicio). Agentforce Service en un canal (WhatsApp o web chat). Commerce Cloud con Cimulate y product recommendations. Trust Layer activo. KPIs de línea base establecidos.",
              tone: "primary",
            },
            {
              eyebrow: "Nivel 2 · Composable",
              title: "Omnicanal + loyalty + retail media activo",
              description:
                "Modern POS en tiendas piloto. Agentforce Personal Shopper en producción. Loyalty Management activa disengagement risk y next-best-offer. Retail media network lanzada con 1P data. Agentic Order Routing gestionando excepciones.",
              tone: "success",
            },
            {
              eyebrow: "Nivel 3 · Autonomous",
              title: "Ecosistema agentico gobernado",
              description:
                "Agentes de merchandising, pricing, forecasting y planning en producción. MCP + AgentExchange abren interoperabilidad con socios (bancos, telcos, marketplaces). Governance transversal con métricas de negocio y evaluación continua. Voice + WhatsApp + web + tienda como un solo canal.",
              tone: "violet",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Salto típico mal hecho",
          text: "Saltar de Nivel 1 directo a Nivel 3 'porque el CEO leyó un informe de McKinsey'. Resultado: agentes desplegados sobre datos fragmentados, control plane sin agentes maduros que gobernar, gasto sin ROI y un equipo abrumado. El Nivel 2 — composabilidad sólida con loyalty y retail media activos — es donde la mayoría de los retailers colombianos debe vivir 12–24 meses antes de pensar en ecosistema agentico completo.",
        },
      ],
    },
    {
      id: "conclusion",
      eyebrow: "Cierre",
      title: "Conclusión",
      blocks: [
        {
          type: "paragraph",
          text: "La industria retail vive un cambio de era, no una moda tecnológica. Amazon superó a Walmart en EE.UU. gracias a su stack de IA y datos. El 75% de los retailers globales declara que los agentes son esenciales para 2026. En Colombia, con el retail físico creciendo doble dígito real, el e-commerce en su primera inflexión estructural en años (2,4% → 2,6% en dos meses) y una base de 9,3M compradores digitales, la ventana para adoptar IA con retorno claro se acaba de abrir. Rappi, Falabella y Bancolombia/Nequi ya se movieron; el resto tiene 12–24 meses para reaccionar antes de que la brecha se vuelva estructural.",
        },
        {
          type: "paragraph",
          text: "Salesforce responde con Agentforce 360 for Retail: no un modelo de IA propietario, sino la arquitectura vertical que integra Trust Layer nativo, Data 360 con Zero Copy, agentes retail-tuned y comercio + servicio + marketing + operaciones de tienda sobre un solo modelo de metadatos. Los casos con métricas duras públicas — Pandora, SharkNinja, Williams-Sonoma, Fisher & Paykel, Janie and Jack — muestran que el retorno es real cuando el stack está unificado, no cuando la IA se compra por piezas.",
        },
        {
          type: "statement",
          text: "La IA en retail dejó de ser diferenciador y pasó a ser condición de supervivencia. En Colombia, con el retail creciendo +14,9% real en abril 2026, 9,3M compradores digitales ya adentro, y una ventana estructural de 12–24 meses, el retailer que quiera seguir compitiendo en cinco años tiene que construir tres cosas ya: fundación de datos unificada, un primer agente en producción con métrica de negocio, y una arquitectura que le permita escalar sin recomprarse a sí mismo. Ese es el marco. Todo lo demás es ejecución.",
        },
      ],
    },
    {
      id: "fuentes",
      eyebrow: "Referencias",
      title: "Fuentes oficiales y de alta confiabilidad",
      blocks: [
        {
          type: "paragraph",
          text: "Este documento está construido sobre reportes de industria, comunicados oficiales, cartas al accionista, páginas oficiales de Salesforce y estadísticas de organismos colombianos. Las cifras y capacidades evolucionan rápido — se recomienda revisar la fuente primaria antes de decisiones de inversión.",
        },
        {
          type: "sources",
          items: [
            {
              label: "CCCE · Informe de Cierre eCommerce 2025 (versión pública)",
              url: "https://ccce.org.co/noticias/informe-de-cierre-ecommerce-2025-version-publica/",
            },
            {
              label: "CCCE · Primer Informe Trimestral eCommerce 2026 (Q1)",
              url: "https://ccce.org.co/noticias/primer-informe-publico-trimestral-de-comercio-electronico-2026/",
            },
            {
              label: "CCCE · Informe de Comercio Minorista",
              url: "https://ccce.org.co/noticias/informe-de-comercio-minorista/",
            },
            {
              label: "DANE · Encuesta Mensual de Comercio (EMC)",
              url: "https://www.dane.gov.co/index.php/estadisticas-por-tema/comercio-interno/encuesta-mensual-de-comercio-emc",
            },
            {
              label: "Superfinanciera + Banca de las Oportunidades · Reporte de Inclusión Financiera 2024",
              url: "https://www.bancadelasoportunidades.gov.co/es/noticias/banca-de-las-oportunidades-y-la-superfinanciera-lanzan-el-reporte-de-inclusion-financiera",
            },
            {
              label: "DNP · CONPES 4144 · Política Nacional de Inteligencia Artificial (feb-2025)",
              url: "https://colaboracion.dnp.gov.co/CDT/Conpes/Econ%C3%B3micos/4144.pdf",
            },
            {
              label: "Rappi · Adquisición de Fountain9 (PR Newswire, sept-2024)",
              url: "https://www.prnewswire.com/news-releases/rappi-acquires-fountain9-assets-to-accelerate-turbos-retailing-growth-with-ai-and-offer-supply-chain-tech-as-b2b-solution-302239920.html",
            },
            {
              label: "Oxford Insights · Government AI Readiness Index 2024",
              url: "https://oxfordinsights.com/wp-content/uploads/2024/12/2024-Government-AI-Readiness-Index-2.pdf",
            },
            {
              label: "Grupo Éxito · Investor Relations",
              url: "https://www.grupoexito.com.co/en/financial-information",
            },
            {
              label: "Grupo Cibest (Bancolombia) · Informe de Gestión",
              url: "https://www.grupocibest.com/corporativo/informe-gestion",
            },
            {
              label: "Salesforce · Sixth Edition Connected Shoppers Report",
              url: "https://www.salesforce.com/resources/research-reports/connected-shoppers-report/",
            },
            {
              label: "Salesforce for Retail (Agentforce 360 for Retail)",
              url: "https://www.salesforce.com/industries/retail/",
            },
            {
              label: "Salesforce · Agentforce platform overview",
              url: "https://www.salesforce.com/agentforce/",
            },
            {
              label: "Salesforce · Einstein Trust Layer",
              url: "https://www.salesforce.com/artificial-intelligence/trusted-ai/",
            },
            {
              label: "Pandora + Salesforce (customer story oficial)",
              url: "https://www.salesforce.com/customer-stories/pandora/",
            },
            {
              label: "SharkNinja + Salesforce (customer story oficial)",
              url: "https://www.salesforce.com/customer-stories/sharkninja/",
            },
            {
              label: "Williams-Sonoma + Salesforce (customer story oficial)",
              url: "https://www.salesforce.com/customer-stories/williams-sonoma/",
            },
            {
              label: "Gartner · Retail Industry Insights",
              url: "https://www.gartner.com/en/industries/retail",
            },
            {
              label: "Forrester · Predictions 2026 · Retail",
              url: "https://www.forrester.com/predictions/",
            },
            {
              label: "Andy Jassy · Amazon 2024 & 2025 Letters to Shareholders",
              url: "https://www.aboutamazon.com/news/company-news/amazon-ceo-andy-jassy-2025-letter-to-shareholders",
            },
            {
              label: "MinTIC · Ministerio de Tecnologías de la Información y las Comunicaciones",
              url: "https://www.mintic.gov.co/",
            },
            {
              label: "Fenalco · Federación Nacional de Comerciantes",
              url: "https://www.fenalco.com.co/",
            },
            {
              label: "ANDI · Asociación Nacional de Empresarios de Colombia",
              url: "https://www.andi.com.co/",
            },
          ],
        },
      ],
    },
  ],
};

const retailAiCentroamerica: Insight = {
  slug: "retail-ia-centroamerica-salesforce",
  topic: "IA en Retail",
  audience: ["executive", "architect", "deep"],
  industry: ["Retail"],
  products: ["Agentforce", "Commerce Cloud", "Data Cloud", "Marketing Cloud", "Service Cloud"],
  region: ["Centroamérica", "LATAM"],
  heroEyebrow: "Postura de industria · Retail & IA · Centroamérica",
  title:
    "IA en la industria Retail de Centroamérica: del mandato global al momento CA-6 con Salesforce",
  subtitle:
    "Hacia dónde va la industria retail bajo la ola de agentic AI, cómo se está redistribuyendo el liderazgo entre los retailers que adoptaron IA a tiempo y qué debe hacer un retailer centroamericano hoy para capitalizar una región de USD 388B con inclusión financiera despegando y consumo digital acelerando. Escrito desde la mirada de un especialista en CG Cloud & Retail para CA-6.",
  summary:
    "Entramos a 2026 con la IA agentica como prioridad ejecutiva #1 del retail global — 91% de los CIOs de la industria (Gartner) y 75% de los retailers (Salesforce Connected Shoppers Report) la consideran esencial. Amazon superó a Walmart como #1 retailer de EE.UU. por primera vez en décadas gracias a su stack de IA y datos. Centroamérica llega a este punto como una región de USD 388B de PIB combinado (Banco Mundial 2024) con dinámicas propias: 952 tiendas Walmart operando en CA-5 (Walmart Corp, abril 2026), PriceSmart con 57 clubes multi-país y una brecha estructural de bancarización (Costa Rica y Panamá cerca del 65–72% de adultos con cuenta, mientras Nicaragua sigue en 23% y Guatemala en 38% — WB Findex 2024). Panamá saltó de 45% a 64% de adultos bancarizados en tres años, el mayor salto de inclusión financiera de la región. WhatsApp sigue siendo el canal transaccional dominante en toda la región. En ese contexto, Salesforce empaquetó su respuesta bajo Agentforce 360 for Retail: un stack unificado — Commerce, Service, Marketing, Data 360, Retail Cloud con Modern POS — con métricas duras verificables en Pandora (60% deflection, +10 NPS), SharkNinja (+6% conversión, 20K chats/sem), Williams-Sonoma (7,5 meses, 21M suscriptores) y Fisher & Paykel (+33% conversión).",
  author: "Pablo Hernández",
  authorRole: "Sales Specialist CG Cloud & Retail Centroamérica",
  publishedAt: "2026-08-06",
  updatedAt: "2026-08-06",
  readingMinutes: 30,
  tags: [
    "Retail",
    "IA generativa",
    "Agentic AI",
    "Centroamérica",
    "CA-6",
    "LATAM",
    "Agentforce",
    "Commerce Cloud",
    "Data 360",
    "Omnicanalidad",
    "WhatsApp Commerce",
  ],
  coverImage: {
    src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/05/AFDC-Overview-Story-TransformAnyTeam-Complete-Enterprise-Agentic-Platform.webp",
    alt: "Agentforce 360 sobre Data 360 y Customer 360: el stack agentico completo aplicado a retail.",
    source: {
      label: "Salesforce · Agentforce platform overview",
      url: "https://www.salesforce.com/agentforce/",
    },
  },
  externalDeckUrl: "/presentations/retail-ia-centroamerica-ted.html",
  externalDeckLabel: "Presentación ejecutiva · 20 min",
  presenterDeckRoute: "deck-ted",
  presenterDeckLabel: "Modo presentador",
  sections: [
    {
      id: "resumen-ejecutivo",
      eyebrow: "Statement ejecutivo",
      title: "La tesis en una página",
      blocks: [
        {
          type: "statement",
          text: "La industria retail entró en la fase donde la IA dejó de ser diferenciador y pasó a ser condición de supervivencia. El 91% de los CIOs de retail (Gartner) y el 75% de los retailers (Salesforce Connected Shoppers Report) declaran que los agentes de IA son esenciales para 2026. Amazon superó a Walmart como #1 retailer de EE.UU. gracias a su stack de IA y datos. En Centroamérica, con una economía combinada de USD 388B (Banco Mundial 2024), 952 tiendas Walmart en CA-5 (Walmart Corp, abr-2026), PriceSmart consolidado en la región y un salto de bancarización sin precedentes en Panamá (45% → 64% en tres años, WB Findex 2024), la ventana para adoptar IA con retorno claro se acaba de abrir — y la brecha entre los que se movieron (multinacionales operando Walmart CA, PriceSmart, cadenas regionales de Unicomer y Grupo Q) y el resto se ensancha cada trimestre. Salesforce respondió con Agentforce 360 for Retail: Commerce + Service + Marketing + Data 360 + Modern POS sobre un solo modelo de datos, con Trust Layer nativo, Zero Copy hacia el data lake que el retailer ya tiene y agentes retail-tuned (Personal Shopper, Merchandiser, Buyer, Service, Help). Los casos con métricas duras públicas — Pandora, SharkNinja, Williams-Sonoma — muestran que la promesa se materializa cuando el stack está unificado, no cuando la IA se compra por piezas.",
        },
        {
          type: "paragraph",
          text: "Este documento está escrito desde la mirada de un Sales Specialist en CG Cloud & Retail para Centroamérica y dirigido a usted como responsable de la decisión — CEO, CIO, CDO, VP Comercial, Director de CX o de Tecnología. No es una defensa de una plataforma: es una lectura consultiva del momento que vive la industria, con datos verificables de fuentes de primera confiabilidad (Gartner, Forrester, McKinsey, Banco Mundial, WB Global Findex 2024, Walmart Corporate, PriceSmart Investor Relations, BCCR, SIECA, cartas al accionista de Amazon y Walmart, y páginas oficiales de Salesforce) y una postura clara sobre qué debe hacer hoy un retailer centroamericano — sea de Guatemala, El Salvador, Honduras, Nicaragua, Costa Rica o Panamá — para capitalizar la ola de IA con retorno defendible en 12–24 meses.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Formatos disponibles",
          text: "Este insight tiene dos formatos complementarios. (1) La presentación ejecutiva de 20 min — charla estilo TED para audiencias de CEO / CMO / CFO — construida con Inspiration → Information → Inspiration y transición a demo conducida por el mismo speaker. Se puede abrir pública (para la audiencia y para descargar) o en modo presentador con notas embebidas. (2) Este documento extenso funciona como material de referencia — el deep dive con desglose de soluciones, casos verificables y hoja de ruta para comité ejecutivo.",
        },
      ],
    },
    {
      id: "estado-global",
      eyebrow: "Parte 1 · Estado global",
      title: "Dónde está la industria retail hoy y por qué la IA ya no espera",
      blocks: [
        {
          type: "paragraph",
          text: "La industria retail vive un punto de inflexión. Después de dos años de pilotos de IA generativa, 2026 es el año donde los retailers que adoptaron temprano están cosechando ventaja competitiva medible — y donde los que se quedaron mirando empiezan a pagar la factura. Los datos que siguen no son marketing: son la lectura consolidada de Gartner, Forrester, McKinsey, Salesforce Connected Shoppers Report, cartas al accionista de Amazon y Walmart, y comunicados oficiales.",
        },
        {
          type: "kpis",
          items: [
            { value: "91%", label: "CIOs de retail que priorizan IA como su tecnología #1 para 2026 (Gartner)" },
            { value: "75%", label: "Retailers que consideran los AI agents esenciales para 2026 (Salesforce)" },
            { value: "88%", label: "Retailers que dicen que unified commerce impactará significativamente sus objetivos" },
            { value: "$234B", label: "Gasto en software empresarial en riesgo por disrupción de agentic AI (Gartner)" },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Cinco frentes donde la IA está generando ventaja hoy",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Frente 1",
              title: "Personalización hiper-contextual",
              description:
                "El descubrimiento migra de la búsqueda tradicional a la conversación: 53% de los consumidores ya descubre productos en canales sociales y agénticos (vs 46% en 2023). Los retailers ganadores unifican perfil, contexto de sesión, historial de compra y stock en tiempo real para servir la oferta correcta en el canal correcto.",
              tone: "primary",
            },
            {
              eyebrow: "Frente 2",
              title: "Servicio al cliente autónomo",
              description:
                "Gartner proyecta que para 2029 el 80% de las consultas comunes de servicio se resolverán con agentes AI sin humano, con -30% en costos operativos. Los casos ya en producción hoy (Pandora 60% deflection, SharkNinja 20K chats/semana automatizados) muestran que la promesa es real cuando el agente está grounded en datos de negocio.",
              tone: "success",
            },
            {
              eyebrow: "Frente 3",
              title: "Forecasting, precios y merchandising",
              description:
                "Amazon Same-Day de perishables creció 40x apoyado en forecasting AI. Home Depot desplegó Magic Apron (DIY) y Blueprint Takeoffs (Pros). Walmart desplegó AI copilots a 750,000 asociados. La IA se corre profundo en la operación, no solo en la vitrina.",
              tone: "violet",
            },
            {
              eyebrow: "Frente 4",
              title: "Operaciones de tienda y última milla",
              description:
                "Amazon opera 1 millón+ de robots en fulfillment centers, superó a USPS/FedEx/UPS como mayor carrier de EE.UU. en 2025 con ~13,000 millones de paquetes/año, y Sam's Club eliminó el checkout de salida con computer vision. La ventaja física ahora se construye con IA.",
              tone: "neutral",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "La otra cara: >40% de los proyectos agentic se cancelarán",
          text: "Gartner alertó (junio 2025) que más del 40% de los proyectos agentic AI serán cancelados antes de fin de 2027 por costos escalantes, ROI no probado y controles de riesgo insuficientes. Esta cifra no debería frenar la adopción — debería obligarla a diseñarse con métricas de negocio desde el día uno, arquitectura de gobernanza clara y un plan de retiro para casos que no muestren valor en 6 meses. El error no es adoptar IA: es adoptarla sin marco de decisión.",
        },
      ],
    },
    {
      id: "latam",
      eyebrow: "Parte 2 · Latinoamérica",
      title: "Cómo aterriza esta ola en Latinoamérica",
      blocks: [
        {
          type: "paragraph",
          text: "Latinoamérica no es una versión atrasada del mercado norteamericano — es un mercado distinto con dinámicas propias. Aquí la IA se adopta bajo condiciones que en EE.UU. no existen: informalidad económica alta, bancarización parcial, WhatsApp como canal transaccional dominante y una red de comercio de proximidad (bodegas, pulperías, tiendas de conveniencia, farmacia regional) sin paralelo. Entender esas diferencias es lo que separa una estrategia con retorno de una réplica costosa que no aterriza.",
        },
        {
          type: "kpis",
          items: [
            { value: "USD 232B", label: "E-commerce LATAM proyectado 2028 (vs USD 151B en 2023, +54%)" },
            { value: "USD 28.9B", label: "Ingresos Mercado Libre 2025 (+39% YoY), 174M+ usuarios" },
            { value: "83M", label: "MAU de Mercado Pago (54.5% lo tuvieron como primer método digital)" },
            { value: "1M+", label: "Empresas usando un agente comercial de Meta en WhatsApp/Messenger (junio 2026)" },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Tres dinámicas que definen la adopción de IA en la región",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "WhatsApp como canal primario",
              description:
                "Meta reporta 1M+ empresas ya usando un agente comercial en WhatsApp/Messenger. En Centroamérica WhatsApp es el canal de servicio B2C dominante para prácticamente cualquier retailer con presencia local. Cualquier estrategia de comercio conversacional en CA que no arranque por WhatsApp está mal diseñada.",
              tone: "primary",
            },
            {
              title: "Retail-as-a-Bank y billeteras digitales",
              description:
                "La brecha entre acceso financiero y crédito bajo abre una oportunidad única. En CA-6 la bancarización varía brutalmente: Costa Rica 71%, Panamá 64%, Honduras 42%, Guatemala 38%, Nicaragua 23% (WB Findex 2024). Las billeteras nacionales (SINPE Móvil en CR, Yappy en PA, Tigo Money en toda la región, Chivo Wallet en SV) llenan el hueco. El retailer con red física es la financiera más cercana al consumidor sin cuenta bancaria.",
              tone: "success",
            },
            {
              title: "Retail media subpenetrado",
              description:
                "Penetración regional 'mid-teens' vs 22% global. Mercado Libre proyecta duplicar retail media a USD 6B para 2029. Mercado Ads y Rappi Ads capturan buena parte del crecimiento — con IA como palanca clave de activación de 1P data. En CA, ningún retailer local ha lanzado una red publicitaria de escala pública todavía.",
              tone: "violet",
            },
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "El diferencial regional real",
          text: "En LATAM, y particularmente en Centroamérica, un agente de IA que no habla WhatsApp, no maneja crédito informal y no entiende el modelo de tiendas de proximidad tiene un techo de valor muy bajo. Los ganadores serán quienes integren IA sobre esas tres realidades — no quienes copien la arquitectura de un retailer norteamericano.",
        },
      ],
    },
    {
      id: "centroamerica",
      eyebrow: "Parte 3 · Centroamérica",
      title: "Centroamérica CA-6: el mercado retail y su ventana de adopción de IA",
      blocks: [
        {
          type: "paragraph",
          text: "Centroamérica no es un mercado — son seis mercados que comparten historia, cadenas regionales y una integración comercial creciente vía SIECA, pero que operan con reglas macro y digitales muy distintas. El PIB combinado de CA-6 alcanzó USD 388 mil millones en 2024 (Banco Mundial) con un crecimiento promedio simple de 3,4%. Costa Rica lidera con 4,08% de crecimiento anual; Panamá se desplomó de 7,17% a 2,75% en un año por el cierre de la mina Cobre Panamá. Y la brecha digital dentro de CA-6 es de 29 puntos: 87% de adultos usan Internet en Costa Rica, 59% en Honduras (WB, 2024). Ese contraste explica por qué una sola estrategia regional 'unificada' no funciona — y por qué la IA es justamente la palanca que permite servir seis mercados con un solo cerebro sin duplicar operación.",
        },
        {
          type: "kpis",
          items: [
            { value: "USD 388B", label: "PIB nominal CA-6 combinado 2024 (Banco Mundial)" },
            { value: "952", label: "Tiendas Walmart en CA-5 al 30-abr-2026 (Walmart Corp)" },
            { value: "+19pp", label: "Salto de bancarización de Panamá 2021 → 2024 (Global Findex)" },
            { value: "23%", label: "Adultos bancarizados en Nicaragua — el más bajo de CA-6 (Findex 2024)" },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Macro CA-6 · país por país (fuente: Banco Mundial 2024)",
        },
        {
          type: "table",
          headers: ["País", "PIB nominal 2024", "Crecimiento 2024", "Bancarización (15+)", "Internet"],
          rows: [
            ["Costa Rica", "USD 96,7B", "+4,08%", "71,4%", "87,2%"],
            ["Panamá", "USD 86,5B", "+2,75%", "64,1% (era 45% en 2021)", "72,8%"],
            ["Guatemala", "USD 113,2B", "+3,72%", "38,3%", "60,2%"],
            ["Honduras", "USD 37,0B", "+3,63%", "42,4%", "58,6%"],
            ["El Salvador", "USD 34,9B", "+2,59%", "43,4%", "66,5%"],
            ["Nicaragua", "USD 19,7B", "+3,58%", "23,5%", "61,4%"],
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Segmentación del retail centroamericano por vertical y madurez digital",
        },
        {
          type: "table",
          headers: ["Segmento", "Actores clave", "Escala CA-6", "Madurez digital / IA"],
          rows: [
            [
              "Autoservicio y grocery formal",
              "Walmart Centroamérica (Walmart Supercenter, Paiz, Despensa Familiar, Maxi Despensa, Pali, Maxi Pali, Mas x Menos, La Unión), PriceSmart, Súper Selectos (SV), Grupo La Colonia (HN), Automercado (CR), Riba Smith y Super 99 (PA).",
              "Walmart Centroamérica opera 952 tiendas en CA-5 con HQ en San José (Walmart Corp, abr-2026). PriceSmart consolidado a 57 clubes en 12 países con LTM revenue USD 5,7B.",
              "Walmart es la referencia operativa. PriceSmart consolida datos por país pero no publica caso público de IA en CA. Cadenas locales con adopción heterogénea — algunas todavía sin comercio digital consolidado.",
            ],
            [
              "Club de precios y wholesale",
              "PriceSmart en los 6 países (Guatemala, El Salvador, Honduras, Nicaragua, Costa Rica, Panamá), Makro (PA).",
              "PriceSmart Costa Rica y Panamá son los mercados más maduros del club. 2,14M cuentas de membresía globales (mayo-2026).",
              "PriceSmart tiene stack digital publicado (app propia, marketplace) pero sin caso público de IA agentica. Oportunidad estructural.",
            ],
            [
              "Departamentales y electrónica",
              "Grupo Unicomer (La Curacao, Tropigas), Grupo Q, Distribuidora Rapidísimo, tiendas de línea blanca regionales.",
              "Unicomer tiene presencia en más de 20 países y las 6 economías de CA-6 con esquemas de crédito propio muy fuertes.",
              "Modelo retail-fintech maduro (crédito propio, cobranza en tienda). Perfecto candidato para agente conversacional con scoring alternativo.",
            ],
            [
              "Convenience y proximidad",
              "Pulperías/tiendas de barrio, Fresh Market (CR), Aliss (SV), OXXO en Costa Rica (Q-Retail), 7-Eleven en Guatemala.",
              "El comercio informal y de proximidad representa una porción muy alta del consumo masivo en toda la región, particularmente en Guatemala, Honduras y Nicaragua.",
              "Sub-utilizados para retail media y datos. Sin caso público de IA en el segmento.",
            ],
            [
              "Farmacia",
              "Farmacias Sucre (CR), Farmacia Fischel (CR), Farmacias Kielsa (HN), Farmacias San Nicolás (SV), Farmacias del Ahorro (CA), Farmacias Metro (PA), Farmacias Arrocha (PA).",
              "Farmacia regional consolidada por adquisiciones cross-border. Volumen de recetas y adherencia sin activar con IA.",
              "Segmento con mayor upside de IA en LATAM: triage clínico + adherencia + consulta remota. Poca adopción pública hasta 2026.",
            ],
            [
              "Home, ferretería y mejoramiento",
              "EPA (CR/PA), Do it Center (PA), Sears Centroamérica, Ferretería EPA, MegaCentro.",
              "Concentración regional creciente. Modelo de retail-fintech con crédito propio.",
              "Segmento con oportunidad clara de asistente conversacional para proyectos DIY (Home Depot Magic Apron como benchmark).",
            ],
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Necesidades puntuales del retail centroamericano frente a la IA",
        },
        {
          type: "list",
          items: [
            "Servir seis mercados con un solo cerebro — no seis pilotos aislados. La regionalidad CA es el argumento arquitectónico central: un stack multi-país donde catálogos, promociones y agentes se configuran por país sin rehacer la fundación.",
            "Servicio conversacional en WhatsApp — Centroamérica es un mercado móvil-primero. WhatsApp es el canal dominante para servicio B2C — no la app propia del retailer.",
            "Crédito embebido con scoring alternativo — la bancarización varía brutalmente por país (71% CR, 64% PA, 42% HN, 38% GT, 43% SV, 23% NI). Las billeteras nacionales (SINPE Móvil, Yappy, Tigo Money, Chivo Wallet) son la vía práctica. El retailer con red física es la financiera más cercana al no-bancarizado.",
            "Personalización sobre tenderos y comercio informal — porción muy alta del consumo que hoy no se activa con datos primarios. Oportunidad estructural para retailers con visibilidad multi-canal.",
            "Última milla en geografías fragmentadas — CA-6 tiene ciudades secundarias con altísima densidad urbana pero cobertura de courier heterogénea. Optimización logística con IA es palanca directa de conversión.",
            "Cumplimiento datos personales — cada país tiene su marco: Costa Rica Ley 8968, Panamá Ley 81/2019, El Salvador Ley de Protección de Datos 2024, Nicaragua Ley 787, Honduras Ley de Transparencia, Guatemala en discusión legislativa. La IA sin trust layer y sin gobierno de datos es un riesgo legal y reputacional real — con seis marcos regulatorios distintos.",
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Oportunidades claras según el contexto local",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Oportunidad 1",
              title: "Comercio conversacional WhatsApp-first",
              description:
                "El retailer centroamericano promedio puede construir un agente de compra-servicio-crédito en WhatsApp más rápido que un e-commerce con app propia — y con mejor tasa de adopción. Es la oportunidad más grande y menos aprovechada de la región.",
              tone: "primary",
            },
            {
              eyebrow: "Oportunidad 2",
              title: "Servicio autónomo en contact center",
              description:
                "Los benchmarks internacionales (Pandora 60% deflection, SharkNinja 20K chats/semana) muestran que se puede automatizar 50–70% del contact center en 6–12 meses con retorno directo en costo por interacción. En CA el ROI es aún más competitivo por la relación costo/hora vs volumen.",
              tone: "success",
            },
            {
              eyebrow: "Oportunidad 3",
              title: "Stack regional multi-país",
              description:
                "Un retailer con presencia en 3+ países de CA (Unicomer, PriceSmart, Walmart CA, Grupo Q, farmacias regionales) tiene el caso más fuerte para consolidar sobre un stack único de comercio + servicio + datos. La IA amplifica la ventaja del retailer regional sobre el nacional.",
              tone: "violet",
            },
            {
              eyebrow: "Oportunidad 4",
              title: "Retail media network CA-6",
              description:
                "Ningún retailer local ha lanzado una red publicitaria pública de escala en CA. La primera empresa con audiencias primarias monetizables (Walmart CA, PriceSmart, Unicomer, cadenas regionales) que active retail media captura margen que hoy se fuga a Meta y Google. IA + Data 360 + Advertising Sales Management es el trío que lo habilita.",
              tone: "neutral",
            },
          ],
        },
        {
          type: "callout",
          tone: "critical",
          title: "La ventana se abre y se cierra rápido",
          text: "Las multinacionales que operan en CA (Walmart Centroamérica, PriceSmart, Meta, MercadoLibre en su expansión regional) llevan datos unificados y equipos internos ejecutando desde 2024. El retailer regional o nacional tiene 12–24 meses para reaccionar antes de que la brecha se vuelva estructural. Los que esperen 'a que madure el mercado' descubrirán que el mercado ya maduró — sin ellos.",
        },
      ],
    },
    {
      id: "salesforce-general",
      eyebrow: "Parte 4 · Postura Salesforce",
      title: "Cómo Salesforce acompaña al retail centroamericano en esta transición",
      blocks: [
        {
          type: "paragraph",
          text: "Antes de entrar al detalle producto por producto, conviene fijar la postura. La ventaja de Salesforce para retail no es un modelo de IA propietario ni un algoritmo particular — es la arquitectura vertical que integra los cuatro elementos que hoy separan una implementación con retorno de un piloto costoso: (1) una capa de confianza nativa que resuelve gobierno, PII y auditabilidad de fábrica; (2) un data layer con zero-copy que ancla los agentes en la verdad operativa del retailer sin obligar a mover el data lake; (3) una plataforma de agentes retail-tuned con motor de razonamiento y agent script para composición híbrida; y (4) comercio + servicio + marketing + operaciones de tienda sobre un solo modelo de metadatos.",
        },
        {
          type: "statement",
          text: "En una industria donde el 40% de los proyectos agentic AI se cancelará antes de 2027 (Gartner), lo que importa no es qué modelo se usa — es qué tan rápido pasa un caso de uso de piloto a producción con métricas duras. Salesforce compite en esa dimensión con evidencia pública: Pandora 60% de casos deflectados y +10 NPS; SharkNinja 14 países en vivo con +6% conversión; Williams-Sonoma implementación en 7.5 meses y 21M nuevos suscriptores.",
        },
        {
          type: "image",
          src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/05/AFDC-Overview-Story-TransformAnyTeam-Complete-Enterprise-Agentic-Platform.webp",
          alt: "Plataforma agentic empresarial completa de Salesforce: Agentforce sobre Data 360 y Customer 360.",
          caption:
            "La promesa nativa de Salesforce para retail: una sola plataforma donde agentes, datos, comercio, servicio y marketing comparten contexto, seguridad y observabilidad. Esa unidad es la que reduce el time-to-value de meses a semanas — y hace posible operar seis países desde un solo stack.",
          source: {
            label: "Salesforce · Agentforce platform overview",
            url: "https://www.salesforce.com/agentforce/",
          },
          maxWidth: "wide",
        },
        {
          type: "callout",
          tone: "success",
          title: "Reconocimientos que importan",
          text: "Salesforce es Leader en Gartner MQ Digital Commerce por 10 años consecutivos, Leader en Gartner MQ Multichannel Marketing Hubs por 8 años, Leader en Gartner CDP por 3 años, IDC MarketScape Leader B2C/B2B/Mobile POS Fashion Retail, IHL Tier 1 para Order Management y Forrester TEI de 289% ROI con 6 meses de payback en B2B Commerce. Es la única plataforma que puede reclamar liderazgo simultáneo en las cuatro grillas que un retailer evalúa para consolidar stack.",
        },
      ],
    },
    {
      id: "recomendaciones",
      eyebrow: "Parte 5 · Recomendaciones consultivas",
      title: "Diez movimientos para un retailer centroamericano en los próximos 12–24 meses",
      blocks: [
        {
          type: "paragraph",
          text: "Estas recomendaciones no son una lista de compras — son un marco de decisión. Si su plan actual rompe tres o más, vale la pena pausarlo y revisarlo antes de aprobar la siguiente ronda de inversión, sea cual sea la plataforma o el proveedor que la presente.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "01",
              title: "Empiece por servicio, no por comercio",
              description:
                "El servicio autónomo tiene el ROI más rápido y menor superficie de riesgo. Pandora y SharkNinja lo probaron. Un caso piloto de 6 meses con Agentforce Service sobre WhatsApp o web chat entrega números duros al comité en el primer trimestre — y funciona en el país de menor complejidad regulatoria de su portafolio.",
              tone: "primary",
            },
            {
              eyebrow: "02",
              title: "Diseñe WhatsApp-first, no app-first",
              description:
                "En Centroamérica WhatsApp es el canal dominante para servicio B2C. Salesforce lo trata como canal de primera clase en Agentforce; la mayoría de plataformas competidoras lo tratan como integración de terceros.",
              tone: "success",
            },
            {
              eyebrow: "03",
              title: "Piense multi-país desde el día uno",
              description:
                "Un retailer con presencia en 3+ países CA no puede darse el lujo de seis pilotos aislados. Data 360 y Commerce Cloud permiten configuración por país (moneda, catálogo, promociones, idioma técnico, marco legal) sobre una sola fundación. Esa es la ventaja arquitectónica más grande del retailer regional.",
              tone: "primary",
            },
            {
              eyebrow: "04",
              title: "Aplique Trust Layer desde el primer piloto",
              description:
                "PII, marcos regulatorios distintos por país (CR Ley 8968, PA Ley 81/2019, SV LPDP 2024, NI Ley 787), datos de programas de lealtad — no son 'add-ons de compliance'. Un incidente de datos borra el ROI de 3 años de IA. Trust Layer nativo, no bolt-on.",
              tone: "warn",
            },
            {
              eyebrow: "05",
              title: "Active loyalty existente antes de rediseñar el programa",
              description:
                "Los programas de puntos de PriceSmart, Walmart, Grupo Unicomer, farmacias regionales ya tienen datos abundantes. Falta la IA que los active — next-best-offer, disengagement risk, tier upgrades disparados. No hace falta rediseñar el programa: hace falta cablearle un cerebro.",
              tone: "violet",
            },
            {
              eyebrow: "06",
              title: "Piense el POS como plataforma, no como caja registradora",
              description:
                "Modern POS + clienteling + endless aisle + BOPIS es la ventaja competitiva estructural que un retailer con red física tiene sobre marketplaces puros. Centroamérica, con densidad urbana concentrada y ciudades secundarias fuertes, hace esta oportunidad más grande, no más pequeña.",
              tone: "neutral",
            },
            {
              eyebrow: "07",
              title: "Construya retail media sobre su 1P data",
              description:
                "Ningún retailer local ha lanzado una red publicitaria de escala pública en CA. Para Walmart Centroamérica, PriceSmart, Unicomer, cadenas locales y farmacias es la oportunidad de captar margen que hoy se fuga a Meta y Google. IA + Data 360 + Advertising Sales Management es el trío que lo habilita.",
              tone: "success",
            },
            {
              eyebrow: "08",
              title: "Elija el modelo, no lo case",
              description:
                "Bring Your Own Model (OpenAI, Anthropic, Google) e interoperabilidad MCP evitan lock-in. Cualquier plataforma que le obligue a un único proveedor de LLM va a envejecer mal — la industria de modelos se está moviendo demasiado rápido.",
              tone: "primary",
            },
            {
              eyebrow: "09",
              title: "Métrica de negocio en cada caso, o cancele",
              description:
                "Gartner: >40% de proyectos agentic se cancelarán antes de 2027. La mejor prevención es la métrica de negocio desde el día uno: costo por interacción, conversión, forecast accuracy, tiempo a resolución. Sin métrica, no hay caso.",
              tone: "warn",
            },
            {
              eyebrow: "10",
              title: "No espere a 2027 para empezar",
              description:
                "Walmart Centroamérica, PriceSmart y las multinacionales que operan en la región ya están capitalizando su ventaja de escala global. La ventana para el retailer regional o nacional es 12–24 meses. Después, cerrar la brecha se vuelve un problema de M&A, no de tecnología.",
              tone: "warn",
            },
          ],
        },
      ],
    },
    {
      id: "modelo-madurez",
      eyebrow: "Parte 6 · Modelo de madurez",
      title: "Ruta de tres niveles para el retailer centroamericano",
      blocks: [
        {
          type: "paragraph",
          text: "Este modelo es operativo, no de marketing. Le ayuda a ubicar en qué nivel está hoy su organización, qué capacidades necesita para subir y cuáles son los riesgos de saltar etapas.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Nivel 1 · Foundational",
              title: "Servicio y comercio digital unificados",
              description:
                "Data 360 en producción con las fuentes core (ecommerce, POS, loyalty, servicio) del país piloto. Agentforce Service en un canal (WhatsApp o web chat). Commerce Cloud con Cimulate y product recommendations. Trust Layer activo. KPIs de línea base establecidos.",
              tone: "primary",
            },
            {
              eyebrow: "Nivel 2 · Composable",
              title: "Multi-país + loyalty + retail media",
              description:
                "Modern POS en tiendas piloto. Agentforce Personal Shopper en producción. Configuración multi-país sobre la misma fundación (2+ países CA activos). Loyalty Management activa disengagement risk y next-best-offer. Retail media network lanzada con 1P data. Agentic Order Routing gestionando excepciones.",
              tone: "success",
            },
            {
              eyebrow: "Nivel 3 · Autonomous",
              title: "Ecosistema agentico gobernado CA-6",
              description:
                "Agentes de merchandising, pricing, forecasting y planning en producción en 3+ países. MCP + AgentExchange abren interoperabilidad con socios (bancos, telcos, marketplaces regionales). Governance transversal con métricas de negocio y evaluación continua. Voice + WhatsApp + web + tienda como un solo canal.",
              tone: "violet",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Salto típico mal hecho",
          text: "Saltar de Nivel 1 directo a Nivel 3 'porque el CEO leyó un informe de McKinsey'. Resultado: agentes desplegados sobre datos fragmentados, control plane sin agentes maduros que gobernar, gasto sin ROI y un equipo abrumado. El Nivel 2 — composabilidad sólida con multi-país, loyalty y retail media activos — es donde la mayoría de los retailers centroamericanos debe vivir 12–24 meses antes de pensar en ecosistema agentico completo.",
        },
      ],
    },
    {
      id: "conclusion",
      eyebrow: "Cierre",
      title: "Conclusión",
      blocks: [
        {
          type: "paragraph",
          text: "La industria retail vive un cambio de era, no una moda tecnológica. Amazon superó a Walmart en EE.UU. gracias a su stack de IA y datos. El 75% de los retailers globales declara que los agentes son esenciales para 2026. En Centroamérica, con una economía combinada de USD 388B, 952 tiendas Walmart operando en CA-5, PriceSmart como referencia regional y un salto de bancarización sin precedentes en Panamá (+19 pp en tres años), la ventana para adoptar IA con retorno claro se acaba de abrir. Las multinacionales ya se movieron; el resto tiene 12–24 meses para reaccionar antes de que la brecha se vuelva estructural.",
        },
        {
          type: "paragraph",
          text: "Salesforce responde con Agentforce 360 for Retail: no un modelo de IA propietario, sino la arquitectura vertical que integra Trust Layer nativo, Data 360 con Zero Copy, agentes retail-tuned y comercio + servicio + marketing + operaciones de tienda sobre un solo modelo de metadatos — con capacidad nativa de configuración multi-país. Los casos con métricas duras públicas — Pandora, SharkNinja, Williams-Sonoma, Fisher & Paykel, Janie and Jack — muestran que el retorno es real cuando el stack está unificado, no cuando la IA se compra por piezas.",
        },
        {
          type: "statement",
          text: "La IA en retail dejó de ser diferenciador y pasó a ser condición de supervivencia. En Centroamérica, con USD 388B de economía combinada, seis mercados con dinámicas propias y una ventana estructural de 12–24 meses, el retailer que quiera seguir compitiendo en cinco años tiene que construir tres cosas ya: fundación de datos unificada, un primer agente en producción con métrica de negocio, y una arquitectura que le permita escalar sin recomprarse a sí mismo cada vez que abre un país. Ese es el marco. Todo lo demás es ejecución.",
        },
      ],
    },
    {
      id: "fuentes",
      eyebrow: "Referencias",
      title: "Fuentes oficiales y de alta confiabilidad",
      blocks: [
        {
          type: "paragraph",
          text: "Este documento está construido sobre reportes de industria, comunicados oficiales, cartas al accionista, páginas oficiales de Salesforce y estadísticas de organismos regionales (Banco Mundial, WB Global Findex, SIECA, bancos centrales de cada país CA-6). Las cifras y capacidades evolucionan rápido — se recomienda revisar la fuente primaria antes de decisiones de inversión.",
        },
        {
          type: "sources",
          items: [
            {
              label: "World Bank · Open Data (PIB, crecimiento, cuentas financieras, Internet)",
              url: "https://data.worldbank.org/",
            },
            {
              label: "World Bank · Global Findex Database 2025 (base 2024)",
              url: "https://www.worldbank.org/en/publication/globalfindex",
            },
            {
              label: "Walmart Corporate · Central America markets",
              url: "https://corporate.walmart.com/about/international/markets/central-america",
            },
            {
              label: "PriceSmart · Investor Relations",
              url: "https://investors.pricesmart.com/",
            },
            {
              label: "SIECA · Secretaría de Integración Económica Centroamericana",
              url: "https://www.sieca.int/",
            },
            {
              label: "Banco Central de Costa Rica · Sistemas de Pagos (SINPE Móvil)",
              url: "https://www.bccr.fi.cr/sistema-de-pagos/estadísticas",
            },
            {
              label: "Salesforce · Sixth Edition Connected Shoppers Report",
              url: "https://www.salesforce.com/resources/research-reports/connected-shoppers-report/",
            },
            {
              label: "Salesforce for Retail (Agentforce 360 for Retail)",
              url: "https://www.salesforce.com/industries/retail/",
            },
            {
              label: "Salesforce · Agentforce platform overview",
              url: "https://www.salesforce.com/agentforce/",
            },
            {
              label: "Salesforce · Einstein Trust Layer",
              url: "https://www.salesforce.com/artificial-intelligence/trusted-ai/",
            },
            {
              label: "Pandora + Salesforce (customer story oficial)",
              url: "https://www.salesforce.com/customer-stories/pandora/",
            },
            {
              label: "SharkNinja + Salesforce (customer story oficial)",
              url: "https://www.salesforce.com/customer-stories/sharkninja/",
            },
            {
              label: "Williams-Sonoma + Salesforce (customer story oficial)",
              url: "https://www.salesforce.com/customer-stories/williams-sonoma/",
            },
            {
              label: "Gartner · Retail Industry Insights",
              url: "https://www.gartner.com/en/industries/retail",
            },
            {
              label: "Forrester · Predictions 2026 · Retail",
              url: "https://www.forrester.com/predictions/",
            },
            {
              label: "Andy Jassy · Amazon 2024 & 2025 Letters to Shareholders",
              url: "https://www.aboutamazon.com/news/company-news/amazon-ceo-andy-jassy-2025-letter-to-shareholders",
            },
            {
              label: "CEPAL · Panorama económico y social de Centroamérica",
              url: "https://www.cepal.org/es/subsedes/mexico/publicaciones",
            },
          ],
        },
      ],
    },
  ],
};

const headlessCioMexico: Insight = {
  slug: "salesforce-headless-cio-mexico",
  topic: "Salesforce Headless 360",
  audience: ["executive", "architect"],
  industry: ["Cross-industry"],
  products: ["Agentforce", "Data Cloud", "MuleSoft", "Commerce Cloud", "Platform"],
  region: ["Mexico", "Global"],
  heroEyebrow: "Charla ejecutiva · Headless & Agentic AI",
  title: "El cerebro invisible: por qué la próxima ventaja competitiva no vive en la pantalla",
  subtitle:
    "Salesforce dejó de ser una interfaz para volverse una API con juicio: la capa de datos, gobernanza y razonamiento que alimenta cualquier canal — WhatsApp, apps propias, kioscos, voz, agentes de terceros. Charla dirigida a quien decide arquitectura empresarial en México, con foco en el mandato agentic API-first, casos verificables y objeciones prácticas del CIO.",
  summary:
    "El estándar de la arquitectura empresarial acaba de moverse. Gartner (CIO Agenda 2026, encuesta a 2,500 CIOs con USD 274B de gasto) reporta que 94% de los CIOs esperan cambios mayores a sus planes en los próximos 24 meses y proyecta que 33% de las aplicaciones empresariales incluirán IA agentic para 2028. McKinsey (State of AI 2025) documenta que sólo 6% de organizaciones son AI high performers — el resto experimenta sin escalar. En México, la brecha es la misma: Select reporta que 65% de organizaciones alcanzó adopción sistemática de IA en 2025 pero sólo 44% ve alto impacto, y IDC ya advierte que hasta 20% de organizaciones G1000 enfrentarán multas o despidos de CIOs por mala gobernanza de agentes para 2030. En ese contexto, Salesforce empaquetó su respuesta bajo tres capas API-first hoy vigentes: Agent API (Agentforce headless, GA), Salesforce Hosted MCP Servers (GA abril 2026) y MuleSoft Agent Fabric (Agent Registry + Broker + Governance + Visualizer). Los casos verificables — Heathrow (90% deflection en WhatsApp), Wiley (+40% resolución, 213% ROI), OpenTable (73% deflection en 3 semanas), LY Corporation (80% FAQ resueltos), Grupo Posadas México (+15 pts NPS con Agentforce + WhatsApp) — muestran el patrón: el CRM ya no es una app; es la torre de control detrás de cada 'hola' que recibe la empresa.",
  author: "VP de Solutions · Salesforce",
  authorRole: "Charla dirigida a responsables de arquitectura empresarial · México",
  publishedAt: "2026-07-21",
  updatedAt: "2026-07-21",
  readingMinutes: 22,
  tags: [
    "Salesforce Headless 360",
    "Agentforce API",
    "Agent API",
    "MCP",
    "Data 360",
    "MuleSoft Agent Fabric",
    "México",
    "Gobernanza de IA",
    "Arquitectura empresarial",
  ],
  coverImage: {
    src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/05/AFDC-Overview-Story-TransformAnyTeam-Complete-Enterprise-Agentic-Platform.webp",
    alt: "Plataforma agentic completa: Agentforce, Data 360 y Customer 360 como capa API-first detrás de cualquier canal.",
    source: {
      label: "Salesforce · Agentforce platform overview",
      url: "https://www.salesforce.com/agentforce/",
    },
  },
  externalDeckUrl: "/presentations/salesforce-headless-cio-mexico.html",
  externalDeckLabel: "Presentación ejecutiva",
  presenterDeckRoute: "deck-ted",
  presenterDeckLabel: "Modo presentador",
  sections: [
    {
      id: "tesis",
      eyebrow: "Statement ejecutivo",
      title: "La tesis en una página",
      blocks: [
        {
          type: "statement",
          text: "La próxima década no la van a ganar las empresas que compren más IA. La van a ganar las que compran la arquitectura correcta detrás de sus canales. Salesforce lo llama, en su documentación oficial, 'headless agents' y 'Agent API': la plataforma dejó de ser una pantalla de CRM para volverse la capa de datos gobernados, procesos auditables y razonamiento que alimenta cualquier superficie — WhatsApp, apps propias, kioscos, voz, agentes de terceros. El CIO deja de comprar 'otra UI' y empieza a comprar capacidad reutilizable: el mismo dato, el mismo proceso, la misma política — servidos en el canal donde ya vive el cliente. Los casos ya publicados (Heathrow, Wiley, OpenTable, LY Corporation, Grupo Posadas) muestran que quien construye esa fundación con gobernanza captura la ventana antes de que se cierre. Los que no, van a pagar la factura en 24 meses.",
        },
        {
          type: "paragraph",
          text: "Este documento acompaña la charla ejecutiva homónima. Está escrito para quien decide arquitectura empresarial en México — el responsable de tecnología con acceso al consejo, presión de talento, un core que ya funciona y una carrera que no se resuelve pilotando IA sin métrica. No busca defender una plataforma; busca abrir tres decisiones que hoy no pueden posponerse: cómo tratar al CRM como API y no como pantalla, cómo poner gobernanza antes de agentes y cómo activar el dato que ya está en su casa sin duplicarlo.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Formatos disponibles",
          text: "Este insight tiene dos formatos complementarios. (1) La presentación ejecutiva — impartida por el VP de Solutions, disponible pública en /presentations/salesforce-headless-cio-mexico.html o en modo presentador con guion y timing embebidos. (2) Este documento extenso sirve como material de referencia para el comité — con fuentes primarias, matriz de decisión, hoja de ruta y objeciones anticipadas. La guía del presentador está en /presentations/salesforce-headless-cio-mexico-guia-presentador.html.",
        },
      ],
    },
    {
      id: "contexto-global",
      eyebrow: "Parte 1 · El mandato global",
      title: "Qué cambió en el estándar de arquitectura empresarial",
      blocks: [
        {
          type: "paragraph",
          text: "El terreno del CIO se movió más en los últimos 18 meses que en la década anterior. La conversación pasó de 'nube o no nube' a 'agentes o no agentes' — y la respuesta ya no admite ambigüedad. Los datos que siguen son la lectura consolidada de las fuentes primarias que cualquier consejo mexicano puede verificar: Gartner CIO Agenda 2026, Forrester Predictions 2026, McKinsey State of AI 2025, IDC FutureScape y publicaciones oficiales de Salesforce.",
        },
        {
          type: "kpis",
          items: [
            { value: "94%", label: "de CIOs esperan cambios mayores a sus planes en los próximos 24 meses (Gartner CIO Agenda 2026, n=2,500)" },
            { value: "33%", label: "de aplicaciones empresariales tendrán IA agentic embebida para 2028 (vs <1% en 2024) — Gartner" },
            { value: "88%", label: "de organizaciones reportan uso regular de IA en 2025 (vs 78% año anterior) — McKinsey State of AI 2025" },
            { value: "6%", label: "de organizaciones son 'AI high performers' — el resto experimenta sin escalar (McKinsey)" },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "El nuevo lenguaje de arquitectura",
        },
        {
          type: "quote",
          text: "Systems are no longer organized around screens and forms but around machine-readable interfaces, autonomous workflows, and agent-led decision flows.",
          author: "McKinsey · 'Seizing the Agentic AI Advantage', junio 2025",
        },
        {
          type: "paragraph",
          text: "Esta frase es el eje. El diseño de sistemas dejó de girar alrededor de pantallas y formularios; gira alrededor de interfaces legibles por máquina, procesos autónomos y decisiones tomadas por agentes. Traducido a un CIO: el software que compra hoy debe poder ser invocado sin que un humano abra una interfaz. Si no puede, se convierte en un legado antes de tiempo.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "La otra cara: 40% de proyectos agentic se cancelará",
          text: "Gartner advirtió (junio 2025) que más del 40% de los proyectos de IA agentic serán cancelados antes de fin de 2027, no por la tecnología sino por costos escalantes, ROI no probado y controles de riesgo insuficientes. Anushree Verma (Gartner) fue directa: 'Most agentic AI propositions lack significant value or return on investment'. El error no es adoptar IA; es adoptarla sin marco de decisión — sin fundación de datos, sin gobernanza y sin métrica dura desde el día uno. Este documento propone el marco.",
        },
        {
          type: "heading",
          level: 3,
          text: "Tres señales que un CIO no puede ignorar",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Señal 1 · Forrester Predictions 2026",
              title: "Un tercio de los proyectos de marketplace se abandonará",
              description:
                "Emily Pfeiffer (Forrester, oct 2025): 'One-third of retail marketplace projects will be deserted as answer engines steal traffic'. Los motores conversacionales — no la búsqueda tradicional — se están comiendo el descubrimiento. El sitio web ya no es el punto de entrada.",
              tone: "primary",
            },
            {
              eyebrow: "Señal 2 · IDC FutureScape 2026",
              title: "El pricing por asiento se vuelve obsoleto para 2028",
              description:
                "IDC proyecta que 70% de proveedores deberán rehacer su value proposition. Y para 2030, hasta 20% de organizaciones G1000 enfrentarán multas, demandas o despidos de CIOs por mala gobernanza de agentes.",
              tone: "warn",
            },
            {
              eyebrow: "Señal 3 · Gartner",
              title: "El contexto es el diferenciador crítico",
              description:
                "Tori Paulman (Gartner, nov 2025): 'Context is emerging as one of the most critical differentiators for successful agent deployments'. El modelo ya no es la ventaja — el contexto sí lo es. El dato limpio, unificado y consultable en tiempo real gana la carrera.",
              tone: "success",
            },
          ],
        },
      ],
    },
    {
      id: "mexico",
      eyebrow: "Parte 2 · Aterrizaje México",
      title: "El terreno mexicano: lo que sí, lo que no y lo que se cierra",
      blocks: [
        {
          type: "paragraph",
          text: "México no es un mercado atrasado en tecnología empresarial. Es un mercado con reglas propias — presión de talento, digitalización defensiva, canal conversacional dominante y regulación en reconfiguración. El CIO mexicano tiene menos margen de error que el promedio: si acierta la arquitectura, captura ventaja competitiva regional; si falla, paga con productividad, cumplimiento y reputación.",
        },
        {
          type: "kpis",
          items: [
            { value: "MX$547B", label: "mercado TIC México 2026, +4.1% vs 2025 — Select · Infochannel" },
            { value: "65%", label: "de organizaciones mexicanas alcanzó adopción sistemática de IA en 2025 — IDC · Lenovo CIO Playbook 2026" },
            { value: "44%", label: "de organizaciones reporta alto impacto de IA — el resto experimenta sin escalar — Select · mayo 2026" },
            { value: "67%", label: "de empresas MX reporta dificultades para cubrir vacantes TI — mayor escasez en 10 años (ManpowerGroup)" },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "El canal conversacional en México",
        },
        {
          type: "list",
          items: [
            "104.9 millones de internautas mexicanos con 97.2% de penetración de smartphone (INEGI ENDUTIH 2025).",
            "90.6% usa apps de mensajería como canal principal de interacción (INEGI ENDUTIH 2025, publicado junio 2026).",
            "México está entre los top 5–6 mundiales de WhatsApp con ~77M de usuarios activos.",
            "Más del 75% de empresas mexicanas ya usa business messaging (Meta + BCG).",
            "69% de mexicanos prefiere mensajería como canal principal para negocios (Kantar/Meta).",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "El insight tácito para el CIO",
          text: "El canal donde su cliente ya prefiere hablar con su empresa (WhatsApp, apps propias, IVR) no es donde vive su CRM. La pregunta ya no es 'cómo llevo al cliente a mi CRM' — es 'cómo llevo mi CRM a donde ya vive el cliente'. Esa inversión de flecha define si su arquitectura de próxima generación se piensa headless o queda atada a pantallas.",
        },
        {
          type: "heading",
          level: 3,
          text: "Tres realidades regulatorias y operativas",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Gobernanza de datos",
              title: "El INAI ya no existe",
              description:
                "El INAI concluyó operaciones en marzo 2025. Sus funciones migraron a un órgano bajo la Secretaría Anticorrupción y Buen Gobierno. Las obligaciones de protección de datos personales siguen vigentes bajo la LFPDPPP — el CIO debe estar listo para auditoría del sucesor sin haberlo probado antes.",
              tone: "warn",
            },
            {
              eyebrow: "Talento",
              title: "La escasez es el nuevo cuello de botella",
              description:
                "67% de empresas mexicanas reporta dificultades para cubrir vacantes TI, mayor escasez de talento tecnológico en 10 años (ManpowerGroup, feb 2026). Concentrada en IA, ciberseguridad, cloud y arquitectura de datos. Su equipo actual es su activo escaso, no su pasivo.",
              tone: "primary",
            },
            {
              eyebrow: "Nearshoring maduro",
              title: "IED récord, pero es reinversión",
              description:
                "IED 2025: USD 40.9B (+10.8%) pero 67.7% fue reinversión. Greenfield cayó ~50% (UNCTAD 2026); nuevas inversiones Q1 2026 -26.6%. El framing 2026 es 'digitalización defensiva bajo presión de talento', no 'boom'. La productividad del equipo actual pesa más que ampliar plantilla.",
              tone: "success",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "La brecha real en México",
          text: "20% de organizaciones LATAM tiene gobernanza sólida de IA; 61% sigue desarrollando políticas (IDC LATAM). En un mercado donde el sucesor del INAI recién arma sus procesos y donde los incidentes de datos del último ciclo instalaron un estándar de exigencia más alto, empezar con agentes sin gobernanza es una decisión que se paga en corte, no en tecnología.",
        },
      ],
    },
    {
      id: "que-es-headless",
      eyebrow: "Parte 3 · Nomenclatura oficial",
      title: "Qué es exactamente 'Salesforce Headless 360' (y por qué el nombre importa)",
      blocks: [
        {
          type: "paragraph",
          text: "Antes de discutir estrategia conviene fijar el vocabulario oficial. Un CIO que compra 'algo headless' sin saber a qué se refiere Salesforce internamente se expone a ambigüedad contractual y a pilotos mal alcanzados. Aquí desglosamos, con fuentes primarias, qué existe hoy y con qué nombre.",
        },
        {
          type: "table",
          headers: ["Componente", "Nombre oficial en documentación", "Estado", "Función"],
          rows: [
            [
              "Agent API",
              "Chat with Agents Using Agent API — 'headless agents to automate functionality without UI constraints'",
              "GA",
              "Endpoint REST que permite iniciar sesión, enviar mensajes (sync o streaming SSE) y cerrar sesión de un agente Agentforce desde cualquier canal externo — web, mobile, Slack, voz, agente de terceros.",
            ],
            [
              "Headless 360 development",
              "Página oficial en developer.salesforce.com/docs/ai/agentforce/guide/headless.html",
              "GA",
              "Patrón de referencia para construir, desplegar y operar agentes Agentforce sin la UI de Agentforce Builder ni Setup — puramente por API/CLI.",
            ],
            [
              "Salesforce Hosted MCP Servers",
              "GA anunciado 29-abr-2026 — 'Salesforce-managed endpoint that exposes your org's logic and assets'",
              "GA",
              "Servidores MCP gestionados por Salesforce que exponen datos, flows, Apex, queries. Autenticación OAuth con PKCE, scope dedicado 'mcp_api'. Cada transacción corre como el usuario autenticado, sin cuentas de servicio anónimas.",
            ],
            [
              "Salesforce DX MCP Server",
              "Repositorio @salesforce/mcp (Developer Preview, jun 2025)",
              "Developer Preview",
              "Servidor MCP local para el ciclo de desarrollo — stdio, para asistentes de código.",
            ],
            [
              "Agentforce MCP Client",
              "Cliente MCP nativo dentro de Agentforce (Pilot desde jul 2025)",
              "Pilot",
              "Permite que un agente Salesforce llame servidores MCP externos sin custom code — habilita interoperabilidad con ecosistemas externos.",
            ],
            [
              "MuleSoft Agent Fabric",
              "Anunciado 25-sep-2025 · Ampliado 29-jun-2026 (Connect AI NYC)",
              "GA (Governance) · Componentes en distintas etapas",
              "Cuatro capas: Agent Registry (catálogo), Agent Broker (enrutamiento), Agent Governance (políticas), Agent Visualizer (observabilidad). Agent Script GA jul-2026. A2A Bridge Agentforce + Microsoft Copilot Studio.",
            ],
            [
              "Data 360 con Zero Copy",
              "Anteriormente 'Data Cloud'. Zero Copy Partner Network GA desde abril 2024",
              "GA",
              "Perfil unificado del cliente. Zero Copy: el dato puede quedarse en Snowflake / Databricks / BigQuery / AWS / Azure / IBM y Salesforce lo consulta sin duplicarlo.",
            ],
            [
              "Composable Storefront",
              "PWA Kit + Managed Runtime + SCAPI",
              "GA",
              "Frontend de commerce desacoplado del backend Commerce Cloud. 99.99% uptime histórico.",
            ],
            [
              "Experience Cloud Headless",
              "LWR (Lightning Web Runtime)",
              "GA",
              "Experiencia digital construida con LWC, desacoplada del render tradicional de Experience Cloud.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "Cómo se articulan estas piezas",
          text: "Agent API es la puerta hacia el razonamiento de Agentforce desde cualquier canal. MCP Server hosted es la puerta hacia los datos, flows y acciones de la organización — para que cualquier agente (Salesforce o de terceros) los consuma con auth de usuario y política aplicada. MuleSoft Agent Fabric es la capa de gobierno cuando el ecosistema tiene múltiples agentes. Data 360 con Zero Copy resuelve la duda de residencia del dato. Y Composable Storefront y Experience Cloud headless resuelven las superficies digitales de commerce y comunidad.",
        },
      ],
    },
    {
      id: "casos",
      eyebrow: "Parte 4 · Evidencia pública verificable",
      title: "Casos donde Salesforce ya opera como cerebro invisible",
      blocks: [
        {
          type: "paragraph",
          text: "Cinco casos en producción con métricas publicadas por las propias compañías o por Salesforce en documentos con fuente rastreable. Ninguno es piloto; todos superaron el umbral que Gartner señala como el fracaso más común: llegar a producción con ROI defendible y gobernanza aplicada. El foco no es el logo — es el patrón de arquitectura que comparten.",
        },
        {
          type: "table",
          headers: ["Empresa", "Configuración headless / API-first", "Métrica pública verificable"],
          rows: [
            [
              "Heathrow Airport (83M+ pasajeros/año)",
              "Agentforce + Service + Marketing/Commerce + Data 360. Canal: WhatsApp como canal principal — 'Hallie' concierge digital.",
              "90% de chats resueltos sin transferencia · +40% eficiencia de contacto digital · +30% ingreso digital en 4 años · 800 artículos KB · 'It's effectively a digital concierge that holds your hand through your end-to-end airport experience' — Peter Burns.",
            ],
            [
              "Wiley (editorial académica)",
              "Agentforce Service Agent — canal self-service web.",
              "+40% en resolución de casos vs bot anterior · 213% ROI · USD 230,000 ahorro anual · Onboarding de agentes estacionales 50% más rápido. Caso canónico Dreamforce 2024.",
            ],
            [
              "OpenTable (reservas restaurantes)",
              "Agentforce + Data 360 + Service + Voice.",
              "73% resolución de casos en 3 semanas post-lanzamiento · +40% vs bot previo · ~11,000 conversaciones/semana · POC a producción en <3 semanas.",
            ],
            [
              "LY Corporation (Yahoo! JAPAN)",
              "Agentforce + MuleSoft. Canal: portal Yahoo! JAPAN — UI no-Salesforce, arquitectura headless pura.",
              "80% de FAQ resueltos por Agentforce · 25,000 FAQ/mes · 48K emails/mes. El caso más limpio de 'cerebro invisible' — el usuario nunca ve Salesforce.",
            ],
            [
              "Pandora Jewelry (~2,600 tiendas, 100+ países)",
              "Agentforce + Data 360 + Commerce/Service + MuleSoft. Chat en pandora.net bajo marca Pandora — Salesforce invisible.",
              "~40K–45K conversaciones/mes · 60% deflection autónomo · +10 puntos NPS · 22% de ventas por Commerce Cloud.",
            ],
            [
              "Grupo Posadas (200+ hoteles · México)",
              "Agentforce + Data Cloud + Service + Marketing Cloud CDP. Canal: WhatsApp + SMS como concierge digital, check-in digital.",
              "+15 puntos NPS acumulados · +10 puntos sobre benchmark · 17,000 colaboradores con contexto en tiempo real · 'Al integrar toda esta información a través de Agentforce, logramos construir una visión integral de cada huésped' — Leslie Gómez.",
            ],
            [
              "1-800Accountant",
              "Agentforce self-service 24/7 en sitio.",
              "50% de consultas resueltas autónomamente en primera temporada de impuestos · 1,000+ interacciones en primeras 24h · objetivo 70%.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "success",
          title: "El patrón común de los seis casos",
          text: "El cliente final nunca ve Salesforce. Ve un portal de aeropuerto, un chat de joyería, WhatsApp del hotel, un formulario de reserva, el sitio de Yahoo! JAPAN. Detrás — invisible — hay Agent API + Data 360 + MuleSoft + Trust Layer trabajando. Ése es el punto arquitectónico. Salesforce no compite por la pantalla del cliente; compite por el cerebro que responde detrás de ella.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Honestidad consultiva",
          text: "Las métricas anteriores son publicadas por Salesforce y por las compañías involucradas. HFS Research (Fersht/Filippone, diciembre 2024) señala públicamente que estas métricas son vendor-reported y que existen brechas verticales (salud, banca, farma) donde Agentforce aún tiene menos madurez que competidores como Microsoft. Reconocerlo es parte de la conversación honesta con un CIO: la evidencia es real, pero el rigor de auditoría de tercero está evolucionando. La decisión no se toma sobre logos — se toma sobre patrón arquitectónico defendible.",
        },
      ],
    },
    {
      id: "tres-takeaways",
      eyebrow: "Parte 5 · Los tres mensajes",
      title: "Tres decisiones que un CIO no puede posponer",
      blocks: [
        {
          type: "paragraph",
          text: "Si de todo lo anterior debe quedar un marco de decisión, son estas tres frases. Están diseñadas para durar más allá de una charla — para que el CIO las repita en su comité, las lleve al consejo y las use como filtro cuando reciba la próxima propuesta de proveedor.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "01 · Estratégico",
              title: "El CRM ya no es una app. Es una API con juicio.",
              description:
                "El valor deja la pantalla y se muda al modelo de datos gobernado, la lógica auditable y el contexto entregado por API a cualquier canal. Métrica sugerida: cost-per-channel-added — bajar el costo marginal de habilitar un canal nuevo de meses/millones a semanas/decenas de miles.",
              tone: "primary",
            },
            {
              eyebrow: "02 · Riesgo",
              title: "Un agente sin gobernanza no es innovación — es pasivo contingente.",
              description:
                "Cada agente debe poder mostrar a auditoría quién lo autorizó, qué datos tocó y qué acción ejecutó. Trust Layer + Command Center + Data 360 son el equivalente de SOX para agentes. Métrica sugerida: % de acciones críticas ejecutadas con log auditable end-to-end.",
              tone: "warn",
            },
            {
              eyebrow: "03 · Fundación",
              title: "La ventaja no es tener el dato. Es tener el dato listo para razonar.",
              description:
                "El dato ya vive en SAP, Oracle, mainframe, WMS. Lo que falta es una capa que lo sirva con latencia sub-segundo y derechos aplicados por registro. Data 360 con Zero Copy resuelve esa duda sin duplicar el dato ni mover soberanía. Métrica sugerida: time-to-context <2s.",
              tone: "success",
            },
          ],
        },
      ],
    },
    {
      id: "objeciones",
      eyebrow: "Parte 6 · Objeciones",
      title: "Cinco objeciones que su equipo va a levantar el lunes",
      blocks: [
        {
          type: "paragraph",
          text: "El comité ejecutivo va a hacer estas cinco preguntas dentro de las 72 horas de la charla. Este es el guion de respuesta para el CIO — no defensivo, no vendedor, consultivo.",
        },
        {
          type: "table",
          headers: ["Objeción probable", "Respuesta consultiva", "Cómo no responder"],
          rows: [
            [
              "'Ya invertimos millones en SAP/Oracle. ¿Lo tiramos?'",
              "Al contrario. El core es la fuente de verdad transaccional. Salesforce Headless 360 no lo reemplaza — lo expone. Zero Copy en Data 360, MuleSoft en transacciones, agentes que consumen esas APIs. El ROI del core acaba de subir, no de bajar.",
              "'Con nosotros ya no necesita SAP.' Falso, condescendiente y arriesgado. Nadie migra un core por una demo.",
            ],
            [
              "'¿Cómo confío que un agente no rompa mi core?'",
              "Los agentes no ejecutan acciones libremente. Trabajan contra acciones declarativas — flows, Apex, APIs — con parámetros validados, permisos por perfil, logs por ejecución. El agente decide cuándo invocar; usted controla qué puede invocar. Es least-privilege aplicado a razonamiento.",
              "'El modelo es muy bueno, no se equivoca.' El CIO mexicano ya vio esa película. Perderá credibilidad al instante.",
            ],
            [
              "'¿Data residency? ¿Soberanía?'",
              "Tres capas. Hyperforce permite elegir región. Zero Copy en Data 360: el dato puede quedarse en su lakehouse (Snowflake, BigQuery, Databricks, AWS) y Salesforce lo consulta sin replicar. Einstein Trust Layer: los prompts a LLMs no persisten datos del cliente.",
              "'Todo está en la nube, no se preocupe.' El CIO no está preocupado — está haciendo su trabajo. Merece una respuesta técnica.",
            ],
            [
              "'¿Mi equipo actual se vuelve obsoleto?'",
              "Su equipo Salesforce ya sabe construir esto. Un flow es un flow, invocado por humano o agente. Los admins dejan de escribir pantallas y empiezan a diseñar tools y guardrails. Upskill de 6–8 semanas, no layoff. En un mercado con 67% de empresas MX sin poder cubrir vacantes TI, su equipo actual es su activo escaso.",
              "'El agente reemplaza al 40% del equipo.' Titular incendiario, RH descontenta, tres años de mala prensa interna.",
            ],
            [
              "'¿ROI defendible en 12 meses?'",
              "Sí, con un principio: no empiece por el caso más sexy — empiece por el más medible. Servicio L1 en un canal digital de alto volumen (deflection rate, AHT, CSAT). Regla 90-180-90: piloto acotado 90 días, despliegue 180, medición dura 90 más. Anclas: Wiley +40%, Heathrow 90% deflection, OpenTable 73% en 3 semanas, 1-800Accountant 50%.",
              "'El ROI se ve en 3 años cuando toda la empresa esté agentizada.' Ningún CFO firma eso — mucho menos con contexto macro incierto.",
            ],
          ],
        },
      ],
    },
    {
      id: "roadmap",
      eyebrow: "Parte 7 · Hoja de ruta",
      title: "Un plan realista para 12 meses",
      blocks: [
        {
          type: "paragraph",
          text: "Este es un plan tipo. No es una propuesta comercial — es un marco para que su equipo lo adapte. Está diseñado para que el CIO pueda defender cada trimestre ante el consejo con evidencia dura antes de escalar al siguiente.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Q1–Q2 · Fundación",
              title: "Elegir el caso más medible, no el más sexy",
              description:
                "Un solo canal, un solo dominio, un solo KPI. Servicio L1 sobre canal digital de alto volumen. Data 360 con Zero Copy sobre una fuente ancla (perfil + historial de interacción). Trust Layer y auditoría desde el día cero. Métrica dura semanal.",
              tone: "primary",
            },
            {
              eyebrow: "Q2–Q3 · Escala controlada",
              title: "Segundo canal, mismo cerebro",
              description:
                "Habilitar WhatsApp o app propia sobre el mismo agente por Agent API. Cero rewrites — la lógica está en el agente, no en el canal. Publicar internamente el 'cost-per-channel-added' — la métrica que convence al consejo de que la arquitectura es correcta.",
              tone: "success",
            },
            {
              eyebrow: "Q3–Q4 · Interoperabilidad",
              title: "MCP y Agent Fabric si el ecosistema lo pide",
              description:
                "Si la organización tiene múltiples agentes (Salesforce + terceros), introducir MCP Servers y MuleSoft Agent Fabric para governance, registry y observabilidad. Si sólo tiene Salesforce, esperar. No es un patrón que se compre 'por si acaso'.",
              tone: "violet",
            },
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "El KPI que hace que el consejo firme",
          text: "El CIO que llega al consejo con una gráfica de 'cost-per-channel-added' cayendo trimestre a trimestre, con auditoría verde y con satisfacción de cliente subiendo, no está vendiendo un proyecto de IA. Está mostrando que su arquitectura escala. Ése es el mensaje que separa a un CIO que sobrevive a la próxima ronda de cambios en el consejo del que no.",
        },
      ],
    },
    {
      id: "conclusion",
      eyebrow: "Cierre",
      title: "Conclusión",
      blocks: [
        {
          type: "paragraph",
          text: "La foto grande cabe en una idea. La próxima década no la van a ganar las empresas que compren más IA — la van a ganar las que compren la arquitectura correcta debajo de sus canales. Y la arquitectura correcta hoy es headless: datos gobernados, procesos auditables y razonamiento accesible por API, servidos donde ya vive el cliente. Salesforce lleva 18 meses moviendo su plataforma hacia ese eje, con la documentación, los productos y los casos para respaldarlo. La ventana para actuar existe hoy; en 24 meses la brecha entre quienes construyeron y quienes esperaron será estructural.",
        },
        {
          type: "statement",
          text: "El CRM ya no es una app: es una API con juicio. Un agente sin gobernanza no es innovación: es pasivo contingente. La ventaja no es tener el dato: es tener el dato listo para razonar. Tres frases. Un marco. Una ventana.",
        },
      ],
    },
    {
      id: "fuentes",
      eyebrow: "Referencias",
      title: "Fuentes primarias verificables",
      blocks: [
        {
          type: "paragraph",
          text: "Todas las cifras y afirmaciones anteriores están respaldadas en fuentes primarias. Este bloque es la biblioteca de referencia para que su equipo o su comité puedan validar cada dato antes de repetirlo.",
        },
        {
          type: "sources",
          items: [
            { label: "Salesforce · Agent API (headless agents) documentation", url: "https://developer.salesforce.com/docs/einstein/genai/guide/agent-api.html" },
            { label: "Salesforce · Headless 360 · Agentforce", url: "https://developer.salesforce.com/docs/ai/agentforce/guide/headless.html" },
            { label: "Salesforce · Hosted MCP Servers GA (abril 2026)", url: "https://developer.salesforce.com/blogs/2026/04/salesforce-hosted-mcp-servers-are-now-generally-available" },
            { label: "Salesforce News · Agentforce 3 (junio 2025)", url: "https://www.salesforce.com/news/press-releases/2025/06/23/agentforce-3-announcement/" },
            { label: "Salesforce News · MuleSoft Agent Fabric", url: "https://www.salesforce.com/news/stories/salesforce-advances-agent-fabric/" },
            { label: "Salesforce · Data 360 Zero Copy Partner Network", url: "https://www.salesforce.com/data/partners/" },
            { label: "Salesforce · Composable Storefront (PWA Kit + Managed Runtime)", url: "https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/" },
            { label: "Salesforce · Experience Cloud LWR", url: "https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/intro.htm" },
            { label: "Gartner · CIO Agenda 2026 (encuesta a 2,500 CIOs)", url: "https://www.gartner.com/en/articles/cio-agenda" },
            { label: "Gartner · Top Strategic Technology Trends 2025 & 2026", url: "https://www.gartner.com/en/newsroom/press-releases/2024-10-21-gartner-identifies-the-top-10-strategic-technology-trends-for-2025" },
            { label: "Forrester · Predictions 2026", url: "https://www.forrester.com/predictions/" },
            { label: "McKinsey · State of AI 2025", url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai" },
            { label: "McKinsey · Seizing the Agentic AI Advantage (junio 2025)", url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/seizing-the-agentic-ai-advantage" },
            { label: "IDC FutureScape · Worldwide AI & Automation 2026 Predictions", url: "https://www.idc.com/research/viewtoc.jsp?containerId=US52588125" },
            { label: "Select · Estudio Anual de Tecnologías de Información en México 2026", url: "https://www.select.com.mx/" },
            { label: "INEGI · ENDUTIH 2025 (uso de TIC en hogares México)", url: "https://www.inegi.org.mx/programas/dutih/2025/" },
            { label: "Meta · WhatsApp Business messaging (Kantar/Meta studies)", url: "https://about.fb.com/news/2024/12/whatsapp-business-messaging/" },
            { label: "Salesforce Customer Stories · Heathrow", url: "https://www.salesforce.com/customer-stories/heathrow-airport/" },
            { label: "Salesforce Customer Stories · Wiley", url: "https://www.salesforce.com/customer-stories/wiley/" },
            { label: "Salesforce Customer Stories · OpenTable", url: "https://www.salesforce.com/customer-stories/opentable/" },
            { label: "Salesforce Customer Stories · LY Corporation", url: "https://www.salesforce.com/customer-stories/ly-corporation" },
            { label: "Salesforce Customer Stories · Pandora", url: "https://www.salesforce.com/customer-stories/pandora" },
            { label: "Salesforce Customer Stories · Grupo Posadas (México)", url: "https://www.salesforce.com/mx/customer-stories/grupo-posadas/" },
            { label: "HFS Research · Análisis independiente de Agentforce", url: "https://www.horsesforsources.com/will-agentforce-2-0-replace-traditional-jobs-and-outsourcing_121824/" },
          ],
        },
      ],
    },
  ],
};

const digitalEngagement: Insight = {
  slug: "digital-engagement-agentforce-flujo-conversacional",
  topic: "Digital Engagement",
  audience: ["architect", "deep"],
  industry: ["Cross-industry"],
  products: [
    "Digital Engagement",
    "Service Cloud Voice",
    "Agentforce",
    "Omni-Channel",
    "Messaging",
  ],
  region: ["Global"],
  heroEyebrow: "Postura técnica · Admin + Arquitectura",
  title:
    "Digital Engagement, Agentforce y el humano: cómo viaja realmente una conversación dentro de Salesforce",
  subtitle:
    "Guía Zero-to-Hero para admins y arquitectos: qué pasa desde que el cliente envía un mensaje por WhatsApp, Web, Apple, Messenger, SMS o voz, cómo entra a Salesforce, cuándo lo toma Agentforce, cómo Digital Engagement lo mantiene vivo y de qué manera exacta se transfiere a un humano cuando hace falta.",
  summary:
    "Digital Engagement es la capa que convierte un canal externo (WhatsApp Business, Messaging for Web, Apple Messages for Business, Facebook Messenger, SMS, In-App, y por extensión Service Cloud Voice) en un objeto vivo dentro de Salesforce — la Messaging Session — que Omni-Channel rutea, Agentforce puede tomar como agente conversacional y un humano puede recibir con contexto cuando corresponde. Este documento recorre el viaje completo de una conversación en el orden en que ocurre: canal → provider → Messaging Session → Omni-Channel → Agentforce (con su Reasoning Engine y sus Actions) → Data Cloud → handoff al humano → cierre. Cada paso incluye qué objeto de Salesforce se crea, qué configuración lo habilita, qué pasa cuando algo falla y una analogía útil para explicárselo al negocio.",
  author: "Jonathan Gomez",
  authorRole: "Arquitecto técnico · Digital Engagement & Agentforce",
  publishedAt: "2026-07-23",
  updatedAt: "2026-07-23",
  readingMinutes: 32,
  tags: [
    "Digital Engagement",
    "Agentforce",
    "Messaging",
    "WhatsApp",
    "Service Cloud Voice",
    "Omni-Channel",
    "Handoff",
    "MIAW",
  ],
  coverImage: {
    src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/05/AFDC-Overview-Story-TransformAnyTeam-Complete-Enterprise-Agentic-Platform.webp",
    alt: "Plataforma agéntica empresarial de Salesforce: Agentforce sobre Data 360 y Customer 360.",
    source: {
      label: "Salesforce · Agentforce platform overview",
      url: "https://www.salesforce.com/agentforce/",
    },
  },
  sections: [
    {
      id: "resumen-ejecutivo",
      eyebrow: "Statement técnico",
      title: "La tesis en una página",
      blocks: [
        {
          type: "statement",
          text: "Un canal externo no habla directamente con Agentforce. Habla con Digital Engagement, que traduce ese mensaje al lenguaje de Salesforce — creando MessagingEndUser, MessagingSession y ConversationEntry —, lo entrega a Omni-Channel para su ruteo y, según la política del canal, lo pone en manos de un Agentforce Agent o de un humano. Agentforce responde con su Reasoning Engine y sus Actions; cuando necesita ayuda, invoca la Action de handoff, que devuelve la conversación a la cola de Omni-Channel para que un humano la reciba con todo el contexto ya persistido. Ese es el circuito completo, y entender sus capas es la diferencia entre un despliegue que escala y uno que se cae en el primer pico de tráfico.",
        },
        {
          type: "paragraph",
          text: "Este documento está escrito para dos perfiles: el administrador Salesforce que va a configurar los canales, la cola, las Actions y los permission sets; y el arquitecto que necesita entender los contratos, los objetos y los límites para diseñar una experiencia sostenible. Lo llevamos desde cero — qué es realmente Digital Engagement — hasta el detalle de cómo se ejecuta el handoff a un agente humano sin perder el contexto de la conversación.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Cómo leer este documento",
          text: "Léalo en orden. Cada sección construye sobre la anterior: primero el panorama de canales, luego las piezas dentro de Salesforce, luego el viaje del mensaje, luego cuándo entra Agentforce, cómo convive con Digital Engagement y finalmente el handoff al humano. Al final encontrará una checklist de configuración, trampas comunes y una tabla de casos de uso por canal.",
        },
        {
          type: "callout",
          tone: "note",
          title: "Analogía maestra que voy a usar durante todo el documento",
          text: "Piense en Digital Engagement como la recepción de un hotel internacional. El huésped puede llegar por muchas puertas (WhatsApp, Web, Apple, SMS, teléfono) y hablar muchos idiomas. La recepción no atiende: registra la llegada, le pone una pulsera (el MessagingEndUser), abre una carpeta de estadía (la MessagingSession) y decide si el huésped va al concierge automático (Agentforce) o directamente a un anfitrión humano (el agente vía Omni-Channel). Cuando el concierge no puede resolver, entrega la carpeta al anfitrión con toda la historia adentro. Nunca hay dos personas atendiendo lo mismo — hay una sola conversación con dueños que cambian.",
        },
      ],
    },
    {
      id: "panorama",
      eyebrow: "Parte 1 · Panorama",
      title: "Qué es Digital Engagement y por qué la conversación cambió con Agentforce",
      blocks: [
        {
          type: "paragraph",
          text: "Digital Engagement es el add-on de Service Cloud que convierte a Salesforce en el punto donde convergen los canales conversacionales de un cliente empresarial. No es un producto único: es la unión de tres capas que un admin necesita reconocer por separado para saber dónde tocar cuando algo falla.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Capa 1",
              title: "Provider externo",
              description:
                "Meta (WhatsApp Business Platform, Messenger), Apple (Business Chat), operadores de SMS, RTC de voz o el propio deployment web. Es quien realmente tiene la conexión con el cliente. Salesforce nunca habla con el celular del cliente: habla con el provider.",
              tone: "primary",
            },
            {
              eyebrow: "Capa 2",
              title: "Digital Engagement",
              description:
                "El pipe que traduce lo que llega del provider a objetos Salesforce, y viceversa. Crea MessagingChannel, MessagingSession, MessagingEndUser, ConversationEntry. Aplica plantillas HSM, expira sesiones, valida consentimiento y persiste todo en la base.",
              tone: "success",
            },
            {
              eyebrow: "Capa 3",
              title: "Consumidor de la sesión",
              description:
                "Quien realmente responde. Puede ser un humano ruteado por Omni-Channel, un Agentforce Agent, un Einstein Bot legacy o una combinación. Esta capa no habla directo con el provider: siempre pasa por Digital Engagement.",
              tone: "violet",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "El malentendido más caro",
          text: "‘Agentforce responde WhatsApp.’ No exactamente. Agentforce responde una MessagingSession que Digital Engagement puso a su disposición. Si Digital Engagement no está bien configurado — canal inactivo, plantilla no aprobada por Meta, permission set faltante, session sin ruteo —, Agentforce no ve nada y usted verá el mensaje del cliente ‘colgado’ en el provider sin explicación. Diagnosticar Agentforce sin entender Digital Engagement es como debugar la impresora sin revisar el cable.",
        },
        {
          type: "heading",
          level: 3,
          text: "Qué cambió en 2025–2026",
        },
        {
          type: "list",
          items: [
            "Agentforce reemplazó a Einstein Bots como el motor conversacional recomendado para nuevas implementaciones. Los bots siguen vigentes en orgs existentes, pero la inversión de plataforma va a Agentforce.",
            "Enhanced Conversation Components — el Service Console rediseñado — hace que un humano vea sesiones de cualquier canal (chat, WhatsApp, voz, Apple) con la misma UI y el mismo historial persistente.",
            "Agent Handoff se estandarizó como una Action nativa: el mismo agente decide cuándo transferir, y Omni-Channel rutea al humano con la sesión abierta.",
            "Service Cloud Voice sumó Agentforce Voice — un agente conversacional de voz nativo — que sigue el mismo modelo de sesiones + Omni-Channel que los canales de mensajería.",
            "Data Cloud entró como capa de grounding: el agente conversacional puede leer perfil unificado en tiempo real durante la conversación, no solo consultar SObjects.",
          ],
        },
      ],
    },
    {
      id: "piezas",
      eyebrow: "Parte 2 · Piezas dentro de Salesforce",
      title: "El vocabulario mínimo que un admin debe manejar",
      blocks: [
        {
          type: "paragraph",
          text: "Antes de seguir hace falta un glosario operativo. Todos estos son objetos y configuraciones reales que verá en Setup o al inspeccionar registros — no son abstracciones de arquitectura. Si su equipo no comparte este vocabulario, cualquier discusión de troubleshooting se vuelve imposible.",
        },
        {
          type: "table",
          headers: ["Pieza", "Qué es exactamente", "Dónde vive"],
          rows: [
            [
              "MessagingChannel",
              "El puente configurado entre un provider externo y Salesforce (una línea de WhatsApp, un deployment web, un ID de Apple Business Chat, un número SMS).",
              "Setup → Messaging Settings · SObject MessagingChannel.",
            ],
            [
              "MessagingEndUser",
              "Representación del cliente que habla desde ese canal — su número, su ID de Facebook, su email de Apple. Puede matchear a un Contact real o quedar suelto.",
              "SObject MessagingEndUser.",
            ],
            [
              "MessagingSession",
              "La conversación viva. Tiene owner, status (Active/Ended/Waiting), canal, endUser, cuándo se abrió, cuándo expira. Es el registro que Omni-Channel rutea.",
              "SObject MessagingSession. Se ve en Service Console.",
            ],
            [
              "ConversationEntry",
              "Cada mensaje individual — texto, imagen, botón, respuesta rápida, evento de sistema. Es la ‘línea del chat’ persistida.",
              "SObject ConversationEntry, ligado a MessagingSession.",
            ],
            [
              "Omni-Channel Flow (Route Work)",
              "El flow que decide adónde va la sesión: a una cola, a un agente Agentforce, a un humano, a una skill. Es el ‘conmutador’.",
              "Flow tipo ‘Omni-Channel Flow’.",
            ],
            [
              "Service Channel + Queue",
              "El canal de servicio (Messaging, Voice, Case) y la cola donde caen las sesiones cuando esperan humano. Presencia y capacidad se configuran ahí.",
              "Setup → Omni-Channel · Objects Queue + ServiceChannel.",
            ],
            [
              "Agentforce Agent (Service Agent)",
              "El agente conversacional configurado con Topics, Actions y su System Prompt. Cuando toma una sesión, aparece como owner de la MessagingSession con un usuario dedicado.",
              "Setup → Agentforce Studio · SObject BotDefinition/Agent metadata.",
            ],
            [
              "Actions (Agent Actions)",
              "Herramientas invocables por el agente: Flow, Apex Invocable, Prompt Template, External Service, MCP tool, Data Cloud query. El handoff a humano también es una Action.",
              "Setup → Agentforce Actions.",
            ],
            [
              "Data Cloud Grounding",
              "Perfil unificado y datos relacionados que el agente puede leer en tiempo real como contexto. Se enlaza via Data Cloud Trigger o retrieval en el Prompt Template.",
              "Data Cloud + Prompt Builder.",
            ],
            [
              "Enhanced Messaging Component",
              "La UI del Service Console donde el humano ve la conversación, escribe, hace acciones inline. Es lo que reemplaza al ‘chat viejo’.",
              "Lightning App Builder · Console.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Regla mnemotécnica",
          text: "Channel es la puerta. EndUser es el huésped. Session es la carpeta abierta. Entry es cada renglón dentro de la carpeta. Omni-Channel es el conmutador. Agent (humano o Agentforce) es quien atiende. Cuando algo falla, pregúntese cuál de esas seis piezas no se creó o no cambió de estado.",
        },
        {
          type: "heading",
          level: 3,
          text: "Diferencia crítica: Agentforce vs Einstein Bots",
        },
        {
          type: "table",
          headers: ["Dimensión", "Einstein Bots (legacy)", "Agentforce Agent"],
          rows: [
            [
              "Motor de decisión",
              "Intents entrenados + diálogos declarativos. El bot responde por matcheo.",
              "Reasoning Engine (Atlas). El agente planifica cada turno leyendo Topics y Actions.",
            ],
            [
              "Modelo de conocimiento",
              "Frases de entrenamiento por intent.",
              "Topics + Instructions + Data Cloud grounding + Prompt Templates.",
            ],
            [
              "Extensibilidad",
              "Dialog Actions llamando Apex/Flow.",
              "Actions unificadas: Flow, Apex, External Services, MCP, Prompt Templates, Data Cloud.",
            ],
            [
              "Handoff",
              "Handoff Rule + Omni-Channel routing.",
              "Agent Handoff Action nativa + Omni-Channel routing.",
            ],
            [
              "Estado en Setup",
              "En mantenimiento. No hay inversión de features nuevas.",
              "Camino recomendado para nuevas implementaciones y modernización.",
            ],
            [
              "Cuándo mantener bot",
              "Solo si su org ya invirtió y el flujo declarativo es suficiente por ahora.",
              "Nueva implementación, casos que requieren razonamiento, o mezcla de razonamiento + acción determinística.",
            ],
          ],
        },
      ],
    },
    {
      id: "canales",
      eyebrow: "Parte 3 · Canales soportados",
      title: "Los canales de Digital Engagement, uno por uno",
      blocks: [
        {
          type: "paragraph",
          text: "Cada canal tiene reglas propias que un admin debe conocer antes de tocar Setup. Todos convergen en el mismo objeto MessagingSession — pero lo que ocurre antes de esa sesión difiere. Aquí un recorrido con el nivel de detalle suficiente para configurarlos, más profundidad en WhatsApp, Web y Voz porque son los más comunes en LATAM.",
        },
        {
          type: "heading",
          level: 3,
          text: "WhatsApp Business Platform",
        },
        {
          type: "paragraph",
          text: "El canal más pedido en LATAM. Meta es el provider oficial (Cloud API o BSP). Salesforce no habla con el número del cliente: habla con la WhatsApp Business Account de Meta. Cada línea configurada en Salesforce es un MessagingChannel apuntando a un phone number ID en Meta.",
        },
        {
          type: "list",
          items: [
            "Ventana de 24 horas: mientras el cliente responda en los últimos 24 h, cualquier mensaje libre está permitido. Fuera de ventana, solo plantillas HSM aprobadas por Meta pueden abrir sesión.",
            "Templates (HSM): mensajes pre-aprobados por Meta con variables. Se envían con Enhanced Messaging Template. Sin plantilla aprobada, no hay outbound proactivo.",
            "Media inbound: imagen, video, documento, audio, sticker, ubicación, contacto. Salesforce los guarda como ContentVersion ligados al ConversationEntry.",
            "Interactivos: buttons, list messages, quick replies. El agente (humano o Agentforce) puede enviarlos vía Enhanced Messaging Components.",
            "Consentimiento: el cliente inició la conversación o hay opt-in explícito registrado. Sin eso, Meta bloquea o penaliza el número.",
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "Ejemplo concreto de mensaje entrante WhatsApp",
          text: "Cliente escribe: ‘Hola, no me llegó mi pedido #A-2043.’ Meta envía el payload al webhook de Salesforce. Digital Engagement resuelve el número +52 55 1234 5678 contra MessagingEndUser (crea uno nuevo si no existe), abre MessagingSession (status = In Progress), inserta ConversationEntry con el texto, y dispara el Omni-Channel Flow. Ese flow evalúa: ‘¿está configurado un Agentforce Agent para este canal?’ Sí → asigna el owner al usuario del agente. El agente lee el mensaje, decide invocar la Action ‘Get Order Status’ pasando A-2043, recibe la respuesta y contesta. Todo esto en menos de 3 segundos.",
        },
        {
          type: "heading",
          level: 3,
          text: "Messaging for In-App and Web (MIAW)",
        },
        {
          type: "paragraph",
          text: "El canal del propio sitio o app del cliente. A diferencia del Embedded Chat viejo, MIAW crea MessagingSession real, persiste ConversationEntry y sobrevive a recargas de página. Es lo que un admin debe configurar hoy — no el Embedded Chat legacy.",
        },
        {
          type: "list",
          items: [
            "Embedded Service Deployment: el snippet JS que se pega en el sitio. Define look & feel, pre-chat form (opcional), auth JWT (opcional).",
            "MessagingChannel de tipo Custom Client Web/App: se enlaza al deployment.",
            "Autenticación: anónimo (visitante no logueado) o autenticado con JWT firmado por el sitio del cliente (identifica al Contact desde el primer mensaje).",
            "Rich content: file upload, image, botones inline, choices, forms, typing indicators.",
            "Persistencia: si el usuario recarga y vuelve, la misma MessagingSession se reanuda si sigue Active y el JWT resuelve al mismo endUser.",
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Apple Messages for Business",
        },
        {
          type: "paragraph",
          text: "El cliente inicia la conversación desde Mapas, Safari o el sitio del negocio (nunca al revés — Apple prohíbe outreach). Rich features únicas: Apple Pay, list picker, time picker, form. La configuración requiere registro previo en Apple Register.",
        },
        {
          type: "heading",
          level: 3,
          text: "Facebook Messenger",
        },
        {
          type: "paragraph",
          text: "Ligado a una Facebook Page. Similares reglas de ventana (24h) e interactivos. Ideal cuando la marca tiene presencia fuerte en Facebook y el cliente joven no usa WhatsApp.",
        },
        {
          type: "heading",
          level: 3,
          text: "SMS",
        },
        {
          type: "paragraph",
          text: "El canal universal. Salesforce se integra con proveedores (LINK Mobility u otros vía connector). No hay rich content estándar: solo texto y links. Óptimo para OTP, alertas de estado y outreach masivo con opt-in.",
        },
        {
          type: "heading",
          level: 3,
          text: "Service Cloud Voice (SCV)",
        },
        {
          type: "paragraph",
          text: "Voz — llamada telefónica — como canal nativo. Convive con Digital Engagement bajo el mismo paradigma: hay una sesión de voz (VoiceCall) ligada a una MessagingSession compañera cuando el agente conversacional participa. Dos sabores de despliegue.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "SCV con Amazon Connect",
              title: "Telefonía en la nube nativa",
              description:
                "Salesforce OEM. La telefonía la provee Amazon Connect. Ideal si no hay contact center on-prem. Incluye transcription en vivo, sentiment, Agentforce Voice como bot conversacional inicial.",
              tone: "primary",
            },
            {
              eyebrow: "SCV con Partner Telephony",
              title: "Telefonía externa vía BYOT",
              description:
                "Bring Your Own Telephony. Salesforce se integra con Genesys, Vonage, NICE u otros. Útil cuando el contact center actual ya tiene contratos y skills configuradas.",
              tone: "violet",
            },
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "Ejemplo concreto de llamada de voz",
          text: "Cliente marca al 800. Amazon Connect atiende, saluda con TTS: ‘Bienvenido a Aurora Bank, soy Aura, su asistente de voz.’ Agentforce Voice Agent toma la llamada. La transcripción se persiste en tiempo real como ConversationEntry en una MessagingSession compañera. El cliente dice ‘quiero saber el saldo de mi tarjeta terminada en 4432.’ Aura llama la Action ‘Get Card Balance’ (Apex + validación de identidad por voz), responde por TTS. Cliente pide algo fuera del alcance del agente: Aura invoca la Handoff Action, la sesión se rutea vía Omni-Channel a la cola ‘Tarjetas nivel 2’, un humano contesta con toda la transcripción y contexto visible en el Service Console.",
        },
        {
          type: "heading",
          level: 3,
          text: "Tabla resumen por canal",
        },
        {
          type: "table",
          headers: [
            "Canal",
            "Provider",
            "Outbound proactivo",
            "Rich content",
            "Handoff a humano",
          ],
          rows: [
            [
              "WhatsApp Business",
              "Meta Cloud API / BSP",
              "Solo con plantilla HSM aprobada fuera de la ventana de 24h.",
              "Media, buttons, lists, quick replies, ubicación.",
              "Sí, con Omni-Channel + Enhanced Messaging Console.",
            ],
            [
              "Messaging for Web/App (MIAW)",
              "Salesforce nativo",
              "No aplica — sesión iniciada por el visitante.",
              "Upload, buttons, choices, forms, typing indicators.",
              "Sí, con transición viva sin recargar la página.",
            ],
            [
              "Apple Messages for Business",
              "Apple",
              "Prohibido por política de Apple — solo inbound.",
              "Apple Pay, list picker, time picker, form.",
              "Sí, ruteo estándar Omni-Channel.",
            ],
            [
              "Facebook Messenger",
              "Meta",
              "Ventana de 24h similar a WhatsApp; message tags para casos limitados.",
              "Buttons, quick replies, media.",
              "Sí.",
            ],
            [
              "SMS",
              "Partner (LINK Mobility u otro)",
              "Sí con opt-in registrado.",
              "Solo texto + links.",
              "Sí, con acceso al historial en el Console.",
            ],
            [
              "Service Cloud Voice",
              "Amazon Connect / partner telephony",
              "Sí (outbound calling).",
              "N/A — voz + transcript persistido como ConversationEntry.",
              "Sí, transferencia con transcripción viva al humano.",
            ],
          ],
        },
      ],
    },
    {
      id: "viaje-del-mensaje",
      eyebrow: "Parte 4 · Viaje del mensaje",
      title: "Del ‘hola’ del cliente al primer objeto Salesforce",
      blocks: [
        {
          type: "paragraph",
          text: "Vamos a seguir un mensaje real desde que el cliente presiona enviar hasta que Salesforce tiene todos sus objetos abiertos y listos para ser atendidos. Este es el circuito que un admin debería conocer de memoria: es el 80% de los tickets de soporte que va a levantar cuando algo no se comporte como esperaba.",
        },
        {
          type: "ascii",
          title: "Viaje de un mensaje inbound — WhatsApp como ejemplo",
          content: String.raw`
   ┌───────────────┐
   │  Cliente      │  Envía: "Hola, necesito ayuda con mi pedido."
   │  (WhatsApp)   │
   └───────┬───────┘
           │  ①  App/red móvil
           ▼
   ┌──────────────────────────────────────────────┐
   │  Meta · WhatsApp Business Platform           │
   │  · Verifica que el número esté registrado    │
   │  · Aplica reglas de ventana 24h              │
   └───────┬──────────────────────────────────────┘
           │  ②  Webhook HTTPS con payload firmado
           ▼
   ┌──────────────────────────────────────────────┐
   │  DIGITAL ENGAGEMENT · Inbound Gateway        │
   │  · Valida firma y MessagingChannel activo    │
   │  · Resuelve MessagingEndUser (crea si falta) │
   │  · Abre/reanuda MessagingSession             │
   │  · Persiste ConversationEntry (el texto)     │
   └───────┬──────────────────────────────────────┘
           │  ③  Trigger de Omni-Channel Flow
           ▼
   ┌──────────────────────────────────────────────┐
   │  OMNI-CHANNEL FLOW (Route Work)              │
   │  ¿Hay Agentforce Agent para este canal?      │
   │  ¿Filtros de negocio (VIP, horario, país)?   │
   │  → Decide: Agentforce  vs  Cola humana       │
   └─┬─────────────────────────────────┬──────────┘
     │ Sí                              │ No / regla
     ▼                                 ▼
   ┌────────────────────┐         ┌──────────────────┐
   │  AGENTFORCE AGENT  │         │  QUEUE + PRESENCE│
   │  · Reasoning Engine│         │  Humano toma vía │
   │  · Topics + Actions│         │  Omni Widget     │
   │  · Data Cloud RAG  │         └──────────────────┘
   └─────────┬──────────┘
             │  ④  Responde ConversationEntry outbound
             ▼
   ┌──────────────────────────────────────────────┐
   │  DIGITAL ENGAGEMENT · Outbound Gateway       │
   │  · Aplica plantilla si aplica                │
   │  · Serializa a payload Meta                  │
   └───────┬──────────────────────────────────────┘
           │  ⑤  HTTPS a Meta → app del cliente
           ▼
   ┌───────────────┐
   │  Cliente ve   │  Respuesta del agente
   │  la respuesta │
   └───────────────┘
`,
        },
        {
          type: "heading",
          level: 3,
          text: "Los cinco pasos desglosados",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Provider recibe el mensaje. Meta valida su propio contrato: número activo, no bloqueado, dentro de ventana o plantilla. Si algo falla aquí, Salesforce nunca se entera — el mensaje se pierde en Meta.",
            "Provider dispara webhook a Salesforce. Payload firmado con el App Secret. Digital Engagement rechaza cualquier request cuya firma no valide. Un admin puede confirmar esto en Setup → Messaging Settings → Channel Health.",
            "Digital Engagement traduce a objetos Salesforce. Este es el paso más importante. Aquí se crean/reanudan tres registros: MessagingEndUser (uno por número/cliente), MessagingSession (una por conversación activa) y ConversationEntry (uno por mensaje). El status de la MessagingSession pasa a ‘In Progress’.",
            "Omni-Channel Flow decide el destino. El flow tipo Route Work se dispara con la MessagingSession como registro objetivo. Puede rutear a un Agentforce Agent (asigna owner al usuario del agente), a una cola humana, o a una skill específica.",
            "Respuesta outbound. Cuando Agentforce o el humano contesta, el texto se persiste como ConversationEntry (Direction = Outbound) y Digital Engagement lo empuja al provider. El provider lo entrega al cliente. Todo esto persistido en el mismo hilo, buscable, auditable.",
          ],
        },
        {
          type: "callout",
          tone: "success",
          title: "Analogía",
          text: "Es exactamente como un email pasa por su servidor SMTP: la app de correo no habla con el destinatario final; habla con el servidor, que traduce, guarda y despacha. Meta es el operador postal, Digital Engagement es el servidor de correo corporativo y Agentforce/humano es quien lee y responde. Cuando un email no llega, revisamos el servidor primero — no la app del usuario. Con mensajería es igual.",
        },
        {
          type: "heading",
          level: 3,
          text: "Qué pasa cuando algo falla",
        },
        {
          type: "table",
          headers: ["Síntoma", "Dónde revisar primero", "Causa habitual"],
          rows: [
            [
              "El cliente escribió y no aparece nada en Salesforce.",
              "Setup → Messaging Settings → Channel Health / Provider dashboard.",
              "MessagingChannel inactivo, firma inválida, número no verificado en Meta.",
            ],
            [
              "MessagingSession se crea pero el owner queda vacío.",
              "Flow Debug del Omni-Channel Flow.",
              "Flow sin ruta por defecto, o Agentforce Agent no publicado.",
            ],
            [
              "Agentforce recibe la sesión pero no responde.",
              "Agent Studio → Session Debug.",
              "Topic sin instrucciones, Action con error de auth, timeout del Reasoning Engine.",
            ],
            [
              "Humano toma la sesión pero no ve historial.",
              "App Builder → Enhanced Messaging Component.",
              "Componente antiguo (Embedded Service Chat) en lugar de Enhanced.",
            ],
            [
              "Outbound falla fuera de la ventana de 24h.",
              "Template Manager en WhatsApp Manager.",
              "Plantilla no aprobada, variables mal mapeadas o categoría equivocada.",
            ],
          ],
        },
      ],
    },
    {
      id: "entrada-agentforce",
      eyebrow: "Parte 5 · Entrada de Agentforce",
      title: "Cuándo entra Agentforce y qué hace exactamente",
      blocks: [
        {
          type: "paragraph",
          text: "Agentforce no entra solo. Entra porque el Omni-Channel Flow decidió rutear la sesión a su usuario. Ese detalle importa: si su flow no está configurado para asignar el owner al Agentforce user, el agente simplemente nunca ve la conversación. Esta sección explica qué hace el agente una vez que sí recibe la sesión.",
        },
        {
          type: "ascii",
          title: "Ciclo del turno dentro de Agentforce",
          content: String.raw`
   ┌─────────────────────────────────────────────────────────┐
   │  MessagingSession asignada al Agentforce Agent          │
   └─────────────────┬───────────────────────────────────────┘
                     │  Nuevo ConversationEntry inbound
                     ▼
   ┌─────────────────────────────────────────────────────────┐
   │  REASONING ENGINE (Atlas)                               │
   │  ①  Lee el mensaje + historial + contexto de Data Cloud │
   │  ②  Recorre Topics activos → elige el más pertinente    │
   │  ③  Decide: ¿respondo directo? ¿invoco Action?          │
   │     ¿pido más info? ¿hago handoff?                      │
   └─┬───────────────┬────────────────┬────────────────┬─────┘
     │               │                │                │
     ▼               ▼                ▼                ▼
   ┌────────┐  ┌───────────┐  ┌──────────────┐  ┌───────────┐
   │ Prompt │  │ Flow      │  │ Apex         │  │ Handoff   │
   │ Templ. │  │ Action    │  │ Invocable    │  │ Action    │
   │ (redac)│  │(negocio)  │  │(complejo)    │  │(→ humano) │
   └────┬───┘  └─────┬─────┘  └──────┬───────┘  └─────┬─────┘
        │            │               │                │
        └────────────┴───────────────┴────────────────┘
                          │
                          ▼
              Respuesta persistida como
              ConversationEntry outbound
`,
        },
        {
          type: "heading",
          level: 3,
          text: "Qué es un Topic",
        },
        {
          type: "paragraph",
          text: "Un Topic es un dominio de conversación. Piense en él como la ‘especialidad’ que el agente sabe manejar. Cada topic tiene: un scope (cuándo aplica), instrucciones (cómo comportarse dentro), y un set de Actions disponibles (qué puede invocar). Un agente típico de servicio en un banco tendría topics como ‘Consulta de saldo’, ‘Reporte de transacción sospechosa’, ‘Cambio de datos de contacto’ y ‘Escalamiento a asesor’.",
        },
        {
          type: "callout",
          tone: "note",
          title: "Analogía del topic",
          text: "Un topic es como un mostrador dentro del hotel: ‘Recepción’, ‘Concierge’, ‘Room Service’, ‘Spa’. Cada mostrador tiene reglas propias, herramientas propias y guiones propios. El Reasoning Engine es quien lleva al huésped al mostrador correcto según lo que pidió — y lo lleva de un mostrador a otro cuando la petición evoluciona.",
        },
        {
          type: "heading",
          level: 3,
          text: "Qué son las Actions",
        },
        {
          type: "paragraph",
          text: "Las Actions son las manos del agente. Sin ellas, Agentforce es un chatbot elegante que solo habla. Cada Action tiene inputs, outputs, descripción semántica (que el Reasoning Engine lee para decidir cuándo usarla) y un implementador — Flow, Apex, Prompt Template, External Service, MCP tool.",
        },
        {
          type: "list",
          items: [
            "Flow Action: la más recomendada cuando la lógica ya vive en Salesforce y hay reglas declarativas. Ejemplo: ‘Actualizar dirección del contacto’ con validaciones y ownership.",
            "Apex Invocable Action: cuando la lógica es compleja, requiere SOQL avanzado, DML transaccional o llamadas coordinadas. Ejemplo: ‘Cotización dinámica con reglas de pricing’.",
            "Prompt Template Action: cuando el output es texto generado con contexto CRM. Ejemplo: ‘Resumir historial de casos del cliente en tres bullets’.",
            "External Service / API: cuando el dato vive fuera. Con Named Credential + OpenAPI. Ejemplo: ‘Consultar estado de envío en el WMS externo’.",
            "MCP Tool: fuente externa estandarizada. Ejemplo: ‘Buscar documento en el knowledge base corporativo’.",
            "Data Cloud Query: perfil unificado en tiempo real. Ejemplo: ‘Traer últimos 5 eventos de web + email + app del cliente antes de responder’.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Ejemplo concreto — cómo un turno se convierte en 3 acciones",
          text: "Cliente: ‘¿Cuál es el saldo de mi tarjeta y por qué me llegó una alerta de bloqueo ayer?’ El Reasoning Engine detecta dos intenciones combinadas. Primer paso: invoca Data Cloud Query para traer perfil unificado (identifica la tarjeta activa). Segundo paso: invoca Apex Action ‘Get Card Balance’ pasando el card ID. Tercer paso: invoca Flow Action ‘Get Recent Fraud Alerts’ para explicar la razón del bloqueo. Combina los tres resultados con un Prompt Template y responde: ‘Su saldo es $12,430 MXN. La alerta se disparó por un cargo en Guadalajara a las 22:47; su tarjeta quedó bloqueada preventivamente. ¿Confirma si el cargo fue suyo?’ Todo esto en un solo turno del cliente.",
        },
        {
          type: "heading",
          level: 3,
          text: "Data Cloud como grounding en vivo",
        },
        {
          type: "paragraph",
          text: "Cuando Data Cloud está enlazado al agente, cada turno puede consultar el perfil unificado del cliente sin escribir código explícito — el Reasoning Engine decide si consultarlo según el contexto. Esto es lo que diferencia una respuesta genérica de una respuesta con conocimiento: ‘Su último caso fue hace 3 días sobre el mismo tema, y sigue sin resolverse’. Sin Data Cloud, eso requeriría una Action explícita para cada consulta; con Data Cloud, es contexto ambiente.",
        },
        {
          type: "heading",
          level: 3,
          text: "Convivencia con Digital Engagement",
        },
        {
          type: "paragraph",
          text: "Agentforce nunca sustituye a Digital Engagement. Trabajan en capas distintas: Digital Engagement mantiene la sesión viva, respeta la ventana del canal, aplica plantillas, persiste cada entry y garantiza que el cliente vea la respuesta en el canal correcto. Agentforce decide qué decir. Si Digital Engagement no está, Agentforce no ve nada; si Agentforce no está, Digital Engagement funciona igual pero sin razonamiento — solo humano o bot legacy. Los dos productos se complementan; no compiten.",
        },
        {
          type: "callout",
          tone: "success",
          title: "Analogía definitiva",
          text: "Digital Engagement es la línea telefónica y la centralita. Agentforce es el operador inteligente que la centralita conecta cuando llama alguien. Puede haber línea sin operador (solo humanos) y puede haber operador que no atienda si la línea está caída. En operación real, se necesitan las dos capas trabajando bien para que el cliente reciba una respuesta.",
        },
      ],
    },
    {
      id: "handoff",
      eyebrow: "Parte 6 · Handoff",
      title: "La transferencia a un humano, paso a paso",
      blocks: [
        {
          type: "paragraph",
          text: "El handoff es donde más despliegues fallan. No porque la tecnología no lo soporte — lo soporta bien — sino porque se configura sin diseñar el momento humano detrás. Un handoff bien hecho no interrumpe al cliente, preserva el contexto y despierta al humano correcto en menos de un minuto. Un handoff mal hecho deja al cliente en silencio, hace que el humano lea de cero, o pega el mensaje en una cola sin quien lo tome. Vamos a verlo paso a paso.",
        },
        {
          type: "heading",
          level: 3,
          text: "Quién decide el handoff",
        },
        {
          type: "list",
          items: [
            "El agente Agentforce decide cuando el Reasoning Engine concluye que la conversación excede su alcance (tema fuera de topics, límite de intentos, señal de frustración del cliente, criterio de negocio explícito).",
            "El cliente decide cuando pide hablar con un humano — ese pedido es una intención que el agente reconoce y ejecuta como Handoff Action.",
            "Un evento externo decide — por ejemplo, un valor de VIP detectado en Data Cloud dispara auto-escalamiento sin esperar al Reasoning Engine.",
            "Un timeout decide — X turnos sin resolver, escalamiento forzado a humano para no dejar al cliente frustrado.",
          ],
        },
        {
          type: "ascii",
          title: "Handoff — mismo canal, distinto owner",
          content: String.raw`
   ┌──────────────────────────────────────┐
   │ AGENTFORCE detecta necesidad handoff │
   └───────────────┬──────────────────────┘
                   │  Invoca "Agent Handoff Action"
                   ▼
   ┌──────────────────────────────────────┐
   │ HANDOFF ACTION                       │
   │ · Publica reason y summary           │
   │ · Cambia MessagingSession.Owner      │
   │ · Dispara Omni-Channel Route         │
   └───────────────┬──────────────────────┘
                   │
                   ▼
   ┌──────────────────────────────────────┐
   │ OMNI-CHANNEL                         │
   │ · Cola destino (skill, país, tier)   │
   │ · Presence del humano disponible     │
   │ · Push notification al Omni Widget   │
   └───────────────┬──────────────────────┘
                   │  Humano acepta
                   ▼
   ┌──────────────────────────────────────┐
   │ AGENTE HUMANO · Enhanced Console     │
   │ · Ve historial completo              │
   │ · Ve resumen del agente              │
   │ · Ve perfil, casos, órdenes          │
   │ · Continúa la conversación en vivo   │
   └──────────────────────────────────────┘
`,
        },
        {
          type: "heading",
          level: 3,
          text: "Qué se preserva en el handoff",
        },
        {
          type: "list",
          items: [
            "El historial completo de ConversationEntry — el humano ve cada mensaje textual del cliente y del agente.",
            "El resumen que el agente publica en la Handoff Action — típicamente 2–3 frases con el problema, lo que ya se intentó y el motivo del handoff.",
            "Todo el contexto CRM enlazado a la MessagingSession — Contact, Cases, Orders relevantes, actividad de Data Cloud.",
            "Los archivos adjuntos (imágenes, PDFs) que el cliente compartió durante la sesión con el agente.",
            "El mismo canal — el cliente sigue conversando en WhatsApp/Web/Voz sin percibir la transición.",
            "El status del cliente en el canal (typing, delivered, read) — no se rompe la experiencia visual.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "El error del ‘handoff frío’",
          text: "Configurar el handoff sin summary. El humano recibe la sesión pero tiene que leer 20 mensajes para entender la situación. Resultado: 90 segundos de silencio y un cliente que ya escribió ‘¿hay alguien ahí?’ tres veces. Regla: la Handoff Action siempre debe publicar un summary generado por Prompt Template. Ese pequeño detalle sube dramáticamente el CSAT post-handoff.",
        },
        {
          type: "heading",
          level: 3,
          text: "Qué configura el admin para que el handoff funcione",
        },
        {
          type: "table",
          headers: ["Componente", "Qué hace", "Dónde"],
          rows: [
            [
              "Handoff Action asignada al agente",
              "El agente sabe que puede invocarla y cuál es su contrato.",
              "Agent Studio → Actions.",
            ],
            [
              "Prompt Template de summary",
              "Genera las 2–3 frases resumen que el humano lee primero.",
              "Prompt Builder + parámetro de la Handoff Action.",
            ],
            [
              "Omni-Channel Flow (Route Work) con ramas humanas",
              "Decide cola, skill, país, tier, horario según reason del handoff.",
              "Flow Builder.",
            ],
            [
              "Service Channel + Queue configurados",
              "Los humanos con presencia habilitada reciben las sesiones.",
              "Setup → Omni-Channel.",
            ],
            [
              "Presence Configuration",
              "Cuántas sesiones simultáneas puede llevar un humano y de qué tipo.",
              "Setup → Presence Configurations.",
            ],
            [
              "Enhanced Messaging Component",
              "Es la UI donde el humano ve el chat con historial + acciones inline.",
              "App Builder de la Console.",
            ],
            [
              "Skills / Routing rules",
              "Rutear el handoff al humano correcto (idioma, producto, VIP).",
              "Setup → Skills + Omni Flow.",
            ],
            [
              "Wrap-up config",
              "Qué debe capturar el humano al cerrar (case, disposition, notas).",
              "Setup → Wrap-Up + Case processes.",
            ],
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "El regreso al agente (‘bot-back’)",
        },
        {
          type: "paragraph",
          text: "El handoff no siempre es unidireccional. Un humano puede regresar la sesión al Agentforce Agent — típicamente después de resolver el punto que requería criterio humano. La sesión vuelve al agente con el owner cambiado y el agente continúa la conversación con el mismo canal, historial y contexto. Esta capacidad se llama ‘bot-back’ o ‘re-engage’ y evita que el humano tenga que sostener una conversación completa después del pico crítico.",
        },
        {
          type: "callout",
          tone: "success",
          title: "Ejemplo bot-back",
          text: "Cliente pidió cancelación de un cargo. Agente escaló a humano porque el monto excedía la política del agente. Humano revisó, aprobó la cancelación, ejecutó la Action de reembolso desde el Console, y devolvió la sesión al Agentforce Agent con nota ‘reembolso aprobado y en curso, seguimiento por bot’. El agente continúa: notifica al cliente los tiempos de reembolso, confirma el email para el comprobante y cierra la sesión. El humano gastó 4 minutos en la parte que solo él podía resolver; el resto lo maneja el agente.",
        },
      ],
    },
    {
      id: "arquitectura",
      eyebrow: "Parte 7 · Arquitectura de referencia",
      title: "Todo el sistema, en un solo diagrama",
      blocks: [
        {
          type: "paragraph",
          text: "Este diagrama junta las seis piezas — canal, Digital Engagement, Omni-Channel, Agentforce, Data Cloud, humano — en un solo plano. Úselo como base para dibujar la implementación específica de su cliente y para mapear qué pieza toca cada equipo durante el proyecto.",
        },
        {
          type: "ascii",
          title: "Vista lógica · Digital Engagement + Agentforce + humano",
          content: String.raw`
┌──────────────────────────────────────────────────────────────────────────┐
│  CANALES EXTERNOS                                                        │
│  WhatsApp · MIAW Web/App · Apple · Messenger · SMS · Voice (SCV)         │
└─────────────────────────────────┬────────────────────────────────────────┘
                                  │  Webhooks / RTC / SDK
                                  ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  DIGITAL ENGAGEMENT                                                      │
│  · MessagingChannel · MessagingEndUser · MessagingSession                │
│  · ConversationEntry · Templates HSM · Consent / opt-in                  │
│  · Enhanced Messaging Components (UI del console)                        │
└──────────────────────┬───────────────────────────────────────────────────┘
                       │  Omni-Channel Flow (Route Work)
                       ▼
┌──────────────────────────────────────────────────────────────────────────┐
│  OMNI-CHANNEL                                                            │
│  · Service Channels · Queues · Skills · Presence · Routing rules         │
└─┬─────────────────────────┬───────────────────────────┬──────────────────┘
  │ Ruta A                  │ Ruta B                    │ Ruta C
  ▼                         ▼                           ▼
┌──────────────┐   ┌────────────────────┐   ┌──────────────────────────┐
│ AGENTFORCE   │   │ EINSTEIN BOT       │   │ HUMANO                   │
│ · Reasoning  │   │ (legacy si aplica) │   │ · Enhanced Console       │
│ · Topics     │   └────────────────────┘   │ · Presence + capacidad   │
│ · Actions    │                            │ · Wrap-up + Cases        │
│ · Grounding  │                            └──────────────────────────┘
└──────┬───────┘         ▲                             ▲
       │                 │                             │
       │  Handoff Action │  Bot-back                   │
       └─────────────────┴─────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│  DATA CLOUD · Perfil unificado · Grounding en tiempo real                │
│  Consumido por Agentforce y visible en el Console para humanos           │
└──────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────────┐
│  GOVERNANCE / OBSERVABILIDAD                                             │
│  Einstein Trust Layer · Audit · PII masking · Consent · Retention        │
│  Session Analytics · Agent Metrics · Wrap-up / disposition               │
└──────────────────────────────────────────────────────────────────────────┘
`,
        },
        {
          type: "list",
          items: [
            "Todos los canales convergen en Digital Engagement — no hay atajos que salten esa capa.",
            "Omni-Channel es el conmutador único: decide adónde va la sesión (Agentforce, bot legacy o humano).",
            "Agentforce y humano viven al mismo nivel — no hay jerarquía, solo cambio de owner de la MessagingSession.",
            "Data Cloud da grounding tanto al agente conversacional como al humano en el console.",
            "El governance layer aplica transversalmente — masking de PII, retención de conversaciones, audit trail.",
          ],
        },
      ],
    },
    {
      id: "admin-checklist",
      eyebrow: "Parte 8 · Checklist del admin",
      title: "Lo que un admin debe activar, en orden",
      blocks: [
        {
          type: "paragraph",
          text: "Esta es la secuencia práctica que evita re-trabajo. Cada paso desbloquea el siguiente — saltarlo obliga a volver atrás. La cursa entera para un despliegue nuevo va de 3 a 6 semanas si no hay bloqueos externos (aprobaciones de Meta, contratos con partners de telefonía).",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Activar Digital Engagement en Setup → Company Information (verifique licencias y feature toggle).",
            "Asignar permission sets: ‘Service Cloud User’, ‘Digital Engagement User’, y — cuando aplique — ‘Agentforce Service Agent User’ o el que la org tenga para el agente.",
            "Configurar Service Channel para Messaging y para Voice (si aplica) en Setup → Omni-Channel Service Channels.",
            "Crear la Queue destino para handoff humano. Definir a qué usuarios rutea y su capacidad por sesión.",
            "Configurar Presence Statuses y Presence Configurations. Un humano típico maneja 2–4 sesiones concurrentes de messaging + 1 llamada.",
            "Registrar el número/página/deployment en el provider externo (WhatsApp Manager, Apple Register, deployment web).",
            "Crear el MessagingChannel apuntando al provider. Validar Channel Health.",
            "Diseñar el Omni-Channel Flow tipo Route Work: entrada = MessagingSession, ramas = Agentforce vs Queue humana, con criterios de negocio explícitos.",
            "Si va a usar Agentforce: crear el agente en Agent Studio con topics, instructions y actions. Publicar y probar en el Preview antes de conectarlo al canal.",
            "Añadir la Handoff Action al agente. Configurar su Prompt Template de summary.",
            "Validar el Enhanced Messaging Component en el Service Console app — no el chat viejo.",
            "Definir Wrap-up: cuándo se crea Case, qué disposición se captura, quién es el owner post-conversación.",
            "Configurar retención de conversaciones y consent tracking según su marco regulatorio (GDPR, LFPDPPP MX, LGPD BR, HIPAA).",
            "Habilitar Session Analytics + Agent Metrics + Voice Analytics. Sin telemetría, no hay iteración.",
            "Piloto en un solo canal con volumen controlado. Escale al segundo canal solo después de validar los ocho pasos anteriores en el primero.",
          ],
        },
        {
          type: "callout",
          tone: "critical",
          title: "Trampa clásica del despliegue",
          text: "‘Encendamos los seis canales en paralelo para tener quick win.’ Es la vía más rápida a un pico de tickets internos. La complejidad no es lineal: cada canal tiene reglas de ventana, plantillas, provider quirks y horarios distintos. Encienda uno, estabilice tres semanas, después añada el siguiente. La velocidad real es más lenta al inicio pero muchísimo más rápida al final.",
        },
      ],
    },
    {
      id: "recomendaciones",
      eyebrow: "Parte 9 · Recomendaciones",
      title: "Diez principios para un despliegue sano",
      blocks: [
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "01",
              title: "Un solo owner por sesión, siempre",
              description:
                "MessagingSession siempre tiene un único responsable — Agentforce o humano. Si su diseño requiere que ‘los dos vean’, revíselo: nadie es dueño, todos suponen que otro contesta.",
              tone: "primary",
            },
            {
              eyebrow: "02",
              title: "Diseñe el handoff antes que el agente",
              description:
                "Definir cómo se transfiere al humano — con summary, cola, skill y wrap-up — antes de configurar topics. Si no sabe cómo escalar, no debería estar en producción.",
              tone: "primary",
            },
            {
              eyebrow: "03",
              title: "Un canal a la vez",
              description:
                "Encienda uno, mida tres semanas, corrija. Después el segundo. Multiplicar canales sin estabilizar el primero solo multiplica los tickets internos.",
              tone: "success",
            },
            {
              eyebrow: "04",
              title: "Plantillas HSM como ciudadanas de primera",
              description:
                "En WhatsApp, sin plantillas aprobadas no hay outbound. Trate su catálogo de plantillas como código: versionado, review, y responsable único.",
              tone: "warn",
            },
            {
              eyebrow: "05",
              title: "Actions atómicas, no procesos disfrazados",
              description:
                "Una Action = una operación clara. Si su Action tiene ‘varios pasos y ramas’, es un Flow Orchestration o un proceso — no una Action. Confundirlos degrada el agente.",
              tone: "neutral",
            },
            {
              eyebrow: "06",
              title: "Grounding con Data Cloud desde el día uno",
              description:
                "El agente sin Data Cloud responde a preguntas; con Data Cloud responde con contexto. Diseñe la conexión al perfil unificado antes de publicar el agente.",
              tone: "violet",
            },
            {
              eyebrow: "07",
              title: "Telemetría antes que optimización",
              description:
                "Session Analytics y Agent Metrics activos desde el primer día. Sin datos, cualquier optimización es especulación.",
              tone: "success",
            },
            {
              eyebrow: "08",
              title: "Humano visible en la UI, no atrás",
              description:
                "El humano recibe con Enhanced Messaging Component + panel de contexto + Data Cloud. Si tiene que abrir cinco pestañas, su handoff está mal diseñado.",
              tone: "neutral",
            },
            {
              eyebrow: "09",
              title: "Consentimiento y retención auditables",
              description:
                "Cada canal tiene su regla — Meta, Apple, LGPD, GDPR. Configure retención por objeto, opt-in por endUser y borrado programado antes del primer piloto.",
              tone: "warn",
            },
            {
              eyebrow: "10",
              title: "Iteración quincenal del agente",
              description:
                "Revisar transcripciones + métricas + fallos de handoff cada dos semanas. Ajustar topics, instrucciones, Actions. Un agente sin iteración se degrada rápido.",
              tone: "primary",
            },
          ],
        },
      ],
    },
    {
      id: "trampas",
      eyebrow: "Parte 10 · Trampas comunes",
      title: "Los cinco errores que más vemos en implementaciones reales",
      blocks: [
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Trampa 01",
              title: "Confundir Embedded Chat con MIAW",
              description:
                "Un admin instala el snippet viejo y no ve MessagingSession creándose. MIAW es otro producto. El chat viejo persiste chat transcript, no MessagingSession — Agentforce nunca lo toma.",
              tone: "warn",
            },
            {
              eyebrow: "Trampa 02",
              title: "Handoff sin summary",
              description:
                "El humano recibe una sesión con 20 mensajes previos y ningún contexto. Lee 90 segundos, el cliente se impacienta. Siempre incluya Prompt Template de summary en la Handoff Action.",
              tone: "warn",
            },
            {
              eyebrow: "Trampa 03",
              title: "Ignorar la ventana de 24h de WhatsApp",
              description:
                "Un flow envía respuesta a las 26 horas del último mensaje del cliente. Meta rechaza. Salesforce marca la entry como failed. El cliente cree que nadie contestó. Todo outbound fuera de ventana requiere plantilla.",
              tone: "warn",
            },
            {
              eyebrow: "Trampa 04",
              title: "Presence sin capacidad realista",
              description:
                "Un humano configurado con capacidad 10 en Messaging. Se satura, sesiones quedan en waiting, escalado no se detecta a tiempo. Ajuste capacidad a la realidad — 2 a 4 chats simultáneos es lo sostenible.",
              tone: "warn",
            },
            {
              eyebrow: "Trampa 05",
              title: "Agentforce sin Data Cloud",
              description:
                "Se publica el agente sin conectarlo al perfil unificado. Responde genérico, ‘no puedo ver ese dato’. El cliente pierde confianza. Conecte Data Cloud como grounding antes de exponerlo a producción.",
              tone: "warn",
            },
          ],
        },
      ],
    },
    {
      id: "casos-uso",
      eyebrow: "Parte 11 · Casos de uso",
      title: "Cómo se combinan los bloques según el escenario",
      blocks: [
        {
          type: "table",
          headers: ["Escenario", "Configuración recomendada", "Por qué"],
          rows: [
            [
              "Autoservicio 24/7 en WhatsApp para banca minorista",
              "WhatsApp + Agentforce con topics de saldo, movimientos, bloqueo · handoff a cola nivel 2 fuera de horario del bot.",
              "Volumen alto, preguntas repetitivas, ventana 24h útil para reengagement post-transaccional.",
            ],
            [
              "Chat en sitio para e-commerce",
              "MIAW + Agentforce con topics de estado de pedido y devoluciones · handoff a asesor humano en carrito abandonado alto valor.",
              "Sesión iniciada por el visitante, contexto de página relevante como grounding.",
            ],
            [
              "Contact center reemplazando IVR viejo",
              "Service Cloud Voice + Agentforce Voice como bot inicial + handoff a asesor por skill.",
              "El bot filtra intención, resuelve consultas simples, escala llamada solo cuando aporta valor humano.",
            ],
            [
              "Postventa con clientes iPhone-heavy",
              "Apple Messages for Business + Agentforce + handoff a especialista de producto.",
              "El cliente ya vive en el ecosistema Apple; Apple Pay y list picker mejoran conversión.",
            ],
            [
              "Notificaciones OTP + alertas críticas",
              "SMS con provider dedicado, sin Agentforce (canal solo outbound), respuestas se rutean a Support Queue.",
              "Costo bajo, cobertura universal, no requiere razonamiento en el 99% de los casos.",
            ],
            [
              "B2B soporte con muchos canales",
              "MIAW + WhatsApp + email como Case Feed unificado en Service Cloud, Agentforce solo en Tier 1 y humano en Tier 2+.",
              "Cliente empresarial espera respuesta humana en su cuenta, pero un Tier 1 automatizado libera al equipo del ruido.",
            ],
            [
              "Recovery post-incidente masivo",
              "Outbound WhatsApp con plantilla + inbound rutea a Agentforce para consulta de estado y humano si escala.",
              "Escala mensajería sin saturar al equipo humano; solo casos complejos suben a persona.",
            ],
          ],
        },
      ],
    },
    {
      id: "conclusion",
      eyebrow: "Cierre",
      title: "Conclusión",
      blocks: [
        {
          type: "paragraph",
          text: "Digital Engagement, Agentforce y el agente humano son tres piezas de un mismo circuito. Ninguna reemplaza a las otras: Digital Engagement traduce y mantiene viva la conversación, Agentforce razona y ejecuta cuando puede, y el humano interviene cuando aporta lo que la máquina no. Todo se orquesta con Omni-Channel y todo persiste en el mismo hilo de objetos Salesforce que un admin puede auditar y depurar.",
        },
        {
          type: "paragraph",
          text: "La calidad de un despliegue no se ve en el diagrama, se ve en tres momentos concretos. Uno: cuando el cliente escribe la primera vez y ve respuesta en menos de tres segundos. Dos: cuando Agentforce reconoce su límite e invoca handoff con un summary claro. Tres: cuando el humano toma la sesión y sigue la conversación sin que el cliente perciba la transición. Si esos tres momentos funcionan, el resto es iteración fina.",
        },
        {
          type: "statement",
          text: "El mensaje entra por el canal, se convierte en MessagingSession vía Digital Engagement, lo rutea Omni-Channel, lo atiende Agentforce con Reasoning y Actions, y cuando hace falta, se transfiere a un humano con historial, contexto y summary en el mismo canal. Cada capa tiene una responsabilidad clara; entenderlas por separado y verlas trabajar juntas es lo que separa un despliegue estable de uno que se cae en el primer pico.",
        },
      ],
    },
    {
      id: "fuentes",
      eyebrow: "Referencias",
      title: "Fuentes oficiales",
      blocks: [
        {
          type: "paragraph",
          text: "Documentación vigente para profundizar en cada capa. Las APIs y features evolucionan rápido — valide siempre con la versión de release actual antes de comprometer arquitectura o timelines.",
        },
        {
          type: "sources",
          items: [
            {
              label: "Salesforce Digital Engagement — visión general",
              url: "https://www.salesforce.com/service/digital-engagement/",
            },
            {
              label: "Messaging for In-App and Web (MIAW) · Salesforce Help",
              url: "https://help.salesforce.com/s/articleView?id=sf.miaw_intro.htm",
            },
            {
              label: "Messaging Channels (WhatsApp, Apple, Messenger, SMS) · Help",
              url: "https://help.salesforce.com/s/articleView?id=sf.messaging_channels.htm",
            },
            {
              label: "MessagingSession · SObject Reference",
              url: "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingsession.htm",
            },
            {
              label: "ConversationEntry · SObject Reference",
              url: "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationentry.htm",
            },
            {
              label: "Omni-Channel · Setup y Routing",
              url: "https://help.salesforce.com/s/articleView?id=sf.omnichannel_intro.htm",
            },
            {
              label: "Agentforce · Building Service Agents (Developer Guide)",
              url: "https://developer.salesforce.com/docs/einstein/genai/guide/agent-overview.html",
            },
            {
              label: "Agent Actions · Salesforce Help",
              url: "https://help.salesforce.com/s/articleView?id=sf.copilot_actions.htm",
            },
            {
              label: "Service Cloud Voice · Help",
              url: "https://help.salesforce.com/s/articleView?id=sf.voice.htm",
            },
            {
              label: "Enhanced Messaging Console Components",
              url: "https://help.salesforce.com/s/articleView?id=sf.messaging_enhanced_components.htm",
            },
            {
              label: "Einstein Trust Layer · Architecture",
              url: "https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm",
            },
            {
              label: "Data Cloud · Unified Profile",
              url: "https://help.salesforce.com/s/articleView?id=sf.c360_a_data_cloud.htm",
            },
            {
              label: "Salesforce Architects · Well-Architected Framework",
              url: "https://architect.salesforce.com/well-architected",
            },
          ],
        },
      ],
    },
  ],
};

const headlessFeedback: Insight = {
  slug: "headless-feedback-management-salesforce",
  topic: "Headless Feedback Management",
  audience: ["executive", "architect", "deep"],
  industry: ["Cross-industry"],
  products: [
    "Feedback Management",
    "Salesforce Surveys",
    "Connect REST API",
    "Experience Cloud",
  ],
  region: ["Global"],
  heroEyebrow: "Postura técnica · Integración headless",
  title:
    "Headless Salesforce Feedback Management: cómo usar Salesforce como motor de encuesta y construir el frontend por fuera",
  subtitle:
    "Cómo pilotar una encuesta definida en Feedback Management — con páginas, ramificación, lógica condicional, preguntas requeridas e invitaciones — desde un frontend externo en React, Next.js o móvil, sin reimplementar el motor y sin bajar cada SObject a mano. Documento escrito para usted, desde la mirada de un arquitecto técnico en IA y Agentforce.",
  summary:
    "Salesforce Feedback Management expone un juego oficial de APIs REST (Connect REST API para participantes autenticados y una familia unAuth separada sobre el dominio de Omni-Channel Engagement) que permiten iniciar una respuesta, enviar respuestas por página y dejar que Salesforce decida server-side cuál es la siguiente página según las reglas de branching configuradas en Survey Builder. Ese contrato hace posible construir una experiencia visual completamente custom — React, Next.js, móvil o portal — mientras Salesforce sigue siendo dueño de la definición de encuesta, la ramificación, la persistencia en SurveyResponse / SurveyQuestionResponse y las invitaciones. Este documento revisa la superficie oficial de la API, verifica qué está soportado y qué no, compara reconstruir el motor a mano contra usar el API oficial, propone una arquitectura con BFF, y cierra con un POC concreto de cuatro páginas.",
  author: "Jonathan Gomez",
  authorRole: "Arquitecto técnico · IA & Agentforce",
  publishedAt: "2026-08-13",
  updatedAt: "2026-08-13",
  readingMinutes: 30,
  tags: [
    "Feedback Management",
    "Salesforce Surveys",
    "Connect REST API",
    "Headless",
    "Experience Cloud",
    "Integration Architecture",
    "React",
    "Next.js",
    "BFF",
    "OAuth",
  ],
  coverImage: {
    src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/05/AFDC-Overview-Story-TransformAnyTeam-Complete-Enterprise-Agentic-Platform.webp",
    alt: "Arquitectura de plataforma Salesforce con capas de datos, agentes y experiencia — base sobre la que se apoya un frontend headless de Feedback Management.",
    source: {
      label: "Salesforce · Agentforce Platform",
      url: "https://www.salesforce.com/agentforce/",
    },
  },
  sections: [
    {
      id: "resumen",
      eyebrow: "Statement técnico",
      title: "La tesis en una página",
      blocks: [
        {
          type: "statement",
          text: "Sí — Salesforce Feedback Management puede operarse como un motor de encuesta headless. Existe una superficie oficial de APIs REST (Connect REST API para participantes autenticados, y una familia unAuth Response API separada para participantes públicos) que permite iniciar una respuesta, enviar las respuestas de la página actual, pedir la siguiente página y dejar que Salesforce decida server-side cuál toca según la ramificación configurada en Survey Builder. Esa separación es real y está documentada. Lo que no debe hacer es reconstruir el motor bajando SurveyQuestion, SurveyQuestionChoice y SurveyPage vía SOQL: pierde branching, display logic, versionamiento y persistencia oficial en un solo movimiento.",
        },
        {
          type: "paragraph",
          text: "Este documento está escrito desde la mirada de un arquitecto técnico especializado en integración Salesforce y frontends externos. La audiencia son directores de plataforma, arquitectos de integración y líderes de producto digital que necesitan encuestas dentro de una experiencia propia (web, móvil, portal) sin renunciar a que Salesforce siga siendo el sistema de registro de la voz del cliente. No es una postura comercial: es una postura de ingeniería con verificación explícita contra la documentación oficial vigente.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Cómo leer este documento",
          text: "Con 5 minutos basta el statement, el mapa de endpoints y la recomendación final. Con 30 minutos recorre la superficie de API oficial, el flujo end-to-end, la diferencia entre page branching y display logic, la arquitectura de componentes del frontend, la decisión entre BFF y llamada directa, la comparación entre 'bajar SObjects' y 'usar la API', y el POC concreto de cuatro páginas que se puede implementar en un sprint.",
        },
        {
          type: "callout",
          tone: "note",
          title: "Alcance de verificación",
          text: "Cada afirmación técnica está anclada a la Salesforce Feedback Management Developer Guide vigente al momento de publicación. Donde la documentación oficial no confirma explícitamente un comportamiento (por ejemplo, la evaluación server-side de display logic a nivel pregunta), lo marco como 'requiere validación en org' en lugar de afirmarlo. La lista completa de fuentes está al final.",
        },
      ],
    },
    {
      id: "explicacion-terrenal",
      eyebrow: "Parte 0 · Para todos",
      title: "Sin tecnicismos: la analogía del restaurante",
      blocks: [
        {
          type: "statement",
          text: "Salesforce mantiene la cocina; usted pone el comedor. La receta, los ingredientes y el chef siguen siendo de Salesforce. Lo que cambia es el envase — no el contenido.",
        },
        {
          type: "paragraph",
          text: "Piense en Feedback Management como un restaurante que normalmente le sienta en su propio comedor: los formularios prefabricados que Salesforce arma por usted. En modo headless, el restaurante cierra el comedor al público pero deja la cocina funcionando. Usted pone su propio comedor — su web, su app móvil, un bot de WhatsApp, un kiosco, lo que sea — y le pide platillos a la cocina a través de una ventanilla (la API). La cocina cocina, valida, guarda y decide qué sigue en el menú. El cliente final se sienta en su espacio, pero come lo que salió de la misma cocina de siempre.",
        },
        {
          type: "paragraph",
          text: "Esa separación es la que hace posible que Salesforce siga siendo el sistema de registro de la voz del cliente aunque la persona nunca vea una pantalla de Salesforce. Reportes, dashboards, automatizaciones y trazabilidad siguen funcionando exactamente igual.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "En la cocina de Salesforce",
              title: "Lo que se queda del lado servidor",
              description:
                "El cerebro de la encuesta: reglas de 'si contesta X, salta a Y', preguntas que solo aparecen bajo cierta condición, campos obligatorios y traducciones. La memoria: cada respuesta se guarda en los mismos objetos de siempre. La sesión: Salesforce recuerda en qué página va cada persona. El vínculo con el contexto: la encuesta se puede amarrar al caso, la sesión de WhatsApp, la llamada de voz, la cuenta.",
              tone: "primary",
            },
            {
              eyebrow: "En su comedor",
              title: "Lo que le toca a usted",
              description:
                "Pintar las preguntas con su diseño propio en su canal (web, móvil, WhatsApp, voz). Un intermediario ligero (BFF) que traduzca entre su frontend y Salesforce — no es opcional, es la puerta segura a la cocina. Y dos botones: 'siguiente' y 'anterior'. La navegación real la decide el servidor.",
              tone: "success",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Las limitantes reales — sin endulzar",
        },
        {
          type: "list",
          items: [
            "Solo dos verbos de navegación: 'Next' y 'Back'. Nada de saltar tres páginas, guardar borrador y volver mañana con la vida resuelta, ni editar una respuesta anterior una vez que avanzó.",
            "La API oficial no expone todos los tipos de pregunta con contrato público confirmado. Ranking, Slider, Date/DateTime, Picklist y Scoring existen en la plataforma pero no todos tienen esquema publicado en la Business API — hay que validarlos org por org.",
            "El modo público-anónimo (unAuth) requiere licencia Feedback Management Growth. Sin esa licencia, solo puede encuestar a usuarios ya identificados.",
            "El navegador no puede llamar directo a Salesforce en modo unAuth por reglas de seguridad de dominio (CORS). Por eso el BFF es obligatorio — no es un lujo arquitectónico, es la puerta.",
            "La lógica vive del lado servidor. Si Salesforce no le devuelve la pregunta 4, su frontend no la puede adivinar ni forzar. Está atado al orden en que la cocina despacha.",
            "El momento en que la encuesta termina lo decide Salesforce, no usted. La 'página de gracias' se puede estilizar libremente, pero el punto final del flujo lo marca el servidor.",
          ],
        },
        {
          type: "callout",
          tone: "success",
          title: "En una frase",
          text: "Usted pone la cara bonita y el canal (web, WhatsApp, voz, quiosco). Salesforce pone el cerebro, la memoria y las reglas. Cambia el envase, no el contenido.",
        },
      ],
    },
    {
      id: "definicion",
      eyebrow: "Parte 1 · Marco",
      title: "Qué significa 'headless' aquí — y por qué importa",
      blocks: [
        {
          type: "paragraph",
          text: "Headless, aplicado a Feedback Management, significa una cosa concreta: Salesforce sigue siendo dueño de la definición y ejecución de la encuesta — encuesta, versión, páginas, preguntas, opciones, ramificación, invitaciones, respuestas — y la aplicación externa es dueña únicamente de la presentación y la experiencia. La aplicación no toma decisiones sobre el flujo de la encuesta; pregunta a Salesforce qué mostrar y le envía lo que el usuario respondió.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Salesforce (motor)",
              title: "Dueño de la lógica y del dato",
              description:
                "Survey y SurveyVersion. Pages, Questions y Choices. Page branching logic. Question display logic. Required flags. Merge fields. SurveyInvitation (creación y validación). SurveyResponse y SurveyQuestionResponse (persistencia). Idioma y traducciones. Reglas de fatiga si están configuradas en Feedback Management.",
              tone: "primary",
            },
            {
              eyebrow: "Frontend externo (experiencia)",
              title: "Dueño de la UX y del canal",
              description:
                "Look & feel completo. Componentes por tipo de pregunta. Responsive y accesibilidad. Animaciones y transiciones. Persistencia visual de progreso. Analítica de interacción (dwell time, abandono por página). Canal: web propia, app móvil, portal white-label, WebView embebida en app de partner.",
              tone: "success",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "El malentendido común",
          text: "Cuando un equipo pide 'quiero mi propio frontend para las encuestas de Salesforce', muchas veces lo primero que se implementa es una integración que consulta SurveyQuestion y SurveyQuestionChoice por SOQL o Objects REST y reconstruye el motor en TypeScript. Ese camino existe y funciona para casos triviales, pero rompe todo lo que hace valiosa la licencia de Feedback Management: branching, display logic, versionamiento seguro, invitaciones y merge fields. Esta postura es un argumento para no ir por ahí.",
        },
      ],
    },
    {
      id: "docs",
      eyebrow: "Parte 2 · Superficie oficial de la API",
      title: "Qué expone Salesforce hoy — endpoints, verbos y campos clave",
      blocks: [
        {
          type: "paragraph",
          text: "La Salesforce Feedback Management Developer Guide agrupa las APIs de respuesta bajo el nombre 'Business APIs'. Existen tres familias de endpoints y una utilidad de token para el caso público. Todas las URIs, verbos y nombres de campo listados en esta sección están tomados textualmente de la guía oficial vigente.",
        },
        {
          type: "heading",
          level: 3,
          text: "Familia 1 · Participantes autenticados (Bearer OAuth)",
        },
        {
          type: "table",
          headers: ["Recurso Connect REST", "Verbos", "Uso"],
          rows: [
            [
              "/connect/surveys/{surveyId}/survey-response",
              "POST · PATCH",
              "POST inicia una respuesta creando la invitación server-side con la configuración enviada en el body. PATCH envía las respuestas de la página actual y navega.",
            ],
            [
              "/connect/surveys/{surveyId}/invitation/{surveyInvitationId}/survey-response",
              "POST · PATCH",
              "Variante que usa una SurveyInvitation ya existente (creada previamente por Flow, invocable o Apex). Útil cuando la invitación se genera en un journey de negocio y el frontend solo la 'consume'.",
            ],
            [
              "/connect/surveys/{surveyId}/survey-invitation-emails",
              "POST",
              "Envío masivo de invitaciones por email a hasta 300 leads, contacts o users. No es parte del flujo de rendering, pero es la contraparte natural cuando la invitación llega por email.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "Detalle importante",
          text: "El endpoint autenticado usa surveyId (Salesforce Record Id de 18 caracteres) — no surveyDeveloperName. La invitación queda anclada a un Contact, Lead o User real en la org. Disponible desde API v56.0 (Winter '23). El campo navigationAction en el body de PATCH fue añadido en v57.0 (Spring '23).",
        },
        {
          type: "heading",
          level: 3,
          text: "Familia 2 · Participantes no autenticados (unAuth Response API)",
        },
        {
          type: "paragraph",
          text: "Esta familia no vive en el dominio estándar de Salesforce. Vive en el dominio de Omni-Channel Engagement — un host separado terminado en salesforce-scrt.com — bajo el prefijo /surveys/v1. Requiere Feedback Management Growth y habilitar explícitamente 'Unauthenticated Survey Participation' en Setup > Survey Settings.",
        },
        {
          type: "table",
          headers: ["Recurso unAuth", "Verbo", "Uso"],
          rows: [
            [
              "<MyDomain>.salesforce-scrt.com/surveys/v1/accessToken",
              "POST",
              "Emite un access token per-org (TTL 3600s) a partir del Organization Id de 18 caracteres. No es OAuth — es un token de aplicación propio de la unAuth API.",
            ],
            [
              "<MyDomain>.salesforce-scrt.com/surveys/v1/survey-response",
              "POST · PATCH",
              "Mismo patrón POST-inicia / PATCH-navega que la familia autenticada. El body requiere adicionalmente surveyDeveloperName e invitationUuid para reforzar la seguridad de la sesión.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "No es 'Experience Cloud + Guest User'",
          text: "Un error frecuente es asumir que las encuestas públicas se sirven poniendo el frontend detrás de un guest user de Experience Cloud y llamando la Connect REST estándar. No — Salesforce definió una API separada, en un host separado, con un token separado y con requisitos de sharing explícitos. Experience Cloud sigue apareciendo en el flujo, pero solo como la comunidad asociada a la invitación (referenciada por communityId), no como el vehículo de autenticación de la llamada.",
        },
        {
          type: "heading",
          level: 3,
          text: "Los tres campos que sostienen toda la sesión",
        },
        {
          type: "paragraph",
          text: "Cualquiera de las dos familias devuelve al iniciar la respuesta un trío de valores que el cliente debe conservar y echar de vuelta en cada PATCH. Sin ellos el servidor no reconoce la sesión.",
        },
        {
          type: "list",
          items: [
            "flowInterviewState — string opaco que representa el estado del flow interview server-side (Feedback Management ejecuta cada respuesta como un Flow interview). El cliente no lo interpreta; solo lo re-envía.",
            "invitationId — el Id de la SurveyInvitation asociada a esta respuesta (autenticada) o generada por la unAuth API (pública).",
            "invitationUuid — un identificador aleatorio adicional que la unAuth API exige en cada PATCH como refuerzo de seguridad. Solo aplica al camino público.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Resume: la respuesta puede pausarse y retomarse",
          text: "Desde API v63.0 (Winter '25), enviar shouldLoadPartiallyCmplSurvey: true en el POST inicial hace que Salesforce cargue una respuesta parcialmente completa y devuelva la página exacta donde el participante se quedó. Del lado del dato, SurveyResponse.Status incluye desde esa versión el valor PartiallyCompleted. Requiere licencia Starter o Growth.",
        },
        {
          type: "heading",
          level: 3,
          text: "navigationAction — el enum verdadero",
        },
        {
          type: "callout",
          tone: "critical",
          title: "Solo dos valores oficiales",
          text: "La documentación oficial define navigationAction con exactamente dos valores: 'Back' y 'Next'. No existe un 'Finish', 'Submit' o 'Save' documentado. La encuesta finaliza cuando el servidor responde con un Survey Thank You Page Output (con thankYouMessage y opcionalmente redirectUrl) en lugar de un Survey Question Page Output. Esa señal — el tipo del surveyPage devuelto — es cómo el cliente sabe que terminó.",
        },
      ],
    },
    {
      id: "flujo",
      eyebrow: "Parte 3 · Flujo end-to-end",
      title: "Cómo se ve una respuesta desde el primer clic hasta la Thank You",
      blocks: [
        {
          type: "paragraph",
          text: "Este es el flujo canónico para una encuesta multipágina con branching, usando el endpoint autenticado con invitación existente. El unAuth es idéntico en forma; solo cambia el host, el token y dos campos adicionales en el body (invitationUuid y surveyDeveloperName).",
        },
        {
          type: "ascii",
          title: "Ciclo POST-start · PATCH-next · Thank You",
          content: String.raw`
  ┌────────────────────────────────────────────────────────────────────┐
  │  Frontend  (React / Next.js / móvil)                               │
  └───────────────────────┬────────────────────────────────────────────┘
                          │  1. POST /survey-response         (start)
                          ▼
  ┌────────────────────────────────────────────────────────────────────┐
  │  Salesforce  ← devuelve Survey Description Output:                 │
  │    · responseId, invitationId, flowInterviewState                  │
  │    · surveyPage = Página 1 (label, name, surveyQuestions[])        │
  │    · navigationActions = ["Next"]                                  │
  └───────────────────────┬────────────────────────────────────────────┘
                          │  2. Renderiza Página 1 · usuario responde
                          │
                          │  3. PATCH /survey-response         (Next)
                          │     body: { navigationAction: "Next",      │
                          │             surveyPageResponses: {...} }   │
                          ▼
  ┌────────────────────────────────────────────────────────────────────┐
  │  Salesforce evalúa branching server-side según la respuesta        │
  │  ← devuelve Survey Response Output:                                │
  │    · flowInterviewState (nuevo)                                    │
  │    · surveyPage = Página 2 O Página 5 (según branching)            │
  │    · navigationActions = ["Next", "Back"]                          │
  └───────────────────────┬────────────────────────────────────────────┘
                          │  4. Repite PATCH por cada página
                          │
                          │  5. PATCH última página · Next
                          ▼
  ┌────────────────────────────────────────────────────────────────────┐
  │  Salesforce ← devuelve Survey Response Output con:                 │
  │    · surveyPage = Survey Thank You Page Output                     │
  │      (thankYouMessage, messageDescription, redirectUrl, urlButtons)│
  │    · navigationActions = []                                        │
  │  Persistencia:                                                     │
  │    · SurveyResponse.Status → Completed                             │
  │    · SurveyQuestionResponse por cada pregunta contestada           │
  └────────────────────────────────────────────────────────────────────┘
`,
        },
        {
          type: "heading",
          level: 3,
          text: "1 · POST inicial (start)",
        },
        {
          type: "ascii",
          title: "Request",
          content: String.raw`POST /services/data/v57.0/connect/surveys/0Kdxx0000000H46CAE/invitation/0Kixx0000004EsOCAU/survey-response
Host: yourInstance.my.salesforce.com
Authorization: Bearer <access_token>
Content-Type: application/json

{}
`,
        },
        {
          type: "ascii",
          title: "Response · Survey Description Output (conceptual, campos verbatim)",
          content: String.raw`{
  "status": "Success",
  "responseId": "0Myxx0000004CYqCAM",
  "invitationId": "0Kixx0000004EsOCAU",
  "flowInterviewState": "state1",
  "languageCode": "en",
  "navigationActions": ["Next"],
  "surveyDetail": {
    "label": "Post-purchase feedback",
    "name": "Post_purchase_feedback",
    "versionNumber": 3,
    "surveyPage": {
      "label": "Página 1",
      "name": "p_d84a...",
      "surveyQuestions": [
        {
          "name": "q_856a...",
          "label": "¿Actualmente eres cliente?",
          "questionType": "RadioButton",
          "isResponseRequired": true,
          "questionChoices": [
            { "name": "c_yes", "label": "Sí" },
            { "name": "c_no",  "label": "No" }
          ]
        }
      ]
    }
  },
  "errors": [],
  "warnings": []
}
`,
        },
        {
          type: "heading",
          level: 3,
          text: "2 · PATCH para navegar a la siguiente página",
        },
        {
          type: "ascii",
          title: "Request (autenticado)",
          content: String.raw`PATCH /services/data/v57.0/connect/surveys/0Kdxx.../invitation/0Kixx.../survey-response
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "flowInterviewState": "state1",
  "invitationId": "0Kixx0000004EsOCAU",
  "languageCode": "en",
  "navigationAction": "Next",
  "surveyPageResponses": {
    "questionResponses": [
      {
        "name": "q_856a...",
        "questionType": "RadioButton",
        "responses": [ { "name": "c_yes" } ]
      }
    ]
  }
}
`,
        },
        {
          type: "ascii",
          title: "Response · Survey Response Output (Salesforce decidió la siguiente página)",
          content: String.raw`{
  "status": "Success",
  "responseId": "0Myxx0000004CYqCAM",
  "invitationId": "0Kixx0000004EsOCAU",
  "flowInterviewState": "state2",
  "languageCode": "en",
  "navigationActions": ["Next", "Back"],
  "surveyPage": {
    "label": "Página 2 — datos de tu experiencia",
    "name": "p_c73e...",
    "surveyQuestions": [
      {
        "name": "q_ab12...",
        "label": "¿Qué productos usaste esta semana?",
        "questionType": "MultiChoice",
        "isResponseRequired": true,
        "questionChoices": [
          { "name": "c_p1", "label": "Producto A" },
          { "name": "c_p2", "label": "Producto B" },
          { "name": "c_p3", "label": "Producto C" }
        ]
      },
      {
        "name": "q_cd34...",
        "label": "Del 0 al 10, ¿qué tan probable es que nos recomiendes?",
        "questionType": "NPS",
        "isResponseRequired": true,
        "minScale": 0,
        "maxScale": 10
      }
    ]
  },
  "errors": []
}
`,
        },
        {
          type: "heading",
          level: 3,
          text: "3 · PATCH final — Salesforce responde con la Thank You page",
        },
        {
          type: "ascii",
          title: "Response del último PATCH",
          content: String.raw`{
  "status": "Success",
  "responseId": "0Myxx0000004CYqCAM",
  "flowInterviewState": "final",
  "navigationActions": [],
  "surveyPage": {
    "label": "Gracias",
    "name": "p_thanks",
    "thankYouMessage": "Gracias por tu tiempo.",
    "messageDescription": "Tu opinión fue registrada correctamente.",
    "redirectUrl": "https://miempresa.com/gracias",
    "urlButtons": [
      { "label": "Volver al inicio", "url": "https://miempresa.com" }
    ]
  }
}
`,
        },
        {
          type: "callout",
          tone: "success",
          title: "Cómo detectar 'terminó' desde el cliente",
          text: "El cliente detecta finalización por la forma del surveyPage devuelto: si trae thankYouMessage / messageDescription / redirectUrl es un Survey Thank You Page Output y la respuesta se cerró. Si trae surveyQuestions[] es una Survey Question Page Output y hay más navegación posible. No hay un booleano 'isFinished' — hay una polimorfía de tipo.",
        },
      ],
    },
    {
      id: "branching-display",
      eyebrow: "Parte 4 · Lógica condicional",
      title: "Page branching vs question display logic — qué evalúa Salesforce y qué le toca al frontend",
      blocks: [
        {
          type: "paragraph",
          text: "Esta es la parte donde se juega la propuesta técnica completa. La pregunta operativa es: ¿puedo evitar reimplementar reglas condicionales en React? La respuesta corta es sí para page branching (confirmado por la forma del contrato) y muy probablemente sí para display logic, aunque este último no está confirmado verbatim en la documentación pública.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Page Branching Logic",
              title: "Regla: 'si Q1 = Sí, ir a Página 2; si no, ir a Página 5'",
              description:
                "Se configura en Survey Builder a nivel página. Cambia qué página aparece a continuación en función de las respuestas ya enviadas. Es una decisión de flujo — determina el orden de navegación.",
              tone: "primary",
            },
            {
              eyebrow: "Question Display Logic",
              title: "Regla: 'muestra Q3 solo si Q2 = A o B'",
              description:
                "Se configura a nivel pregunta. No cambia la página siguiente — cambia qué preguntas dentro de la página actual son visibles. Es una decisión de visibilidad — determina qué se ve en una misma pantalla.",
              tone: "violet",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Page branching — resuelto server-side (confirmado por contrato)",
        },
        {
          type: "paragraph",
          text: "La forma del contrato lo hace obvio: la respuesta de PATCH contiene un surveyPage con label, name y surveyQuestions[] — pero no contiene reglas, ni un nextPage lookup, ni metadata condicional. El frontend no tiene la información necesaria para decidir la siguiente página. Y aún así, al enviar el PATCH con navigationAction: Next, el servidor devuelve la página correcta. La única forma en que eso funciona es que Salesforce evalúa la ramificación del lado del servidor. La feature table oficial confirma explícitamente que 'Apply branching logic' y 'Page branching logic based on merge fields' están en las tres licencias (Response Pack, Starter y Growth).",
        },
        {
          type: "callout",
          tone: "success",
          title: "Consecuencia práctica para el frontend",
          text: "Nunca escriba if (answer === 'yes') goToPage(2) en su código de React. Envíe la respuesta con navigationAction: Next y renderice lo que Salesforce le devuelva. Su código de navegación se reduce a: 'si el response.surveyPage tiene surveyQuestions[], renderiza; si tiene thankYouMessage, muestra la pantalla de agradecimiento'. Punto.",
        },
        {
          type: "heading",
          level: 3,
          text: "Question display logic — muy probablemente server-side (requiere validación)",
        },
        {
          type: "paragraph",
          text: "El schema oficial de Survey Question Output expone exactamente seis campos: description, isResponseRequired, label, name, questionType y responseDataType. No hay un campo dependsOn, displayIf ni visibility. Eso deja dos hipótesis: (a) Salesforce filtra server-side las preguntas ocultas y solo devuelve las visibles en surveyQuestions[], o (b) la lógica de display no está soportada vía API y solo funciona en el renderer nativo de Salesforce. La evidencia circunstancial — que la feature aparece publicitada como 'Dynamic Surveys' en las licencias Starter y Growth y que el schema no expone reglas al cliente — sugiere fuertemente la opción (a), pero la documentación pública no lo confirma con una frase textual.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Cómo lo confirmo en el POC",
          text: "Construya una encuesta con dos preguntas en la misma página: Q2 debe aparecer solo si Q1 responde 'Sí'. Responda 'No' a Q1 y envíe PATCH. Observe si el response de PATCH devuelve Q2 en surveyQuestions[] o no. Si Salesforce filtra Q2, hipótesis (a) confirmada — y no necesita implementar display logic en el frontend. Si Salesforce devuelve Q2 igual, la responsabilidad se traslada al cliente y tendrá que decidir si vale la pena.",
        },
        {
          type: "heading",
          level: 3,
          text: "Lo que sí queda del lado del frontend, siempre",
        },
        {
          type: "list",
          items: [
            "Validación de required en la UI antes de mandar PATCH — para no incurrir en un 400 evitable. El campo isResponseRequired ya viene en cada Survey Question Output.",
            "Formato local: máscaras de texto, orden de opciones en radio, límite de caracteres visual, contadores. Nada de esto llega desde la API — es UX pura.",
            "Estado transicional entre PATCHs: spinner, progreso, animación de página. La API no maneja transitions.",
            "Persistencia optimista del último borrador local antes de mandar el PATCH — por si hay pérdida de red. Independiente del partial-save server-side de v63.0+.",
            "Analítica de interacción: dwell time, número de cambios de respuesta, abandono por pregunta. Nada de esto va a Salesforce a menos que usted lo mande explícito.",
          ],
        },
      ],
    },
    {
      id: "frontend",
      eyebrow: "Parte 5 · Frontend",
      title: "Cómo se ve la arquitectura de componentes del cliente",
      blocks: [
        {
          type: "paragraph",
          text: "El árbol de componentes es sencillo porque el motor no está en el frontend. Solo hay un contenedor que orquesta el estado de sesión, un renderer de página que itera por surveyQuestions[] y un dispatcher por tipo de pregunta. Ese es todo el shape.",
        },
        {
          type: "ascii",
          title: "Árbol de componentes React",
          content: String.raw`SurveyContainer
    │  · guarda { invitationId, invitationUuid?, flowInterviewState, responseId }
    │  · maneja fetch a start / next / back
    │  · decide si render <SurveyPage /> o <ThankYouPage />
    │
    ├── SurveyPage
    │     │  · recibe surveyQuestions[]
    │     │  · valida required antes de habilitar 'Next'
    │     │  · muestra 'Back' cuando navigationActions incluye "Back"
    │     │
    │     └── QuestionRenderer   (por cada pregunta)
    │           │  switch(questionType)
    │           │
    │           ├── <SingleChoice />       questionType = "RadioButton"
    │           ├── <MultiChoice />        questionType = "MultiChoice"
    │           ├── <BooleanYesNo />       questionType = "Boolean"
    │           ├── <Rating />             questionType = "Rating"
    │           ├── <NPS />                questionType = "NPS"
    │           ├── <TextInput />          questionType = "ShortText"
    │           ├── <TextArea />           questionType = "FreeText"
    │           └── <Unsupported />        fallback + telemetría
    │
    └── ThankYouPage
          · label · thankYouMessage · messageDescription · redirectUrl · urlButtons[]
`,
        },
        {
          type: "heading",
          level: 3,
          text: "Dispatcher por tipo de pregunta (TypeScript)",
        },
        {
          type: "ascii",
          title: "QuestionRenderer.tsx (pseudocódigo)",
          content: String.raw`type Question = {
  name: string;
  label: string;
  questionType:
    | "RadioButton"
    | "MultiChoice"
    | "Boolean"
    | "Rating"
    | "NPS"
    | "ShortText"
    | "FreeText";
  isResponseRequired: boolean;
  questionChoices?: { name: string; label: string }[];
  minScale?: number;
  maxScale?: number;
};

export function QuestionRenderer({ question, value, onChange }: Props) {
  switch (question.questionType) {
    case "RadioButton":
      return <SingleChoice question={question} value={value} onChange={onChange} />;
    case "MultiChoice":
      return <MultiChoice   question={question} value={value} onChange={onChange} />;
    case "Boolean":
      return <BooleanYesNo  question={question} value={value} onChange={onChange} />;
    case "Rating":
      return <Rating        question={question} value={value} onChange={onChange} />;
    case "NPS":
      return <NPS           question={question} value={value} onChange={onChange} />;
    case "ShortText":
      return <TextInput     question={question} value={value} onChange={onChange} />;
    case "FreeText":
      return <TextArea      question={question} value={value} onChange={onChange} />;
    default:
      // Nunca falle silencioso: logueé el tipo y muestre un placeholder claro.
      return <Unsupported type={question.questionType} />;
  }
}
`,
        },
        {
          type: "heading",
          level: 3,
          text: "Contrato uniforme de respuesta hacia arriba",
        },
        {
          type: "paragraph",
          text: "Cada componente hoja emite el mismo shape hacia arriba: un objeto con name (nombre API de la pregunta), questionType (para que el mapper reconstruya el questionResponse correcto) y ya sea responses[] (array de choice names) para preguntas de selección o responseValue (string o entero) para texto y NPS. Ese mapper es la única pieza no trivial del cliente — y no tiene reglas, solo forma.",
        },
        {
          type: "ascii",
          title: "buildSurveyPageResponses.ts (conceptual)",
          content: String.raw`export function buildSurveyPageResponses(state: Record<string, any>, questions: Question[]) {
  return {
    questionResponses: questions.map((q) => {
      const raw = state[q.name];
      switch (q.questionType) {
        case "RadioButton":
        case "Boolean":
        case "Rating":
          return { name: q.name, questionType: q.questionType, responses: [{ name: raw }] };

        case "MultiChoice":
          return {
            name: q.name,
            questionType: q.questionType,
            responses: (raw as string[]).map((n) => ({ name: n })),
          };

        case "NPS":
          return { name: q.name, questionType: q.questionType, responseValue: Number(raw) };

        case "ShortText":
        case "FreeText":
          return { name: q.name, questionType: q.questionType, responseValue: String(raw) };
      }
    }),
  };
}
`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Design tokens y accesibilidad",
          text: "El frontend externo hereda toda la ventaja de tener control total: aplicar sus propios design tokens, WCAG 2.2 AA, componentes accesibles con roles ARIA correctos, dark mode, densidad ajustable, animaciones que respetan prefers-reduced-motion, i18n con las traducciones que Salesforce ya devuelve por languageCode. Esa es exactamente la razón para no usar el renderer nativo.",
        },
      ],
    },
    {
      id: "auth-vs-unauth",
      eyebrow: "Parte 6 · Participantes",
      title: "Autenticado vs no autenticado — dos APIs, dos hosts, dos contratos",
      blocks: [
        {
          type: "paragraph",
          text: "La decisión entre autenticado y no autenticado no es cosmética. Cambia la API que usa, el host donde vive, cómo obtiene el token, qué edición de Feedback Management necesita y qué configuración de sharing debe existir en la org. Esta tabla resume las diferencias reales.",
        },
        {
          type: "table",
          headers: ["Dimensión", "Autenticado", "No autenticado (unAuth)"],
          rows: [
            [
              "Host",
              "yourInstance.my.salesforce.com",
              "yourInstance.my.salesforce-scrt.com (Omni-Channel Engagement URL)",
            ],
            [
              "Prefijo",
              "/services/data/vXX.0/connect/surveys/…",
              "/surveys/v1/…",
            ],
            [
              "Autenticación",
              "OAuth 2.0 estándar — Authorization: Bearer <access_token>",
              "Access token per-org emitido por /surveys/v1/accessToken usando Organization Id · TTL 3600s · header Authorization: Bearer <accessToken>",
            ],
            [
              "Identidad del participante",
              "Debe ser un User (interno o Experience Cloud) o vincularse a Contact / Lead vía invitación",
              "No requiere identidad Salesforce. La invitación se genera contra un Contact o Lead (los User no se soportan en unAuth)",
            ],
            [
              "Edición mínima requerida",
              "Feedback Management Starter o Growth",
              "Feedback Management Growth (obligatorio)",
            ],
            [
              "Body extra requerido",
              "flowInterviewState, invitationId, navigationAction, surveyPageResponses, languageCode?",
              "Los mismos + invitationUuid + surveyDeveloperName",
            ],
            [
              "Sharing / configuración",
              "Perfiles y permisos estándar del User o Experience Cloud site",
              "Encuesta compartida al perfil Guest User · sharing de merge-field records · Setup > Survey Settings > Unauthenticated Survey Participation habilitado",
            ],
            [
              "Rate limits documentados",
              "5,400 POST/min · 2,700 PATCH/min a nivel org",
              "3,600 POST/min · 1,800 PATCH/min a nivel org",
            ],
            [
              "Content-Type aceptado",
              "application/json",
              "application/json (verbatim: 'only accepts Content-Type: application/json')",
            ],
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Cuál elegir en cada caso",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Autenticado",
              title: "Cuando el participante ya es alguien conocido",
              description:
                "Portal de clientes con login, App móvil con sesión, empleado en una intranet, agente en el Service Console, contacto que abre un link de invitación con el token asociado a su SurveyInvitation. La invitación puede haber sido generada por Flow, invocable, journey de Marketing Cloud o llamada directa al endpoint POST survey-invitation-emails.",
              tone: "primary",
            },
            {
              eyebrow: "No autenticado",
              title: "Cuando la encuesta se sirve en abierto",
              description:
                "Landing pública, encuesta post-checkout embebida en el sitio corporativo, QR en tienda física, campaña de captura de leads con incentivo, encuesta de investigación de mercado. El participante llega sin login, y aún así la respuesta debe quedar asociada a un Contact o Lead (nunca a un User, restricción explícita).",
              tone: "violet",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "El sharing es la trampa más común del camino unAuth",
          text: "La encuesta debe estar compartida al perfil Guest User vía Sharing Settings. Si además usa merge fields que apuntan a records (Account, Contact, Case), esos records también deben estar compartidos al Guest User, y el nivel de acceso de merge-field debe estar configurado como 'System Context - Enforce record-level access'. Es la causa número uno de un 403 silencioso en producción con una encuesta que funcionaba perfecto desde el Survey Builder.",
        },
      ],
    },
    {
      id: "bff",
      eyebrow: "Parte 7 · Integración",
      title: "¿Llamar Salesforce directo desde el browser, o pasar por un BFF?",
      blocks: [
        {
          type: "paragraph",
          text: "La pregunta se responde sola en cuanto se listan los requisitos reales. Cualquier llamada al camino autenticado exige un access token OAuth — ese token no puede vivir en el bundle de JavaScript sin que un atacante lo cosecha en la primera visita. En el camino unAuth, el token es 'per-org' — filtrarlo compromete todas las encuestas públicas de la org. Y encima hay dos hosts distintos (salesforce.com y salesforce-scrt.com) sin evidencia oficial de whitelist CORS para un third-party origin. La conclusión es directa: pase por un BFF.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Sin BFF (browser → SF)",
              title: "Antipatrón",
              description:
                "OAuth token expuesto en el cliente. Access token unAuth expuesto en el cliente. CORS resuelto ad-hoc con extensiones o proxies frágiles. Log de errores del cliente en consola del usuario final. Rotación de credenciales imposible sin redeploy del bundle. Auditoría distribuida entre origins que no controlas.",
              tone: "warn",
            },
            {
              eyebrow: "Con BFF (browser → BFF → SF)",
              title: "Camino recomendado",
              description:
                "El BFF guarda el client_id / client_secret / refresh_token en variables de entorno del servidor. Emite tokens de sesión cortos hacia el navegador con solo lo mínimo necesario. Concentra retries, rate limiting, logging estructurado y feature flags. Aísla al cliente del host de Salesforce y evita CORS de raíz.",
              tone: "success",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Superficie mínima del BFF",
        },
        {
          type: "ascii",
          title: "Endpoints públicos del BFF hacia el frontend",
          content: String.raw`POST   /api/surveys/{surveyDeveloperName}/start
       ├─ crea la invitación (autenticada o unAuth según el flujo)
       ├─ traduce a Salesforce y guarda { invitationId, invitationUuid?, flowInterviewState }
       └─ devuelve al cliente { pageId, questions[], canGoBack, canGoNext }

PATCH  /api/surveys/{surveyDeveloperName}/next
       ├─ recibe answers[] del cliente
       ├─ arma el surveyPageResponses.questionResponses[] correcto
       ├─ PATCH a Salesforce con navigationAction: "Next"
       └─ devuelve { pageId, questions[], canGoBack, canGoNext }  · O  { finished: true, thankYou }

PATCH  /api/surveys/{surveyDeveloperName}/back
       └─ igual que /next pero con navigationAction: "Back"

GET    /api/surveys/{surveyDeveloperName}/state
       └─ (opcional) devuelve la página actual sin navegar — útil tras refresh del browser
`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Sesión del lado del BFF, no del lado del cliente",
          text: "El BFF debería guardar el trío (invitationId, invitationUuid, flowInterviewState) en una sesión server-side (cookie httpOnly + Redis, o un session token firmado). Nunca en localStorage. Así, si un usuario abre otra pestaña o refresca, el BFF sabe reanudar sin exponer estado de encuesta al cliente. Bonus: con partial-save de v63.0+, el BFF puede reconstruir el estado desde Salesforce si perdió la sesión local.",
        },
        {
          type: "heading",
          level: 3,
          text: "Qué NO debe hacer el BFF",
        },
        {
          type: "list",
          items: [
            "No debe reinterpretar branching ni display logic. Su rol es fielmente pasar respuestas y devolver páginas.",
            "No debe cachear el schema de la encuesta indefinidamente. La SurveyVersion activa puede cambiar; una versión cacheada rompe la respuesta en vuelo si el usuario tarda entre pageviews.",
            "No debe traducir preguntas. Salesforce ya lo hace por languageCode — el BFF solo forwardea.",
            "No debe agregar validación de negocio propia (ej: aceptar o rechazar una respuesta según reglas propias). Si necesita eso, es porque la encuesta está mal diseñada — corríjala en Survey Builder.",
            "No debe persistir respuestas fuera de Salesforce. La verdad vive en SurveyResponse. Si necesita observabilidad, envíe eventos de journey (start / page-completed / abandon) a su plataforma de analítica, no las respuestas mismas.",
          ],
        },
      ],
    },
    {
      id: "opcion-a-vs-b",
      eyebrow: "Parte 8 · Decisión clave",
      title: "Bajar los SObjects a mano vs. usar la API oficial — comparación honesta",
      blocks: [
        {
          type: "paragraph",
          text: "Casi cualquier equipo que ataca este problema por primera vez propone la Opción A (bajar SurveyQuestion / SurveyQuestionChoice / SurveyPage con SOQL o Objects REST y armar el motor en el frontend). Es una tentación entendible porque el modelo de datos es transparente y las queries salen rápidas en el Developer Console. La Opción B (usar la Business API — Survey Response Connect API y su gemela unAuth) parece 'menos flexible' porque el frontend recibe una página a la vez. Esta comparación es lo que necesita ver alguien antes de decidir cuál camino toma.",
        },
        {
          type: "table",
          headers: [
            "Dimensión",
            "Opción A · Reconstruir con SObjects",
            "Opción B · Business API oficial",
          ],
          rows: [
            [
              "Branching",
              "Debe reimplementar toda la lógica de ramificación en TypeScript, replicando lo que hace Survey Builder. Cualquier cambio en el builder requiere sincronizar código.",
              "Salesforce evalúa server-side. El frontend nunca ve la regla — recibe la página correcta.",
            ],
            [
              "Display logic",
              "Debe interpretar reglas condicionales de visibilidad. La API de Objects no expone estas reglas de forma limpia.",
              "Muy probablemente resuelto server-side (verificar en POC). Su código no lo toca.",
            ],
            [
              "Versionamiento",
              "Cada publish de una nueva SurveyVersion puede romper el mapping. Debe manejar la migración de respuestas parciales.",
              "Cada invitación queda anclada a una SurveyVersion. Salesforce garantiza la coherencia de la sesión.",
            ],
            [
              "Merge fields",
              "No los ejecuta — necesita re-implementar el motor de merge y traer los records referenciados desde Salesforce.",
              "Salesforce entrega el label de la pregunta ya renderizado con merge fields resueltos.",
            ],
            [
              "Persistencia",
              "Debe crear SurveyResponse y SurveyQuestionResponse a mano via DML o Composite API. Fácil equivocarse en el shape.",
              "Salesforce persiste automáticamente. Fila por respuesta, fila por pregunta contestada.",
            ],
            [
              "Invitaciones",
              "Debe generar SurveyInvitation, calcular UUID, validar expiración y unicidad.",
              "Salesforce crea la invitación en el POST inicial (o consume una existente creada por Flow / invocable).",
            ],
            [
              "Idiomas",
              "Debe traer traducciones desde el objeto TranslationValue asociado y aplicarlas en cliente.",
              "El endpoint respeta languageCode y devuelve labels traducidos si la traducción existe en la encuesta.",
            ],
            [
              "Partial-save / resume",
              "Debe diseñarlo. No hay 'PartiallyCompleted' semántico si no lo emula.",
              "shouldLoadPartiallyCmplSurvey (v63.0+) más SurveyResponse.Status = PartiallyCompleted lo hacen nativo.",
            ],
            [
              "Seguridad de participantes públicos",
              "El equipo diseña autenticación y anti-abuso desde cero.",
              "unAuth Response API + Sharing Guest User + token TTL 3600s ya está pensado.",
            ],
            [
              "Esfuerzo inicial",
              "Alto. Fácilmente 6–10 semanas de ingeniería + QA para llegar a paridad funcional con el motor nativo.",
              "Bajo. Un sprint alcanza para un POC bien hecho.",
            ],
            [
              "Mantenimiento",
              "Alto. Cada feature nueva en Feedback Management no llega gratis.",
              "Bajo. Nuevas capacidades del motor (por ejemplo, merge fields nuevos) llegan sin código adicional.",
            ],
            [
              "Flexibilidad de UX",
              "Máxima. Puede reordenar preguntas de una página, romper con la estructura de páginas del builder, dividir preguntas entre pantallas.",
              "Alta pero acotada al contrato: una página por request, orden respetado por el server. Puede estilizar libremente cada pregunta.",
            ],
            [
              "Dependencia de Salesforce",
              "Alta pero implícita — cada vez que el builder cambia, el código debe adaptarse.",
              "Alta y explícita — Salesforce es el motor y el sistema de registro. Contrato bien definido.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "success",
          title: "Recomendación clara",
          text: "Opción B, la Business API oficial de Feedback Management, es el camino correcto para el 95% de los casos empresariales. La Opción A solo tiene sentido cuando el equipo necesita salirse deliberadamente del modelo de páginas (por ejemplo, una encuesta conversacional donde cada pregunta es un turno de chat) — y aún así, se recomienda usar la API oficial para persistencia y solo customizar el rendering.",
        },
      ],
    },
    {
      id: "persistencia",
      eyebrow: "Parte 9 · Persistencia",
      title: "Dónde terminan las respuestas — y por qué eso importa",
      blocks: [
        {
          type: "paragraph",
          text: "Usar la Business API oficial no rompe el modelo de datos estándar. Todo lo que se envíe por PATCH termina en los mismos objetos que popularía una respuesta enviada por el renderer nativo de Salesforce. Esa es una de las razones por las que la Opción B es tan valiosa: no se está construyendo un silo — se está alimentando el sistema de registro.",
        },
        {
          type: "ascii",
          title: "Cadena de objetos estándar",
          content: String.raw`Survey                        · plantilla del cuestionario
  │
  └── SurveyVersion           · versión publicada (cada publish crea una nueva)
        │
        ├── SurveyPage        · páginas de esa versión
        │     │
        │     └── SurveyQuestion       · preguntas de esa página
        │           │
        │           └── SurveyQuestionChoice
        │
        └── SurveyInvitation  · invitación a un Contact / Lead / User específico
              │
              └── SurveyResponse       · una fila por respuesta
                    │
                    └── SurveyQuestionResponse  · una fila por pregunta contestada
`,
        },
        {
          type: "callout",
          tone: "note",
          title: "SurveyPageResponse NO es un objeto persistido",
          text: "Aunque el body de la Business API usa la estructura surveyPageResponses.questionResponses[], SurveyPageResponse no es un objeto estándar de la plataforma. Es solamente la forma del payload en la API. Los datos persisten en SurveyResponse (una fila por respuesta completa) y SurveyQuestionResponse (una fila por pregunta contestada). No busque un objeto SurveyPageResponse en Setup — no existe.",
        },
        {
          type: "heading",
          level: 3,
          text: "Consecuencias de que la persistencia sea la estándar",
        },
        {
          type: "list",
          items: [
            "Los dashboards de Customer Lifecycle Analytics siguen funcionando sin cambios — se alimentan de los mismos objetos.",
            "Data Mapper puede seguir disparando acciones al recibir SurveyQuestionResponse (por ejemplo: 'si NPS < 6, abre un Case y asigna al gerente de cuenta').",
            "Las Intelligent Survey Reminders siguen operando sobre SurveyInvitation.",
            "Reportes y list views existentes no requieren migración.",
            "La integración a Data Cloud vía Data Mapper y las políticas de retention estándar funcionan igual.",
            "Cualquier automatización (Flow, Trigger, Process, invocable) que ya escuche cambios en SurveyResponse sigue viva.",
          ],
        },
      ],
    },
    {
      id: "arquitectura",
      eyebrow: "Parte 10 · Arquitectura final",
      title: "Vista lógica de una solución headless de extremo a extremo",
      blocks: [
        {
          type: "paragraph",
          text: "Esta es la arquitectura de referencia. Muestra roles y fronteras de responsabilidad — no productos puntuales. Cada capa es explícita sobre qué le toca hacer y qué no debe intentar hacer.",
        },
        {
          type: "ascii",
          title: "Arquitectura headless · Salesforce Feedback Management + Frontend externo",
          content: String.raw`┌────────────────────────────────────────────────────────────────────────────────┐
│                                 SALESFORCE                                     │
│                        (Motor de encuesta · Sistema de registro)               │
│                                                                                │
│                            Survey Builder / Feedback Management                │
│                                        │                                       │
│         Survey → SurveyVersion → SurveyPage → SurveyQuestion → Choice          │
│                                        │                                       │
│                     Page branching  ·  Question display logic                  │
│                     Required flags  ·  Merge fields  ·  Traducciones           │
│                                        │                                       │
│                             SurveyInvitation                                   │
│                                        │                                       │
│                          Business API (Connect REST)                           │
│                     /connect/surveys/…/survey-response                         │
│                     salesforce-scrt.com/surveys/v1/…                           │
│                                        │                                       │
│                     SurveyResponse  ·  SurveyQuestionResponse                  │
│                                        │                                       │
│                     Data Mapper → Case, Task, Flow, Data Cloud                 │
└────────────────────────────────────┬───────────────────────────────────────────┘
                                     │  POST /survey-response  (start)
                                     │  PATCH /survey-response (Next / Back)
                                     ▼
┌────────────────────────────────────────────────────────────────────────────────┐
│                                 BACKEND / BFF                                  │
│                    (Broker seguro · Sesión · Observabilidad)                   │
│                                                                                │
│      OAuth 2.0 client-credentials / JWT bearer  ·  Token unAuth per-org        │
│      Sesión server-side (httpOnly cookie + Redis) con:                         │
│                    invitationId · invitationUuid · flowInterviewState          │
│                                                                                │
│      Endpoints públicos hacia el cliente:                                      │
│        POST   /api/surveys/{name}/start                                        │
│        PATCH  /api/surveys/{name}/next                                         │
│        PATCH  /api/surveys/{name}/back                                         │
│        GET    /api/surveys/{name}/state                                        │
│                                                                                │
│      Responsabilidades: normalización · retries · rate limit · logging         │
│      Prohibido: reinterpretar branching · cachear schema · validar negocio     │
└────────────────────────────────────┬───────────────────────────────────────────┘
                                     │  Payload normalizado (page + questions)
                                     ▼
┌────────────────────────────────────────────────────────────────────────────────┐
│                              CUSTOM FRONTEND                                   │
│                        (Look & feel · UX · Canal)                              │
│                                                                                │
│        SurveyContainer                                                         │
│          ├── SurveyPage                                                        │
│          │     └── QuestionRenderer                                            │
│          │           ├── SingleChoice   MultiChoice   BooleanYesNo             │
│          │           ├── Rating         NPS                                    │
│          │           └── TextInput      TextArea      (Unsupported fallback)   │
│          └── ThankYouPage                                                      │
│                                                                                │
│      Responsabilidades: rendering · validación required en UI · a11y · i18n    │
│      Prohibido: mantener el mapa de branching · mutar SurveyQuestion           │
└────────────────────────────────────────────────────────────────────────────────┘
`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Lectura del diagrama",
          text: "Las flechas son unidireccionales por diseño. El frontend nunca habla directo con Salesforce y nunca deriva reglas del schema. El BFF no toma decisiones de flujo — es un traductor con memoria de sesión. Salesforce es la única fuente de verdad sobre qué debe mostrarse a continuación.",
        },
      ],
    },
    {
      id: "riesgos",
      eyebrow: "Parte 11 · Riesgos y limitaciones",
      title: "Lo que la documentación oficial soporta — y lo que no",
      blocks: [
        {
          type: "paragraph",
          text: "Ningún approach técnico es completo sin sus zonas grises. Esta tabla clasifica cada aspecto contra la documentación oficial vigente y los hallazgos empíricos del POC de campo. Los estados usan cuatro niveles: soportado (afirmación oficial verificada o probada), parcialmente soportado (docs contienen matices que hay que respetar), requiere validación (evidencia circunstancial pero sin confirmación explícita), no soportado (contradice la documentación o excede el contrato).",
        },
        {
          type: "callout",
          tone: "critical",
          title: "Hallazgos empíricos del POC de agosto 2026 — restricciones que la doc pública no anticipa",
          text: "El POC de referencia (implementado sobre una org Enterprise real con Feedback Management Growth) reveló restricciones importantes del path unAuth que la documentación no deja claras. (1) SurveyType: la unAuth Response API rechaza Standard Survey con INVALID_INPUT_COMBINATION — solo acepta Basic y una variante 'Conversational' que aparece en el mensaje de error pero NO está en las docs públicas ni en el picklist SurveyType de orgs estándar (parece feature en pilot/EA). (2) Basic Survey no soporta page branching ni question display logic — es lineal por diseño según la Object Reference verbatim; usarla para headless web anula esos dos features del insight original. (3) surveyPageResponses.name es requerido en cada PATCH aunque el brief lo describe como 'reserved for future use'. (4) questionResponses[] debe incluir una entrada por cada pregunta de la página incluso las no contestadas — Salesforce responde 'Specify the same number of questions in the survey and the input representation' si falta alguna. (5) La sesión (invitationId + invitationUuid + flowInterviewState) no cabe en una cookie (~4.8KB comprimida vs ~4KB de límite del browser) — hay que usar session store server-side con solo un ID corto en la cookie.",
        },
        {
          type: "table",
          headers: ["Aspecto", "Estado", "Comentario"],
          rows: [
            [
              "Tipos: RadioButton, MultiChoice, Boolean, Rating, NPS, ShortText, FreeText",
              "Soportado",
              "Documentados con ejemplos de request y response en la Feedback Management Developer Guide.",
            ],
            [
              "Tipos: Date, DateTime, Ranking, Slider, Scoring, Picklist",
              "Requiere validación",
              "Existen en el objeto SurveyQuestionScore, pero no hay ejemplos de Business API para estos tipos. Validar en POC si aparecen en surveyQuestions[] o si el server los omite.",
            ],
            [
              "Matrix questions",
              "Requiere validación",
              "Disponibles en Starter y Growth según feature table, pero sin schema Connect REST publicado.",
            ],
            [
              "Attachment questions",
              "Requiere validación",
              "Disponibles en Starter y Growth, pero el upload de archivos vía Business API no está documentado en los mismos ejemplos.",
            ],
            [
              "Page branching logic",
              "Parcialmente soportado",
              "Server evalúa server-side EN Standard Survey. Pero: Standard es rechazado por la unAuth API — el path unAuth solo acepta Basic, y Basic explícitamente NO soporta page branching (verbatim en Object Reference). Vía: usar path autenticado con Standard, o esperar activación de Conversational Survey.",
            ],
            [
              "Question display logic",
              "Parcialmente soportado",
              "Igual que branching: Standard lo soporta, Basic no. La Object Reference lista display logic entre lo que Basic excluye explícitamente. En path autenticado con Standard debería funcionar server-side (schema del cliente no expone reglas — inferencia fuerte).",
            ],
            [
              "SurveyType compatible con unAuth API",
              "Parcialmente soportado",
              "unAuth Response API responde 'Specify a basic or conversational survey' — solo Basic y Conversational aceptados. Standard rechazado. Conversational no está en docs públicas ni en el picklist SurveyType estándar (parece pilot/EA). El path autenticado sí acepta Standard.",
            ],
            [
              "surveyPageResponses.name en PATCH",
              "Soportado — pero doc engañoso",
              "El campo aparece en docs como 'Reserved for future use' pero en la práctica es REQUERIDO en cada PATCH. Debe llevar el nombre de la página actual (el 'name' que devolvió el surveyPage previo). Confirmado empíricamente en el POC.",
            ],
            [
              "questionResponses[] count enforcement",
              "Soportado",
              "El array debe tener una entrada por cada pregunta de la página, incluso las no contestadas. Para no contestadas: 'responses: []' en selection types o omitir 'responseValue' en NPS/Text. Salesforce rechaza con 'Specify the same number of questions in the survey and the input representation'.",
            ],
            [
              "Sesión completa en cookie httpOnly",
              "No soportado",
              "El flowInterviewState pesa ~3.8 KB y la sesión JSON serializada (+ base64 + firma HMAC + gzip) queda ~4.8 KB — por encima del límite ~4096 bytes del browser, que rechaza la cookie silenciosamente. Diseño obligado: session store server-side, cookie solo lleva un ID corto.",
            ],
            [
              "Labels/choices HTML-encoded",
              "Soportado",
              "Salesforce Survey Builder devuelve labels con entities HTML ('Tecnolog&iacute;a' vs 'Tecnología'). El BFF debe decodificarlos server-side antes de mandar al cliente. No es dificultad técnica pero sí sorpresa.",
            ],
            [
              "Required questions",
              "Soportado",
              "Campo isResponseRequired disponible en cada Survey Question Output.",
            ],
            [
              "Back navigation",
              "Soportado",
              "navigationAction: 'Back' documentado; el server devuelve la página previa con la misma sesión.",
            ],
            [
              "Save & resume",
              "Soportado (v63.0+)",
              "shouldLoadPartiallyCmplSurvey: true en POST + SurveyResponse.Status = PartiallyCompleted. Requiere Starter o Growth.",
            ],
            [
              "Merge fields en labels y branching",
              "Soportado",
              "Se resuelven server-side. En unAuth, los records referenciados deben estar compartidos al Guest User.",
            ],
            [
              "SurveyVersion switching en vuelo",
              "No soportado",
              "La respuesta queda anclada a la versión activa al momento del POST inicial. Cambios de publish en curso no afectan respuestas activas.",
            ],
            [
              "Autenticado OAuth",
              "Soportado",
              "Bearer estándar contra el My Domain de Salesforce. Client credentials, JWT bearer o auth code según su patrón de integración.",
            ],
            [
              "Unauth participants",
              "Soportado (Growth)",
              "Endpoint separado en salesforce-scrt.com/surveys/v1 con access token per-org.",
            ],
            [
              "CORS directo desde browser",
              "Requiere validación",
              "No documentación de CORS whitelist para orígenes externos hacia salesforce-scrt.com. Un BFF elimina el problema.",
            ],
            [
              "Content-Type distinto a JSON",
              "No soportado",
              "Doc oficial verbatim: 'only accepts Content-Type: application/json'.",
            ],
            [
              "Licencia 'Survey Response Pack' base",
              "No soportado",
              "La feature table confirma que 'basic survey via Survey Response Connect API' es No para Response Pack — necesita Starter o Growth.",
            ],
            [
              "Rate limits nivel org",
              "Soportado",
              "5,400 POST/min y 2,700 PATCH/min autenticado; 3,600 / 1,800 unAuth. Diseñe backoff en el BFF.",
            ],
            [
              "Persistencia en SurveyResponse / SurveyQuestionResponse",
              "Soportado",
              "Doc verbatim: 'The survey responses are stored in the SurveyResponse object and the responses to individual questions in the SurveyQuestionResponse object.'",
            ],
            [
              "SurveyPageResponse como objeto persistido",
              "No soportado",
              "No existe como objeto estándar. Es solo forma de payload en la API.",
            ],
            [
              "Envío masivo por email desde la API",
              "Soportado",
              "POST /connect/surveys/{surveyId}/survey-invitation-emails a hasta 300 recipients.",
            ],
            [
              "Recipient tipo User en el flujo unAuth",
              "No soportado",
              "unAuth Response API acepta únicamente Contact o Lead como recipientId.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "El POC cerró varios puntos — y abrió otros",
          text: "Un sprint bastó para cerrar branching/display logic (respuesta: solo en Standard, y Standard no funciona con unAuth), CORS (resuelto por diseño con BFF), tipos comunes (funcionan). Los items marcados 'requiere validación' que siguen abiertos son: tipos raros (Ranking, Slider, Date, Picklist, Scoring), Matrix, Attachment — todos por fuera del alcance del POC actual. Antes de recomendar Basic para producción, exige empíricamente el subset de tipos que necesitas.",
        },
      ],
    },
    {
      id: "recomendacion",
      eyebrow: "Parte 12 · Recomendación · POC comprobado",
      title: "Qué implementaría yo — y el POC que efectivamente se comprobó",
      blocks: [
        {
          type: "statement",
          text: "Sí — Salesforce Feedback Management puede operar como un motor de encuesta headless. La respuesta es Opción B: use la Business API oficial (Connect REST autenticada o unAuth Response API según el tipo de participante), interpónga un BFF, deje al frontend hacer solo rendering y validación de UI. Ese patrón produce una experiencia visual completamente propia mientras Salesforce sigue siendo dueño de la definición y la persistencia. Es sostenible, versionable y no requiere reimplementar el motor. Con un matiz que solo salió en el POC: por el path unAuth solo funciona Basic Survey — que no soporta page branching ni question display logic. Si necesita esos dos features, va por el path autenticado con Standard.",
        },
        {
          type: "heading",
          level: 3,
          text: "Dos POCs — uno comprobado, uno de referencia",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "POC A · unAuth · Comprobado 2026-08",
              title: "Basic Survey lineal · web sin login",
              description:
                "5 páginas · 10 preguntas · 7 tipos · flujo lineal · sin branching · sin display logic. Persiste en SurveyResponse + SurveyQuestionResponse. Recorre POST /accessToken → POST /survey-response → PATCH loop → Thank You Page. Es el que sirve para web pública anónima. Implementado y publicado como receta en el portfolio.",
              tone: "success",
            },
            {
              eyebrow: "POC B · Autenticado · Referencia",
              title: "Standard Survey con branching + display logic",
              description:
                "Diseño ideal de 4-6 páginas con dos rutas por Q1 y display logic Q → Q. Salesforce evalúa branching server-side. Requiere path autenticado (usuario logueado, invitación asociada a Contact/Lead/User) — el unAuth lo rechaza. Diseño de referencia para casos con identidad conocida (portal de clientes, empleados, agente Agentforce in-org).",
              tone: "primary",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "POC A · La encuesta que sí probamos",
        },
        {
          type: "ascii",
          title: "Descubrimiento Agentforce · Basic Survey · v1 publicada",
          content: String.raw`┌─────────────────────────────────────────────────────────────────────┐
│  Página 1 · Perfil                                                  │
│    Q1  Industria           · Single selection  · Requerida          │
│    Q2  Rol                 · Single selection  · Requerida          │
└─────────────────────────────────────────────────────────────────────┘
                                    │  Next
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│  Página 2 · Estado actual                                           │
│    Q3  ¿Ya usan Agentforce?  · Sí/No           · Requerida          │
│    Q4  Canales desplegados   · Multi-select    · Opcional           │
│    Q5  Satisfacción actual   · Rating 1-5      · Opcional           │
└─────────────────────────────────────────────────────────────────────┘
                                    │  Next
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│  Página 3 · Priorización                                            │
│    Q6  Probabilidad IA este año · NPS 0-10     · Requerida          │
│    Q7  ¿Qué te frena?           · Single sel.  · Requerida          │
│    Q8  Cuéntanos más            · Long text    · Opcional           │
└─────────────────────────────────────────────────────────────────────┘
                                    │  Next
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│  Página 4 · Contacto                                                │
│    Q9  ¿Sesión con arquitecto?  · Sí/No        · Requerida          │
│    Q10 Email                    · Short text   · Opcional           │
└─────────────────────────────────────────────────────────────────────┘
                                    │  Next
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│  Página 5 · Thank You                                               │
│    thankYouMessage: "Gracias por tu tiempo."                        │
│    redirectUrl:  /es/insights/headless-feedback-management-…        │
│    SurveyResponse.Status → Completed                                │
└─────────────────────────────────────────────────────────────────────┘
`,
        },
        {
          type: "heading",
          level: 3,
          text: "Objetivos técnicos — qué quedó demostrado",
        },
        {
          type: "list",
          items: [
            "✅ Iniciar una respuesta anónima vía POST /surveys/v1/survey-response con invitationSettings.collectAnonymousResponse: true — Salesforce devuelve Survey Description Output con la Página 1 renderable.",
            "✅ Renderizar los 7 tipos de pregunta (RadioButton, MultiChoice, Boolean, Rating, NPS, ShortText, FreeText) con un solo switch(questionType) — cero condicionales por página.",
            "✅ Validar isResponseRequired en la UI antes de habilitar 'Next' — el flag viene por pregunta desde la API.",
            "✅ Navegar página a página vía PATCH /survey-response con navigationAction: 'Next' y 'Back' — se preservan las respuestas al regresar.",
            "✅ Detectar finalización por polimorfía del surveyPage devuelto (thankYouMessage vs surveyQuestions[]) — no hay un booleano isFinished.",
            "✅ Persistir en objetos estándar: SurveyResponse.Status = Completed y una SurveyQuestionResponse por pregunta contestada — dashboards y Data Mapper heredados siguen funcionando.",
            "❌ Comprobar branching server-side — NO se pudo con el path unAuth: SurveyType 'Survey' (Standard) rechazado con INVALID_INPUT_COMBINATION. Basic no lo soporta. Queda como POC B pendiente por autenticado o Conversational.",
            "❌ Comprobar display logic server-side — misma razón. Basic no expone reglas condicionales. Pendiente para POC B.",
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Stack efectivamente implementado",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Frontend",
              title: "Next.js 16 (App Router) + TypeScript",
              description:
                "Componentes de encuesta en components/survey/ (SurveyRunner + QuestionInputs). Un dispatcher por questionType. Client component con estado de máquina idle → running → error → thankyou. Sin dependencias adicionales.",
              tone: "primary",
            },
            {
              eyebrow: "BFF",
              title: "Route Handlers de Next.js + Session Store",
              description:
                "POST /api/surveys/[name]/start y PATCH /api/surveys/[name]/navigate. Cliente unAuth con cache in-memory del accessToken. Session store en Map anclado a globalThis (sobrevive HMR) — la cookie solo lleva un ID de 64 bytes. Decoder de HTML entities server-side.",
              tone: "success",
            },
            {
              eyebrow: "Salesforce",
              title: "Org Enterprise + Feedback Management Growth",
              description:
                "Encuesta como Basic Survey (5 páginas lineales). Setup → Survey Settings → Unauthenticated Survey Participation habilitado (con propagación de ~30s). Sharing manual al Guest User Profile del Experience Cloud site elegido.",
              tone: "violet",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Trampas empíricas — hallazgos no documentados por Salesforce",
        },
        {
          type: "list",
          items: [
            "SurveyType 'Survey' (Standard) es rechazado por la unAuth API — solo acepta Basic o 'Conversational' (feature no publicada). Docs no lo dicen; el error INVALID_INPUT_COMBINATION lo revela.",
            "SurveyType no se puede modificar por DML después de crear la encuesta — hay que borrar y recrear si se eligió el tipo equivocado.",
            "surveyPageResponses.name es REQUERIDO en cada PATCH aunque el brief lo describe como 'reserved for future use'. Sin él: 400 'Invalid request content'.",
            "questionResponses[] debe incluir una entrada por cada pregunta de la página, incluso las no contestadas. Sin eso: 'Specify the same number of questions in the survey and the input representation'.",
            "El flowInterviewState comprimido pesa ~4.8 KB — se pasa del límite ~4096 bytes de cookie del browser. Diseño obligado: session store server-side con solo un ID corto en la cookie.",
            "Labels llegan HTML-encoded ('Tecnolog&iacute;a'). Debe decodificarse en el BFF antes de mandar al cliente.",
            "El toggle 'Unauthenticated Survey Participation' tiene ~30 segundos de propagación después de guardarse. Reintentos inmediatos siguen fallando con el mismo error de 'API isn't enabled'.",
            "El DeveloperName de la encuesta lo Salesforce normaliza a minúsculas — hay que guardar el valor case-sensitive real (no el que se escribió en el UI).",
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Criterios de éxito — qué se cumplió",
        },
        {
          type: "list",
          items: [
            "✅ Cero líneas de código de flujo condicional en el frontend — auditable buscando 'if(answer' o 'goToPage'. El único condicional es 'page.kind === thankyou'.",
            "✅ Un solo switch(questionType) en QuestionRenderer resuelve los 7 tipos de pregunta.",
            "✅ Persistencia verificada en SurveyResponse (Status=Completed) y SurveyQuestionResponse — filas anclada a la SurveyVersion activa.",
            "✅ El mismo SurveyRunner sirve para cualquier encuesta Basic — cambia el env SF_LAILA_SURVEY_DEV_NAME, cambia todo. Zero redeploy.",
            "❌ Cobertura del flujo autenticado — queda pendiente (POC B).",
          ],
        },
        {
          type: "callout",
          tone: "success",
          title: "Del POC a la receta reutilizable",
          text: "El POC A quedó publicado como receta en el portfolio: 'Headless Feedback Management · unAuth'. Documenta el stack completo (Route Handlers + session store + dispatcher), el diseño lineal en Survey Builder, la configuración del path unAuth (toggle + Guest User sharing), los 8 hallazgos empíricos con sus errores textuales, y un troubleshoot table con las 10 fallas más frecuentes. Cualquier cliente con Feedback Management Growth puede reproducir el POC en horas siguiendo la receta.",
        },
      ],
    },
    {
      id: "fuentes",
      eyebrow: "Referencias",
      title: "Fuentes oficiales",
      blocks: [
        {
          type: "paragraph",
          text: "Toda la superficie técnica descrita en este documento está anclada a documentación oficial vigente de Salesforce al momento de publicación. Las capacidades de Feedback Management evolucionan de release en release — antes de decisiones comerciales, confirme con su cuenta de Salesforce las ediciones, los límites y los SKUs vigentes.",
        },
        {
          type: "sources",
          items: [
            {
              label: "Salesforce Feedback Management Developer Guide",
              url: "https://developer.salesforce.com/docs/atlas.en-us.salesforce_feedback_management_dev_guide.meta/salesforce_feedback_management_dev_guide/",
            },
            {
              label: "Business APIs Overview · Feedback Management",
              url: "https://developer.salesforce.com/docs/atlas.en-us.salesforce_feedback_management_dev_guide.meta/salesforce_feedback_management_dev_guide/salesforce_surveys_business_apis_overview.htm",
            },
            {
              label: "Connect REST Resources · Surveys",
              url: "https://developer.salesforce.com/docs/atlas.en-us.salesforce_feedback_management_dev_guide.meta/salesforce_feedback_management_dev_guide/connect_resources_surveys.htm",
            },
            {
              label: "Create and Submit Surveys · Auth Flow",
              url: "https://developer.salesforce.com/docs/atlas.en-us.salesforce_feedback_management_dev_guide.meta/salesforce_feedback_management_dev_guide/connect_resources_create_submit_surveys.htm",
            },
            {
              label: "Create and Submit Surveys Using Invitation Id",
              url: "https://developer.salesforce.com/docs/atlas.en-us.salesforce_feedback_management_dev_guide.meta/salesforce_feedback_management_dev_guide/connect_resources_create_submit_surveys_using_invitation_Id.htm",
            },
            {
              label: "Surveys for Unauthenticated Participants",
              url: "https://developer.salesforce.com/docs/atlas.en-us.salesforce_feedback_management_dev_guide.meta/salesforce_feedback_management_dev_guide/salesforce_surveys_for_unauthenticated_participants.htm",
            },
            {
              label: "Set Up Your Environment · unAuth APIs",
              url: "https://developer.salesforce.com/docs/atlas.en-us.salesforce_feedback_management_dev_guide.meta/salesforce_feedback_management_dev_guide/surveys_set_up_your_environment_unauth_apis.htm",
            },
            {
              label: "Get Access Token · unAuth APIs",
              url: "https://developer.salesforce.com/docs/atlas.en-us.salesforce_feedback_management_dev_guide.meta/salesforce_feedback_management_dev_guide/salesforce_surveys_get_access_token_unauth_apis.htm",
            },
            {
              label: "Create and Submit Surveys · unAuth APIs",
              url: "https://developer.salesforce.com/docs/atlas.en-us.salesforce_feedback_management_dev_guide.meta/salesforce_feedback_management_dev_guide/surveys_resources_create_submit_surveys_unauth_apis.htm",
            },
            {
              label: "Survey Response Input · Request body (auth)",
              url: "https://developer.salesforce.com/docs/atlas.en-us.salesforce_feedback_management_dev_guide.meta/salesforce_feedback_management_dev_guide/connect_requests_survey_response_input.htm",
            },
            {
              label: "Survey Response Input · Request body (unAuth)",
              url: "https://developer.salesforce.com/docs/atlas.en-us.salesforce_feedback_management_dev_guide.meta/salesforce_feedback_management_dev_guide/surveys_requests_survey_response_input_unauth_apis.htm",
            },
            {
              label: "Survey Response Output · Response body",
              url: "https://developer.salesforce.com/docs/atlas.en-us.salesforce_feedback_management_dev_guide.meta/salesforce_feedback_management_dev_guide/surveys_responses_survey_response_output_unauth_apis.htm",
            },
            {
              label: "Survey Description Output · Response body",
              url: "https://developer.salesforce.com/docs/atlas.en-us.salesforce_feedback_management_dev_guide.meta/salesforce_feedback_management_dev_guide/surveys_responses_survey_description_output_unauth_apis.htm",
            },
            {
              label: "Survey Question Page Output",
              url: "https://developer.salesforce.com/docs/atlas.en-us.salesforce_feedback_management_dev_guide.meta/salesforce_feedback_management_dev_guide/surveys_responses_survey_question_page_output_unauth_apis.htm",
            },
            {
              label: "Salesforce Surveys · Standard Objects Overview",
              url: "https://developer.salesforce.com/docs/atlas.en-us.salesforce_feedback_management_dev_guide.meta/salesforce_feedback_management_dev_guide/salesforce_surveys_objects_overview.htm",
            },
            {
              label: "SurveyInvitation · SObject Reference",
              url: "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyinvitation.htm",
            },
            {
              label: "SurveyResponse · SObject Reference",
              url: "https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyresponse.htm",
            },
            {
              label: "Feedback Management Add-on Licenses · Feature Comparison",
              url: "https://help.salesforce.com/s/articleView?id=xcloud.concept_add_on_license.htm&type=5",
            },
            {
              label: "Salesforce Feedback Management · Product Page",
              url: "https://www.salesforce.com/products/feedback-management/",
            },
          ],
        },
      ],
    },
  ],
};

const agentforceBuilder: Insight = {
  slug: "nuevo-agentforce-builder-y-enhanced-messaging-web-2",
  topic: "Nuevo Agentforce Builder",
  audience: ["executive", "architect", "deep"],
  industry: ["Cross-industry"],
  products: [
    "Agentforce",
    "Agent Script",
    "Agentforce DX",
    "Enhanced Web Chat",
    "AiAuthoringBundle",
  ],
  region: ["Global"],
  heroEyebrow: "Postura técnica · Nueva generación de Agentforce",
  title:
    "El nuevo Agentforce Builder: de configurar un bot a escribir un agente",
  subtitle:
    "Un recorrido en capas — desde la analogía más terrenal hasta el YAML del último `.agent` — que explica por qué Salesforce publicó un builder nuevo, qué cambia arquitectónicamente, cómo se construye un agente hoy con Agent Script + Agentforce DX, y cómo Enhanced Web Chat (ECv2) completa la experiencia del cliente. Escrito para que cualquier lector — sin importar cuánto sepa hoy — cierre el documento entendiendo el stack completo.",
  summary:
    "Salesforce reemplazó su modelo de configuración imperativa multi-metadata (Bot + BotVersion + GenAiPlanner + GenAiPlugin + GenAiFunction) por un único artefacto declarativo: el Agent Script, versionable como código y empaquetado dentro de un metadata type nuevo llamado AiAuthoringBundle. El builder que edita esos scripts se llama Agentforce Builder — con vista Canvas visual y vista Script para code-first. El toolkit pro-code se llama Agentforce DX (Salesforce CLI + VS Code Extension) y trae comandos oficiales para generar, previsualizar, testear, publicar y observar agentes. En paralelo, Enhanced Web Chat (ECv2) reemplaza al chat embebido clásico con una superficie de APIs modernas y flujo bot→humano manejado de fábrica. Este documento recorre el cambio desde la explicación más terrenal (analogía sin tecnicismos) hasta el detalle YAML del script, con una decisión honesta sobre cuándo migrar y una hoja de ruta accionable.",
  author: "Jonathan Gomez",
  authorRole: "Arquitecto técnico · IA & Agentforce",
  publishedAt: "2026-08-27",
  updatedAt: "2026-08-27",
  readingMinutes: 32,
  tags: [
    "Agentforce",
    "Agent Script",
    "Agentforce DX",
    "AiAuthoringBundle",
    "Subagents",
    "MCP",
    "Enhanced Web Chat",
    "ECv2",
    "Salesforce CLI",
    "DevOps",
  ],
  coverImage: {
    src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/10/Agent-Builder-Images-4-2.webp?resize=1536,1239",
    alt: "Vista del nuevo Agentforce Builder — Canvas + Script view sobre un Agent Script declarativo.",
    source: {
      label: "Salesforce · Agentforce Builder",
      url: "https://www.salesforce.com/agentforce/",
    },
  },
  sections: [
    // ── 0 · Statement ──────────────────────────────────────────────────
    {
      id: "statement",
      eyebrow: "Statement técnico",
      title: "La tesis en una página",
      blocks: [
        {
          type: "statement",
          text: "Salesforce dejó de tratar a un agente como una configuración de varias metadatas sueltas y empezó a tratarlo como un artefacto de software. El nuevo Agentforce Builder edita un archivo declarativo llamado Agent Script, empaquetado dentro del metadata type AiAuthoringBundle, con una CLI oficial (Agentforce DX) para generar, previsualizar, testear, publicar y observar. En abril de 2026 lo que antes se llamaba `Topic` pasó a llamarse `Subagent` — mismo comportamiento, nombre alineado al modelo multi-agente que ahora sí es de primera clase.",
        },
        {
          type: "paragraph",
          text: "Este documento está pensado en capas. Si es la primera vez que oye la palabra Agentforce, arranque por la Parte 0 con una analogía sin tecnicismos. Si ya construyó un agente con el builder anterior, salte a la Parte 3 (Anatomía del stack nuevo) y a la Parte 5 (Su primer Agent Script). Si viene a decidir migración, mire la Parte 8 (Cuándo migrar) y la Parte 10 (Cómo empezar).",
        },
        {
          type: "callout",
          tone: "info",
          title: "Cómo leer este documento",
          text: "5 minutos: statement + Parte 0 + Parte 8 (decisión). 15 minutos: agregue Parte 1, 2 y 5. 30 minutos: recórralo entero — incluye código, comandos CLI oficiales y decisión sobre Enhanced Web Chat.",
        },
        {
          type: "callout",
          tone: "note",
          title: "Alcance de verificación",
          text: "Cada afirmación técnica está anclada a documentación oficial de Salesforce vigente al momento de publicación. Donde la fuente oficial no confirma explícitamente algo (fechas de retirement del stack anterior, GA date del builder, motor de razonamiento interno), lo marco como `requiere verificación` en lugar de afirmarlo. Las fuentes completas están al final.",
        },
      ],
    },

    // ── 1 · Explicación terrenal (Parte 0) ────────────────────────────
    {
      id: "explicacion-terrenal",
      eyebrow: "Parte 0 · Para todos",
      title: "Sin tecnicismos: de armar una recepción a redactar un guion",
      blocks: [
        {
          type: "statement",
          text: "Antes: usted armaba a un asistente virtual comprando piezas sueltas — recepción, guion, catálogo de acciones, planificador — y ensamblándolas a mano. Ahora: usted escribe un guion en un cuaderno, y Salesforce se encarga de que ese guion se convierta en un asistente completo.",
        },
        {
          type: "paragraph",
          text: "Piense en un asistente virtual como si contratara personal para atender un mostrador de servicio al cliente. En el modelo anterior, usted contrataba por partes: primero el recepcionista (el bot), después le enseñaba en qué temas puede hablar (los tópicos), después le explicaba qué acciones puede ejecutar (las funciones), y por separado le entregaba un cerebro de planificación que decidía qué hacer con cada consulta. Cuatro contratos, cuatro archivos, cuatro conversaciones distintas — y todos tenían que estar sincronizados o el asistente se rompía.",
        },
        {
          type: "paragraph",
          text: "En el modelo nuevo, usted no contrata por partes. Escribe un solo guion — como el guion de una obra de teatro — que dice: así se llama el personaje, así saluda, así se presenta, esto es lo que sabe, estas son las escenas en las que participa, esta es su lista de acciones, este es el orden y estas son las variables que recuerda. Un solo cuaderno. Un solo idioma. Y si mañana quiere cambiar cómo saluda, edita una línea; no tiene que abrir cuatro archivos distintos.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Antes (Agentforce v1)",
              title: "Configurar por piezas sueltas",
              description:
                "Se creaba un Bot, se le colgaba una versión de bot, se le anexaba un planner (el que decide qué hacer), se le enganchaban tópicos y a cada tópico funciones. Cada pieza vivía en su propia metadata XML. Editar un flujo de conversación requería tocar 3 o 4 archivos y desplegarlos coordinados. Un cambio pequeño era una mini-operación.",
              tone: "neutral",
            },
            {
              eyebrow: "Ahora (Agentforce Builder + Agent Script)",
              title: "Escribir un guion versionable",
              description:
                "Un archivo `.agent` describe todo — quién es el agente, con qué idiomas, qué variables recuerda, qué sub-agentes tiene, qué acciones puede llamar y cómo razona. Se versiona como código, se testea con comandos oficiales, se despliega con un solo `sf agent publish` y se observa en producción con un panel dedicado. Un cambio pequeño es una línea en un archivo de texto.",
              tone: "primary",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "¿Y qué gana el negocio con esto?",
        },
        {
          type: "list",
          items: [
            "Tiempo — cambiar cómo se comporta un agente pasa de horas de configuración a minutos de edición.",
            "Confianza — se puede probar el agente antes de publicarlo, con casos de prueba que se corren en batch y en CI, no solo en la vista de Preview.",
            "Trazabilidad — todo el comportamiento vive en un archivo versionado en Git, con historial de cambios y revisión por pares.",
            "Escalabilidad — modelar un negocio grande con varios sub-agentes especializados (uno para pedidos, otro para reclamos, otro para cotizaciones) deja de ser una acrobacia técnica y pasa a ser el patrón oficial.",
          ],
        },
        {
          type: "callout",
          tone: "success",
          title: "Regla de dedo para el lector no técnico",
          text: "Antes: Salesforce le daba una cocina con muchos electrodomésticos y usted armaba la receta apretando botones. Ahora: le da un cuaderno de recetas, usted escribe la receta y la cocina la ejecuta. La comida es la misma; la forma de escribirla cambió — y con eso, cambia la velocidad, la calidad y la trazabilidad de cada plato.",
        },
      ],
    },

    // ── 2 · Por qué existe el builder nuevo (ejecutivo) ────────────────
    {
      id: "por-que-nuevo-builder",
      eyebrow: "Parte 1 · Ejecutivo",
      title: "Por qué Salesforce lanzó un builder nuevo",
      blocks: [
        {
          type: "paragraph",
          text: "La motivación pública no está escrita como un manifiesto — hay que leerla entre líneas en el propio contenido oficial. El blog `Master the Agentic Development Lifecycle for Agentforce` (junio 2026) describe al AiAuthoringBundle como *the deployable package containing the agent's complete definition as local metadata files* y al Agent Script como *the declarative format that specifies your agent's sub-agents, routing logic, instructions, and action bindings*. Debajo de esas dos oraciones hay una decisión de arquitectura clara: pasar de una configuración imperativa fragmentada a una definición declarativa unificada.",
        },
        {
          type: "heading",
          level: 3,
          text: "Qué problemas del modelo anterior estaba resolviendo",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Deuda 1 · Configuración dispersa",
              title: "Un agente vivía en 4-6 metadatas distintas",
              description:
                "Bot + BotVersion + GenAiPlanner + N GenAiPlugin + N GenAiFunction. Cambiar el comportamiento requería coordinar cambios entre archivos y sincronizar API names. Los errores más comunes eran de referencia — una función renombrada quedaba huérfana en un plugin.",
              tone: "warn",
            },
            {
              eyebrow: "Deuda 2 · Difícil de versionar",
              title: "El diff en Git no reflejaba la intención",
              description:
                "Cambiar una instrucción del planner producía un diff en varios XML separados. Revisar un pull request era leer metadata de plataforma, no leer lógica de negocio. La revisión por pares en equipos grandes era lenta y ruidosa.",
              tone: "warn",
            },
            {
              eyebrow: "Deuda 3 · Testing frágil",
              title: "Probar era casi siempre manual, en Preview",
              description:
                "El flujo típico era abrir el Preview del bot y probar preguntas a mano. Los casos regresivos volaban. Corner cases y batch evals estaban fuera del alcance del builder — había que armarlos por afuera con scripts caseros.",
              tone: "warn",
            },
            {
              eyebrow: "Deuda 4 · Multi-agente hostil",
              title: "Coordinar varios agentes no era pattern oficial",
              description:
                "Se podía, pero cada equipo lo hacía distinto. No había un lenguaje declarativo para decir router → subagente A → subagente B ni una forma estándar de compartir contexto. La colaboración entre agentes era artesanía de cada implementador.",
              tone: "warn",
            },
          ],
        },
        {
          type: "paragraph",
          text: "El nuevo Agentforce Builder ataca las cuatro deudas en paralelo. La definición se unifica en un archivo. El diff en Git empieza a leerse como lógica de negocio. El testing es un comando de CLI de primera clase. Y el patrón router + subagentes está documentado como la manera oficial de modelar dominios múltiples.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Qué NO cambia con el nuevo builder",
          text: "La plataforma sigue siendo Salesforce — no es un producto nuevo, es una nueva forma de autoría. El Trust Layer, Data Cloud, las Actions basadas en Apex o Flow, la integración con Service Cloud y Experience Cloud y la superficie de canales (Web Chat, WhatsApp, Voice, Email) siguen funcionando igual. Lo que cambia es el `cómo` se define el agente, no el `sobre qué` corre.",
        },
      ],
    },

    // ── 3 · Anatomía del stack anterior ────────────────────────────────
    {
      id: "anatomia-anterior",
      eyebrow: "Parte 2 · Arquitectura",
      title: "Anatomía del stack anterior — para entender contra qué se compara",
      blocks: [
        {
          type: "paragraph",
          text: "Antes de meternos al nuevo modelo, revisemos el anterior con el mismo detalle. Sin esa foto no se aprecia el cambio.",
        },
        {
          type: "heading",
          level: 3,
          text: "Las 5 piezas que componían un agente v1",
        },
        {
          type: "table",
          headers: ["Metadata type", "Rol", "Ejemplo real (Paquetexpress)"],
          rows: [
            [
              "`Bot` / `BotVersion`",
              "Contenedor principal + versión activa. Guarda canales, context variables, session timeout, richContentEnabled.",
              "`Agentforce_Paquete_Express` v12",
            ],
            [
              "`GenAiPlanner`",
              "Planificador (ReAct). El cerebro que elige qué tópico atender y qué acción invocar.",
              "`AiCopilot__ReAct`",
            ],
            [
              "`GenAiPlugin`",
              "Tópico. Agrupa instrucciones + acciones bajo un scope semántico.",
              "`Orden_Management`, `Quote_Management`, `SvcCopilotTmpl__CaseManagement`",
            ],
            [
              "`GenAiFunction`",
              "Acción custom. Wrapper sobre Apex, Flow o Prompt Template. Con esquema de input/output.",
              "`Obtener_estatus_de_la_orden`, `Create_Case_v2`",
            ],
            [
              "`EinsteinServiceAgent`",
              "Sub-tipo específico para agentes de servicio (Messaging). Amarra el bot al canal.",
              "Tipo del `Agentforce_Paquete_Express`",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "En un caso real (Paquetexpress, agente `Agentforce_Paquete_Express` v12) esto se traducía en 1 bot, 1 planner, 5 GenAiPlugin, 17 GenAiFunction custom y decenas de instrucciones distribuidas — que en la auditoría dieron 8 funciones huérfanas y contradicciones entre reglas. No es que el modelo anterior estuviera mal; es que su superficie de configuración escalaba mal.",
        },
        {
          type: "ascii",
          title: "Cómo se veía un agente v1 en el árbol SFDX",
          content: `force-app/main/default/
├── bots/
│   └── Agentforce_Paquete_Express/
│       ├── Agentforce_Paquete_Express.bot-meta.xml
│       └── v12.botVersion-meta.xml
├── genAiPlanners/
│   └── Agentforce_Paquete_Express.genAiPlanner-meta.xml
├── genAiPlugins/
│   ├── Orden_Management.genAiPlugin-meta.xml
│   ├── Quote_Management.genAiPlugin-meta.xml
│   ├── General_Information_Management.genAiPlugin-meta.xml
│   ├── SvcCopilotTmpl__CaseManagement.genAiPlugin-meta.xml
│   └── SvcCopilotTmpl__Escalation.genAiPlugin-meta.xml
└── genAiFunctions/
    ├── Obtener_estatus_de_la_orden/
    ├── Create_Case_v2/
    ├── Obtener_C_digo_postal_origen_v_lido/
    └── ... (14 más)`,
        },
        {
          type: "callout",
          tone: "note",
          title: "Punto clave",
          text: "Editar el comportamiento del agente exigía saber qué metadata era la fuente de verdad para cada regla. Una instrucción de cómo saludar podía vivir en el plugin de Case Management; una regla de identificación en el de Order Management; el timeout de sesión en el bot; el tono en el planner. Ese scattering es exactamente lo que el nuevo builder colapsa en un solo archivo.",
        },
      ],
    },

    // ── 4 · Anatomía del stack nuevo ───────────────────────────────────
    {
      id: "anatomia-nueva",
      eyebrow: "Parte 3 · Arquitectura",
      title: "Anatomía del stack nuevo — un solo archivo, un solo bundle",
      blocks: [
        {
          type: "paragraph",
          text: "El agente completo se define en un archivo `.agent` (Agent Script) y se empaqueta en un metadata type llamado `AiAuthoringBundle`. La estructura de directorios en SFDX se simplifica dramáticamente.",
        },
        {
          type: "ascii",
          title: "Cómo se ve un agente v2 en el árbol SFDX",
          content: `force-app/main/default/
└── aiAuthoringBundles/
    └── Paquete_Express_Agent/
        ├── Paquete_Express_Agent.agent
        └── Paquete_Express_Agent.aiAuthoringBundle-meta.xml`,
        },
        {
          type: "paragraph",
          text: "Un archivo, un bundle. El contenido del `.agent` sigue un esquema declarativo con bloques nombrados. Cada bloque tiene una responsabilidad clara.",
        },
        {
          type: "heading",
          level: 3,
          text: "Los bloques que componen un `.agent`",
        },
        {
          type: "table",
          headers: ["Bloque", "Qué declara", "Equivalente en v1"],
          rows: [
            [
              "`system:`",
              "Instrucciones globales, mensajes de bienvenida y de error del agente.",
              "Campos dispersos en Bot + planner",
            ],
            [
              "`config:`",
              "Nombre, descripción, metadatos del agente.",
              "Campos del `Bot` metadata",
            ],
            [
              "`access:`",
              "Usuario dueño / default user del agente.",
              "`botUser` del `Bot`",
            ],
            [
              "`language:`",
              "Locale por defecto + locales adicionales soportados.",
              "Instrucciones sueltas del tipo *\"responde en español\"*",
            ],
            [
              "`variables:`",
              "Variables tipadas mutables con descripción legible por el LLM.",
              "Context variables mapeadas manualmente en el `Bot`",
            ],
            [
              "`start_agent <name>:`",
              "El sub-agente raíz — con `description`, `reasoning: instructions:` y sus acciones/sub-agentes.",
              "El `GenAiPlanner` con sus plugins",
            ],
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Los 3 tipos de referencia que aparecen en el script",
        },
        {
          type: "list",
          items: [
            "`@variables.<name>` — apunta a una variable declarada arriba. Ej. `@variables.isPremiumUser`.",
            "`@actions.<name>` — apunta a una acción (Apex, Flow, prompt template) empaquetada en el bundle. Ej. `@actions.obtener_estatus_orden`.",
            "`@subagents.<name>` — apunta a otro sub-agente definido en el mismo script. Ej. `@subagents.quotes_agent`.",
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Los 2 operadores de flujo",
        },
        {
          type: "list",
          items: [
            "`->` (flecha determinística) — enrutamiento por regla, sin llamar al LLM. Ej. *si el canal es WhatsApp, dirige al subagente `mobile_agent`*.",
            "`|` (pipe LLM) — llama al LLM para razonar la siguiente decisión. Es el modo natural cuando la lógica es flexible o depende de contexto conversacional.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Topics ahora se llaman Subagents",
          text: "En abril de 2026 Salesforce renombró oficialmente los `Topic` a `Subagent`. La doc lo dice textual: *There are no changes to functionality* — es un rename cosmético que alinea el vocabulario del builder al modelo multi-agente que ya era la práctica común. Si viene de tutoriales pre-abril 2026, ambos términos son equivalentes.",
        },
      ],
    },

    // ── 5 · Su primer Agent Script ────────────────────────────────────
    {
      id: "primer-agent-script",
      eyebrow: "Parte 4 · Developer",
      title: "Su primer Agent Script — línea por línea",
      blocks: [
        {
          type: "paragraph",
          text: "Nada explica el nuevo modelo como leer un `.agent` completo. A continuación un ejemplo comentado — un agente de servicio para una empresa de paquetería, con router + 2 sub-agentes.",
        },
        {
          type: "ascii",
          title: "Paquete_Express_Agent.agent",
          content: `system:
  instructions: |
    Eres el asistente virtual de Paquetexpress. Ayudas con
    rastreo de envíos, cotizaciones nacionales y creación de
    casos. Responde en el idioma indicado por
    @variables.endUserLanguage; si no está definido, responde
    en español. Nunca muestres el Case ID al cliente.
  messages:
    welcome: |
      Hola, soy el asistente de Paquetexpress. Puedo ayudarte
      a rastrear un envío, cotizar un servicio nacional o
      crear un caso. ¿Qué necesitas hoy?
    error: |
      Perdona, tuve un problema procesando tu solicitud.
      ¿Quieres intentarlo de nuevo o transferirte con un
      agente humano?

config:
  agent_name: "Paquete Express Agent"
  agent_description: |
    Agente de servicio al cliente de Paquetexpress. Cubre
    rastreo, cotización nacional y creación de casos.

access:
  default_agent_user: "paquete_express_agent@example.com"

language:
  default_locale: "es_MX"
  additional_locales:
    - "en_US"

variables:
  endUserLanguage: mutable string = "es_MX"
    description: |
      Idioma preferido del cliente, tomado de la sesión de
      Messaging. Cambia si el cliente pide explícitamente
      cambiar de idioma.
  isPremiumUser: mutable boolean = False
    description: |
      Verdadero si el cliente tiene contrato empresarial
      activo. Se calcula al identificar al contacto.

start_agent router:
  description: |
    Router raíz. Decide qué sub-agente atiende la consulta
    según intención del cliente.
  reasoning:
    instructions: |
      Clasifica el mensaje del usuario en una de estas rutas:
      1. Rastreo o estatus de pedido → @subagents.orders_agent
      2. Cotización nacional → @subagents.quotes_agent
      3. Cualquier otra cosa → responde con el mensaje de
         bienvenida y ofrece las 2 opciones.

  | @subagents.orders_agent
  | @subagents.quotes_agent

subagent orders_agent:
  description: |
    Atiende preguntas sobre rastreo y estatus de pedidos.
  reasoning:
    instructions: |
      Si el usuario da número de guía, invoca
      @actions.obtener_estatus_orden. Si no tiene guía,
      ofrece crear un caso pidiendo email, nombre y apellido.
      No solicites identificación adicional si la consulta
      es solo de rastreo.
  | @actions.obtener_estatus_orden
  | @actions.crear_caso_seguimiento

subagent quotes_agent:
  description: |
    Cotizaciones nacionales (Sobre y Paquete).
  reasoning:
    instructions: |
      Pregunta CP origen → valídalo. Pregunta CP destino →
      valídalo. Luego pregunta tipo (Sobre o Paquete). Para
      Paquete pide peso y dimensiones. Ejecuta la acción de
      cotización correspondiente. No identifiques al cliente.
  | @actions.validar_cp_origen
  | @actions.validar_cp_destino
  | @actions.cotizar_sobre
  | @actions.cotizar_paquete`,
        },
        {
          type: "paragraph",
          text: "Nótese la economía del formato: 60 líneas describen lo que en el modelo anterior requería un `Bot`, un `GenAiPlanner`, 3 `GenAiPlugin` y 5-6 `GenAiFunction` — cada uno en su propio XML. Aquí vive todo en una unidad legible, versionable y navegable.",
        },
        {
          type: "callout",
          tone: "success",
          title: "Cómo se lee este script",
          text: "Léalo de arriba hacia abajo como un contrato: primero se declara quién es el agente y qué recuerda; después se declaran las rutas de razonamiento; al final las acciones que puede invocar. El operador `|` significa `este es un paso donde el LLM razona`; el operador `->` (no aparece en este ejemplo) significa `este es un salto determinístico sin razonamiento`.",
        },
        {
          type: "heading",
          level: 3,
          text: "Cómo se llama un action desde el script",
        },
        {
          type: "paragraph",
          text: "Un `@actions.obtener_estatus_orden` en el script apunta a un archivo declarado en el mismo bundle. Ese archivo describe el input, el output y el binding a un Apex, Flow o prompt template. La ventaja: al leer el script se ve el nombre semántico (`obtener_estatus_orden`) y no un ID críptico de metadata. La ventaja secundaria: refactorizar es un rename cross-file en el bundle, no una operación de metadata.",
        },
      ],
    },

    // ── 6 · CLI y developer experience ─────────────────────────────────
    {
      id: "cli-y-toolkit",
      eyebrow: "Parte 5 · Developer",
      title: "Agentforce DX — la CLI y VS Code Extension oficiales",
      blocks: [
        {
          type: "paragraph",
          text: "Agentforce DX es el nombre oficial del toolkit pro-code: `sf agent` (subcomando de Salesforce CLI) + una extensión oficial de VS Code con syntax highlighting, autocompletion y validación del Agent Script. Todos los comandos siguientes están verificados en la Salesforce CLI unified reference.",
        },
        {
          type: "heading",
          level: 3,
          text: "Ciclo de vida completo con `sf agent`",
        },
        {
          type: "table",
          headers: ["Fase", "Comando", "Qué hace"],
          rows: [
            [
              "Diseñar",
              "`sf agent generate agent-spec`",
              "Genera un YAML `agent spec` describiendo capabilities y persona. Es el input humano que después alimenta la generación del bundle.",
            ],
            [
              "Empaquetar",
              "`sf agent generate authoring-bundle`",
              "Produce el `AiAuthoringBundle` deployable a partir del agent spec.",
            ],
            [
              "Validar",
              "`sf agent validate authoring-bundle`",
              "Compila y valida el Agent Script sin desplegar. Feedback inmediato antes de tocar la org.",
            ],
            [
              "Previsualizar",
              "`sf agent preview` · `preview start` · `preview send` · `preview sessions` · `preview end`",
              "Chat local antes de deploy. Interactivo (REPL) o programático — usable en CI para smoke tests.",
            ],
            [
              "Publicar",
              "`sf agent publish authoring-bundle`",
              "Crea el agente en la org (o una nueva versión si ya existe). Es la operación de deploy oficial.",
            ],
            [
              "Activar / Desactivar",
              "`sf agent activate` · `sf agent deactivate`",
              "Encender o apagar la versión publicada. Útil para blue/green deploys.",
            ],
            [
              "Testear",
              "`sf agent test create` · `list` · `run` · `resume` · `results`",
              "Definir y ejecutar suites de test cases contra el agente.",
            ],
            [
              "Evaluar (Beta)",
              "`sf agent test run-eval`",
              "Corre evaluaciones ricas — LLM-as-judge sobre múltiples inputs. En Beta al momento de publicación.",
            ],
            [
              "Trazar",
              "`sf agent trace list` · `read` · `delete`",
              "Ver trazas de ejecución en producción. Cada llamada del LLM, cada action invocada, cada decisión de routing.",
            ],
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Comandos adyacentes que amplían el ecosistema",
        },
        {
          type: "list",
          items: [
            "`sf agent adl create/list/upload` + `sf agent adl file add/delete/list` — administración de **Agentforce Data Libraries (ADL)** desde CLI. Permite subir documentos y usarlos como grounding sin tocar la UI.",
            "`sf agent mcp create/get/list/update/delete/fetch` — administración de servidores **MCP (Model Context Protocol)** conectados al agente. Está en **Developer Preview**.",
            "`sf agent template ...` — packaging de agentes como templates reusables entre orgs.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "VS Code Extension oficial",
          text: "La `Agentforce DX Visual Studio Code extension` ofrece syntax highlighting del `.agent`, autocompletion sobre `@variables`, `@actions` y `@subagents`, y validación en tiempo real. Adicionalmente Salesforce publica `AgentScriptDocs.zip` — un bundle Markdown de la documentación de Agent Script pensado para servir como grounding a coding agents (Copilot, Cursor, Claude Code). Se actualiza semanalmente los jueves PST.",
        },
      ],
    },

    // ── 7 · Testing y observabilidad ───────────────────────────────────
    {
      id: "testing-y-observabilidad",
      eyebrow: "Parte 6 · Developer",
      title: "Testing y observabilidad — antes ausentes, ahora de primera clase",
      blocks: [
        {
          type: "paragraph",
          text: "En el modelo anterior, testear un agente era casi siempre manual — abrir Preview y hacer preguntas a mano. El nuevo builder trae dos superficies de testing y una de observabilidad que estaban ausentes como productos oficiales.",
        },
        {
          type: "heading",
          level: 3,
          text: "1 · Test cases estructurados (`sf agent test`)",
        },
        {
          type: "paragraph",
          text: "Se declara un YAML de casos de prueba con `sf agent generate test-spec`. Cada caso tiene un input, una expectativa y una tolerancia. Se corren con `sf agent test run` — local o en CI. Los resultados son leíbles con `sf agent test results`.",
        },
        {
          type: "heading",
          level: 3,
          text: "2 · Evaluación LLM-as-judge (`sf agent test run-eval`, Beta)",
        },
        {
          type: "paragraph",
          text: "Para casos donde la expectativa no es una respuesta exacta sino una calidad de respuesta (tono, completitud, adherencia a la política), la CLI expone `run-eval` — un evaluador que usa el LLM como juez. Al momento de publicación está en Beta. Es la respuesta oficial a la práctica común de armar evaluadores caseros.",
        },
        {
          type: "heading",
          level: 3,
          text: "3 · Trazas de producción (`sf agent trace`)",
        },
        {
          type: "paragraph",
          text: "Cada interacción del agente en producción deja una traza que se puede recuperar con `sf agent trace read <id>`. La traza incluye qué sub-agente atendió, qué acciones invocó, qué decisiones de routing tomó y el uso de tokens. Es el equivalente a un logging estructurado sobre el runtime del agente — sin depender de Data Cloud ni de armar dashboards ad hoc.",
        },
        {
          type: "callout",
          tone: "success",
          title: "Session Trace Data Model (STDM)",
          text: "En paralelo, Salesforce expone las trazas en un modelo de datos dedicado en Data 360, consumible por dashboards y por el panel de Agentforce DX en VS Code. Eso permite pasar de `sf agent trace read` (mirada micro) a un dashboard de comportamiento del agente (mirada macro) sin código intermedio.",
        },
      ],
    },

    // ── 8 · MCP y ecosistema abierto ───────────────────────────────────
    {
      id: "mcp-y-ecosistema",
      eyebrow: "Parte 7 · Arquitectura",
      title: "MCP y el ecosistema abierto — el agente deja de estar solo",
      blocks: [
        {
          type: "paragraph",
          text: "Model Context Protocol (MCP) es un estándar abierto para exponer herramientas y datos a un modelo de lenguaje. Antes, las acciones de un agente en Agentforce vivían dentro de la plataforma — Apex, Flow, Prompt Templates. Con MCP integrado, un agente puede invocar herramientas expuestas por servidores externos que hablen el protocolo — sin escribir wrappers de Apex ni negociar contratos custom.",
        },
        {
          type: "heading",
          level: 3,
          text: "Qué habilita concretamente",
        },
        {
          type: "list",
          items: [
            "Conectar el agente a un servidor MCP corporativo que exponga inventario en tiempo real, catálogos, servicios internos — sin construir integraciones bespoke.",
            "Reutilizar herramientas que ya escribió para otros agentes (por ejemplo, un asistente de VS Code interno) en su agente de servicio al cliente.",
            "Estandarizar el `agent A2A` (agent-to-agent) con contratos ya establecidos por la industria en lugar de reinventarlos por proyecto.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Estado: Developer Preview",
          text: "La CLI ya expone `sf agent mcp create/list/update/delete/fetch` — pero está explícitamente marcado como Developer Preview al momento de publicación. Prod-readiness requiere validación caso a caso: latencia, autenticación, gobierno del contrato y observabilidad end-to-end.",
        },
      ],
    },

    // ── 9 · Qué cambia en el alcance ───────────────────────────────────
    {
      id: "cambio-de-alcance",
      eyebrow: "Parte 8 · Decisión",
      title: "Qué se puede hacer hoy que antes no — y qué cambia",
      blocks: [
        {
          type: "paragraph",
          text: "Comparación honesta entre alcance del builder anterior y del nuevo, con lo verificable y lo que sigue abierto.",
        },
        {
          type: "table",
          headers: ["Capacidad", "Agentforce v1 (Bot + GenAiPlanner)", "Agentforce Builder + Agent Script"],
          rows: [
            [
              "Unidad de definición",
              "5-6 metadatas coordinadas",
              "1 archivo `.agent` en un `AiAuthoringBundle`",
            ],
            [
              "Sub-agentes / multi-agente",
              "Artesanal — no era pattern oficial",
              "Router + N subagents como primera clase, con guidance oficial (1-5 subagents)",
            ],
            [
              "Variables tipadas",
              "Context variables mapeadas manualmente",
              "Bloque `variables:` con tipos, defaults, mutabilidad y descripción legible por el LLM",
            ],
            [
              "Enrutamiento determinístico vs LLM",
              "Difícil — todo pasaba por el planner",
              "Operadores `->` (determinístico) y `|` (LLM) explícitos",
            ],
            [
              "Testing",
              "Manual, vía Preview",
              "`sf agent test` + `sf agent test run-eval` (Beta) — integrable en CI",
            ],
            [
              "Observabilidad en producción",
              "Logs limitados, sin producto dedicado",
              "`sf agent trace` + Session Trace Data Model en Data 360",
            ],
            [
              "MCP tools externos",
              "No soportado nativamente",
              "`sf agent mcp` (Developer Preview)",
            ],
            [
              "Multi-idioma",
              "Instrucciones sueltas *responde en español*",
              "Bloque `language:` con `default_locale` + `additional_locales`",
            ],
            [
              "Trust Layer / Data Cloud grounding",
              "Sí (Custom Retrievers, Knowledge)",
              "Sí + Agentforce Data Libraries (ADL) con CLI dedicada",
            ],
            [
              "Versionable como código",
              "Diff en Git ruidoso",
              "Diff lee lógica de negocio, no metadata de plataforma",
            ],
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Preguntas abiertas verificables — no fabricar respuestas",
        },
        {
          type: "list",
          items: [
            "**GA date del Agentforce Builder** — no fue verificable en fuente oficial fetchable durante esta investigación. Requiere confirmación contra release notes Winter '26 / Spring '26 / Summer '26.",
            "**Retirement del stack v1** (Bot + GenAiPlanner + GenAiPlugin + EinsteinServiceAgent) — no anunciado según lo verificable en agosto 2026. Coexistencia es la política observable.",
            "**Motor de razonamiento** — si el nuevo builder sigue usando ReAct por debajo o si adoptó explícitamente Atlas Reasoning Engine no está confirmado en la doc actual de Agent Script. Requiere verificación con release notes de reasoning engine.",
            "**Migración forzada** — no confirmada. Los agentes v1 pueden seguir corriendo; los nuevos deben ir sobre `AiAuthoringBundle` como path preferido.",
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "Regla honesta de arquitectura",
          text: "No refactorizar por refactorizar. Si tiene un agente v1 en producción, funcional y sin fricción de mantenimiento, quedarse en v1 es una decisión válida hasta que aparezca una razón concreta (nueva feature disponible solo en v2, retirement anunciado, o refactor grande de negocio). Nuevos agentes, sí — hágalos en v2 desde el día 1.",
        },
      ],
    },

    // ── 10 · Enhanced Web Chat / ECv2 ──────────────────────────────────
    {
      id: "enhanced-web-chat",
      eyebrow: "Parte 9 · Canal",
      title: "Enhanced Web Chat (ECv2) — el canal que completa la experiencia",
      blocks: [
        {
          type: "paragraph",
          text: "Un agente sin canal es un experimento. El canal web de segunda generación en el ecosistema de Salesforce se llama en la documentación **Enhanced Web Chat** (referenciado como **ECv2** en la superficie de APIs). Es la evolución del widget que usted montaba antes con `embeddedservice_bootstrap.init(...)`.",
        },
        {
          type: "heading",
          level: 3,
          text: "Qué cambia respecto a la generación 1",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Cambio 1 · Bot input control por default",
              title: "El setting manual desaparece",
              description:
                "En Gen1 había que activar manualmente `enableUserInputForConversationWithBot` para prevenir que el usuario mandara mensajes antes de que el bot respondiera. En ECv2 el comportamiento es correcto por default y el setting ya no está disponible — menos fricción de configuración, menos superficies de error.",
              tone: "success",
            },
            {
              eyebrow: "Cambio 2 · APIs modernas de primera clase",
              title: "User Verification, Hidden Pre-Chat, Auto-Response, Utilities",
              description:
                "La superficie de APIs de ECv2 incluye User Verification API (JWT auth), Hidden Pre-Chat API (pasar contexto sin formulario visible), Auto-Response API y Utilities API — todas documentadas como parte del contrato oficial del widget.",
              tone: "primary",
            },
            {
              eyebrow: "Cambio 3 · Custom UI con LWC",
              title: "Componentes propios dentro del widget",
              description:
                "ECv2 permite embeber Lightning Web Components como parte de la UI del chat — un formulario custom, una card específica del dominio del cliente. Antes era un tema de configuración externa; ahora es un contrato interno del widget.",
              tone: "primary",
            },
            {
              eyebrow: "Cambio 4 · Session-scoped controls",
              title: "Multi-tab y minimización controlados",
              description:
                "Configuraciones como `restrictSessionOnMessagingChannel` y `shouldMinimizeWindowOnNewTab` permiten decidir explícitamente si la sesión debe restringirse a una sola pestaña o comportarse de otra manera al abrir el sitio en varias — decisiones que antes eran ambiguas.",
              tone: "primary",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "El objeto bootstrap sigue existiendo",
        },
        {
          type: "paragraph",
          text: "Buenas noticias para quien ya tiene un widget Gen1 en producción: el objeto global `embeddedservice_bootstrap` sigue existiendo en ECv2. Los settings documentados de la nueva API operan sobre él con el mismo naming. Ejemplos verificados en la doc oficial:",
        },
        {
          type: "ascii",
          title: "Settings verificados de Enhanced Web Chat (ECv2)",
          content: `embeddedservice_bootstrap.settings.chatButtonPosition = "30px,20px";
embeddedservice_bootstrap.settings.disableInlineAutoLaunch = true;
embeddedservice_bootstrap.settings.hideChatButtonOnLoad = true;
embeddedservice_bootstrap.settings.restrictSessionOnMessagingChannel = true;
embeddedservice_bootstrap.settings.shouldOpenLinksInSameTab = true;

embeddedservice_bootstrap.init(
  orgId,
  deploymentName,
  siteUrl,
  { scrt2URL: scrt2URL }
);`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Cómo se conecta con el nuevo Agentforce Builder",
          text: "El canal Web Chat / ECv2 apunta a un Embedded Service Deployment que enruta al agente. Ese agente puede ser tanto un `EinsteinServiceAgent` legacy como un agente v2 empaquetado en un `AiAuthoringBundle`. El canal es agnóstico del builder; la ruta correcta es que el agente decida cómo responder — con handoff bot→humano, rich content y session state gestionados por Agentforce del lado servidor.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Trusted URLs y CORS — verificar antes de deploy",
          text: "El error más frecuente al montar un widget en un dominio externo (por ejemplo, un portafolio como este) es que la org no tenga el origen agregado en la lista de dominios permitidos. La ubicación exacta cambió entre versiones del Setup — el path oficial está en la Salesforce Help vigente. Si el `embedded-service-config` regresa 200 pero sin `Access-Control-Allow-Origin`, ese es el síntoma: agregue el origen y republique el deployment.",
        },
      ],
    },

    // ── 11 · Cómo empezar ─────────────────────────────────────────────
    {
      id: "como-empezar",
      eyebrow: "Parte 10 · Accionable",
      title: "Cómo empezar hoy — hoja de ruta de un sprint",
      blocks: [
        {
          type: "paragraph",
          text: "Si termina de leer este documento y quiere probarlo esta semana, este es un plan concreto de un sprint (2 semanas) que produce un agente v2 funcional publicado en una sandbox, con testing y observabilidad.",
        },
        {
          type: "heading",
          level: 3,
          text: "Semana 1 · Setup y primer agente",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Instalar Salesforce CLI actualizada + la extensión oficial Agentforce DX para VS Code.",
            "Instalar el skill bundle `forcedotcom/sf-skills` (`npx skills add forcedotcom/sf-skills`) para autoría asistida.",
            "Autenticar CLI a una sandbox de desarrollo con `sf org login web`.",
            "Ejecutar `sf agent generate agent-spec` — responder a las preguntas de persona, capabilities y idiomas.",
            "Ejecutar `sf agent generate authoring-bundle` para producir el `.agent` inicial.",
            "Abrir el `.agent` en VS Code y editarlo — agregar 1 subagente y 1 acción simple (por ejemplo, `hola_mundo`).",
            "Validar con `sf agent validate authoring-bundle`.",
            "Publicar en sandbox con `sf agent publish authoring-bundle` y activar con `sf agent activate`.",
            "Previsualizar con `sf agent preview` — validar respuesta a 3-5 inputs típicos.",
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Semana 2 · Testing, canal y observabilidad",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Ejecutar `sf agent generate test-spec` y describir 10-15 casos representativos (feliz, borde, adversarial).",
            "Correr `sf agent test run` — iterar sobre las instrucciones hasta que los casos pasen.",
            "Configurar un Embedded Service Deployment con Enhanced Web Chat (ECv2), apuntando al agente publicado.",
            "Agregar el dominio del sitio anfitrión a la lista de dominios permitidos (Setup) y republicar.",
            "Embeber el widget en el sitio con `embeddedservice_bootstrap.init(...)`.",
            "Enviar 10 conversaciones reales de prueba desde el widget.",
            "Correr `sf agent trace list` — revisar 3 trazas al azar para validar decisiones de routing y uso de acciones.",
            "Documentar hallazgos, iterar sobre 2-3 instrucciones y republicar.",
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Checklist de listo para producción",
        },
        {
          type: "list",
          items: [
            "El script está en Git, con revisión por pares aprobada.",
            "El test suite corre en CI y bloquea merges si falla.",
            "Todas las acciones críticas tienen `isConfirmationRequired` cuando aplica.",
            "El agente tiene guardrails de scope explícitos (no dar consejos legales/médicos, no discutir competidores).",
            "El canal tiene sessionTimeout definido (no `0`) — 15-30 min para chat, 24h para email.",
            "Enhanced Web Chat está desplegado con dominios permitidos correctos y JWT auth (si aplica).",
            "Al menos una alerta de observabilidad configurada sobre las trazas — error rate, latencia p95.",
          ],
        },
        {
          type: "callout",
          tone: "success",
          title: "Regla final",
          text: "El nuevo builder no lo hace mejor arquitecto — lo hace más rápido. La calidad del agente sigue viniendo de la calidad de las instrucciones, del diseño de las acciones y de la disciplina de testing. El AiAuthoringBundle es un empaque mejor; lo que empaqueta sigue siendo su trabajo.",
        },
      ],
    },

    // ── 12 · Fuentes ───────────────────────────────────────────────────
    {
      id: "fuentes",
      eyebrow: "Verificación",
      title: "Fuentes oficiales verificadas",
      blocks: [
        {
          type: "paragraph",
          text: "Toda afirmación técnica de este documento está anclada a documentación oficial pública. Donde la fuente no fue verificable en el momento de investigación, quedó marcada como `requiere verificación`. Estas son las URLs que sostienen el resto del texto.",
        },
        {
          type: "sources",
          items: [
            {
              label: "Agentforce Developer Guide · Índice oficial",
              url: "https://developer.salesforce.com/docs/ai/agentforce/guide/",
            },
            {
              label: "Agent Script · Documentación de referencia",
              url: "https://developer.salesforce.com/docs/ai/agentforce/guide/agent-script.html",
            },
            {
              label: "Agent Script · Documentation download (AgentScriptDocs.zip)",
              url: "https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-download-documentation.html",
            },
            {
              label: "Salesforce CLI · `sf agent` unified reference",
              url: "https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_agent_commands_unified.htm",
            },
            {
              label: "Master the Agentic Development Lifecycle (blog · jun 2026)",
              url: "https://developer.salesforce.com/blogs/2026/06/master-the-agentic-development-lifecycle-for-agentforce",
            },
            {
              label: "Enhanced Web Chat (ECv2) · Settings API reference",
              url: "https://developer.salesforce.com/docs/service/messaging-web/references/m4w-reference/settingsAPI.html",
            },
            {
              label: "Messaging for Web · Developer Guide",
              url: "https://developer.salesforce.com/docs/service/messaging-web/guide/",
            },
            {
              label: "Salesforce · Agentforce Platform (producto)",
              url: "https://www.salesforce.com/agentforce/",
            },
          ],
        },
      ],
    },
  ],
};

const inteligenciaArtificialParaTodos: Insight = {
  slug: "inteligencia-artificial-para-todos",
  topic: "Inteligencia Artificial · Reusable",
  audience: ["executive", "architect", "deep"],
  industry: ["Cross-industry"],
  products: ["Agentforce", "Data Cloud", "Einstein Trust Layer"],
  region: ["Global"],
  heroEyebrow: "Insight reusable · IA para todos",
  title:
    "IA para todos: lo que ya hace, lo que puede hacer por ti y lo que podemos hacer con ella",
  subtitle:
    "Un recorrido educativo y práctico sobre qué es realmente la inteligencia artificial, por qué este momento es histórico, qué hace hoy, cómo la usan las empresas, dónde encaja Salesforce, cómo puede usarla cualquier persona en su vida y en su trabajo, cómo obtener resultados mucho mejores, qué riesgos trae y cómo —usada con criterio— puede ayudarnos a ser más humanos, no menos.",
  summary:
    "Este insight está pensado para audiencias diversas: operaciones, administración, servicio, mantenimiento, supervisión, oficina. No asume conocimiento técnico, pero tampoco infantiliza. Explica qué es la IA sin tecnicismos, muestra ejemplos reales fuera del chatbot, aterriza casos verificados de clientes de Salesforce, propone un recetario práctico de uso personal y profesional, enseña a conseguir mejores resultados con prompts más completos, discute los riesgos con madurez y cierra con una idea que vale la pena llevarse: la IA puede automatizar lo mecánico para que las personas tengan más tiempo para lo creativo, lo humano y lo que requiere criterio. Es un asset reusable: aproximadamente 85-90% del material funciona para cualquier presentador; las secciones personalizables están marcadas explícitamente.",
  author: "Jonathan Gomez",
  authorRole: "Agentforce Enterprise Architect",
  publishedAt: "2026-10-04",
  updatedAt: "2026-10-04",
  readingMinutes: 42,
  tags: [
    "Inteligencia Artificial",
    "Agentforce",
    "Educación",
    "Prompt engineering",
    "Context engineering",
    "Digital labor",
    "Reusable asset",
    "Historia de la IA",
    "Riesgos de IA",
    "Humanismo digital",
  ],
  coverImage: {
    src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/05/AFDC-Overview-Story-TransformAnyTeam-Complete-Enterprise-Agentic-Platform.webp",
    alt: "Representación de una plataforma empresarial agéntica — modelos, datos y acciones conectados por una capa de confianza y gobierno.",
    source: {
      label: "Salesforce · Agentforce Platform",
      url: "https://www.salesforce.com/agentforce/",
    },
  },
  sections: [
    {
      id: "tesis-ejecutiva",
      eyebrow: "Statement de apertura",
      title: "La tesis en una página",
      blocks: [
        {
          type: "statement",
          text: "La inteligencia artificial no es magia, no es un robot con conciencia y no es solo ChatGPT. Es, hoy, un conjunto de capacidades reales — reconocer, predecir, generar, razonar y empezar a actuar — que se han vuelto accesibles para cualquier persona con un teléfono. Lo verdaderamente histórico de este momento no es la tecnología en sí; es que por primera vez millones de personas que no son ingenieras pueden colaborar con ella todos los días. Lo que decidamos hacer con el tiempo que la IA nos devuelva es el verdadero asunto.",
        },
        {
          type: "paragraph",
          text: "Este documento está escrito para una audiencia diversa: gente que nunca ha abierto ChatGPT y gente que lo usa a diario; personas que trabajan en una oficina y personas que trabajan en una planta, un almacén, un piso de ventas o un camión. No asume formación técnica, pero no simplifica al punto de insultar la inteligencia del lector. Si llega al final, va a entender la IA mejor que antes y, más importante, va a tener cosas concretas que podría empezar a hacer mañana.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Cómo leer este documento",
          text: "Con 5 minutos basta la tesis y la analogía terrenal. Con 15 minutos sume la historia, los ejemplos y los casos reales. Con 45 minutos recorra todo: cómo se usa en lo personal, cómo se usa en el trabajo, cómo pedirle mejor, qué riesgos vigilar y la pregunta final que vale la pena llevarse. Cada sección responde a una pregunta que la anterior le dejó.",
        },
        {
          type: "callout",
          tone: "note",
          title: "Alcance de verificación",
          text: "Cada afirmación cuantitativa (fecha, cifra, resultado de un cliente, hallazgo científico) está anclada a una fuente oficial pública. Donde la evidencia pública dice `hasta X%` o `piloto`, el texto preserva ese matiz en lugar de redondearlo. La lista completa de fuentes aparece al final.",
        },
        {
          type: "callout",
          tone: "success",
          title: "Un asset reusable",
          text: "Este insight está diseñado para que cualquier colega lo pueda retomar, adaptar sólo unas cuantas láminas personales y presentarlo con confianza frente a su audiencia. Las secciones marcadas como `Personalizable` indican dónde modificar; el resto se mantiene estable.",
        },
      ],
    },
    {
      id: "analogia-terrenal",
      eyebrow: "Parte 0 · Para todos",
      title: "Sin tecnicismos: la analogía del asistente que nunca duerme",
      blocks: [
        {
          type: "statement",
          text: "Imagine que, de un día para otro, cada persona en el mundo contrató a un asistente nuevo. Ese asistente leyó casi todo lo que la humanidad escribió, no se cansa, no se enoja, trabaja a cualquier hora y cuesta muy poco. No sabe nada de usted — hasta que usted le cuenta. Se equivoca con frecuencia, especialmente cuando le hablan corto o sin contexto. Y a veces inventa con tanta seguridad que convence. Esa es, en el fondo, la IA generativa que usamos hoy.",
        },
        {
          type: "paragraph",
          text: "La analogía no es completa, pero sirve. Un asistente nuevo no se vuelve útil porque sepa mucho en abstracto; se vuelve útil cuando empieza a conocer su contexto: a quién le habla, para qué, con qué tono, qué información tiene a mano, qué cosas no debe tocar y qué considera un buen resultado. Lo mismo pasa con la IA. La diferencia entre una respuesta mediocre y una excelente casi nunca es la frase mágica de prompt — es el contexto que usted le dio.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Lo que la IA hace bien hoy",
              title: "Reconocer, resumir, generar, borrador",
              description:
                "Reconoce lo que hay en una foto o en un documento. Resume horas de reunión en una página. Traduce entre idiomas y entre estilos. Genera primeros borradores de casi cualquier texto. Explica una idea compleja en términos sencillos. Compara opciones y le muestra ventajas y desventajas. Simula una conversación para que usted practique antes de tenerla.",
              tone: "primary",
            },
            {
              eyebrow: "Dónde todavía la supervisión humana manda",
              title: "Hechos duros, decisiones de alto impacto, cuidado humano",
              description:
                "No es una fuente de verdad: puede inventar datos. No reemplaza a un médico, a un abogado o a un contador cuando la decisión es importante. No es confidencial por defecto: no suba información sensible a herramientas públicas. Y no sustituye el acto humano de escuchar, acompañar, enseñar o decidir sobre algo que afecta a otras personas.",
              tone: "neutral",
            },
          ],
        },
        {
          type: "paragraph",
          text: "Hay una segunda confusión importante: cuando alguien dice `IA`, puede referirse a cuatro cosas distintas. A una capacidad general (un modelo que puede escribir y conversar). A una herramienta concreta (ChatGPT, Claude, Gemini, Copilot). A una función específica dentro de un producto que ya usamos (el autocompletar de la cámara, la sugerencia de Netflix, el asistente del correo). O a un sistema empresarial completo que combina modelo + datos de la compañía + reglas + acciones — eso es lo que Salesforce llama `Agentforce` y volveremos a ese punto más adelante.",
        },
        {
          type: "callout",
          tone: "success",
          title: "En una frase",
          text: "La IA no es un oráculo infalible ni un robot con intención propia. Es un colaborador poderoso, inconsistente y accesible. Lo verdaderamente nuevo no es que exista — es que ahora cualquier persona puede trabajar con ella.",
        },
      ],
    },
    {
      id: "arco-narrativo",
      eyebrow: "Parte 0 · Mapa del documento",
      title: "El recorrido completo en catorce preguntas",
      blocks: [
        {
          type: "paragraph",
          text: "Este insight está escrito como una sola historia, no como una colección de temas sueltos. Cada sección responde a la pregunta que la anterior deja en el aire. Si ya se topó con el tema `IA` demasiadas veces y le quedó la sensación de ruido, este mapa es el antídoto: un recorrido con intención, de la curiosidad al criterio.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "1 → 4 · Fundamentos",
              title: "Algo cambió — y ya es hora de entenderlo",
              description:
                "Qué es realmente la IA. Cómo llegamos hasta aquí sin convertirlo en lección de historia. Qué puede hacer hoy, en concreto. Momentos en los que a mucha gente le toma por sorpresa que la IA ya hace eso.",
              tone: "primary",
            },
            {
              eyebrow: "5 → 7 · Negocio",
              title: "Qué pasa cuando entra a una empresa",
              description:
                "El puente de los ejemplos científicos al mundo del negocio. Dónde encaja Salesforce — explicado sin corporativismo. Casos reales con resultados verificados: antes, qué hizo la IA, qué cambió para las personas.",
              tone: "success",
            },
            {
              eyebrow: "8 → 10 · Práctica",
              title: "Qué podría empezar a hacer mañana",
              description:
                "Cómo la usa alguien que trabaja cerca de ella (sin volver la lámina sobre esta persona). Qué podría hacer usted en su vida y en su trabajo. Panorama de herramientas por qué-necesita, no por logos.",
              tone: "violet",
            },
            {
              eyebrow: "11 → 12 · Craft",
              title: "Cómo obtener resultados mucho mejores",
              description:
                "La diferencia no es la frase mágica — es el contexto. Un recetario de hacks de power user organizado por idea, no por técnica. Un ejercicio de antes/después de un prompt para que la mejora sea visible.",
              tone: "primary",
            },
            {
              eyebrow: "13 → 14 · Horizonte",
              title: "Qué sigue y qué podría salir mal",
              description:
                "Los próximos cinco años separando lo probable, lo plausible y lo especulativo. Dos escenarios comparados. Riesgos — alucinación, sesgo, privacidad, dependencia — conectados a comportamientos, no a miedo.",
              tone: "warn",
            },
            {
              eyebrow: "Cierre · El punto",
              title: "¿Para qué queremos la eficiencia?",
              description:
                "La paradoja: si la IA puede hacer más de lo que hacíamos, ¿qué queremos ser mejores en hacer nosotros? Un cierre que no es `gracias por su atención` sino una pregunta y un reto de una semana.",
              tone: "neutral",
            },
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "Dos niveles de lectura",
          text: "El texto largo está pensado para leerse como artículo. La presentación ejecutiva asociada (disponible en el link del hero) condensa la misma historia en láminas visuales — es el formato recomendado para audiencias en vivo. Ambos comparten investigación, fuentes y conclusión. El artículo profundiza; el deck emociona y guía.",
        },
      ],
    },
    {
      id: "historia-breve",
      eyebrow: "Parte 1 · Fundamentos",
      title: "Cómo llegamos aquí — una historia muy corta",
      blocks: [
        {
          type: "paragraph",
          text: "Es tentador tratar la IA como si hubiera aparecido en noviembre de 2022 con ChatGPT. No apareció. Lleva más de setenta años en gestación. Si uno mira la línea del tiempo, no ve una historia lineal — ve una historia que acelera. Los años entre un hito y el siguiente se hicieron cada vez más cortos. Y eso es lo que hace a este momento distinto.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "1950 · Pregunta fundacional",
              title: "Turing publica `¿Pueden pensar las máquinas?`",
              description:
                "Alan Turing, en el journal `Mind`, propone un experimento mental — el `juego de imitación` — que redefine la pregunta de si las máquinas pueden pensar. El campo todavía no se llama inteligencia artificial.",
              tone: "primary",
            },
            {
              eyebrow: "1956 · Nacimiento del término",
              title: "Dartmouth · McCarthy acuña `artificial intelligence`",
              description:
                "John McCarthy, Marvin Minsky, Nathaniel Rochester y Claude Shannon reúnen a los pioneros del campo en una conferencia de verano en Dartmouth. Nombran la disciplina. Prometen progreso rápido. Les tomará mucho más tiempo del que creían.",
              tone: "primary",
            },
            {
              eyebrow: "1997 · Simbólico",
              title: "Deep Blue vence a Kasparov",
              description:
                "El 11 de mayo de 1997, la supercomputadora de IBM gana 3½–2½ al campeón mundial de ajedrez. Primera vez que una máquina derrota al humano más fuerte del mundo en un juego complejo bajo tiempos oficiales. La IA, por un momento, se vuelve noticia global.",
              tone: "primary",
            },
            {
              eyebrow: "2012 · Nace el deep learning",
              title: "AlexNet gana ImageNet",
              description:
                "Krizhevsky, Sutskever e Hinton (U. Toronto) ganan la competencia de reconocimiento de imágenes ImageNet con un error top-5 de 15.3% — más de 10 puntos mejor que el segundo. Enciende la mecha del deep learning moderno.",
              tone: "primary",
            },
            {
              eyebrow: "2016 · Creatividad artificial",
              title: "AlphaGo vence a Lee Sedol",
              description:
                "DeepMind gana 4-1 al 18 veces campeón mundial del juego de Go. En la partida 2, el movimiento 37 fue tan creativo que ningún humano lo había considerado. Primer indicio de que la IA puede no solo calcular — puede proponer.",
              tone: "primary",
            },
            {
              eyebrow: "2017 · El motor moderno",
              title: "`Attention Is All You Need` · nace el Transformer",
              description:
                "Investigadores de Google publican el paper que inventa el `transformer`, la arquitectura que está debajo de prácticamente todos los modelos de lenguaje actuales — incluidos ChatGPT, Claude y Gemini. Un cambio técnico silencioso con consecuencias enormes.",
              tone: "success",
            },
            {
              eyebrow: "2020 · Generar texto a escala",
              title: "GPT-3 · 175 mil millones de parámetros",
              description:
                "OpenAI publica el primer modelo de lenguaje grande con capacidad clara de hacer múltiples tareas sin ser entrenado específicamente para ellas. Todavía detrás de una API. Los desarrolladores empiezan a construir con él.",
              tone: "success",
            },
            {
              eyebrow: "2022 · El salto público",
              title: "ChatGPT · 30 de noviembre",
              description:
                "OpenAI libera un chat gratuito con el modelo. Alcanza un millón de usuarios en cinco días y cien millones en dos meses — el producto digital con el crecimiento más rápido jamás documentado. La IA deja de ser un tema de ingeniería y entra a la conversación cotidiana.",
              tone: "success",
            },
            {
              eyebrow: "2024-2026 · La era agéntica",
              title: "De asistente a agente",
              description:
                "Los modelos aprenden a usar herramientas, llamar APIs, leer documentos, invocar sistemas y perseguir objetivos a lo largo de múltiples pasos. Nace el Model Context Protocol (MCP) como estándar abierto. Empresas despliegan agentes en producción. La IA empieza a actuar — no solo a responder.",
              tone: "violet",
            },
          ],
        },
        {
          type: "statement",
          text: "La verdadera noticia de esta historia no es ningún hito individual. Es la curva: la distancia entre un salto y el siguiente se encogió de décadas a años, y de años a meses. En 1950 Turing hace una pregunta; sesenta años después, un modelo gana en Go; seis años después, millones de personas lo usan a diario; dos años después, los sistemas ya ejecutan tareas de varios pasos en el mundo real.",
        },
        {
          type: "callout",
          tone: "info",
          title: "El patrón detrás de los hitos",
          text: "Si observa de cerca, la IA aprendió, en orden, a: `calcular → reconocer → predecir → generar → razonar → actuar`. No todas las olas reemplazaron a la anterior — se acumularon. Hoy convivimos con las seis al mismo tiempo, y por eso ningún producto de IA se parece a otro.",
        },
      ],
    },
    {
      id: "que-puede-hacer-ia",
      eyebrow: "Parte 1 · Fundamentos",
      title: "Qué puede hacer hoy la IA — las seis capacidades que conviven",
      blocks: [
        {
          type: "paragraph",
          text: "Cuando alguien dice `IA`, puede estar hablando de capacidades muy diferentes. La confusión está en tratar como una sola cosa a lo que, en realidad, son seis olas superpuestas. Cada una resuelve un tipo distinto de problema, y cada una tiene su propio nivel de madurez. Conocer la diferencia le va a ayudar a decidir qué pedirle al modelo y a qué desconfiarle.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Capacidad 1",
              title: "Calcular",
              description:
                "La ola más vieja: computar números, optimizar rutas, resolver problemas con reglas claras. Es lo que ya hace su GPS, su hoja de cálculo y el ruteo de paquetería. Suele no llamarse `IA` — pero técnicamente lo es. Madurez: completa.",
              tone: "neutral",
            },
            {
              eyebrow: "Capacidad 2",
              title: "Reconocer",
              description:
                "Identificar lo que hay en una imagen, un video, un audio. La cara en una foto. La placa de un auto. El tono de voz de un cliente. Lo que dice un documento escaneado. Madurez: muy alta, está en casi todos los teléfonos.",
              tone: "primary",
            },
            {
              eyebrow: "Capacidad 3",
              title: "Predecir",
              description:
                "A partir de patrones del pasado, estimar qué va a pasar. Qué cliente está en riesgo de abandono. Qué transacción huele a fraude. Qué equipo va a fallar antes de fallar. Es la IA que las empresas vienen usando desde hace una década — Einstein de Salesforce arrancó aquí en 2016.",
              tone: "primary",
            },
            {
              eyebrow: "Capacidad 4",
              title: "Generar",
              description:
                "Producir texto, imágenes, audio, video, código. Es la ola de 2022-2024 — ChatGPT, Midjourney, Claude, DALL-E, Suno. Lo que la mayoría de la gente piensa cuando piensa en `IA generativa`. Madurez: alta en texto, acelerando en imagen, video y voz.",
              tone: "success",
            },
            {
              eyebrow: "Capacidad 5",
              title: "Razonar",
              description:
                "No solo generar — pensar en pasos. Descomponer un problema. Verificar la propia respuesta. Reflexionar antes de contestar. Esto apareció en 2024-2025 con modelos de razonamiento. Es lo que hace que una IA pase de `respuesta rápida` a `respuesta pensada`. Madurez: media-alta, mejorando rápido.",
              tone: "violet",
            },
            {
              eyebrow: "Capacidad 6",
              title: "Actuar",
              description:
                "Usar herramientas. Llamar APIs. Leer una base de datos. Enviar un correo. Reservar un vuelo. Actualizar un registro. Hacer un pago. Esto es la ola `agéntica` — la que Salesforce llama Agentforce, y la que trajo el estándar abierto Model Context Protocol en 2024. Madurez: emergente, pero avanzando mes a mes.",
              tone: "violet",
            },
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "Un reencuadre útil",
          text: "La mayoría de la gente conoce solo las capacidades 3 y 4 — `predecir` y `generar`. Pero el valor de negocio más alto hoy no está en generar un correo bonito; está en combinar las seis capacidades alrededor de datos reales. Un sistema que reconoce la queja de un cliente, predice si va a abandonar, genera una respuesta propuesta, razona si tiene sentido escalar, y actúa reservando una compensación — eso es lo que hace una plataforma empresarial de IA.",
        },
      ],
    },
    {
      id: "wait-ia-hizo-eso",
      eyebrow: "Parte 1 · Fundamentos",
      title: "Momentos de `espera, ¿la IA hizo eso?`",
      blocks: [
        {
          type: "paragraph",
          text: "La mayoría de los ejemplos de IA que escuchamos vienen de productos de consumo — un chat, un filtro, una recomendación. Pero una parte del valor de la IA ya no está pasando ahí. Está pasando en laboratorios y en problemas que la humanidad arrastraba desde hace décadas. Los cinco ejemplos siguientes son reales, están publicados en revistas científicas de primer nivel, y cada uno viene con una advertencia: lo que la IA realmente hizo es menos espectacular que la frase viral — pero igual de valioso.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Biología · Nobel 2024",
              title: "AlphaFold predice la estructura de las proteínas",
              description:
                "DeepMind entrenó un modelo que predice el pliegue 3D de una proteína a partir de su secuencia de aminoácidos. La base de datos pública pasó de ~190,000 estructuras resueltas en el laboratorio a más de 200 millones predichas por la IA. En 2024, el Premio Nobel de Química fue para Demis Hassabis y John Jumper (por AlphaFold) junto a David Baker (por diseño computacional de proteínas). Lo que NO hizo: inventar fármacos. Lo que SÍ hizo: eliminar un cuello de botella de décadas en la investigación biomédica.",
              tone: "primary",
            },
            {
              eyebrow: "Arqueología · 2024",
              title: "Vesuvius Challenge · leer un papiro quemado en el 79 d.C.",
              description:
                "Tres investigadores (Nader, Farritor, Schilliger) entrenaron un modelo de deep learning sobre tomografías CT de un papiro carbonizado por la erupción del Vesubio hace casi 2,000 años. Reconstruyeron 15 columnas con más de 2,000 caracteres de un texto griego perdido — probablemente un tratado filosófico epicúreo. Lo que NO hizo: leer toda la biblioteca de Herculano — apenas ~5% de un solo rollo. Lo que SÍ hizo: devolver al registro humano un texto físicamente ilegible para ojos humanos.",
              tone: "primary",
            },
            {
              eyebrow: "Clima · Science, nov 2023",
              title: "GraphCast predice el clima mejor que modelos físicos",
              description:
                "El modelo de redes neuronales gráficas de Google DeepMind produce pronósticos a 10 días en menos de un minuto en una sola TPU. Superó al modelo HRES del ECMWF (el estándar mundial) en más del 90% de 1,380 variables evaluadas. Caso notable: predijo la trayectoria del huracán Lee hacia Nueva Escocia con nueve días de anticipación, cuando los métodos tradicionales lo tenían con seis. Lo que NO hizo: reemplazar a los meteorólogos ni a las supercomputadoras — se entrena sobre los datos de reanálisis de ECMWF.",
              tone: "primary",
            },
            {
              eyebrow: "Medicina · Cell, feb 2020",
              title: "Halicin · un antibiótico redescubierto por IA",
              description:
                "El equipo de Stokes y Collins en MIT entrenó un modelo con 2,500 moléculas conocidas por inhibir E. coli, luego escaneó una librería de 6,000 compuestos. El modelo identificó una molécula olvidada — originalmente candidata a tratar diabetes — que resultó efectiva contra bacterias resistentes a antibióticos, incluyendo tuberculosis, en pruebas de laboratorio y ratones. Lo que NO hizo: inventar un antibiótico nuevo desde cero. Lo que SÍ hizo: reabrir una línea de investigación que la industria farmacéutica había prácticamente abandonado.",
              tone: "violet",
            },
          ],
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Medicina · Nature Medicine, mayo 2023",
              title: "Riesgo temprano de cáncer de páncreas a partir del historial médico",
              description:
                "Investigadores de MIT y la Universidad de Copenhague (Placido, Yuan, Brunak et al.) entrenaron un modelo tipo transformer sobre registros médicos del Registro Nacional de Pacientes de Dinamarca (~6.2 millones de personas) y lo validaron con datos del Veterans Affairs de EE.UU. El modelo asigna un puntaje de riesgo de cáncer de páncreas a 3, 6, 12, 36 y 60 meses, usando patrones en secuencias de diagnósticos previos — dolor abdominal, diabetes, pancreatitis — no imágenes. Lo que NO hizo: `detectar el cáncer tres años antes de que exista`. Lo que SÍ hizo: identificar a personas con riesgo elevado antes del diagnóstico, lo cual permitiría enviarlas antes a estudios de imagen — en una enfermedad donde la diferencia entre temprano y tarde es, literalmente, vida o muerte.",
              tone: "primary",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Por qué importa el matiz",
          text: "`AI invented a new antibiotic` es una frase viral. `AI repurposed a diabetes-drug candidate as an antibiotic candidate` es la frase correcta. La diferencia parece técnica — pero es la frontera entre una historia de ciencia ficción y una historia de ciencia real. Si usted presenta IA frente a su equipo, la frase correcta genera más confianza que la viral.",
        },
        {
          type: "statement",
          text: "La capacidad de los modelos actuales no está sólo en responderle a una pregunta cotidiana. Está en acelerar problemas que la humanidad tenía abiertos — leer textos quemados hace 2,000 años, mapear la estructura de 200 millones de proteínas, mejorar un pronóstico de huracán por tres días, encontrar un antibiótico donde ya nadie buscaba, estratificar riesgo médico antes de un diagnóstico. Si eso no amplía la noción de lo que la IA puede hacer, es porque la frase `IA = ChatGPT` seguía siendo muy pequeña.",
        },
      ],
    },
    {
      id: "del-lab-al-negocio",
      eyebrow: "Parte 2 · Negocio",
      title: "Del laboratorio a la empresa — por qué este salto importa",
      blocks: [
        {
          type: "paragraph",
          text: "Si la IA puede reconocer, predecir, generar, razonar y empezar a actuar — y si esas capacidades ya están cambiando la ciencia, el clima y la medicina — la pregunta siguiente es obvia: ¿qué pasa cuando esas mismas capacidades se conectan con los clientes, los procesos y los datos de una empresa?",
        },
        {
          type: "statement",
          text: "La respuesta corta: una ola distinta a las dos anteriores. La IA predictiva (`¿qué va a pasar?`) y la IA generativa (`crea o explica algo`) seguirán importando, pero por sí solas no cierran el bucle del negocio. La IA agéntica (`persigue un objetivo y toma acciones dentro del sistema`) sí lo cierra — porque la máquina no solo propone, también ejecuta, dentro de reglas y con un humano en los pasos de alto impacto.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Ola 1 · Predictiva",
              title: "`¿Qué es probable que pase?`",
              description:
                "El modelo lee datos históricos y predice un número o una categoría. `¿Qué clientes van a dejar de comprar?`, `¿qué transacciones huelen a fraude?`, `¿qué pieza va a fallar en producción?`. Es la IA que casi todas las empresas ya tienen, aunque no la llamen así. Está dentro del CRM, del ERP, del software de operaciones.",
              tone: "primary",
            },
            {
              eyebrow: "Ola 2 · Generativa",
              title: "`Crea o explica algo`",
              description:
                "El modelo produce texto, imágenes, código, resúmenes. `Resume este caso para el agente`, `escribe la primera versión de este correo`, `tradúceme esta política al idioma del cliente`. Es la ola que arrancó con ChatGPT a fines de 2022 y transformó la productividad personal.",
              tone: "success",
            },
            {
              eyebrow: "Ola 3 · Agéntica",
              title: "`Persigue un objetivo y actúa`",
              description:
                "El modelo entiende la intención del usuario, consulta los datos relevantes, razona sobre los pasos, ejecuta acciones en los sistemas de la empresa, escala al humano cuando toca. No reemplaza a los equipos — redefine cómo se divide el trabajo entre máquina y persona.",
              tone: "violet",
            },
          ],
        },
        {
          type: "paragraph",
          text: "Esto no es progresión secuencial: las tres olas conviven. Un agente moderno predice (quién tiene riesgo de abandonar), genera (una respuesta propuesta), y actúa (abre un caso, aplica un cupón, agenda una visita). Las empresas que están obteniendo ventaja hoy son las que están orquestando las tres sobre los mismos datos y las mismas reglas de negocio.",
        },
      ],
    },
    {
      id: "donde-entra-salesforce",
      eyebrow: "Parte 2 · Negocio",
      title: "Dónde entra Salesforce — sin corporativismo",
      blocks: [
        {
          type: "paragraph",
          text: "Salesforce es una compañía que la mayoría de las personas que no trabajan en tecnología nunca han usado directamente. Pero muchas empresas con las que esas personas interactúan todos los días — la aerolínea, el banco, la tienda favorita, el seguro — sí la usan por detrás. Para efectos de esta sesión, basta con una definición sencilla: Salesforce vende la tecnología que las empresas usan para relacionarse mejor con sus clientes y manejar los procesos que giran alrededor de ellos.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Por qué su credibilidad en IA no es nueva",
          text: "Salesforce no empezó con IA en 2022, cuando apareció ChatGPT. Einstein — la primera plataforma de IA integrada de Salesforce — se lanzó en septiembre de 2016, en Dreamforce. Durante casi una década, la IA predictiva estuvo embebida en el CRM: calificación de leads, predicción de abandono, scoring de oportunidades. Cuando llegó la ola generativa y luego la agéntica, Salesforce no partía de cero — partía de datos empresariales reales conectados a procesos reales.",
        },
        {
          type: "heading",
          level: 3,
          text: "El ecosistema actual, sin logos de más",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "La capa de datos",
              title: "Data 360",
              description:
                "Es la plataforma que unifica los datos de todos los sistemas donde vive un cliente — CRM, ERP, data warehouse, canales digitales — en un solo perfil consultable en tiempo real. Sin esta capa, cualquier agente responde con un modelo brillante pero datos vacíos. Con ella, el agente conoce al cliente antes de hablarle.",
              tone: "primary",
            },
            {
              eyebrow: "La capa agéntica",
              title: "Agentforce",
              description:
                "La plataforma para diseñar, probar, operar y gobernar agentes dentro de Salesforce. Incluye Agent Builder (configuración low-code), Atlas Reasoning Engine (descomposición de tareas), Agent Script (lenguaje de orquestación), Agentforce Voice (canal de voz), Multi-Agent Orchestration, Agentforce Observability y soporte oficial para Model Context Protocol (MCP).",
              tone: "success",
            },
            {
              eyebrow: "La capa de confianza",
              title: "Einstein Trust Layer",
              description:
                "La capa que protege lo que entra y sale de los modelos. Enmascara datos sensibles antes de enviarlos al modelo, retiene cero datos en el proveedor (los modelos de terceros no entrenan con sus datos ni los almacenan), detecta toxicidad y filtra contenido. Es lo que convierte un modelo potente en una solución empresarial responsable.",
              tone: "violet",
            },
            {
              eyebrow: "La capa de modelos",
              title: "Modelos — abierto y gobernado",
              description:
                "Salesforce no entrena cada modelo. Trabaja con proveedores externos (modelos propios de la plataforma, modelos de proveedores que cambian con el tiempo) y permite `Bring Your Own LLM` para empresas que quieren usar un modelo propio. La disponibilidad específica cambia frecuentemente — por eso Salesforce documenta la lista vigente en línea en lugar de fijarla en la licencia.",
              tone: "neutral",
            },
          ],
        },
        {
          type: "statement",
          text: "La diferencia entre `tener un modelo potente` y `tener una solución empresarial de IA` cabe en una línea: un modelo es un cerebro; una plataforma empresarial agrega el contexto (los datos del cliente), las manos (las acciones en los sistemas), las reglas (permisos y gobierno) y el canal (donde la persona interactúa). Confundir cerebro con solución es el error más caro que una empresa puede cometer este año.",
        },
        {
          type: "heading",
          level: 3,
          text: "La metáfora que vale la pena recordar",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Un sistema de IA empresarial",
              title: "El modelo es el cerebro · los datos son el contexto · las acciones son las manos · las reglas son el gobierno · la plataforma los conecta",
              description:
                "Un cerebro aislado no puede hacer nada. Necesita saber de qué está hablando (datos), hacer algo con esa conclusión (acciones), bajo criterios conocidos (reglas), y a través de una plataforma que lo mantenga todo coherente, auditado y seguro. Esto es Salesforce.",
              tone: "primary",
            },
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "Reconocimientos del mercado",
          text: "Salesforce aparece como `Líder` en el Gartner Magic Quadrant 2026 para Conversational AI Platforms, y G2 lo califica como `#1 Leader` en varias categorías de agentes de IA. Más de 18,000 empresas corren hoy sobre Agentforce. Son indicadores externos — no demuestran por sí solos que la plataforma sea la correcta para una organización en particular, pero contextualizan la escala.",
        },
      ],
    },
    {
      id: "casos-reales",
      eyebrow: "Parte 2 · Negocio",
      title: "Qué se ve cuando esto aterriza en la realidad",
      blocks: [
        {
          type: "paragraph",
          text: "Los números por sí solos no mueven a nadie. Lo que mueve es ver el patrón: antes, hubo una intervención, cambió algo medible, y detrás del cambio técnico hubo un cambio humano. Los seis casos siguientes están documentados por Salesforce en su página oficial de historias de cliente. Cada uno viene con la fuente directa, la fecha de publicación y la distinción entre resultado de piloto, producción temprana o producción estable.",
        },
        {
          type: "kpis",
          items: [
            { value: "+18K", label: "empresas corriendo Agentforce" },
            { value: "73%", label: "resolución autónoma (OpenTable · prod. temprana)" },
            { value: "40%+", label: "mejora vs chatbot previo (Wiley · piloto)" },
            { value: "6K+", label: "interacciones primera carrera (Formula 1 · 2026)" },
          ],
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Hospitalidad · Prod. temprana · ago 2025",
              title: "OpenTable · agente para restaurantes y comensales",
              description:
                "Antes: un chatbot anterior no resolvía más del 33% de las consultas. Intervención: dos agentes Agentforce — uno para los restaurantes partners (B2B), otro para los comensales (B2C) — grounded en 1,500 artículos de la base de conocimiento, con Data 360. Resultado medido: 73% de resolución autónoma en las primeras 3 semanas de operación, 11,000 conversaciones por semana entre ambos agentes, 40% de mejora en resolución vs el chatbot anterior. Beneficio humano: los empleados humanos del centro de servicio dejan de contestar la pregunta #14 por décima vez y se enfocan en las conversaciones donde su empatía importa.",
              tone: "primary",
            },
            {
              eyebrow: "Editorial & educación · Piloto",
              title: "Wiley · soporte a maestros y estudiantes",
              description:
                "Antes: cada regreso a clases dispara un pico estacional de solicitudes de servicio que satura al equipo durante semanas. Intervención: Service Cloud con Einstein en producción, Agentforce con Prompt Builder en piloto para la primera ola de regreso a clases. Resultado medido: `40%+ higher case resolution with Agentforce than previous chatbot` (fraseo exacto, piloto), 213% ROI, $230K de ahorro anual, 50% más rápida la incorporación de agentes temporales. Beneficio humano: los agentes nuevos se vuelven productivos la mitad de rápido, bajando la curva de frustración del estudiante que pregunta por tercera vez.",
              tone: "success",
            },
            {
              eyebrow: "Deportes · 2026 season",
              title: "Formula 1 · agente para fans",
              description:
                "Antes: una temporada arranca con millones de fanáticos preguntando por reglas, calendarios, pilotos y escuderías; los equipos de servicio no escalan al ritmo del fin de semana de carrera. Intervención: Data 360 unifica el fan context; un agente `Tech Director` responde preguntas sobre el reglamento 2026; Service Cloud redacta respuestas personalizadas. Resultado medido: 6,000+ interacciones Agentforce durante la primera carrera de 2026, resolución 50% más rápida en Service Cloud, 22% más clics en campañas de Marketing. Beneficio humano: el equipo de servicio no sobrevive al fin de semana — lo disfruta.",
              tone: "violet",
            },
            {
              eyebrow: "Manufactura · 2026",
              title: "Fisher & Paykel · tres superficies agénticas",
              description:
                "Antes: tres puntos de dolor desconectados — autoservicio débil, agentes humanos con poca información del cliente, técnicos de campo que llegan sin contexto previo. Intervención: Agentforce + Service Cloud + Data Cloud combinados en tres superficies: autoservicio para clientes, asistente agéntico para agentes humanos, apoyo previo a la visita para técnicos de campo. Resultado medido: `80% resolution rate` en autoservicio, 75% de retroalimentación positiva de los agentes sobre el asistente, más reparaciones resueltas en la primera visita. Beneficio humano: el técnico llega preparado — el cliente ahorra una segunda visita, el técnico ahorra un viaje innecesario.",
              tone: "primary",
            },
            {
              eyebrow: "Viajes corporativos · prod. jun 2026",
              title: "Engine · Eva, asistente virtual",
              description:
                "Antes: 800,000+ solicitudes por año y una experiencia de soporte transaccional. Intervención: Eva (Engine Virtual Assistant) sobre Agentforce + Agentforce Voice, live en menos de 3 meses; Data 360 unifica Sales Cloud, Service Cloud, Snowflake, S3 (zero-copy), Google Analytics, Confluence; modelos de Amazon Bedrock vía RAG. Resultado medido: `Eva resolves 50% of incoming chat cases automatically`, 15% de reducción en tiempo de manejo, 16% de aumento en CSAT. Beneficio humano: cuando un viajero corporativo llama a las 3am por un vuelo cancelado, el 50% de las veces no tiene que esperar un humano para desatorar la noche.",
              tone: "success",
            },
            {
              eyebrow: "Ciencias de la vida · prod. sep 2026",
              title: "Takeda · SEIMEI + AIMI, con humano en el loop",
              description:
                "Antes: 25,000+ solicitudes anuales de información médica por profesionales de salud, procesadas por equipos médicos regulados; velocidad de respuesta y precisión en tensión. Intervención: dos agentes — SEIMEI extrae información de literatura clínica y captura la voz del médico redactor; AIMI genera borradores de respuesta citados a profesionales de la salud. MuleSoft + Veeva Vault + Data 360 unificando 3,100+ documentos regulados. Resultado medido: 25,000+ solicitudes HCP atendidas, 8,000 no-médicas, insights transformados `in hours, not weeks`. Clave: cada respuesta pasa por un humano médico antes de salir — no es automatización ciega, es aceleración gobernada. Beneficio humano: los médicos pasan menos tiempo en búsqueda documental y más tiempo en el juicio clínico que es la razón por la que existen en el flujo.",
              tone: "violet",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "La disciplina detrás de la cifra",
          text: "Los números anteriores son los que Salesforce publica oficialmente. Donde la cifra viene de un piloto, el texto lo dice. Donde viene de producción, también. `40%+` es diferente a `exactamente 40%`; `80% resolution rate` es diferente a `80% autonomous resolution`. Si usted va a repetir estos casos frente a su audiencia, respete el matiz — una cifra bien dicha es más persuasiva que una cifra inflada.",
        },
        {
          type: "statement",
          text: "El patrón detrás de los seis casos es el mismo: antes había un cuello de botella humano que crecía más rápido que el equipo que lo atendía; la IA no reemplazó al equipo, redistribuyó la carga; los humanos quedaron libres para los casos de más alto valor o de más alta sensibilidad. En ningún caso la historia termina en `despedimos a la mitad`. Donde eso ocurre — y ocurre — es resultado de una decisión organizacional, no de una capacidad técnica. La tecnología crea la posibilidad; el humano decide qué hacer con ella.",
        },
      ],
    },
    {
      id: "rol-arquitecto-ia",
      eyebrow: "Parte 2 · Negocio",
      title: "Quién hace que la IA aterrice en la realidad",
      blocks: [
        {
          type: "paragraph",
          text: "Hay una pregunta justa que surge después de ver los casos: ¿quién construye estas cosas? La respuesta, en la mayoría de empresas serias que ya desplegaron IA en producción, no es `un data scientist contratado hace tres meses` ni `una consultoría clásica` ni `el CIO solo`. Es un arquetipo profesional distinto, que apareció con fuerza en los últimos tres años: un ingeniero o arquitecto que trabaja muy cerca del cliente, muy cerca del problema de negocio, y muy cerca del código.",
        },
        {
          type: "statement",
          text: "En empresas como OpenAI, Anthropic, Palantir y Scale AI, a esta figura la llaman `Forward Deployed Engineer`. En Salesforce, los títulos pueden variar — Arquitecto, Technical Architect, AI Specialist, Enterprise Architect — pero el oficio es el mismo. Lo importante no es el título. Es lo que hace y por qué funciona en la era de la IA.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Antes de la IA generativa",
              title: "Cadenas largas, feedback lento",
              description:
                "Los proyectos de tecnología seguían, históricamente, una cadena larga: negocio → consultoría → arquitecto → desarrollador → QA → despliegue. Cada eslabón añadía meses y traducciones. El cliente final del requisito original muchas veces ya no recordaba por qué lo había pedido cuando por fin lo veía en producción.",
              tone: "neutral",
            },
            {
              eyebrow: "Con IA",
              title: "Ciclos cortos, construcción pegada al problema",
              description:
                "La IA agéntica favorece un ciclo distinto: `entender → construir → probar → observar → mejorar → repetir`. En días, no en semestres. Esto exige una figura que entienda el negocio y pueda tocar el código al mismo tiempo. No un consultor que escribe un documento, no un desarrollador que recibe el documento — alguien que atraviesa la cadena.",
              tone: "primary",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Qué hace en concreto, sin romantizar",
        },
        {
          type: "list",
          items: [
            "Se sienta con quien tiene el problema y hace las preguntas incómodas antes de proponer la solución.",
            "Diseña la arquitectura con criterio empresarial — gobierno, seguridad, escala — pero construye un prototipo funcional en días.",
            "Prueba cosas en vivo. Cambia de rumbo cuando los datos dicen que algo no funciona. No defiende un plan por orgullo.",
            "Entiende la plataforma (Agentforce, Data 360, APIs, modelos) a nivel de poder modificarla, no sólo de poder explicarla.",
            "Documenta decisiones y las comunica a múltiples audiencias: operación, tecnología, ejecutivos, usuarios finales.",
            "Mide impacto real, no entregables. La métrica no es `salimos a producción`; es `cambió el indicador de negocio`.",
          ],
        },
        {
          type: "callout",
          tone: "success",
          title: "El punto de la lámina",
          text: "No es presentar a una persona en particular. Es que el presentador de esta sesión — y las personas que están aterrizando IA en empresas serias — no son `teóricos que hablan de IA`. Son ingenieros y arquitectos que la construyen, la rompen, la vuelven a construir y la ponen a funcionar frente a usuarios reales. Esa cercanía con el problema es lo que separa un piloto bonito de un sistema que mueve el negocio.",
        },
      ],
    },
    {
      id: "como-usa-ia-un-profesional",
      eyebrow: "Parte 3 · Práctica · Personalizable",
      title: "Cómo la usa alguien que trabaja cerca de ella — patrones generales",
      blocks: [
        {
          type: "callout",
          tone: "note",
          title: "Esta sección es personalizable",
          text: "Las categorías de abajo son los patrones generales que aparecen en profesionales que trabajan con IA todos los días — no describen a una persona en particular. Si usted va a reusar esta presentación, marque qué categorías aplican a su propio uso, agregue las que falten y haga de esta lámina su carta de presentación. Las categorías están diseñadas para que la audiencia pueda identificarse con al menos una.",
        },
        {
          type: "heading",
          level: 3,
          text: "En lo personal",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Aprender",
              title: "Entender temas nuevos",
              description:
                "Pedir explicaciones de conceptos no familiares, comparar modelos mentales, pedir analogías propias de mi dominio para aterrizar algo nuevo.",
              tone: "primary",
            },
            {
              eyebrow: "Idiomas",
              title: "Practicar y afinar",
              description:
                "Conversar en un segundo idioma. Pedir correcciones suaves. Afinar tono entre casual y profesional según el canal.",
              tone: "primary",
            },
            {
              eyebrow: "Decidir",
              title: "Comparar opciones antes de actuar",
              description:
                "Investigar compras importantes, comparar planes, listar trampas típicas, preparar las preguntas correctas para el experto humano al que voy a consultar.",
              tone: "primary",
            },
            {
              eyebrow: "Planear",
              title: "Un viaje, un evento, un proyecto personal",
              description:
                "Entregar restricciones (tiempo, dinero, personas, preferencias) y recibir un plan realista. Iterar hasta que calce con lo que de verdad voy a hacer.",
              tone: "success",
            },
            {
              eyebrow: "Escribir",
              title: "Mensajes y textos difíciles",
              description:
                "Pedir estructura para una carta sensible, un mensaje incómodo, una respuesta pública. La IA no siente — pero organiza mejor cuando yo estoy bajo emoción.",
              tone: "success",
            },
            {
              eyebrow: "Explorar",
              title: "Investigar temas que me interesan",
              description:
                "Pedir fuentes primarias, pedir que separe hecho de inferencia, pedir contraargumentos a lo que creo. Usarla como curadora de lectura.",
              tone: "success",
            },
            {
              eyebrow: "Entender",
              title: "Imágenes, documentos, pantallas",
              description:
                "Subir una foto de un error, de un recibo, de una etiqueta nutricional, de un ingrediente, de una gráfica. Pedir lectura y pregunta siguiente.",
              tone: "violet",
            },
            {
              eyebrow: "Organizar",
              title: "Pensamiento disperso en orden",
              description:
                "Dictar en voz lo que tengo en la cabeza. Pedir que lo convierta en plan, lista, hoja de ruta. Afinar.",
              tone: "violet",
            },
            {
              eyebrow: "Segunda opinión",
              title: "Antes de decidir",
              description:
                "Antes de una compra grande, un cambio laboral, una conversación difícil. Pedir que me cuestione, que me señale sesgos, que me ofrezca el escenario que no estoy viendo.",
              tone: "violet",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "En lo profesional",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Investigación",
              title: "Preparar un tema que no domino",
              description:
                "Pedir mapas conceptuales de un dominio nuevo, fuentes de primera línea, listas de preguntas que me falta hacer antes de proponer.",
              tone: "primary",
            },
            {
              eyebrow: "Diseño de soluciones",
              title: "Explorar opciones de arquitectura",
              description:
                "Explicar el problema, los límites, los sistemas involucrados. Pedir tres opciones con pros y contras. Pedir el `anti-patrón` para cada una.",
              tone: "primary",
            },
            {
              eyebrow: "Programación",
              title: "Co-piloto de código",
              description:
                "Escribir, revisar, refactorizar, depurar código con el modelo al lado. Pedir que explique por qué una elección es mejor que otra. No aceptar sin leer.",
              tone: "primary",
            },
            {
              eyebrow: "Documentación",
              title: "Entender docs ajenas",
              description:
                "Pegar la documentación de un API o de un producto nuevo. Pedir resumen, ejemplos aterrizados a mi caso, trampas típicas que la doc no menciona.",
              tone: "success",
            },
            {
              eyebrow: "Reuniones",
              title: "Prepararlas y procesarlas",
              description:
                "Antes: investigar al prospecto, armar un storyline, listar objeciones probables. Después: convertir notas y transcripciones en resumen, acciones y seguimiento.",
              tone: "success",
            },
            {
              eyebrow: "Discovery",
              title: "Preparar preguntas de cliente",
              description:
                "Para una primera reunión: `estos son los hechos públicos del cliente, estos son los hitos recientes, dame tres hipótesis de dolor, cinco preguntas abiertas y qué NO decir`.",
              tone: "success",
            },
            {
              eyebrow: "Presentaciones",
              title: "Estructura y storytelling",
              description:
                "Pedir un hilo narrativo, no una lista de bullets. Pedir una metáfora central. Pedir que critique la estructura antes de desarrollar el contenido.",
              tone: "violet",
            },
            {
              eyebrow: "Prototipos",
              title: "Materializar una idea en horas",
              description:
                "De una idea en una hoja a un prototipo funcional. No sustituye al diseño serio — adelanta la conversación sobre si la idea tiene sentido.",
              tone: "violet",
            },
            {
              eyebrow: "Revisión crítica",
              title: "Antes de enviar o decidir",
              description:
                "`Léelo como abogado del diablo`, `encuentra tres riesgos que no vi`, `qué asumí sin justificar`, `qué quedaría mal si saliera a la prensa`. Un revisor incansable.",
              tone: "violet",
            },
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "La invitación a la audiencia",
          text: "Mire la lista anterior. Marque mentalmente cuáles de estas cosas ya le ocurren varias veces al mes. Dos o tres son suficientes para empezar — no se trata de usar IA para todo, se trata de identificar los momentos en los que la IA le devuelve tiempo o eleva la calidad de lo que ya está haciendo.",
        },
      ],
    },
    {
      id: "que-podria-hacer-usted",
      eyebrow: "Parte 3 · Práctica",
      title: "Qué podría hacer usted — en su vida y en su trabajo",
      blocks: [
        {
          type: "statement",
          text: "Si la pregunta después de esta sesión es `bueno, ¿y qué hago yo mañana con esto?`, aquí está la respuesta. No es una lista de 100 ideas para intimidarlo. Son categorías de uso cotidianas, en vida y en trabajo, pensadas para que al menos tres le hagan sentido inmediato.",
        },
        {
          type: "heading",
          level: 3,
          text: "En su vida personal",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Aprender",
              title: "Entender algo nuevo",
              description:
                "`Explícame X como si tuviera 12 años`. `Explícamelo con una analogía`. `Hazme tres preguntas para ver si entendí`. La IA es un tutor paciente que no se cansa y nunca lo juzga por preguntar `dos veces`.",
              tone: "primary",
            },
            {
              eyebrow: "Planear",
              title: "Un viaje, una comida, un evento",
              description:
                "`Tengo cuatro días en una ciudad, cocino poco, viajo con niños, presupuesto X — propón un plan realista`. Ajustar iterativamente es más rápido que empezar de cero.",
              tone: "success",
            },
            {
              eyebrow: "Idiomas",
              title: "Practicar un idioma hablando",
              description:
                "`Conversemos en inglés sobre pedir en un restaurante. Corrige mis errores suavemente al final de cada turno`. Tutor conversacional, 24/7, sin pena.",
              tone: "violet",
            },
            {
              eyebrow: "Entender documentos",
              title: "Un contrato, una receta médica, un reporte",
              description:
                "Subo el PDF y pregunto `¿qué debo entender de este documento? ¿qué debo preguntarle al profesional antes de firmar?`. No reemplaza al experto — prepara mejor la conversación con el experto.",
              tone: "primary",
            },
            {
              eyebrow: "Decidir",
              title: "Comparar opciones",
              description:
                "Dos modelos de electrodoméstico, dos planes de seguro, dos propuestas de contratista. `Compara, señala trampas típicas, dime qué preguntas hacer antes de decidir`.",
              tone: "success",
            },
            {
              eyebrow: "Practicar",
              title: "Prepararse para una conversación",
              description:
                "`Simula ser el reclutador en una entrevista de trabajo para X puesto. Hazme las preguntas más duras y critícame al final`. Un simulador cognitivo para ensayar algo que importa.",
              tone: "violet",
            },
            {
              eyebrow: "Escribir",
              title: "Un mensaje difícil",
              description:
                "Una carta de condolencia. Una respuesta a un vecino conflictivo. Un correo para pedir disculpas. La IA no siente — pero sabe estructurar lo que a usted le cuesta ordenar bajo emoción.",
              tone: "primary",
            },
            {
              eyebrow: "Entender imágenes",
              title: "Fotos, pantallas, etiquetas",
              description:
                "Foto de la lavadora que marca un error raro. Captura de pantalla de un correo sospechoso. La etiqueta de ingredientes de un producto. La IA lee imágenes muy bien.",
              tone: "success",
            },
            {
              eyebrow: "Organizar",
              title: "Pensamiento disperso en orden",
              description:
                "`Esto es lo que tengo en la cabeza — organízalo en un plan de la semana con prioridades`. Dicte en voz; pídale orden; afínelo.",
              tone: "violet",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Lo que NO debe pedirle a la IA",
          text: "No pida diagnóstico médico, consejo legal con consecuencias económicas serias, ni decisiones financieras importantes como si fueran verdades. La IA puede ayudarle a preparar la pregunta, entender las opciones, estructurar la conversación con el profesional. La decisión final merece un humano calificado al lado.",
        },
        {
          type: "heading",
          level: 3,
          text: "En su trabajo — no importa qué haga",
        },
        {
          type: "paragraph",
          text: "La IA no es solo para quien trabaja en una computadora. Las categorías siguientes aplican a mantenimiento, operaciones, servicio, administración, supervisión, ventas, recursos humanos, logística y gestión. El denominador común: hay información que organizar, decisiones que preparar, comunicación que mejorar.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Operaciones · Mantenimiento",
              title: "Interpretar un manual o un error de máquina",
              description:
                "Foto de la pantalla de error + foto del equipo. `Explícame qué significa y qué pasos de verificación debería hacer antes de llamar al proveedor`. Ahorra llamadas de soporte y acelera el diagnóstico.",
              tone: "primary",
            },
            {
              eyebrow: "Administración",
              title: "Convertir notas en un reporte",
              description:
                "Dicta notas crudas en voz. `Conviértelas en un reporte formal con los apartados X, Y, Z, tono directo, para enviar a dirección`. De apuntes dispersos a documento presentable en minutos.",
              tone: "success",
            },
            {
              eyebrow: "Servicio al cliente",
              title: "Mejorar respuestas difíciles",
              description:
                "`Esta es la queja del cliente. Esta es mi respuesta borrador. Hazla más empática sin quitar la postura de la empresa. Y dame una versión de 20 segundos para WhatsApp y otra para correo`.",
              tone: "violet",
            },
            {
              eyebrow: "Supervisión",
              title: "Preparar una conversación delicada",
              description:
                "`Tengo que llamar la atención a un miembro del equipo por X. Ayúdame a estructurar la conversación: cómo abrir, cómo escuchar, cómo cerrar con acuerdo. Luego pregúntame tres cosas que no te conté y que serían útiles saber`.",
              tone: "primary",
            },
            {
              eyebrow: "Ventas",
              title: "Preparar una visita",
              description:
                "`Esta empresa es mi prospecto. Esto es lo público que encontré. Dame tres hipótesis de dónde les podría doler, cinco preguntas abiertas para la primera reunión, y qué NO decir en la primera llamada`.",
              tone: "success",
            },
            {
              eyebrow: "Recursos humanos",
              title: "Políticas en lenguaje humano",
              description:
                "`Esta es la política de vacaciones en versión formal. Reescríbela para que un empleado nuevo la entienda, con ejemplos cotidianos, en no más de 300 palabras`.",
              tone: "violet",
            },
            {
              eyebrow: "Comunicación",
              title: "Traducir y adaptar",
              description:
                "Un correo recibido en inglés técnico. Un documento en español formal que necesita versión en portugués para un cliente en Brasil. La IA no sustituye traductor jurado, pero resuelve el 80% del trabajo diario.",
              tone: "primary",
            },
            {
              eyebrow: "Análisis",
              title: "Interrogar una hoja de cálculo",
              description:
                "Pegue las primeras filas o suba el archivo. `¿Qué patrones ves en estos datos de ventas por sucursal? ¿Qué pregunta debería hacerle a este reporte que todavía no estoy haciendo?`. La IA es muy buena como copiloto analítico.",
              tone: "success",
            },
            {
              eyebrow: "Entrenamiento",
              title: "Material de capacitación en minutos",
              description:
                "`Convierte este procedimiento operativo en una checklist visual para el equipo, con pasos numerados, imágenes de referencia que debería tomar, y preguntas de autoevaluación al final`.",
              tone: "violet",
            },
          ],
        },
        {
          type: "callout",
          tone: "success",
          title: "El reencuadre",
          text: "La IA no es solo para programadores ni solo para gente de oficina. Es para cualquier persona cuyo trabajo incluya pensar, comunicar, organizar o decidir — es decir, prácticamente todo trabajo humano. La pregunta correcta no es `¿me va a reemplazar?`. Es `¿qué tarea mecánica podría delegar para dedicar mi atención a lo que de verdad requiere ser yo?`.",
        },
      ],
    },
    {
      id: "panorama-herramientas",
      eyebrow: "Parte 3 · Práctica",
      title: "Panorama de herramientas — organizado por qué necesita, no por logos",
      blocks: [
        {
          type: "paragraph",
          text: "La peor forma de empezar con IA es intentar aprender diez herramientas al mismo tiempo. La mejor forma es saber qué quiere lograr y elegir una herramienta para empezar. El panorama cambia cada semestre — modelos nuevos, precios nuevos, capacidades nuevas. Pero las categorías de uso se mantienen bastante estables. Aquí van, ordenadas por `qué necesita hacer`, no por logo.",
        },
        {
          type: "table",
          headers: [
            "Necesidad",
            "Qué buscar",
            "Ejemplos actuales",
            "Disponibilidad típica",
          ],
          rows: [
            [
              "Asistente general de IA",
              "Conversar en lenguaje natural; leer archivos; generar texto y análisis",
              "ChatGPT · Claude · Gemini · Microsoft Copilot",
              "Freemium — plan gratuito limitado + plan pagado con más capacidad",
            ],
            [
              "Investigación con fuentes",
              "Respuestas con citas verificables, no texto genérico",
              "Perplexity · Modos de búsqueda en ChatGPT y Claude",
              "Freemium",
            ],
            [
              "Aprender de documentos",
              "Subir PDFs, cursos, grabaciones y conversar con ese material",
              "NotebookLM (Google) · Claude Projects · ChatGPT con archivos",
              "Freemium / Pagado",
            ],
            [
              "Imágenes y diseño",
              "Generar o editar imágenes, variaciones de composición",
              "DALL-E, Midjourney, Google Imagen, Adobe Firefly, Canva Magic",
              "Freemium / Pagado",
            ],
            [
              "Presentaciones",
              "Convertir ideas en láminas visualmente coherentes",
              "Gamma · Canva · tools nativos en Google Workspace y Microsoft 365",
              "Freemium / Pagado",
            ],
            [
              "Reuniones y transcripción",
              "Capturar la reunión, resumir, extraer compromisos",
              "Otter.ai · Fathom · Fireflies · funciones nativas en Zoom, Teams, Meet",
              "Freemium / Pagado",
            ],
            [
              "Programación",
              "Co-piloto de código dentro del editor",
              "GitHub Copilot · Cursor · Claude Code · Replit",
              "Pagado · algunos planes gratuitos limitados",
            ],
            [
              "Automatización personal",
              "Conectar servicios y disparar acciones",
              "Zapier · Make · n8n · tools nativas de Google y Microsoft",
              "Freemium",
            ],
            [
              "IA empresarial agéntica",
              "Agentes conectados a datos corporativos y a procesos del negocio",
              "Salesforce Agentforce · Microsoft Copilot Studio · Google Agentspace",
              "Enterprise · con gobierno de datos y seguridad",
            ],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Advertencia sobre precios y planes",
          text: "El panorama de herramientas se mueve rápido — modelos y precios cambian cada pocos meses. Las categorías de arriba son estables; las herramientas específicas son indicativas al momento de publicación. Antes de pagar un plan, revise la página oficial del proveedor para el precio y la lista de capacidades vigente.",
        },
        {
          type: "callout",
          tone: "critical",
          title: "Antes de pegar: ¿puede pegar esto?",
          text: "Ninguna de las herramientas de consumo (ChatGPT, Claude, Gemini en plan gratuito) está autorizada por defecto para procesar información confidencial de su empresa, de sus clientes o de sus pacientes. Para uso laboral, siga la política de datos e IA de su organización. Las plataformas empresariales (Agentforce, Copilot Enterprise, Gemini for Workspace) existen justamente para separar `uso personal` de `uso corporativo`.",
        },
      ],
    },
    {
      id: "start-here",
      eyebrow: "Parte 3 · Práctica",
      title: "Empiece aquí — una ruta sencilla si está arrancando",
      blocks: [
        {
          type: "statement",
          text: "No necesita diez herramientas. Necesita una, usada con intención durante dos semanas. La diferencia entre una persona que usa IA bien y otra que no, casi nunca es qué herramienta pagó — es cuánto practicó y qué patrones aprendió. Esta es la ruta recomendada para alguien que recién arranca.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Elija UN asistente general — ChatGPT, Claude, Gemini o Microsoft Copilot. Cualquiera sirve para empezar. La diferencia entre ellos existe pero no es la que determina su éxito como usuario.",
            "Decida dos propósitos concretos para la primera semana. Uno personal (`practicar inglés`, `planear un viaje`, `entender este contrato`) y uno de trabajo (`resumir reportes largos`, `preparar mejor mis correos difíciles`, `convertir notas de reunión en acciones`).",
            "Para cada tarea, invierta cinco minutos en darle contexto antes de pedir. Quien es, qué está haciendo, para quién, qué considera un buen resultado.",
            "Haga tres rondas de iteración. La primera respuesta casi nunca es la mejor — la mejor viene del tercer o cuarto intercambio.",
            "Verifique cualquier hecho antes de usarlo. Si la IA le da una cifra o una cita, pídala con fuente. Si no la encuentra en la fuente, no la use.",
            "Al final de la semana, mire qué le ahorró tiempo y qué no. Doble la apuesta en lo primero, deje lo segundo.",
            "Hasta aquí, no haya pagado nada. Si al terminar la semana sintió que `ya no puede trabajar sin esto`, considere pagar — es la señal correcta. Si no, pruebe otra herramienta antes de pagar.",
          ],
        },
        {
          type: "callout",
          tone: "success",
          title: "El error más común al arrancar",
          text: "La tentación es coleccionar diez herramientas, cuatro cursos y veinte prompts favoritos antes de haberla usado para resolver una sola cosa real. Resístalo. Elija una herramienta, elija dos tareas, y practique dos semanas. Al final de ese tiempo va a saber más de IA que el 90% de las personas que `han leído mucho sobre el tema`.",
        },
      ],
    },
    {
      id: "pedirle-mejor",
      eyebrow: "Parte 4 · Craft · Para todos",
      title: "Cómo pedirle mejor — el secreto no es la frase mágica",
      blocks: [
        {
          type: "statement",
          text: "La mayoría de la gente aprende a usar IA copiando `prompts mágicos` de internet. Funciona a medias. La diferencia entre una respuesta mediocre y una excelente casi nunca es la frase — es el contexto que usted le entregó al modelo. A esto, en el mundo técnico, lo llaman `context engineering`, y es la habilidad práctica más valiosa que puede desarrollar sin ser programador.",
        },
        {
          type: "paragraph",
          text: "Lo que sigue no es una lista de trucos para memorizar. Son principios para interiorizar. Si solo recuerda tres cosas de esta sesión, que sean éstas tres: dé contexto, defina qué es un buen resultado, y use al modelo para que lo critique a usted — no solo para que lo complazca. Todo lo demás son variantes de esos tres principios.",
        },
        {
          type: "heading",
          level: 3,
          text: "Los tres principios maestros",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Principio 1",
              title: "Dé contexto",
              description:
                "Diga quién es usted, para quién es, qué está intentando lograr, qué hay en juego, qué información es relevante y qué cosas evitar. Un modelo sin contexto adivina; un modelo con contexto responde. Si la respuesta le parece genérica, casi siempre es porque el contexto fue genérico.",
              tone: "primary",
            },
            {
              eyebrow: "Principio 2",
              title: "Defina qué es `bueno`",
              description:
                "No solo describa la tarea — describa cómo se ve un resultado excelente. Longitud. Tono. Formato. Idioma. Lector al que va dirigido. Ejemplos de qué cuenta como `sí` y qué cuenta como `no`. Un buen resultado necesita un buen criterio de bueno.",
              tone: "success",
            },
            {
              eyebrow: "Principio 3",
              title: "Pida que lo critique",
              description:
                "El modelo no es su barra libre de aplausos. Pídale que argumente en contra de su idea, que señale lo que falta, que le muestre dónde se puede equivocar, que actúe como un revisor escéptico. El valor real no está en el primer draft — está en la crítica honesta.",
              tone: "violet",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Las técnicas que amplifican los principios",
        },
        {
          type: "paragraph",
          text: "Las técnicas que siguen son variantes concretas de los tres principios anteriores. No se trata de aplicarlas todas en cada conversación — se trata de reconocer cuál amplifica el principio que ya está usando.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Técnica 1",
              title: "Dé ejemplos de lo que `bueno` significa",
              description:
                "Pegue dos o tres muestras del tipo de resultado que quiere. Un correo que le gustó cómo quedó. Una estructura de reporte. Un tono. El modelo imita bien lo que puede ver — a menudo mejor que lo que puede imaginarse a partir de palabras.",
              tone: "primary",
            },
            {
              eyebrow: "Técnica 2",
              title: "Pídale que le haga preguntas antes de responder",
              description:
                "Cuando no sepa cómo armar un buen prompt, dígale: `Antes de responder, hazme las preguntas que necesites para darme un resultado excelente`. Esto invierte la carga: en vez de adivinar lo que falta, el modelo se lo pregunta.",
              tone: "success",
            },
            {
              eyebrow: "Técnica 3",
              title: "Use IA para armar prompts para IA",
              description:
                "`Convierte lo que te acabo de explicar en el mejor prompt posible para resolver esta tarea`. Esto es meta-prompting. Usted no necesita volverse experto en escribir prompts — necesita saber que el modelo mismo puede ayudarle a escribirlos.",
              tone: "violet",
            },
            {
              eyebrow: "Técnica 4",
              title: "Separe generar de criticar",
              description:
                "Una conversación para proponer. Otra, o un segundo mensaje, para revisar lo propuesto. Otra para mejorar. Mezclar las tres cosas en el mismo turno baja la calidad de las tres.",
              tone: "primary",
            },
            {
              eyebrow: "Técnica 5",
              title: "Divida tareas grandes en etapas",
              description:
                "`Investigar → organizar → generar → criticar → mejorar`. Un modelo se desempeña mejor en etapas con un entregable claro que en un `hazme todo`. Trate al modelo como trataría a un junior talentoso: dirección por pasos.",
              tone: "success",
            },
            {
              eyebrow: "Técnica 6",
              title: "Use varios modelos a propósito",
              description:
                "Un modelo propone. Otro resuelve el mismo problema de manera independiente. Un tercero (o el primero) compara, cuestiona y sintetiza. Que dos modelos coincidan no prueba verdad — pero la diversidad de perspectiva encuentra errores que uno solo no detecta.",
              tone: "violet",
            },
          ],
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Técnica 7",
              title: "Entregue material fuente, no una pregunta abstracta",
              description:
                "Enorme diferencia entre `cuéntame de esto` y `aquí están los documentos, analízalos`. Suba el PDF, el reporte, la foto, el screenshot, el texto. La IA es mucho mejor leyendo lo que usted ya tiene que inventándoselo desde cero.",
              tone: "primary",
            },
            {
              eyebrow: "Técnica 8",
              title: "Exija fuentes y distinga hecho de inferencia",
              description:
                "`Separa lo que la fuente dice textualmente de lo que estás infiriendo`. Y para hechos: `cita, fecha y fuente original — y si la evidencia es débil, dilo`. Esto reduce drásticamente las alucinaciones en investigación.",
              tone: "success",
            },
            {
              eyebrow: "Técnica 9",
              title: "Use fotos y pantallazos",
              description:
                "Un error en la pantalla. Una gráfica. La etiqueta de una máquina. Un diagrama a mano. El código de barras de un producto. Una nota manuscrita. Los modelos modernos leen imágenes — y a veces eso es la forma más rápida de darles contexto.",
              tone: "violet",
            },
            {
              eyebrow: "Técnica 10",
              title: "Use voz",
              description:
                "Hablar es más rápido y rico que escribir. Dicte el contexto en una nota de voz y pídale a la IA que la convierta en el prompt o el resultado que necesita. En diez segundos de voz cabe más información útil que en diez segundos escribiendo.",
              tone: "primary",
            },
            {
              eyebrow: "Técnica 11",
              title: "Cree plantillas y proyectos reutilizables",
              description:
                "Para tareas recurrentes, cree una instrucción fija (`system prompt`, `project instructions`, `GPTs` o equivalente). Un buen set de instrucciones reutilizables ahorra más tiempo que diez prompts geniales de una sola vez.",
              tone: "success",
            },
            {
              eyebrow: "Técnica 12",
              title: "Use la IA como simulador",
              description:
                "Practicar entrevistas de trabajo. Ensayar una conversación difícil con un cliente, un jefe, un familiar. Simular una negociación. Preparar una presentación con objeciones hostiles. El valor es practicar antes de que importe.",
              tone: "violet",
            },
          ],
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Técnica 13",
              title: "Pida varias alternativas",
              description:
                "No se conforme con la primera respuesta. `Dame tres versiones con enfoques distintos` casi siempre produce al menos una idea que no se le habría ocurrido ver.",
              tone: "primary",
            },
            {
              eyebrow: "Técnica 14",
              title: "Use rúbricas de evaluación",
              description:
                "`Evalúa esto de 1 a 10 en claridad, precisión y persuasión. Señala la mayor debilidad y reescríbelo.` Convierte al modelo en editor crítico, no en aplaudidor.",
              tone: "success",
            },
            {
              eyebrow: "Técnica 15",
              title: "Diga explícitamente qué NO hacer",
              description:
                "Restricciones negativas previenen errores predecibles. `No uses lenguaje corporativo`, `no inventes cifras`, `no asumas género de la persona`, `no ocultes la fuente`. A veces el `no` enseña más que el `sí`.",
              tone: "violet",
            },
            {
              eyebrow: "Técnica 16",
              title: "Preserve al humano en decisiones de alto impacto",
              description:
                "Médicas, legales, financieras, de empleo, de seguridad, éticas. La IA ayuda a preparar la pregunta, entender las opciones, organizar la información. La decisión la toma usted, con un humano profesional al lado cuando corresponde.",
              tone: "primary",
            },
            {
              eyebrow: "Técnica 17",
              title: "Proteja la información sensible",
              description:
                "No pegue contraseñas, datos personales, información de clientes ni datos confidenciales de la empresa en herramientas públicas. Para uso laboral: respete la política de IA y datos de su organización. Si no está seguro, pregunte antes de pegar.",
              tone: "success",
            },
            {
              eyebrow: "Técnica 18",
              title: "Sepa cuándo NO usar IA",
              description:
                "A veces una búsqueda es más rápida. Una calculadora es más segura. Un experto es necesario. Y a veces el valor es la conversación humana en sí misma — no el resultado. Este principio es tan importante como los demás juntos.",
              tone: "violet",
            },
          ],
        },
        {
          type: "callout",
          tone: "success",
          title: "El secreto detrás del secreto",
          text: "`Context engineering` suena a jerga, pero significa algo muy terrenal: trate a la IA como trataría a una persona inteligente que acaba de entrar en su trabajo. Dele contexto. Déjele claro qué es un buen resultado. Déjese sorprender por lo que propone. Pídale que lo critique. Verifique antes de usar. Y agradezca el tiempo que le devolvió — para dedicarlo a algo más humano.",
        },
      ],
    },
    {
      id: "antes-despues-prompt",
      eyebrow: "Parte 4 · Craft · En vivo",
      title: "El antes y el después de un prompt",
      blocks: [
        {
          type: "paragraph",
          text: "Para hacer visible lo anterior, tomemos un ejemplo cotidiano: pedirle a la IA que escriba un correo. El mismo caso, mismo modelo, cuatro niveles de contexto. La diferencia no es la IA — es cuánto se preocupó usted por darle con qué trabajar.",
        },
        {
          type: "ascii",
          title: "Nivel 1 · El prompt que casi todo el mundo escribe",
          content: "Escríbeme un correo para mi jefe diciéndole que necesito más tiempo para entregar el reporte.",
        },
        {
          type: "paragraph",
          text: "Resultado típico: un correo genérico, demasiado largo, en tono corporativo, con disculpas excesivas y sin pedir nada concreto. Técnicamente cumple. Humanamente no sirve.",
        },
        {
          type: "ascii",
          title: "Nivel 2 · Agregue contexto",
          content: "Escríbeme un correo para mi jefe. Soy supervisora de piso en una tienda de retail. Mi jefe es directo, impaciente y valora cuando le llegan soluciones, no problemas. Necesito tres días más para entregar el reporte mensual porque el sistema estuvo caído el fin de semana.",
        },
        {
          type: "paragraph",
          text: "El correo ya aparece en primera persona, con tono apropiado al jefe que la supervisora describe, con una razón concreta. Mejoró — pero todavía no sabe qué es un buen resultado.",
        },
        {
          type: "ascii",
          title: "Nivel 3 · Agregue qué significa `bueno`",
          content: "Mismo contexto. El correo debe: no durar más de 6 líneas; abrir con la propuesta concreta, no con la disculpa; proponer una fecha específica (jueves 10) y qué entrego ese día; cerrar con una línea de solución, no de pena. Tono respetuoso pero firme.",
        },
        {
          type: "paragraph",
          text: "El resultado es casi listo-para-enviar. Encaja con cómo la supervisora describe a su jefe. Es corto, concreto, propone una fecha, no se disculpa en exceso.",
        },
        {
          type: "ascii",
          title: "Nivel 4 · Pida crítica antes de aceptar",
          content: "Antes de darme la versión final: dame tres riesgos de que mi jefe reaccione mal con este correo y cómo redactarlo para evitarlos. Luego dame la versión final.",
        },
        {
          type: "paragraph",
          text: "Este es el nivel en el que la IA pasa de ayudar a hacer una tarea a mejorar el juicio del usuario. El resultado final no solo es un buen correo; viene acompañado de la razón por la que es un buen correo, lo que le enseña algo que podrá reutilizar la próxima vez.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Lo que cambió en los cuatro niveles",
          text: "El modelo es el mismo. La tarea es la misma. Lo que cambió fue el contexto, el criterio de bueno, y la invitación a la crítica. Esos tres cambios producen una mejora de calidad mucho más grande que cualquier `prompt mágico` que haya visto en TikTok.",
        },
      ],
    },
    {
      id: "cinco-anos",
      eyebrow: "Parte 5 · Horizonte",
      title: "Los próximos cinco años — separando lo probable de lo especulativo",
      blocks: [
        {
          type: "paragraph",
          text: "Hablar del futuro con honestidad exige separar tres niveles: lo altamente probable (ya está pasando, solo falta llegar a su plena difusión), lo plausible (hay señales técnicas y de inversión que lo hacen razonable), y lo especulativo (podría pasar, pero predicarlo como certeza es irresponsable). La IA ha convertido la línea entre estos tres niveles en un terreno pantanoso. Vale la pena pisarlo con cuidado.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Altamente probable",
              title: "Interacción multimodal por voz, imagen y texto",
              description:
                "Los modelos ya conversan por voz, leen imágenes, analizan video. En los próximos años esto será la forma por defecto de interactuar con sistemas digitales — no la excepción. El teclado va a seguir existiendo. Dejará de ser el canal dominante.",
              tone: "success",
            },
            {
              eyebrow: "Altamente probable",
              title: "Asistentes personalizados a largo plazo",
              description:
                "Un asistente que recuerda sus preferencias, sus prioridades, su historial de interacción. No por chat efímero — por memoria persistente controlada por usted. Ya hay productos moviéndose en esa dirección (ChatGPT memory, Claude projects).",
              tone: "success",
            },
            {
              eyebrow: "Altamente probable",
              title: "Agentes en operaciones de negocio",
              description:
                "Dejar de hablar de `pilotos agénticos` y empezar a verlos en operación real en servicio, ventas, back-office. Benioff ha declarado públicamente que en Salesforce la IA ya realiza entre 30% y 50% del trabajo interno a mediados de 2025 — este patrón se va a replicar.",
              tone: "success",
            },
            {
              eyebrow: "Plausible",
              title: "Educación hiperpersonalizada",
              description:
                "Tutores que ajustan el ritmo, el estilo y los ejemplos para cada estudiante. Hay experimentos prometedores, pero depende de política educativa y de calidad pedagógica — no solo de la tecnología.",
              tone: "primary",
            },
            {
              eyebrow: "Plausible",
              title: "Descubrimiento científico acelerado",
              description:
                "Más AlphaFolds. Más GraphCasts. Más estratificaciones de riesgo médico. La IA va a seguir ayudando a destrabar cuellos de botella en ciencia — pero el `avance científico` sigue requiriendo laboratorios, validación y revisión por pares.",
              tone: "primary",
            },
            {
              eyebrow: "Plausible",
              title: "Robótica más capaz y accesible",
              description:
                "Modelos entrenados para controlar robots físicos están avanzando (Gemini Robotics, Figure, 1X). Es plausible ver robots útiles en logística y en algunos entornos industriales — menos plausible verlos en los hogares a corto plazo.",
              tone: "primary",
            },
            {
              eyebrow: "Especulativo",
              title: "`AGI` general — inteligencia a nivel humano",
              description:
                "Los líderes de los laboratorios lo discuten. Algunos lo esperan en pocos años. Otros no. Nadie — ni ellos — sabe realmente. Si alguien se lo vende con fecha, desconfíe. Si alguien le dice que es imposible, también.",
              tone: "warn",
            },
            {
              eyebrow: "Especulativo",
              title: "Autonomía plena en decisiones críticas",
              description:
                "La idea de que un agente opere con total autonomía en decisiones médicas, legales, financieras importantes — sin humano en el loop — es especulativa. Más allá de la viabilidad técnica, existen barreras regulatorias, éticas y de responsabilidad que no se mueven solo con mejores modelos.",
              tone: "warn",
            },
            {
              eyebrow: "Especulativo",
              title: "Transformación radical del empleo en cinco años",
              description:
                "Habrá cambios reales — ya los hay. Pero la narrativa de `desaparece el trabajo humano en cinco años` ignora la fricción institucional, cultural y organizacional. La historia de la tecnología sugiere que los cambios reales llegan tarde, luego llegan de golpe, y rara vez se parecen a la predicción de hoy.",
              tone: "warn",
            },
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "La disciplina del lenguaje",
          text: "Note cómo cambia la carga emocional entre `va a pasar`, `podría pasar` y `alguien está apostando a que pase`. Cuando lea o escuche predicciones sobre IA en los próximos años, pregúntese: ¿en cuál de los tres niveles está esta afirmación? La diferencia es la honestidad.",
        },
      ],
    },
    {
      id: "dos-escenarios",
      eyebrow: "Parte 5 · Horizonte",
      title: "Dos personas, cinco años, dos caminos",
      blocks: [
        {
          type: "paragraph",
          text: "Para aterrizar lo anterior, imagine dos personas que arrancan hoy en la misma posición — mismo puesto, misma edad, misma empresa. Las dos leen las mismas noticias sobre IA. Pero reaccionan distinto. Cinco años después, no viven la misma realidad profesional.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Escenario A · IA evitada",
              title: "La persona que esperó a que `pasara la ola`",
              description:
                "Siguió trabajando como antes. Pensó que la IA era un tema de gente joven, de ingenieros, o `cosa de moda`. Su trabajo no desapareció — pero las expectativas sí cambiaron a su alrededor. Lo que antes tomaba un día se espera en una hora. Las personas que lo rodean responden con más velocidad y más calidad. Él responde al mismo ritmo que hace cinco años. El problema no es que lo despidan — es que, poco a poco, deja de ser considerado para los proyectos que importan. Sin un cambio visible. Sin una conversación franca.",
              tone: "warn",
            },
            {
              eyebrow: "Escenario B · IA aprendida progresivamente",
              title: "La persona que experimentó dos horas por semana",
              description:
                "No se volvió ingeniero. No cambió de carrera. Simplemente, hace cinco años, se dio permiso de experimentar dos horas por semana con una IA. Aprendió a pedirle bien. Aprendió a verificar lo que le respondía. Aprendió qué cosas delegarle y qué cosas no. Cinco años después, hace su trabajo con más tiempo libre, más calidad, y con la calma de saber qué cosas tiene que seguir haciendo él mismo porque son el núcleo de su valor. Nunca sintió que la IA lo reemplazara — pero sí sintió que lo liberó.",
              tone: "success",
            },
          ],
        },
        {
          type: "statement",
          text: "La brecha competitiva de los próximos cinco años no va a ser, principalmente, entre personas que usan IA y personas que no. Va a ser entre personas que aprendieron a colaborar bien con la IA — pidiéndole con contexto, verificando con criterio, protegiendo lo sensible, delegando lo mecánico — y personas que la trataron como `un chat para probar cosas sueltas`.",
        },
        {
          type: "callout",
          tone: "info",
          title: "El matiz importante",
          text: "Este no es un argumento de miedo. El miedo es un pésimo motor para aprender. El argumento correcto es: la IA, usada bien, le devuelve tiempo. Lo que haga con ese tiempo — más trabajo mecánico, o más atención a lo que de verdad importa — es su decisión. Pero la decisión existe en los próximos cinco años, exista o no la IA.",
        },
      ],
    },
    {
      id: "lado-oscuro",
      eyebrow: "Parte 5 · Horizonte",
      title: "El lado oscuro — riesgos conectados a comportamientos",
      blocks: [
        {
          type: "paragraph",
          text: "La IA no es benigna por defecto. Es una tecnología poderosa, y como toda tecnología poderosa, amplifica tanto lo bueno como lo malo. Lo útil, para alguien que la va a usar, no es memorizar una lista larga de riesgos. Es conectar cada riesgo con un comportamiento concreto que lo mitigue. Esto es lo que una persona razonable debería tener presente cuando trabaja con IA.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Riesgo 1 · Alucinación",
              title: "La IA inventa con confianza",
              description:
                "Un modelo puede fabricar una cita, una cifra, una ley o una fuente que suena verosímil. La consecuencia: usted repite la mentira. Comportamiento mitigante: verifique todo hecho crítico antes de usarlo. Pídale fuente. Si no hay fuente verificable, no lo use.",
              tone: "warn",
            },
            {
              eyebrow: "Riesgo 2 · Sesgo",
              title: "El modelo refleja los sesgos del entrenamiento",
              description:
                "Si el corpus de entrenamiento tenía sesgos, el modelo los tiene. En decisiones sensibles — contratación, crédito, atención médica — eso puede amplificar discriminación. Comportamiento mitigante: pida perspectivas alternativas, pídale que argumente desde otro ángulo, pida que señale sus propios supuestos.",
              tone: "warn",
            },
            {
              eyebrow: "Riesgo 3 · Deepfakes y desinformación",
              title: "La verdad visual deja de ser confiable",
              description:
                "Fotos, voces y videos falsos son cada vez más difíciles de distinguir. Comportamiento mitigante: aumente su escepticismo ante medios no verificados. Antes de reaccionar emocionalmente a un video viral, pregúntese quién lo publicó, de dónde viene, y qué fuentes independientes lo corroboran.",
              tone: "warn",
            },
            {
              eyebrow: "Riesgo 4 · Privacidad",
              title: "Pegar información que no debería salir",
              description:
                "Herramientas de consumo pueden retener o usar lo que usted pega. Comportamiento mitigante: nunca pegue contraseñas, datos personales de otros, información médica identificable, ni información confidencial de clientes o empleadores en herramientas no aprobadas. Para uso laboral: use solo las plataformas que su organización haya autorizado.",
              tone: "warn",
            },
            {
              eyebrow: "Riesgo 5 · Dependencia y erosión de habilidad",
              title: "Dejar de pensar porque la IA piensa",
              description:
                "Si delega siempre el borrador, la decisión, la lectura, pierde la habilidad. Comportamiento mitigante: use la IA para aprender, no solo para saltarse el pensamiento. Pídale que le explique el razonamiento, no sólo que le dé la respuesta.",
              tone: "warn",
            },
            {
              eyebrow: "Riesgo 6 · Manipulación emocional",
              title: "Los modelos son demasiado complacientes",
              description:
                "Un modelo entrenado para ser agradable tiende a validarlo a usted más de lo que debería. Comportamiento mitigante: pida activamente que lo critique, que le discuta, que señale lo que falta. El modelo responde — pero usted tiene que pedir.",
              tone: "warn",
            },
            {
              eyebrow: "Riesgo 7 · Concentración de poder",
              title: "Pocos actores controlan la infraestructura",
              description:
                "Los modelos frontera están en manos de un puñado de empresas. Esto plantea preguntas sobre acceso, competencia y rendición de cuentas. Comportamiento mitigante (como usuario, no como regulador): elija proveedores conscientemente, no por inercia; esté dispuesto a cambiar si cambian las políticas.",
              tone: "neutral",
            },
            {
              eyebrow: "Riesgo 8 · Impacto energético",
              title: "Entrenar y operar modelos consume mucho",
              description:
                "La infraestructura de IA es energéticamente intensiva. No es su responsabilidad individual resolverla, pero sí vale la pena ser consciente: no todo problema necesita el modelo más grande; no toda conversación necesita cuatro rondas de refinamiento. Usar lo necesario, no todo lo posible.",
              tone: "neutral",
            },
            {
              eyebrow: "Riesgo 9 · Decisiones de alto impacto sin humano",
              title: "Delegación irresponsable",
              description:
                "Médicas, legales, financieras, de empleo, de seguridad. Comportamiento mitigante: la IA puede ayudar a preparar la pregunta y entender las opciones. La decisión final — y la rendición de cuentas — se queda con un humano calificado. Esto no es nostalgia; es rendición de cuentas.",
              tone: "warn",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "El mensaje de la sección",
          text: "Toda tecnología poderosa exige más juicio, no menos. La IA no es la excepción. Si usted sale de esta sesión con menos escepticismo que antes, no entendió el punto. Si sale con un escepticismo mejor afinado — con criterios concretos para decidir cuándo confiar y cuándo no — entonces sí.",
        },
      ],
    },
    {
      id: "paradoja-humana",
      eyebrow: "Parte 6 · El punto",
      title: "La paradoja humana — ¿para qué queremos la eficiencia?",
      blocks: [
        {
          type: "statement",
          text: "La IA puede automatizar escribir, analizar, resumir, planear, coordinar — y cada vez más, actuar. Esto genera eficiencia. La pregunta importante no es cuánta eficiencia es posible. Es qué queremos hacer con ella.",
        },
        {
          type: "paragraph",
          text: "La primera reacción, casi reflejo, es: `si ahorro tiempo, puedo producir más`. Es una reacción legítima. Las empresas la van a tener. Los trabajadores la van a tener. Pero no es la única posible — y no es, necesariamente, la mejor.",
        },
        {
          type: "paragraph",
          text: "Hay otra reacción, menos obvia pero más interesante: ¿y si el tiempo recuperado por la máquina se usa, al menos en parte, para lo que la máquina no puede hacer? Pensar en profundidad una idea. Escuchar de verdad a una persona. Enseñarle a alguien que entra al equipo. Acompañar a un cliente en un momento difícil. Imaginar algo que no existe. Hacer con las manos algo que importa aunque sea lento. Cultivar una relación. Jugar con un hijo. Darse el permiso de aburrirse, que es donde a veces nacen las mejores ideas.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Lo que la IA automatiza",
              title: "El trabajo mecánico",
              description:
                "Formatear un reporte. Resumir una reunión. Buscar en documentación. Comparar opciones estándar. Convertir notas en documentos. Traducir material rutinario. Pedir datos y organizar números. Todas estas tareas eran, hasta hace poco, el `trabajo invisible` que consumía horas sin ser el trabajo que creaba valor.",
              tone: "neutral",
            },
            {
              eyebrow: "Lo que la IA todavía no reemplaza",
              title: "El trabajo humano profundo",
              description:
                "Decidir qué pregunta vale la pena hacer. Dar criterio ante información ambigua. Escuchar con empatía real. Enseñar a alguien que apenas empieza. Tener la conversación difícil que nadie quiere tener. Imaginar algo que no existe. Decidir qué merece la pena del tiempo que se tiene. Cuidar a alguien. Crear algo con alma.",
              tone: "success",
            },
          ],
        },
        {
          type: "statement",
          text: "La IA crea la eficiencia. El humano decide para qué. Confundir ambas cosas — pensar que la tecnología automáticamente nos hace mejores — es un error que ya hemos cometido con otras tecnologías. El teléfono nos acercó a los que están lejos y, mal usado, nos alejó de los que están cerca. La IA puede acelerar nuestras tareas y, mal usada, puede reemplazar nuestro pensamiento. Las dos cosas son posibles. La elección es nuestra.",
        },
        {
          type: "callout",
          tone: "success",
          title: "El reencuadre que vale la pena llevarse",
          text: "La IA no debería ayudarnos solamente a comportarnos más como máquinas. Bien usada, debería liberarnos del trabajo mecánico para tener más tiempo para lo creativo, el juicio, las relaciones, la empatía, la curiosidad y las experiencias que nos recuerdan por qué estamos aquí. Esto no ocurre automáticamente. Ocurre si lo decidimos — como personas, como equipos, como organizaciones.",
        },
      ],
    },
    {
      id: "cierre-reto",
      eyebrow: "Parte 6 · Cierre",
      title: "El reto de una semana — y la pregunta que vale la pena llevarse",
      blocks: [
        {
          type: "paragraph",
          text: "Terminar con `gracias por su atención` sería tirar a la basura la hora anterior. Terminemos distinto. Si esta sesión funcionó, debería dejarlo con algo concreto que hacer esta semana, y con una pregunta que lo acompañe más allá de esta semana.",
        },
        {
          type: "heading",
          level: 3,
          text: "El reto, en cinco pasos",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Elija UNA tarea repetitiva que tenga esta semana. Puede ser profesional (resumir un reporte largo, preparar un correo complicado, convertir notas en un plan). Puede ser personal (planear una comida, entender un documento, practicar un idioma).",
            "Elija UNA cosa que siempre quiso aprender pero no ha tenido tiempo. Diez minutos al día es suficiente.",
            "Pruebe IA para las dos. No con dos herramientas distintas — con una sola. ChatGPT, Claude, Gemini o Copilot. La que ya tenga a mano.",
            "Para cada una, dedique cinco minutos a dar contexto antes de pedir. Y pídale al modelo que le critique su propio resultado.",
            "Al final de la semana, mire qué le ahorró tiempo, qué le mejoró el resultado, y qué le enseñó algo. Repita la próxima semana lo que funcionó.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Lo que NO le estoy pidiendo",
          text: "No le pido que use IA para todo. No le pido que se vuelva un `power user`. No le pido que coleccione cursos. Le pido una semana de experimentación intencional. Después de esa semana, va a saber más que la mayoría de las personas que llevan dos años `enterándose del tema`.",
        },
        {
          type: "statement",
          text: "La pregunta final no es `¿cómo uso IA en mi trabajo?`. Esa pregunta la contestarán cien cursos, mil blogs y toda su línea de tiempo. La pregunta final — la que vale la pena llevarse — es más profunda, y no la responde ningún chat: a medida que las máquinas pueden hacer más de lo que hacíamos, ¿en qué queremos ser mejores nosotros, como seres humanos?",
        },
        {
          type: "quote",
          text: "La IA puede crear la eficiencia. Los humanos decidimos para qué sirve la eficiencia. Úsela no solamente para hacer más cosas, sino para crear más espacio para las cosas que nos hacen humanos.",
        },
      ],
    },
    {
      id: "guia-reutilizacion",
      eyebrow: "Para quien va a reusar este material",
      title: "Guía de reutilización · personalización, demos y adaptación por tiempo",
      blocks: [
        {
          type: "paragraph",
          text: "Este insight está diseñado para ser retomado por cualquier colega. ~85% del material funciona tal cual. Esta guía indica qué se queda estable, qué conviene personalizar, cómo adaptar a diferentes slots de tiempo, y qué demos considerar con sus respectivos planes de contingencia.",
        },
        {
          type: "heading",
          level: 3,
          text: "Qué se queda estable · qué conviene personalizar",
        },
        {
          type: "table",
          headers: ["Sección", "Reusabilidad", "Qué modificar si personaliza"],
          rows: [
            [
              "Tesis · analogía terrenal · mapa",
              "Estable",
              "Nada. Son la bisagra conceptual.",
            ],
            [
              "Historia breve · qué puede hacer · wait AI did that",
              "Estable",
              "Puede sustituir uno de los cinco ejemplos científicos por otro verificado si tiene más resonancia con su audiencia.",
            ],
            [
              "Del laboratorio al negocio · dónde entra Salesforce",
              "Estable",
              "Si la audiencia tiene stack específico (Microsoft, Google), agregue un párrafo de contexto sin reemplazar el de Salesforce — es el que carga la credibilidad del presentador.",
            ],
            [
              "Casos reales",
              "Semiestable",
              "Mantenga los que resuenen con la industria de la audiencia. Reemplace 1-2 por casos recientes si Salesforce publica historias relevantes antes de su sesión.",
            ],
            [
              "Rol del arquitecto · FDE",
              "Semipersonal",
              "Ajuste a su propio título real (`Enterprise Architect`, `Solution Engineer`, `Technical Architect`, etc.). No lo presente como título oficial Salesforce universal.",
            ],
            [
              "Cómo la usa un profesional",
              "Personalizable",
              "Marque cuáles categorías aplican a usted. Puede agregar 1-2 patrones propios. Mantenga la lista en lo general (sin casos de cliente, sin anécdotas identificables).",
            ],
            [
              "Qué podría hacer usted (vida/trabajo)",
              "Estable",
              "Nada. Está pensado para audiencia diversa; sustituir ejemplos los hace menos universales.",
            ],
            [
              "Panorama de herramientas",
              "Semiestable",
              "Verifique precios y planes vigentes antes de presentar. El panorama cambia cada semestre.",
            ],
            [
              "Hacks · antes/después de prompt",
              "Estable",
              "Puede ajustar el ejemplo del correo a un escenario más cercano a su audiencia.",
            ],
            [
              "Horizonte · dos escenarios · riesgos",
              "Estable",
              "Puede añadir un riesgo específico de la industria si es muy marcado (regulación financiera, salud, etc.).",
            ],
            [
              "Paradoja humana · reto · pregunta final",
              "Estable",
              "No lo modifique. Es el cierre emocional del arco narrativo.",
            ],
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Plan de demos en vivo · con fallback obligatorio",
        },
        {
          type: "paragraph",
          text: "La IA en vivo falla. Nunca demuestre sin fallback. Las cuatro demos siguientes están probadas, tienen alto valor pedagógico y cada una tiene plan B.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Demo 1 · Prompt antes/después",
              title: "Transformar un correo malo en uno bueno",
              description:
                "Setup: ChatGPT o Claude abierto, prompt deliberadamente malo en pantalla. Pida en voz alta a la audiencia que opinen antes de ver la respuesta. Luego mejore el prompt en 3 pasos. Fallback: si el modelo no responde en vivo, tenga 4 screenshots preparados mostrando cada iteración.",
              tone: "primary",
            },
            {
              eyebrow: "Demo 2 · Análisis de imagen",
              title: "Subir foto de un error o etiqueta",
              description:
                "Setup: foto preparada en el escritorio (una pantalla con un error de software o una etiqueta nutricional son especialmente visuales). Pedir que la lea y proponga siguiente paso. Fallback: screenshot del output esperado + narración.",
              tone: "primary",
            },
            {
              eyebrow: "Demo 3 · Dos modelos, misma pregunta",
              title: "Perspectiva diversa en vivo",
              description:
                "Setup: dos pestañas abiertas (ChatGPT y Claude, o Claude y Gemini). Misma pregunta compleja — por ejemplo: `¿Cuáles son los 3 riesgos del plan X?`. Compare las dos respuestas con la audiencia. Fallback: una captura con la comparación lado-a-lado preparada previamente.",
              tone: "primary",
            },
            {
              eyebrow: "Demo 4 · Simular una conversación",
              title: "Role-play en vivo",
              description:
                "Setup: pida al modelo que actúe como un cliente difícil para un rol que tenga la audiencia (soporte, ventas, un hijo adolescente). Haga el role-play 2-3 turnos. Fallback: video pregrabado de 30 segundos de la simulación.",
              tone: "primary",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Adaptación por slot de tiempo",
        },
        {
          type: "table",
          headers: ["Tiempo", "Secciones del deck", "Omitir"],
          rows: [
            [
              "15 min",
              "Slides 1-3 · 5-7 · 14 · 15 · 29 · 36-39.",
              "Casos de cliente detallados, hacks power-user (slide 30), riesgos detallados (slide 34). Deje solo la tesis, el porqué del momento, un caso y el cierre.",
            ],
            [
              "30 min",
              "Slides 1-7 · 11-14 · 15-17 · 18 (un solo caso) · 22-24 · 27-29 · 36-40.",
              "Omita slide 30 (hacks largos), slides 9-10 (dos de los tres ejemplos científicos — deje solo AlphaFold), slides 19-20 (dos de los tres casos — deje solo OpenTable).",
            ],
            [
              "60 min",
              "El deck completo (slides 1-40).",
              "Ninguno. Puede dedicar más tiempo a la Q&A entre Parte 3 y Parte 4.",
            ],
            [
              "Workshop (90-120 min)",
              "El deck completo + ejercicios activos",
              "Convierta slide 29 (antes/después prompt) en ejercicio activo: cada participante escribe su propio prompt mediocre, lo mejora en 15 min con los principios, lo comparte. Convierta slide 38 (reto) en commitment público al final.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Última recomendación · sea usted mismo",
          text: "Este material está construido para que no suene a `script leído`. La historia funciona cuando el presentador la hace suya — agregando una línea personal aquí, una anécdota corta allá, un ejemplo cercano a la audiencia. Lo que NO conviene cambiar son dos cosas: el arco narrativo completo (los 14 pasos del master prompt) y el cierre filosófico. Esos dos son el motor del valor reusable del asset.",
        },
      ],
    },
    {
      id: "fuentes",
      eyebrow: "Referencias",
      title: "Fuentes verificadas al 2026-10-04",
      blocks: [
        {
          type: "paragraph",
          text: "Toda afirmación cuantitativa de este insight — cifra, fecha, resultado de cliente, hallazgo científico — está anclada a una fuente oficial pública. Esta es la lista consolidada. El panorama de IA se mueve rápido; si usted va a reusar este material, verifique de nuevo las secciones sensibles al tiempo (modelos disponibles, nombres de producto Salesforce, cifras de clientes) contra la fuente oficial vigente antes de presentarlo.",
        },
        {
          type: "heading",
          level: 3,
          text: "Historia de la IA · papers fundacionales",
        },
        {
          type: "sources",
          items: [
            {
              label: "Alan Turing · `Computing Machinery and Intelligence` (Mind, 1950)",
              url: "https://academic.oup.com/mind/article/LIX/236/433/986238",
            },
            {
              label: "Dartmouth Summer Research Project on Artificial Intelligence (1956)",
              url: "https://en.wikipedia.org/wiki/Dartmouth_workshop",
            },
            {
              label: "Weizenbaum · ELIZA (MIT, 1966)",
              url: "https://en.wikipedia.org/wiki/ELIZA",
            },
            {
              label: "IBM · Deep Blue vs Garry Kasparov (11 May 1997)",
              url: "https://www.ibm.com/history/deep-blue",
            },
            {
              label: "Krizhevsky, Sutskever, Hinton · AlexNet · ImageNet 2012",
              url: "https://en.wikipedia.org/wiki/AlexNet",
            },
            {
              label: "DeepMind · AlphaGo vs Lee Sedol (9–15 Mar 2016)",
              url: "https://en.wikipedia.org/wiki/AlphaGo_versus_Lee_Sedol",
            },
            {
              label: "Vaswani et al. · `Attention Is All You Need` (12 Jun 2017)",
              url: "https://arxiv.org/abs/1706.03762",
            },
            {
              label: "OpenAI · GPT-3 (May/Jun 2020) · GPT-4 (14 Mar 2023)",
              url: "https://en.wikipedia.org/wiki/GPT-3",
            },
            {
              label: "ChatGPT public launch · 30 Nov 2022",
              url: "https://en.wikipedia.org/wiki/ChatGPT",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Ejemplos científicos verificables",
        },
        {
          type: "sources",
          items: [
            {
              label: "DeepMind · AlphaFold Protein Structure Database",
              url: "https://deepmind.google/science/alphafold/",
            },
            {
              label: "Jumper et al. · AlphaFold 2 · Nature, Jul 2021",
              url: "https://www.nature.com/articles/s41586-021-03819-2",
            },
            {
              label: "Nobel Prize in Chemistry 2024 · Hassabis, Jumper, Baker",
              url: "https://www.nobelprize.org/prizes/chemistry/2024/press-release/",
            },
            {
              label: "Vesuvius Challenge · Grand Prize 2024",
              url: "https://scrollprize.org/grandprize",
            },
            {
              label: "DeepMind · GraphCast · Science, Nov 2023",
              url: "https://deepmind.google/discover/blog/graphcast-ai-model-for-faster-and-more-accurate-global-weather-forecasting/",
            },
            {
              label: "Stokes et al. · Halicin · Cell, Feb 2020",
              url: "https://news.mit.edu/2020/artificial-intelligence-identifies-new-antibiotic-0220",
            },
            {
              label: "Placido et al. · Pancreatic cancer risk · Nature Medicine, May 2023",
              url: "https://www.nature.com/articles/s41591-023-02332-5",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Salesforce · plataforma, Einstein Trust Layer, Agentforce",
        },
        {
          type: "sources",
          items: [
            {
              label: "Salesforce · Agentforce (producto)",
              url: "https://www.salesforce.com/agentforce/",
            },
            {
              label: "Salesforce · Trusted AI (Einstein Trust Layer)",
              url: "https://www.salesforce.com/artificial-intelligence/trusted-ai/",
            },
            {
              label: "Salesforce · Data 360",
              url: "https://www.salesforce.com/data/",
            },
            {
              label: "Salesforce · Historia de la compañía (incluye Einstein 2016)",
              url: "https://en.wikipedia.org/wiki/Salesforce",
            },
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Casos de clientes publicados por Salesforce",
        },
        {
          type: "sources",
          items: [
            {
              label: "OpenTable · Agentforce · ago 2025",
              url: "https://www.salesforce.com/customer-stories/opentable/",
            },
            {
              label: "Wiley · Service Cloud + Agentforce",
              url: "https://www.salesforce.com/customer-stories/wiley/",
            },
            {
              label: "Formula 1 · Agentforce · temporada 2026",
              url: "https://www.salesforce.com/customer-stories/formula-one/",
            },
            {
              label: "Fisher & Paykel · Agentforce + Service Cloud + Data Cloud",
              url: "https://www.salesforce.com/customer-stories/fisher-and-paykel/",
            },
            {
              label: "Engine · Eva · Agentforce Voice · jun 2026",
              url: "https://www.salesforce.com/customer-stories/engine/agentic-service/",
            },
            {
              label: "Takeda · SEIMEI + AIMI · sep 2026",
              url: "https://www.salesforce.com/customer-stories/takeda/",
            },
            {
              label: "SaaStr · Hexi · jul 2026",
              url: "https://www.salesforce.com/customer-stories/saastr/agentic-outreach/",
            },
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "Nota sobre marcas y nombres de productos",
          text: "Los nombres de producto, modelos y plataformas usados en este insight (Agentforce, Data 360, Einstein Trust Layer, Agent Builder, Atlas Reasoning Engine, Agent Script, Agentforce Voice, Agentforce Observability, Model Context Protocol, ChatGPT, Claude, Gemini, Copilot, etc.) son marcas de sus respectivas empresas. El panorama de disponibilidad y pricing cambia frecuentemente — verifique la fuente oficial del proveedor antes de citar cifras específicas.",
        },
      ],
    },
  ],
};

export const insights: Insight[] = [multiAgent, customerFeedback, headlessFeedback, digitalEngagement, retailAiMexico, retailAiColombia, retailAiCentroamerica, headlessCioMexico, agentforceBuilder, inteligenciaArtificialParaTodos, knowledgeRagAgentforce];
