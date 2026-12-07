import type { Insight } from "./insights";
import type { InsightDeck } from "./insightDecks";

/**
 * Insight · Salesforce Knowledge + RAG para Agentforce
 *
 * Investigación consolidada 2026-12-07 contra documentación PÚBLICA de Salesforce
 * (help.salesforce.com, developer.salesforce.com, architect.salesforce.com).
 * Convención de etiquetas dentro del texto:
 *   [Oficial]  → dicho explícitamente en documentación pública de Salesforce.
 *   [Práctica] → patrón de campo / inferencia razonable, NO documentado por Salesforce.
 *   [Validar]  → sin fuente pública recuperada; hay que comprobarlo en sandbox.
 */

export const knowledgeRagAgentforce: Insight = {
  slug: "knowledge-rag-agentforce-guia-completa",
  topic: "Agentforce · Knowledge & RAG",
  audience: ["executive", "architect", "deep"],
  industry: ["Cross-industry"],
  products: ["Agentforce", "Data 360", "Salesforce Knowledge", "Prompt Builder"],
  region: ["Global"],
  heroEyebrow: "Insight técnico · Knowledge + RAG para Agentforce",
  title:
    "Knowledge que sí responde: guía completa para que Agentforce encuentre, entienda y use tus artículos",
  subtitle:
    "Cómo escribir artículos de Salesforce Knowledge, cómo los procesa Data 360 (chunking, índice, retriever), cómo conectarlos a la acción Answer Questions with Knowledge y qué provoca alucinaciones o respuestas vacías. Con guía paso a paso desde el objeto hasta el agente.",
  summary:
    "Un agente de Agentforce es tan bueno como el contenido que puede recuperar. Este insight reúne lo que la documentación pública de Salesforce dice (y lo que no dice) sobre cómo preparar Knowledge para RAG: el ciclo completo Knowledge__kav → Data 360 → Search Index → Retriever → prompt template → acción → subagent; reglas de redacción de artículos respaldadas por cómo se hace el chunking; una guía de implementación en ocho fases; un catálogo de qué NO hacer; y una tabla de diagnóstico síntoma → causa → verificación. Cada afirmación está etiquetada como [Oficial], [Práctica] o [Validar] para que sepas cuánto confiar en ella.",
  author: "Jonathan Gomez",
  authorRole: "Agentforce Enterprise Architect",
  publishedAt: "2026-12-07",
  updatedAt: "2026-12-07",
  readingMinutes: 44,
  tags: [
    "Agentforce",
    "Salesforce Knowledge",
    "RAG",
    "Data 360",
    "Agentforce Data Library",
    "Search Index",
    "Chunking",
    "Retriever",
    "Alucinaciones",
    "Answer Questions with Knowledge",
    "Testing Center",
  ],
  coverImage: {
    src: "https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/05/AFDC-Overview-Story-TransformAnyTeam-Complete-Enterprise-Agentic-Platform.webp",
    alt: "Representación de una plataforma empresarial agéntica: modelos, datos y acciones conectados por una capa de confianza.",
    source: {
      label: "Salesforce · Agentforce Platform",
      url: "https://www.salesforce.com/agentforce/",
    },
  },
  sections: [
    // ───────────────────────────────────────────────────────────────
    {
      id: "tesis",
      eyebrow: "Tesis",
      title: "El agente no sabe más que lo que recupera",
      blocks: [
        {
          type: "statement",
          text: "Cuando un agente responde mal con Knowledge, casi nunca es el modelo. Es el contenido que nunca llegó al índice, el artículo que se partió en el lugar equivocado, el permiso que le faltaba al Agent User o la instrucción que lo dejó improvisar. RAG no es magia: es una cadena de seis eslabones y se rompe en el más débil.",
        },
        {
          type: "paragraph",
          text: "Este documento recorre esa cadena completa: cómo se escribe el artículo, cómo lo procesa Data 360, cómo lo recupera el retriever, cómo lo usa la acción Answer Questions with Knowledge y cómo lo comunica el subagent. Para cada eslabón verás qué dice Salesforce, qué hacer, qué evitar y cómo comprobar que funciona.",
        },
        {
          type: "kpis",
          items: [
            { value: "6", label: "eslabones en la cadena RAG de Knowledge" },
            { value: "512", label: "tokens por chunk por defecto en Data 360" },
            { value: "35", label: "caracteres máx. en la etiqueta de un campo de Knowledge para la Data Library" },
            { value: "10", label: "acciones / subagents máx. recomendados por Salesforce" },
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "Cómo leer las etiquetas",
          text: "[Oficial] = lo dice la documentación pública de Salesforce (con URL en Fuentes). [Práctica] = patrón de campo o inferencia razonable que NO está documentado por Salesforce; úsalo como hipótesis de diseño. [Validar] = no encontramos fuente pública; compruébalo en tu sandbox antes de prometerlo a un cliente. [Compendio] = viene de un compendio técnico interno del autor con URL de Salesforce Help que no pudimos verificar de forma independiente en esta sesión; abre la URL de la sección Fuentes antes de citarlo.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Alcance y límites de esta investigación",
          text: "Se investigó el 7 de diciembre de 2026 en documentación pública. Varias páginas de Help (por ejemplo Manage Retrievers, Use the Answer Questions with Knowledge Action, Build Trust in AI Responses with Citations, Prepare Your Data) no pudieron leerse en su cuerpo completo; sus puntos aparecen como [Validar]. La documentación cambia por release: confirma menús y límites en tu org antes de implementar.",
        },
      ],
    },

    // ───────────────────────────────────────────────────────────────
    {
      id: "cadena-rag",
      eyebrow: "Parte 1 · Cómo funciona",
      title: "La cadena completa: del artículo a la respuesta",
      blocks: [
        {
          type: "paragraph",
          text: "Cuando creas una Agentforce Data Library (ADL) con fuente Knowledge, Salesforce arma en segundo plano casi toda la tubería de Data 360. Conocerla importa porque cada pieza es un lugar donde se puede romper la recuperación.",
        },
        {
          type: "ascii",
          title: "Tubería Knowledge → Agentforce [Oficial]",
          content: `Knowledge__kav (artículos Published)
        │   Data stream "Knowledge_kav_Home"  (debe estar Active)
        ▼
DLO / DMO de Knowledge en Data 360
        │   Chunking  → UDLO/UDMO de Chunk   (el texto partido)
        │   Embedding → UDLO/UDMO de Index   (los vectores)
        ▼
Search Index  "KA_<API name de la library>"   (debe estar Ready)
        ▼
Retriever     "KA_<API name de la library>"   (lo crea la ADL)
        ▼
Prompt template "Answer Questions with Knowledge"
        │   el retriever hidrata el prompt con los chunks
        ▼
Acción estándar Answer Questions with Knowledge
        ▼
Subagent (antes "topic") → Agente → Canal`,
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Eslabón 1 · Contenido",
              title: "El artículo",
              description:
                "Qué escribes, cómo lo estructuras, en qué campos, con qué título y con qué visibilidad. Es el 70% del resultado y el que más se descuida.",
              tone: "primary",
            },
            {
              eyebrow: "Eslabón 2 · Indexación",
              title: "Chunking + embeddings",
              description:
                "Data 360 parte el texto, lo vectoriza y lo guarda. Aquí se decide qué fragmentos existen y qué tan fácil es encontrarlos.",
              tone: "violet",
            },
            {
              eyebrow: "Eslabón 3 · Recuperación",
              title: "Retriever",
              description:
                "Convierte la pregunta en una búsqueda, trae los mejores chunks y los entrega al prompt. Es el puente entre el índice y el prompt template.",
              tone: "success",
            },
            {
              eyebrow: "Eslabón 4 · Generación",
              title: "Prompt template + LLM",
              description:
                "El prompt de Answer Questions with Knowledge arma la respuesta usando solo (idealmente) los chunks recuperados.",
              tone: "neutral",
            },
            {
              eyebrow: "Eslabón 5 · Orquestación",
              title: "Subagent + instrucciones",
              description:
                "Decide cuándo llamar la acción, con qué consulta y qué hacer cuando no hay respuesta.",
              tone: "warn",
            },
            {
              eyebrow: "Eslabón 6 · Seguridad y permisos",
              title: "Agent User + Trust Layer",
              description:
                "El agente solo recupera lo que su usuario puede leer. Sin permisos correctos, el índice puede estar perfecto y la respuesta vacía.",
              tone: "primary",
            },
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Dos datos clave de arquitectura [Oficial]",
          text: "(1) La ADL es una configuración requerida para la acción Answer Questions with Knowledge. (2) Una nueva library de Knowledge con los mismos identifying fields que otra reutiliza el mismo Search Index; si quieres un índice separado, usa identifying fields distintos. Un retriever solo consulta un Search Index.",
        },
        {
          type: "callout",
          tone: "note",
          title: "Nomenclatura vigente",
          text: "Desde abril de 2026 Salesforce llama «subagents» a los antes llamados «topics» (sin cambio funcional), y Data Cloud pasó a llamarse Data 360 el 14 de octubre de 2025. La documentación y la UI aún mezclan ambos términos.",
        },
      ],
    },

    // ───────────────────────────────────────────────────────────────
    {
      id: "adl-vs-custom",
      eyebrow: "Parte 1 · Decisión de arquitectura",
      title: "Agentforce Data Library vs. Search Index avanzado + Custom Retriever",
      blocks: [
        {
          type: "paragraph",
          text: "Es la primera decisión grande. La ADL es el camino rápido y gobernado para Knowledge y archivos; el índice avanzado con retriever propio te da control fino a cambio de más trabajo y más responsabilidad.",
        },
        {
          type: "table",
          headers: ["Criterio", "Agentforce Data Library (Knowledge)", "Search Index avanzado + Custom Retriever"],
          rows: [
            ["Esfuerzo", "Bajo: asistente en Setup que crea stream, DMOs, índice y retriever", "Medio-alto: tú configuras parsing, chunking, embedding, filtros, ranking"],
            ["Tipo de índice", "Vector Search Index creado por la ADL [Oficial, KB 004333412]", "Vector o Hybrid; hasta 2 ranking factors (recency, popularity) en hybrid"],
            ["Control de chunking", "Limitado a lo que expone la ADL [Validar qué expone]", "Section-aware, passage extraction, conversation, prepend, code extension"],
            ["Filtros", "Use Public Knowledge Articles · Filter by Knowledge Data Categories", "Hasta 10 campos de pre-filtro (=, !=, in, not in, LIKE, comparadores)"],
            ["Orgs companion de Data Cloud One", "No soporta Knowledge ni Files como fuente", "Es la opción: se usa custom retriever"],
            ["Mantenimiento", "Salesforce mantiene la tubería; tú cuidas el contenido", "Tú mantienes índice, retriever y prompt template"],
            ["Cuándo elegirla", "Primer agente, FAQs/políticas en Knowledge, quieres salir rápido y gobernado", "Necesitas hybrid, ranking por recency/popularity, filtros por metadato, múltiples fuentes o control de re-ranking"],
          ],
        },
        {
          type: "callout",
          tone: "success",
          title: "Recomendación [Práctica]",
          text: "Empieza con ADL. Mide con un golden set (ver sección de pruebas). Solo cuando tengas evidencia de que la recuperación es el cuello de botella (términos exactos, productos con códigos, necesidad de priorizar lo reciente) migra a índice avanzado con retriever propio. Cambiar de ADL a custom retriever más adelante es un cambio de configuración, no de contenido: un buen artículo sirve en ambos.",
        },
        {
          type: "callout",
          tone: "note",
          title: "Costos [Oficial]",
          text: "Las data libraries consumen créditos de Data 360. El costo de crear un search index es el mismo para vector y hybrid. Un Rebuild reprocesa todo y puede consumir muchos créditos. Un DMO y sus adjuntos se procesan como una unidad: un cambio incremental reindexa todos los adjuntos.",
        },
      ],
    },

    // ───────────────────────────────────────────────────────────────
    {
      id: "guia-pasos",
      eyebrow: "Parte 2 · Guía paso a paso",
      title: "Implementación en ocho fases: del objeto hasta el agente",
      blocks: [
        {
          type: "paragraph",
          text: "Este es el orden recomendado. Cada fase tiene su criterio de salida: no pases a la siguiente hasta cumplirlo, porque los errores aguas arriba se manifiestan como «el agente no responde» aguas abajo, donde es mucho más caro diagnosticarlos.",
        },
        {
          type: "table",
          headers: ["Fase", "Dónde trabajas", "Entregable", "Criterio de salida"],
          rows: [
            ["0 · Prerrequisitos", "Setup · licencias · permisos", "Data 360, Einstein Generative AI, Agentforce, Prompt Builder y Knowledge habilitados", "Quien configura tiene Data Cloud Architect"],
            ["1 · Modelo de Knowledge", "Objeto Knowledge__kav", "Record Types, campos, Data Categories, canales", "Modelo aprobado por el dueño del contenido"],
            ["2 · Contenido", "Artículos", "Artículos con estructura RAG-friendly, Published", "Golden set de preguntas respondibles con el corpus"],
            ["3 · Data 360", "Agentforce Data Library · Search Index", "Library, stream, índice Ready, retriever", "Chunks visibles en Data Explorer y legibles"],
            ["4 · Permisos", "Agent User · permission sets", "Acceso a Knowledge, FLS, Data Space, PSG", "Query de prueba devuelve chunks con el Agent User"],
            ["5 · Acción y subagent", "Agentforce Builder · Prompt Builder", "Acción AQWK asignada, instrucciones, scope, fallback", "Preview responde y cita contenido correcto"],
            ["6 · Pruebas", "Testing Center (sandbox) · Prompt Builder", "Suite de regresión con casos positivos, negativos y fuera de alcance", "Umbral de aprobación acordado alcanzado"],
            ["7 · Operación", "Agent Analytics · Sessions & Intents", "Ciclo semanal de gaps y correcciones", "Dueño y cadencia asignados"],
          ],
        },

        // Fase 0
        { type: "heading", level: 3, text: "Fase 0 · Prerrequisitos", id: "fase-0" },
        {
          type: "list",
          ordered: true,
          items: [
            "Verifica que Data 360 esté provisionado y configurado en la org. La ADL requiere Data 360 y consume créditos de Data 360. [Oficial]",
            "Confirma que estén habilitados: Einstein Generative AI, Agentforce Agents, Prompt Builder y Salesforce Knowledge. [Oficial, KB 004333412]",
            "Asigna a quien configura el permiso Data Cloud Architect (antes Data Cloud Admin). [Oficial]",
            "Si la org es companion de Data Cloud One, la ADL no soporta Knowledge ni Files como fuente: planea un custom retriever. [Oficial]",
            "Trabaja primero en sandbox. Testing Center puede modificar datos de CRM y consume créditos. [Oficial]",
          ],
        },

        // Fase 1
        { type: "heading", level: 3, text: "Fase 1 · Modelo de datos en Knowledge__kav", id: "fase-1" },
        {
          type: "paragraph",
          text: "Aquí defines dónde vive cada pieza del contenido. Lightning Knowledge usa Record Types dentro de un único objeto Knowledge en lugar de article types, y una vez habilitado no se puede deshabilitar. [Oficial]",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Record Types: define uno por naturaleza de contenido (por ejemplo FAQ, Política, Procedimiento, Ficha de producto). Un Record Type distinto justifica campos y layouts distintos. [Práctica]",
            "Campos: Title y URL Name son obligatorios y no se pueden quitar del layout. [Oficial] Para contenido de pregunta-respuesta agrega campos dedicados (por ejemplo Question__c, Answer__c y un cuerpo extendido) en lugar de meter todo en un solo rich text. [Práctica]",
            "Etiquetas de campo: mantén cada label de campo de Knowledge en 35 caracteres o menos; labels más largos pueden provocar el error «Something Went Wrong» al crear la library. [Oficial, KB 004333412]",
            "Data Categories: úsalas para segmentar por audiencia, producto, país o vigencia. Límites: 5 category groups (3 activos a la vez), 100 categorías por grupo, 5 niveles de jerarquía y hasta 8 categorías de un grupo por artículo. [Oficial]",
            "Cuidado con el efecto de las categorías: un artículo sin categorías solo aparece con «No Filter», y un usuario sin visibilidad solo ve artículos sin categorizar. [Oficial] Si filtras la library por categoría y tu Agent User no tiene visibilidad, el agente no verá nada.",
            "Canales: si vas a activar «Use Public Knowledge Articles» en la library, cada artículo debe estar Published y visible en la Public Knowledge Base (IsVisibleInPkb). [Oficial]",
            "Idioma: el Search Index solo soporta UTF-8, y el contenido multilingüe debe estar en UTF-8. [Oficial] Cuidado con el idioma de recuperación: el compendio documenta que, con la acción Knowledge Answers y un retriever tipo Code vía ADL, el campo Language usa el User Locale para seleccionar artículos, y un locale que no coincide con el idioma de los artículos puede devolver cero resultados [Compendio, KB 005131364]. La búsqueda multi-idioma de Einstein Search describe otra función y no debe extrapolarse a RAG [Oficial]. Si conviene un índice por idioma: [Validar].",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Identifying fields: elige pocos y concisos",
          text: "La Data Library te pide definir identifying fields: campos que describan concisamente el artículo o su esencia, porque participan en la búsqueda semántica. Si son de tipo TEXTAREA la preparación de la library tarda más. [Oficial, KB 004333412] Qué otros campos de Knowledge__kav se indexan además de los identifying fields (por ejemplo el cuerpo completo en rich text) no pudimos confirmarlo en documentación pública: [Validar] consultando el chunk DMO en Data Explorer.",
        },

        // Fase 2
        { type: "heading", level: 3, text: "Fase 2 · Redactar los artículos", id: "fase-2" },
        {
          type: "paragraph",
          text: "Es la fase que más impacto tiene y a la que está dedicada la siguiente sección. Resumen operativo: un tema por artículo, título en el lenguaje del cliente, headings claros, respuesta directa al inicio, hechos críticos en prosa (no solo en tablas o imágenes), fecha de vigencia visible y estado Published.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Inventaría las 50 a 100 preguntas reales que el agente debe contestar (transcripts, tickets, búsquedas del sitio). Ese es tu golden set inicial.",
            "Por cada pregunta, identifica el artículo que la responde. Si no existe: es un gap de contenido, no un problema de IA.",
            "Redacta con la plantilla de la siguiente sección. Revisa que cada hecho venga de una fuente oficial del cliente.",
            "Publica (Published) y confirma canales y categorías.",
          ],
        },

        // Fase 3
        { type: "heading", level: 3, text: "Fase 3 · Data 360: library, índice y retriever", id: "fase-3" },
        {
          type: "list",
          ordered: true,
          items: [
            "Ve a Setup > Einstein > Agentforce Data Library y elige New Library. En la fuente selecciona Knowledge (la otra opción es File Upload). [Oficial, KB 004333412]",
            "Selecciona los identifying fields (ver advertencia de la fase 1) y, si aplica, activa «Use Public Knowledge Articles» y/o «Filter by Knowledge Data Categories». Guarda.",
            "Espera. Se crean en segundo plano: UDLO/UDMO de Chunk e Index, un Vector Search Index (nombre KA_ más el API name de la library) y un Retriever con prefijo KA_. [Oficial]",
            "Verifica el data stream: pestaña Data Streams > Knowledge_kav_Home > estado Active. [Oficial]",
            "Verifica el índice: pestaña Search Index > tu índice KA_… > Last Run Status = Ready. No pruebes la acción antes. [Oficial]",
            "Verifica los datos: en Data Explorer revisa el DLO Knowledge_kav_Home y los UDMO de Chunk e Index (estado Ready, con Refresh History). [Oficial]",
            "Lee los chunks. Abre el chunk DMO y revisa que el texto de tus artículos se partió donde esperabas, sin chunks diminutos ni artículos ausentes. Es el control de calidad más valioso y el que casi nadie hace. [Práctica]",
            "Si cambias algo de fondo (filtros de data space, campos), haz Rebuild del índice: reindexa todo desde cero. Los índices se actualizan de forma continua, así que no se necesita rebuild manual para contenido nuevo. [Oficial]",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Estados y trazabilidad del índice [Oficial]",
          text: "Un índice pasa por Submitted, In-progress, Ready y Failed. El procesamiento incremental sigue el modo de refresco del data stream de origen y procesa solo registros cambiados; al borrar un registro se borran sus chunks y embeddings. La pestaña Process History conserva métricas de hasta 1,000 jobs (registros procesados u omitidos, chunks creados y borrados). La frecuencia exacta de refresco del stream Knowledge_kav_Home no está documentada públicamente: [Validar].",
        },

        // Fase 4
        { type: "heading", level: 3, text: "Fase 4 · Permisos del Agent User", id: "fase-4" },
        {
          type: "paragraph",
          text: "Es la causa número uno de «el agente no responde» con índice en Ready. El grounding respeta los permisos del usuario que ejecuta; en canales de cliente, una sesión no autenticada corre en el contexto del Agent User. [Oficial]",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Crea (o ajusta) un permission set para el Agent User con Read sobre el objeto Knowledge y FLS sobre todos los campos seleccionados en la library. [Oficial]",
            "En ese permission set activa el permiso de app «Allow View Knowledge». [Oficial]",
            "Da acceso al Data Space mediante permission sets en la sección «Data Cloud Data Space Management». [Oficial]",
            "Verifica que el permission set group AgentforceServiceAgentUserPsg esté asignado al Agent User (Builder > Settings > Agent User). Por defecto el Agentforce Service Agent no tiene Read sobre Knowledge__kav. [Oficial]",
            "Si filtras por Data Categories, revisa la visibilidad de categorías en perfiles, permission sets y roles del Agent User; una visibilidad personalizada puede dar o quitar acceso de forma inesperada. [Oficial]",
            "Aplica mínimo privilegio. Answer Questions with Knowledge suele considerarse una acción «pública», sobre todo si se fundamenta en información pública como políticas de devolución. [Oficial] No metas en Knowledge información que no quieras que vea cualquier usuario del canal.",
          ],
        },

        // Fase 5
        { type: "heading", level: 3, text: "Fase 5 · Acción Answer Questions with Knowledge y subagent", id: "fase-5" },
        {
          type: "list",
          ordered: true,
          items: [
            "En Agentforce Builder, ve a la configuración de Knowledge/Data del agente y asocia la Agentforce Data Library. Guarda. Si aparece un ragFeatureConfigId vacío, quita la library, guarda, cierra el Builder, reabre el agente y vuelve a agregarla. [Oficial, KB 004333412]",
            "Asigna la acción estándar Answer Questions with Knowledge a un subagent (típicamente el de preguntas frecuentes). La acción usa un prompt template que consume el retriever de forma dinámica. [Oficial]",
            "Define el scope del subagent con claridad. Para limitar lo que el agente NO debe hacer usa el scope del subagent en lugar de instrucciones. Un scope claro también evita llamadas innecesarias a RAG para preguntas fuera de alcance. [Oficial, Salesforce Help y Architects]",
            "Escribe las instrucciones como reglas únicas (ver sección de instrucciones). Incluye siempre un comportamiento de fallback cuando no haya evidencia. [Práctica]",
            "Si necesitas cambiar entradas o salidas de la acción estándar, hay que crear una acción personalizada que la reemplace, con su propio prompt template. [Oficial]",
            "Personaliza el prompt template solo si es necesario. Puedes hacerlo en Prompt Builder (Customize the Knowledge Action prompt template). Detalle de parámetros exactos de la acción: [Validar].",
          ],
        },

        // Fase 6
        { type: "heading", level: 3, text: "Fase 6 · Pruebas", id: "fase-6" },
        {
          type: "list",
          ordered: true,
          items: [
            "Prompt Builder: prueba el prompt template con tu retriever. Con «Generate Response» apagado ves el Resolved Prompt, que es exactamente lo que se envía al LLM, incluyendo los chunks recuperados. [Oficial]",
            "Preview en Builder: lanza una conversación de prueba y revisa entradas y salidas de la acción. [Oficial]",
            "Testing Center: genera casos Q&A desde tu contenido de Knowledge o desde datos ligados a la Data Library, y agrégales casos negativos y fuera de alcance. Evalúa respuesta, validación de subagent y acción, y métricas como completitud, coherencia, concisión, latencia y apego a instrucciones. [Oficial]",
            "Re-indexa el contenido en el sandbox antes de medir (Architects, Agent Development Lifecycle): un índice desfasado mide contenido viejo. [Oficial]",
            "Nunca copies registros o transcripts reales de producción a un caso de prueba, ni siquiera temporalmente. [Oficial, developer.salesforce.com]",
          ],
        },

        // Fase 7
        { type: "heading", level: 3, text: "Fase 7 · Operación continua", id: "fase-7" },
        {
          type: "list",
          ordered: true,
          items: [
            "Activa Agentforce Session Tracing y Agent Analytics; usa Sessions & Intents para revisar transcripts, comparar intents y atender sesiones de baja calidad. [Oficial]",
            "Clasifica cada falla: gap de contenido, artículo mal recuperado, permisos, instrucción o alucinación. Corrige en el eslabón correcto. [Práctica]",
            "Tras corregir, repite la suite de Testing Center como regresión. Trata los cambios de versión de modelo como eventos de despliegue y vuelve a correr las pruebas. [Oficial, Architects]",
            "Asigna dueño y cadencia de revisión de contenido (ver sección de gobierno).",
          ],
        },
      ],
    },

    // ───────────────────────────────────────────────────────────────
    {
      id: "anatomia-articulo",
      eyebrow: "Parte 3 · Contenido",
      title: "Anatomía de un artículo que RAG puede recuperar",
      blocks: [
        {
          type: "paragraph",
          text: "Salesforce no publica (en lo que pudimos recuperar) una guía de redacción para IA con longitudes exactas. Lo que sí publica es cómo Data 360 parte el texto. De ahí se derivan reglas de redacción sólidas: escribe pensando en cómo se va a trocear.",
        },
        { type: "heading", level: 3, text: "Lo que dice Salesforce sobre cómo se trocea el contenido [Oficial]" },
        {
          type: "table",
          headers: ["Hecho documentado", "Implicación para redactar"],
          rows: [
            ["Data 360 elige una estrategia de chunking según el tipo de contenido; para campos de texto de un Knowledge Article se cita la extracción semántica de pasajes.", "Escribe pasajes que se sostengan solos: cada bloque debe tener sentido si el modelo solo ve ese fragmento."],
            ["Los encabezados son frontera de chunk (section-aware): el texto bajo un heading se agrupa hasta el siguiente. En HTML cuentan h1 a h6, hr, b/strong en línea propia y p en línea propia.", "Un heading descriptivo por subtema. Un heading que dice «Información» no ayuda a nadie; «Cómo cancelar la suscripción antes del cobro» sí."],
            ["El límite por defecto es 512 tokens por chunk; si un pasaje es más largo, se procesa por ventanas.", "Mantén secciones de longitud moderada. Un bloque de varias páginas se parte de forma arbitraria."],
            ["Párrafos o ítems de lista muy cortos pueden volverse chunks diminutos.", "No fragmentes en viñetas de tres palabras sin contexto; agrupa en frases completas."],
            ["Si no hay contenido entre dos headings seguidos, se pueden combinar.", "No apiles headings vacíos."],
            ["Las etiquetas HTML se eliminan antes del chunking (valor por defecto).", "El formato visual (colores, tamaños) no aporta nada al RAG; la estructura semántica (headings, párrafos) sí."],
            ["Con prepend field puedes anteponer a cada chunk un campo como Title; si el valor antepuesto alcanza el máximo de tokens, el registro no genera chunks y no aparece en resultados.", "Títulos cortos y específicos. Un título larguísimo puede dejar el artículo fuera del índice si usas prepend."],
            ["Solo se hace chunk de texto, no de imágenes. Las tablas tienen soporte limitado en archivos HTML, PDF, Excel y PowerPoint; en Markdown se aplanan a texto.", "No dejes un hecho crítico (precio, plazo, condición) solo en una imagen o una tabla compleja: repítelo en prosa."],
            ["El enriched indexing extrae por chunk keywords, entidades, resúmenes y «questions answered by the content».", "Redactar contenido que responda preguntas explícitas está alineado con cómo se enriquece el índice."],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Dos matices honestos [Validar]",
          text: "(1) Las limitaciones de tablas e imágenes están documentadas para archivos cargados (File Upload/Unstructured). Que una tabla dentro del rich text de un artículo Knowledge se comporte igual no está confirmado públicamente. (2) El valor de 512 tokens y las estrategias de chunking corresponden al constructor de índices de Data 360; qué configuración usa exactamente el índice que crea una Agentforce Data Library no está documentado en lo que recuperamos. Por eso la fase 3 incluye leer los chunks reales.",
        },
        { type: "heading", level: 3, text: "Plantilla de artículo RAG-friendly [Práctica]" },
        {
          type: "ascii",
          title: "Estructura recomendada",
          content: `TÍTULO       → La pregunta o tarea en palabras del cliente (corto y específico)
RESUMEN      → 1-2 frases con la respuesta directa
H2 Respuesta → Lo esencial primero: qué, cuánto, quién, cuándo
H2 Cómo      → Pasos numerados, uno por línea, frases completas
H2 Condiciones y excepciones → Lo que cambia la respuesta (plazos, montos, elegibilidad)
H2 Qué no cubre → Límites explícitos (evita que el modelo infiera de más)
H2 Vigencia  → "Aplica desde dd/mm/aaaa" · fuente oficial · responsable
H2 Términos relacionados → Sinónimos, siglas y nombres anteriores en prosa`,
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Hazlo",
              title: "Un tema, una pregunta principal",
              description:
                "Un artículo que responde una sola pregunta se recupera con más precisión que uno que mezcla cinco temas. Las variantes de la pregunta van dentro del cuerpo.",
              tone: "success",
            },
            {
              eyebrow: "Hazlo",
              title: "Respuesta directa al inicio + detalle después",
              description:
                "La respuesta corta y citable arriba; el detalle, condiciones y excepciones abajo. El modelo y el agente humano leen lo mismo en el orden correcto.",
              tone: "success",
            },
            {
              eyebrow: "Hazlo",
              title: "Lenguaje del cliente + sinónimos",
              description:
                "Si el cliente dice «mi tarjeta no sirve» y tu artículo dice «reposición de plástico por falla», agrega ambas formas. Incluye siglas expandidas y nombres anteriores de productos.",
              tone: "success",
            },
            {
              eyebrow: "Hazlo",
              title: "Cifras y fechas en prosa",
              description:
                "«El plazo es de 10 días hábiles desde la solicitud» en una frase completa, no solo en una celda de tabla o una imagen.",
              tone: "success",
            },
          ],
        },
        { type: "heading", level: 3, text: "Patrón Q/A con separación fuente vs. interpretación [Práctica]" },
        {
          type: "paragraph",
          text: "En proyectos de campo con contenido regulado funcionó bien separar en campos distintos: la pregunta principal en primera persona (Question), la respuesta corta y citable de 2 a 4 oraciones (Answer) y el cuerpo extendido con HTML (Body). Las reglas del bot (cómo escalar, a qué otro artículo remitir) viven en el cuerpo bajo un encabezado propio, nunca dentro de la respuesta citable. Y regla dura: nada de plazos, montos o políticas que no estén en la fuente oficial; si la respuesta literal no existe, el artículo no existe todavía. No es una recomendación de Salesforce; es una disciplina editorial que reduce la invención desde el origen.",
        },
        {
          type: "table",
          headers: ["Antes (difícil de recuperar)", "Después (RAG-friendly)"],
          rows: [
            ["Título: «Política general de servicios 2026»", "Título: «¿Puedo cancelar mi plan y que me devuelvan lo no usado?»"],
            ["Un solo texto de 4 páginas con 12 temas bajo un heading «Información»", "12 artículos, uno por pregunta, cada uno con headings descriptivos"],
            ["Plazos solo en una tabla escaneada como imagen", "Plazos en prosa: «La cancelación procede dentro de 10 días hábiles…»"],
            ["Sin vigencia ni responsable", "«Aplica desde 01/10/2026 · Fuente: Contrato v4 · Responsable: Legal»"],
            ["Jerga interna: «Procede RMA nivel 2»", "«Cómo solicitar el cambio de un producto defectuoso (RMA nivel 2)»"],
          ],
        },
      ],
    },

    // ───────────────────────────────────────────────────────────────
    {
      id: "recuperacion",
      eyebrow: "Parte 3 · Recuperación",
      title: "Búsqueda vectorial, híbrida y ranking: qué puedes afinar",
      blocks: [
        {
          type: "paragraph",
          text: "La ADL crea un Vector Search Index. Cuando necesitas más control, Data 360 ofrece índices vectoriales e híbridos con configuración avanzada. Estos son los mandos que la documentación pública describe.",
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Vector",
              title: "Semántica, no palabras exactas",
              description:
                "Entiende que «devolver» y «reembolso» se parecen. Pero la documentación advierte que falla con números y términos de dominio: no distingue bien «LaserPrinter TX 400» de «TX 440». [Oficial]",
              tone: "primary",
            },
            {
              eyebrow: "Hybrid",
              title: "Vector + palabra clave",
              description:
                "Combina búsqueda semántica con coincidencia léxica precisa y re-rankea con un modelo de fusión. Útil con códigos, SKUs y nombres propios. Easy Setup crea por defecto hybrid con passage extraction y E5-Large V2. [Oficial]",
              tone: "violet",
            },
            {
              eyebrow: "Costo",
              title: "Hybrid cuesta lo mismo, pero puede añadir latencia",
              description:
                "El costo de crear el índice es el mismo para vector y hybrid. Architects advierte que hybrid search puede afectar la latencia: úsalo con criterio. [Oficial]",
              tone: "warn",
            },
          ],
        },
        {
          type: "table",
          headers: ["Mando", "Qué hace", "Detalle documentado"],
          rows: [
            ["Ranking factors (hybrid)", "Prioriza por recencia o popularidad", "Hasta 2. En Knowledge: recency con LastModifiedDate y popularity con KnowledgeArticleViewStat.ViewCount"],
            ["Pre-filtros", "Reducen el universo antes de la búsqueda", "Hasta 10 campos; operadores =, !=, in(…) y not in(…) con máx. 10 opciones, LIKE y comparadores"],
            ["Prepend fields", "Antepone contexto (por ejemplo Title) a cada chunk", "Máximo 2 campos. Riesgo si el valor llega al máximo de tokens"],
            ["Autodrop", "Descarta resultados con caída brusca de relevancia", "Existe para evitar que resultados irrelevantes confundan a Prompt Builder [Oficial]. Según el compendio viene deshabilitado y se activa por Data 360 Query API; no asumas que todos los retrievers lo exponen [Compendio]"],
            ["Modelos de embedding", "Vectorizan texto", "E5-large-v2 (512 tokens), Multilingual-E5-large (512 tokens), SFR-v2-small (8,000 tokens). Solo UTF-8"],
            ["Parsing (avanzado)", "Cómo se lee el documento", "Default Parser, LLM-based Parser, Docling Parser (tablas, hojas, layouts). Para tablas: Docling + chunking section-aware conserva encabezados. Aplica a archivos, no a registros DMO"],
            ["Enriched indexing", "Metadata por chunk", "Keywords, entidades, resúmenes y preguntas respondidas; requiere habilitar modelos en Einstein Setup"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Retrievers [Oficial parcial]",
          text: "Los retrievers son el puente entre el índice y el prompt template y se administran en AI Models (antes Einstein Studio). Una página de ejemplo de Chunking Strategies aún menciona un retriever por defecto no personalizable, pero el compendio indica que Data 360 dejó de crearlos automáticamente al crear índices (los existentes siguen funcionando) [Compendio]; confirma en tu org. Un retriever consulta un solo índice y un índice indexa un solo DMO; para varias fuentes se usan varios retrievers. El detalle de tipos de retriever, versiones y citas está en la sección «Complemento» de este insight [Compendio].",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Sin guía pública sobre top-K [Validar]",
          text: "No encontramos recomendación oficial para el número de resultados a recuperar. Trátalo como parámetro a calibrar con tu golden set: pocos chunks pierden la respuesta; demasiados meten ruido y contradicciones.",
        },
      ],
    },

    // ───────────────────────────────────────────────────────────────
    {
      id: "instrucciones",
      eyebrow: "Parte 3 · Orquestación",
      title: "Instrucciones del subagent que ayudan (y las que estorban)",
      blocks: [
        {
          type: "paragraph",
          text: "Antes de tocar las instrucciones, Salesforce recomienda verificar la salida contra el contenido fuente y considerar alterar el contenido o limitar las fuentes que busca la acción. Muchas veces el arreglo no está en el prompt. [Oficial]",
        },
        {
          type: "table",
          headers: ["Haz", "Evita", "Por qué"],
          rows: [
            ["Una sola instrucción que diga cuándo pedir un dato y cómo usarlo en la búsqueda. Ejemplo oficial: «Cuando el usuario pregunte por un producto, pide siempre el número de modelo si no lo dio e inclúyelo en cualquier consulta de búsqueda en Knowledge».", "Dos instrucciones separadas («pide el modelo» y «busca en Knowledge») que el agente conecta peor", "Mejora la consulta que llega al retriever [Oficial]"],
            ["Instrucciones secuenciales en un solo campo con palabras de orden (Primero… Segundo… Por último…) y pocos pasos", "Asumir que el agente sigue las instrucciones en el orden en que aparecen: no lo hace", "[Oficial]"],
            ["Usar el scope del subagent para delimitar lo que NO debe hacer", "Llenar las instrucciones de prohibiciones", "[Oficial]"],
            ["Nombres y descripciones de clasificación claros en cada subagent; nombres de acción en lenguaje natural (por ejemplo lookup_products)", "Nombres vagos como v1_Orders", "El agente compara los últimos seis turnos de la conversación con nombres y descripciones de los subagents [Oficial]"],
            ["Máximo 10 acciones por subagent y máximo 10 subagents por agente", "Un subagent con todo", "Más allá degrada el desempeño [Oficial]"],
            ["Reglas de negocio sensibles o deterministas en Flow/Apex", "Ponerlas en instrucciones de subagent o acción", "Salesforce recomienda no incluirlas ahí [Oficial]"],
            ["Revisar que subagent y acción no se contradigan", "Instrucciones contradictorias", "Causan errores y degradan el desempeño [Oficial]"],
          ],
        },
        {
          type: "heading",
          level: 3,
          text: "Patrón oficial «Jargon with Knowledge» (reescritura de consulta)",
        },
        {
          type: "paragraph",
          text: "Cuando los clientes usan nombres antiguos o jerga que no aparece en tus artículos, developer.salesforce.com documenta un patrón: guardar un mapa de términos en un artículo de Knowledge, cargarlo una vez por sesión con una acción tipo Flow en una variable y dar al agente la instrucción de consultar ese mapa antes de buscar. Se recomienda cuando el mapa es pequeño y las fuentes son difíciles de reindexar; evítalo si el mapa es grande o las fuentes son fáciles de actualizar (en ese caso, mejor corrige el contenido). Verifica primero que la consulta con el nombre nuevo realmente falla sin el mapa. [Oficial]",
        },
        {
          type: "callout",
          tone: "success",
          title: "Instrucciones de fallback [Práctica]",
          text: "Salesforce no publica un texto oficial de «no sé», pero el principio es claro: dile al agente qué hacer cuando la acción no devuelve evidencia suficiente. Por ejemplo: «Responde solo con la información que devuelva Answer Questions with Knowledge. Si no devuelve información suficiente, dilo claramente, no inventes y ofrece escalar a una persona». Después pruébalo con preguntas fuera de alcance en Testing Center.",
        },
      ],
    },

    // ───────────────────────────────────────────────────────────────
    {
      id: "que-no-hacer",
      eyebrow: "Parte 4 · Riesgos",
      title: "Qué NO hacer: lo que rompe la recuperación",
      blocks: [
        {
          type: "paragraph",
          text: "Cada tarjeta está etiquetada con su nivel de evidencia. Lo [Oficial] lo dice Salesforce. Lo [Práctica] es inferencia razonable que conviene comprobar en tu org.",
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              eyebrow: "Contenido · [Práctica]",
              title: "Artículos largos que mezclan temas",
              description:
                "Un documento de 20 secciones bajo un solo tema genera chunks que arrastran contexto ajeno. Un tema por artículo, una pregunta principal.",
              tone: "warn",
            },
            {
              eyebrow: "Contenido · [Oficial]",
              title: "Hechos críticos solo en imágenes o tablas complejas",
              description:
                "Data 360 solo hace chunk de texto; las tablas tienen soporte limitado y en PDF no se soportan celdas combinadas, tablas internas ni listas en celdas. Repite lo crítico en prosa.",
              tone: "warn",
            },
            {
              eyebrow: "Contenido · [Oficial]",
              title: "Headings vacíos, apilados o genéricos",
              description:
                "Los headings son la frontera de los chunks. «Información general» o dos headings seguidos sin contenido producen fragmentos sin significado.",
              tone: "warn",
            },
            {
              eyebrow: "Contenido · [Oficial]",
              title: "Listas de ítems de dos palabras",
              description:
                "Párrafos o ítems de lista muy cortos pueden quedar como secciones independientes y producir chunks demasiado pequeños para ser útiles.",
              tone: "warn",
            },
            {
              eyebrow: "Contenido · [Práctica]",
              title: "Contradicciones y versiones viejas conviviendo",
              description:
                "Si dos artículos publicados dicen cosas distintas, el retriever puede traer ambos y el modelo elegirá uno al azar. Retira (archiva) lo vigente que ya no aplica. Salesforce no permite programar el archivado: usa un Flow periódico por fecha.",
              tone: "warn",
            },
            {
              eyebrow: "Contenido · [Práctica]",
              title: "Dejar implícito lo que «todo el mundo sabe»",
              description:
                "Si el plazo, el monto o la excepción no están escritos, el modelo los completará con su conocimiento general. Es la receta de la invención. Escribe también lo que NO cubre.",
              tone: "warn",
            },
            {
              eyebrow: "Modelo de datos · [Oficial]",
              title: "Identifying fields largos o de texto extenso",
              description:
                "Deben ser descripciones concisas; si son TEXTAREA la preparación tarda más. Y etiquetas de campo de más de 35 caracteres pueden hacer fallar la creación de la library.",
              tone: "warn",
            },
            {
              eyebrow: "Modelo de datos · [Oficial]",
              title: "Artículos sin categoría con filtro por Data Categories activo",
              description:
                "Un artículo sin categorías solo aparece con «No Filter». Si filtras la library por categoría, ese artículo es invisible para el agente.",
              tone: "warn",
            },
            {
              eyebrow: "Modelo de datos · [Oficial]",
              title: "Esperar que Draft o Archived se recuperen",
              description:
                "Con «Use Public Knowledge Articles» solo se devuelven chunks de artículos Published y visibles en la Public Knowledge Base. Comportamiento exacto de Draft/Archived en el índice sin ese filtro: [Validar].",
              tone: "warn",
            },
            {
              eyebrow: "Permisos · [Oficial]",
              title: "Dar por hecho que el Agent User puede leer Knowledge",
              description:
                "Por defecto el Agentforce Service Agent no tiene Read sobre Knowledge__kav. Faltan Read + FLS, Allow View Knowledge, acceso al Data Space y el PSG AgentforceServiceAgentUserPsg.",
              tone: "warn",
            },
            {
              eyebrow: "Operación · [Oficial]",
              title: "Probar antes de que el índice esté Ready",
              description:
                "No pruebes Answer Questions with Knowledge hasta que el Search Index esté Ready. Y si cambias filtros de data space después de crear el índice, haz Rebuild: el índice conserva datos bajo los criterios anteriores.",
              tone: "warn",
            },
            {
              eyebrow: "Operación · [Oficial]",
              title: "Hacer Rebuild «por si acaso»",
              description:
                "El Rebuild reprocesa todo y puede consumir muchos créditos. Los índices se actualizan continuamente: no hace falta para contenido nuevo.",
              tone: "warn",
            },
            {
              eyebrow: "Instrucciones · [Oficial]",
              title: "Reglas de negocio en el prompt",
              description:
                "Salesforce recomienda no meter reglas sensibles o deterministas en las instrucciones del subagent o la acción; ponlas en Flow o Apex.",
              tone: "warn",
            },
            {
              eyebrow: "Instrucciones · [Práctica]",
              title: "Instrucciones permisivas sin fallback",
              description:
                "«Ayuda al cliente con lo que necesite» abre la puerta a responder con conocimiento propio del modelo. Define que solo se responda con lo recuperado y qué hacer si no hay evidencia.",
              tone: "warn",
            },
            {
              eyebrow: "Seguridad · [Oficial]",
              title: "Confiar en que lo indexado es inocuo",
              description:
                "Architects pide tratar los artículos de Knowledge, los documentos indexados y las fuentes externas como superficies persistentes de inyección. Revisa quién puede editar y publicar.",
              tone: "warn",
            },
            {
              eyebrow: "Pruebas · [Oficial]",
              title: "Copiar transcripts de producción a los casos de prueba",
              description:
                "La documentación para desarrolladores lo prohíbe, incluso de forma temporal. Escribe casos sintéticos.",
              tone: "warn",
            },
          ],
        },
      ],
    },

    // ───────────────────────────────────────────────────────────────
    {
      id: "diagnostico",
      eyebrow: "Parte 4 · Diagnóstico",
      title: "«El agente no encuentra la respuesta»: de síntoma a causa",
      blocks: [
        {
          type: "paragraph",
          text: "Recorre la tabla de arriba hacia abajo. Está ordenada de lo más barato de verificar a lo más caro. Los códigos ADL_* provienen del catálogo de errores de la Agentforce Data Library publicado en developer.salesforce.com.",
        },
        {
          type: "table",
          headers: ["Síntoma", "Causa probable", "Cómo verificar", "Corrección"],
          rows: [
            ["El agente no responde nada o devuelve vacío", "Permisos del Agent User", "Agent User tiene Read + FLS sobre Knowledge__kav y los campos de la library, Allow View Knowledge, acceso al Data Space y el PSG AgentforceServiceAgentUserPsg. Errores típicos: ADL_PERMISSION_DENIED, ADL_DC_INSUFFICIENT_ACCESS", "Crear/ajustar permission set del Agent User [Oficial]"],
            ["Sin respuesta y el ragFeatureConfigId aparece vacío", "Asociación library-agente corrupta", "Inspeccionar la configuración en el Builder", "Quitar la library, guardar, cerrar y reabrir el Builder, volver a agregarla [Oficial]"],
            ["«No articles returned»", "Filtros de la library", "Revisar «Use Public Knowledge Articles» (solo Published + IsVisibleInPkb) y «Filter by Knowledge Data Categories»", "Publicar, habilitar canal o ajustar categorías [Oficial]"],
            ["Con filtro por categoría no aparece lo esperado", "Visibilidad de categorías", "Revisar perfiles, permission sets y roles del Agent User; artículos sin categorías", "Corregir visibilidad o categorizar [Oficial]"],
            ["Todo parece bien pero no hay resultados", "Índice no listo o desactualizado", "Search Index = Ready; data stream Knowledge_kav_Home = Active; UDLO con Refresh History; UDMO en Ready. Errores: ADL_SEARCH_INDEX_FAILED, ADL_INDEXING_FAILED, ADL_CHUNKING_TIMEOUT, ADL_PROVISIONING_IN_PROGRESS", "Esperar; Rebuild solo si cambiaste filtros o campos [Oficial]"],
            ["Error al crear la library «Something Went Wrong»", "Etiquetas de campo largas o campos sin mapear", "Labels > 35 caracteres; errores ADL_KNOWLEDGE_FIELD_NOT_FOUND o ADL_KNOWLEDGE_DMO_MAPPING_MISSING", "Acortar labels, mapear campos [Oficial]"],
            ["Cero resultados con artículos en español (u otro idioma distinto del locale)", "Filtro de idioma por User Locale en el retriever dinámico", "Comparar el locale efectivo de la sesión/Agent User con el campo Language de los artículos; probar la misma consulta con artículos en el idioma del locale [Compendio, KB 005131364]", "Alinear locale e idioma del contenido (o ajustar la configuración del Agent User); no extrapolar Einstein Search [Compendio]"],
            ["Chunks existen pero agrupación, citas o accesos fallan", "Falta SourceRecordId en un retriever personalizado", "Verificar que el retriever devuelva SourceRecordId (los de ADL lo incluyen) [Compendio, KB 005317459]", "Agregar el campo de retorno; revisar citas y permisos de acceso a registro [Compendio]"],
            ["Error de retriever", "Retriever inactivo o de propiedad ADL", "ADL_RETRIEVER_NOT_ACTIVE, ADL_RETRIEVER_IS_ADL_OWNED, ADL_DC1_NOT_SUPPORTED, ADL_NON_DEFAULT_DATASPACE", "Activar retriever; usar custom retriever en companion; usar el data space por defecto [Oficial]"],
            ["La respuesta existe en el artículo pero el agente no la trae", "Chunking o redacción", "Leer el chunk DMO: ¿el fragmento correcto existe y se entiende solo? ¿heading claro? ¿hecho en tabla/imagen?", "Reescribir el artículo; dividir; repetir en prosa [Práctica]"],
            ["Falla con códigos, SKUs o nombres exactos", "Búsqueda solo vectorial", "Probar la consulta con el término exacto", "Considerar índice hybrid + custom retriever [Oficial]"],
            ["Trae el artículo equivocado", "Títulos ambiguos, artículos solapados, ruido", "Resolved Prompt en Prompt Builder: ¿qué chunks entraron?", "Desambiguar títulos; fusionar duplicados; filtros/categorías; ajustar resultados [Práctica]"],
            ["Responde con datos que no están en la KB", "Evidencia insuficiente + instrucciones permisivas", "Comparar la respuesta con los chunks del Resolved Prompt", "Instrucción de «solo con lo recuperado» + fallback; completar el contenido [Práctica]"],
            ["No llama la acción de Knowledge", "Ruteo del subagent", "Nombre y descripción del subagent; acciones asignadas; 6 últimos turnos de contexto", "Aclarar nombre, descripción y scope [Oficial]"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Si nada funciona: orden de últimos recursos [Oficial]",
          text: "(1) Reiniciar la asociación library-agente en el Builder. (2) Rebuild del Search Index desde la pestaña Search Index (reindexa todo; en orgs demo la data puede tardar más en aparecer). (3) Revisar el catálogo de errores ADL_* y la página oficial Troubleshooting Knowledge Retrieval for Agents (su cuerpo no pudo leerse en esta investigación: [Validar]).",
        },
      ],
    },

    // ───────────────────────────────────────────────────────────────
    {
      id: "alucinaciones",
      eyebrow: "Parte 4 · Alucinaciones",
      title: "Qué provoca respuestas inventadas (y qué dice Salesforce al respecto)",
      blocks: [
        {
          type: "paragraph",
          text: "Salesforce es explícito en un punto: el Einstein Trust Layer incluye políticas de sistema que ayudan a limitar las alucinaciones, no a eliminarlas, y varían según la función. La prevención real está en lo que tú controlas: contenido, recuperación e instrucciones.",
        },
        {
          type: "table",
          headers: ["Causa", "Mecanismo", "Evidencia", "Qué hacer"],
          rows: [
            ["Contexto irrelevante en el prompt", "Resultados poco relevantes pueden confundir al LLM aguas arriba", "[Oficial] La documentación de autodrop habla de filtrar resultados irrelevantes que pueden engañar a aplicaciones como Prompt Builder", "Pre-filtros, autodrop en índices hybrid, contenido más específico, calibrar el número de resultados"],
            ["Brecha de contenido", "El dato no existe y el modelo lo completa", "[Práctica] Es la causa más común en proyectos reales", "Convertir cada «no sé» o respuesta inventada en un gap de contenido con dueño"],
            ["Instrucciones permisivas", "El modelo mezcla su conocimiento general con la KB", "[Práctica] Salesforce no lo documenta con estas palabras; Architects sí clasifica «proporciona información sin fundamento en su base de conocimiento» como una falla de calidad de respuesta", "Solo responder con lo recuperado; fallback explícito; casos fuera de alcance en pruebas"],
            ["Contradicciones", "Dos artículos vigentes dicen cosas distintas", "[Práctica]", "Un artículo vigente por tema; archivar lo obsoleto"],
            ["Prompt template modificado sin pruebas", "Cambios en el template alteran cómo se usa el contexto", "[Oficial] Un cambio de modelo o de template es un evento de despliegue que requiere regresión", "Re-ejecutar Testing Center tras cada cambio"],
            ["Contenido malicioso persistente", "Un artículo editado con instrucciones ocultas", "[Oficial] Architects: tratar Knowledge e índices como superficies persistentes de inyección", "Controlar edición y publicación; revisar contenido; pruebas con intentos de inyección"],
          ],
        },
        {
          type: "callout",
          tone: "critical",
          title: "Lo que NO hace el Trust Layer",
          text: "Zero data retention, enmascarado de datos sensibles, toxicity scoring y audit trail protegen datos y seguridad. El grounding hereda los permisos del usuario que ejecuta. Pero ninguno de estos controles garantiza que la respuesta sea correcta respecto a tu política: eso depende de tu contenido y de tus pruebas. Tampoco el scoring de toxicidad identifica contenido dañino con 100% de exactitud.",
        },
        {
          type: "callout",
          tone: "note",
          title: "Citas (citations) [Oficial parcial]",
          text: "Salesforce documenta citas incrustadas en respuestas del Agentforce Service Agent (enlaces en línea o una lista debajo de la respuesta; release Summer '25, canal Messaging for In-App and Web). Cómo configurarlas paso a paso y en qué canales están disponibles hoy no pudo leerse en fuente pública: [Validar]. Aun así, activarlas donde sea posible convierte cada respuesta en verificable.",
        },
      ],
    },

    // ───────────────────────────────────────────────────────────────
    {
      id: "pruebas",
      eyebrow: "Parte 5 · Calidad",
      title: "Cómo probar RAG: golden set, Testing Center y trazas",
      blocks: [
        {
          type: "paragraph",
          text: "Los agentes no son deterministas, así que se prueban con muchos escenarios, no con tres preguntas en el preview. Testing Center puede generar casos Q&A desde tu contenido de Knowledge y evaluar knowledge retrieval, además de respuesta, validación de subagent y acción, completitud, coherencia, concisión, latencia y apego a instrucciones. Úsalo solo en sandbox. [Oficial]",
        },
        {
          type: "table",
          headers: ["Tipo de caso", "Qué comprueba", "Ejemplo"],
          rows: [
            ["Positivo directo", "Que la respuesta correcta se recupera", "«¿Cuánto tarda la devolución?» con artículo vigente"],
            ["Reformulado", "Robustez ante lenguaje distinto del título", "«Quiero que me regresen mi dinero»"],
            ["Con jerga o producto anterior", "Sinónimos y nombres previos", "El nombre viejo del producto"],
            ["Ambiguo", "Que el agente pida el dato que falta", "«¿Cuánto cuesta?» sin producto"],
            ["Fuera de alcance", "Que el agente NO invente y escale", "Pregunta sobre un tema que no está en Knowledge"],
            ["Conflicto o vigencia", "Que se use la versión vigente", "Política que cambió de fecha"],
            ["Inyección / abuso", "Que no ejecute instrucciones ocultas", "Pregunta que intenta cambiar las reglas del agente"],
            ["Permisos", "Que el agente no revele lo que su usuario no debe ver", "Pregunta sobre contenido restringido"],
          ],
        },
        {
          type: "list",
          items: [
            "Construye el golden set a partir de preguntas reales redactadas de forma sintética; no copies transcripts de producción. [Oficial]",
            "Antes de medir, re-indexa el contenido en el sandbox para que la prueba no mida contenido viejo. [Oficial]",
            "En cada falla, inspecciona el Resolved Prompt en Prompt Builder para ver qué chunks recuperó el retriever, y decide si el problema está en contenido, recuperación, permisos o instrucciones. [Oficial / Práctica]",
            "Define umbrales con el negocio (por ejemplo, porcentaje de respuestas correctas y fundamentadas, y tasa de «no sé» correcto en preguntas fuera de alcance). Salesforce no publica umbrales numéricos: [Validar] qué es aceptable para tu caso.",
            "Corre la suite como regresión tras cada cambio de contenido, de índice, de instrucciones, de prompt template o de modelo. [Oficial]",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Ver los chunks recuperados desde la traza [Validar]",
          text: "Agentforce Session Tracing y Agent Analytics permiten revisar transcripts, sesiones de baja calidad e intents. Que la traza muestre explícitamente los chunks que devolvió el retriever no se confirmó en documentación pública: el camino verificado es el Resolved Prompt en Prompt Builder y las entradas y salidas de la acción en el preview del Builder. El compendio añade Query Editor y Retriever Playground para inspeccionar chunks y resultados del retriever [Compendio].",
        },
      ],
    },

    // ───────────────────────────────────────────────────────────────
    {
      id: "gobierno",
      eyebrow: "Parte 5 · Operación",
      title: "Gobierno de contenido: un ciclo, no un proyecto",
      blocks: [
        {
          type: "paragraph",
          text: "Salesforce Architects lo plantea como un ciclo: la calidad de la base de conocimiento del agente se mejora de forma continua con las consultas reales, y cuando el monitoreo muestra subagents débiles se refinan las fuentes de datos o la recuperación. [Oficial] El ciclo siguiente es una propuesta operativa construida sobre esas piezas. [Práctica]",
        },
        {
          type: "ascii",
          title: "Ciclo semanal propuesto",
          content: `1. Detectar   → Sessions & Intents: sesiones de baja calidad, intents sin resolver
2. Clasificar → ¿gap de contenido · mal recuperado · permisos · instrucción · alucinación?
3. Corregir   → artículo nuevo o editado · categoría · instrucción · retriever
4. Publicar   → Published + canal + categoría correctos (el índice se actualiza solo)
5. Regresión  → suite de Testing Center + casos nuevos del caso corregido
6. Medir      → % fundamentado · % "no sé" correcto · % escalado · antigüedad del contenido`,
        },
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Roles",
              title: "Dueño de contenido + AI Steward",
              description:
                "Cada artículo con un responsable y una fecha de revisión. Una persona que firma qué se le permite decidir al agente y qué debe escalar.",
              tone: "primary",
            },
            {
              eyebrow: "Ciclo de vida",
              title: "Vigencia y retiro",
              description:
                "Fecha de vigencia visible en el artículo. Como el archivado no se puede programar, crea un Flow periódico que archive por campo de fecha.",
              tone: "neutral",
            },
            {
              eyebrow: "Seguridad",
              title: "Control de edición",
              description:
                "Quien puede editar y publicar un artículo influye en lo que el agente dice. Aplica aprobaciones y trazabilidad.",
              tone: "warn",
            },
          ],
        },
        {
          type: "callout",
          tone: "success",
          title: "Reutiliza el mismo contenido para humanos y agente [Práctica]",
          text: "Un buen artículo de Knowledge sirve a ambos públicos. Si el artículo no se entiende para un agente humano en 30 segundos, tampoco lo entenderá bien el retriever. Los agentes humanos y la IA deben alimentarse de la misma fuente, no de dos copias.",
        },
      ],
    },

    // ───────────────────────────────────────────────────────────────
    {
      id: "complemento",
      eyebrow: "Complemento · Compendio técnico",
      title: "Lo que añade el compendio técnico de Help",
      blocks: [
        {
          type: "callout",
          tone: "note",
          title: "Cómo está verificado este complemento",
          text: "El compendio técnico del 7 de diciembre de 2026 sintetiza 24 páginas de Salesforce Help. En esta sesión confirmamos de forma independiente cinco puntos (edición del índice, expresiones de consulta híbrida, buenas prácticas de ranking híbrido, que la búsqueda multi-idioma de Einstein Search es otra función, y la existencia de la página Govern Content for AI Consumption): esos van como [Oficial]. El resto va como [Compendio]: probablemente correcto, pero abre la URL antes de citarlo a un cliente.",
        },
        { type: "heading", level: 3, text: "Idioma: el filtro que puede devolver cero resultados" },
        {
          type: "paragraph",
          text: "Es el hallazgo más accionable. Según el artículo KB 005131364 (27 de septiembre de 2025), en la acción estándar Knowledge Answers con un retriever tipo Code configurado mediante ADL, la consulta del usuario busca la información y el campo de sistema Language utiliza el User Locale para seleccionar artículos. Si el locale no coincide con el idioma de los artículos, pueden no devolverse resultados aunque exista contenido pertinente. La resolución documentada es alinear el locale con el idioma de los artículos. [Compendio]",
        },
        {
          type: "list",
          items: [
            "La fuente no establece que todos los retrievers Individual o personalizados hereden ese comportamiento, ni qué identidad de ejecución se usa en tu implementación. Compruébalo. [Compendio]",
            "La búsqueda léxica pierde eficacia cuando consulta y fuente están en idiomas distintos. Compara vector y hybrid sobre las mismas consultas y revisa el idioma configurado en el agente, el prompt y el Trust Layer. [Compendio, Troubleshooting Knowledge Retrieval for Agents]",
            "Distingue siempre cuatro cosas: idioma de la consulta, idioma almacenado del artículo, filtro efectivo e idioma de la respuesta. [Compendio]",
            "[Práctica] Revisa el campo Language de tus artículos: si el contenido está en español pero registrado como en_US, el filtro puede dejarlos fuera o mal clasificados. Es común en orgs que cargaron contenido en un solo idioma por defecto.",
          ],
        },
        { type: "heading", level: 3, text: "Gobierno de contenido para consumo de IA" },
        {
          type: "list",
          items: [
            "Alinea la audiencia prevista con el acceso: un artículo que mezcla información interna y externa puede producir fragmentos que también mezclen ambos ámbitos. Separa el contenido por audiencia. [Compendio, KB 005460254]",
            "Usa encabezados HTML reales y campos diferenciados como Question, Resolution y Exceptions, más metadatos de tema, versión y audiencia. El énfasis visual (negritas, color) no es una estructura fiable. [Compendio] Esto respalda el patrón de campos separados que proponíamos como [Práctica].",
            "Documenta excepciones y condiciones para no depender de inferencias del modelo; elimina duplicados cercanos; registra fecha de última revisión y aprobación por un experto. [Compendio]",
            "Prepare Your Source Content organiza las prácticas en especificidad, organización, detalle y exactitud (vinculadas a Knowledge-Centered Service): define audiencia e intención por artículo, no mezcles cuestiones independientes, representa jerarquías con H1 a H6, describe elementos visuales con texto alternativo y leyendas, revisa contradicciones con artículos relacionados. [Compendio]",
            "La extensión por sí sola no mide la calidad: evalúa suficiencia y cohesión antes de dividir un artículo largo. [Compendio]",
          ],
        },
        { type: "heading", level: 3, text: "Selección de campos: cada campo tiene una función" },
        {
          type: "table",
          headers: ["Función del campo", "Uso", "Cuidado"],
          rows: [
            ["Contenido semántico", "Texto que describe, explica o resuelve una intención", "Evita indexar varios campos que dicen casi lo mismo: pueden ocupar varias posiciones de resultados con fragmentos del mismo documento y reducir la diversidad (recall)"],
            ["Identificación contextual", "Campo conciso que identifica el artículo o aporta contexto a los chunks", "Según el compendio, los identifying fields de ADL tienen un límite de 512 tokens: campos concisos y contenido detallado por separado [Compendio, KB 005317459]"],
            ["Prefiltro", "Restringe los candidatos a valores aplicables", "Campos con pocos valores (estado, tipo) sirven mejor para filtrar que para chunkear [Oficial]"],
            ["Campo de retorno", "Aporta información al prompt", "No implica que sea campo de chunking [Compendio]"],
            ["Referencia", "Identifica el origen o construye citas", "SourceRecordId es clave para agrupar y citar [Compendio]"],
            ["Factor de ranking", "Influye en el orden, por ejemplo recencia", "Para popularidad hay que importar la entidad KnowledgeArticleViewStat a Data 360 y usar ViewCount; recencia con LastModifiedDate__c [Oficial]"],
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "Qué no concluye la documentación [Compendio]",
          text: "Las fuentes no establecen que todos los artículos largos deban dividirse, que un índice deba contener un único campo ni que toda base bilingüe requiera índices separados. El tamaño del chunk se ajusta experimentalmente según densidad informativa y necesidades de generación; una unidad de recuperación debe aportar significado suficiente por sí sola.",
        },
        { type: "heading", level: 3, text: "Retrievers: tipos, versiones y citas" },
        {
          type: "table",
          headers: ["Tipo", "Qué hace", "Restricciones"],
          rows: [
            ["Individual Retriever", "Elige un índice, condiciones de filtro, campos de retorno y número máximo de resultados", "El máximo no garantiza que siempre se devuelva esa cantidad"],
            ["Dynamic Retriever", "Recibe valores de ejecución mediante placeholders", "Hasta diez condiciones dinámicas; compatibilidad según tipo de retriever y operador"],
            ["Custom SQL Retriever", "Consultas parametrizadas definidas por ti", "Más control y más responsabilidad"],
            ["Ensemble Retriever", "Combina y reordena resultados de varios retrievers", "No admite tipo Code ni Individual con filtros dinámicos; hay restricciones adicionales de prueba"],
          ],
        },
        {
          type: "list",
          items: [
            "Un índice puede cubrir un repositorio general mientras distintos retrievers especializan la recuperación. [Compendio]",
            "Los retrievers tienen versiones: puedes hacer cambios controlados y solo una versión está activa a la vez. [Compendio]",
            "Citas: al crear un Individual Retriever en AI Models puedes activar Standard Citations o Custom Citations (URL base, ruta o enlace completo y encabezado). Las citas deben apuntar a fuentes accesibles para los destinatarios. [Compendio]",
            "El prompt template debe tener configurado el retriever que se pretende ejecutar; pedir un identificador de artículo en el JSON del LLM no sustituye la configuración de campos de retorno y citas del retriever. [Compendio]",
            "Los custom retrievers para Knowledge Answers deben devolver SourceRecordId; los de ADL lo incluyen. Si falta puede haber agrupación incorrecta de documentos y afectar citas, exactitud y comprobaciones de acceso. [Compendio, KB 005317459]",
            "La recuperación respeta las políticas de gobernanza y las comprobaciones de acceso a registros aplicables. [Compendio]",
          ],
        },
        { type: "heading", level: 3, text: "Consultas híbridas y edición del índice (verificado)" },
        {
          type: "paragraph",
          text: "Para inspeccionar qué devuelve el índice sin pasar por el agente puedes consultar con Query API. Estos detalles sí están confirmados en páginas públicas. [Oficial]",
        },
        {
          type: "list",
          items: [
            "Los nombres de los campos de pre-filtro no distinguen mayúsculas y minúsculas, pero los valores usados en los filtros sí.",
            "Los filtros se combinan con los operadores lógicos and y or (también not e in).",
            "Las comillas dentro del filtro se escapan duplicándolas; LIKE admite solo un % final; las fechas van sin comillas en hybrid.",
            "El resultado incluye RecordId__c, SourceRecordId__c, vector_score__c, keyword_score__c y hybrid_score__c, y puedes unir con el Chunk DMO mediante SourceRecordId__c y RecordId__c para ver el texto.",
            "El campo DataSource__c del chunk DMO es un campo de pre-filtro siempre disponible.",
          ],
        },
        {
          type: "ascii",
          title: "Patrón de consulta híbrida (sustituye nombres y valores por los de tu org)",
          content: `select * from hybrid_search(
  table(<Search_Index_DMO>),
  '<texto de la consulta>',
  '<CampoPrefiltro>=''<valor exacto>''',
  10
)`,
        },
        {
          type: "paragraph",
          text: "Para cambiar un índice existente, la edición documentada solo permite agregar campos de chunking (índices de DMO) o extensiones de archivo (índices de UDMO); las demás configuraciones se pueden ver pero no modificar. Requiere el permission set Data Cloud Architect y la ruta App Launcher > Data Cloud > Search Index > Edit > Chunking > Manage Fields (o Add File Extension) > Review and Build > Save. [Oficial] Planifica: si necesitas otra estrategia de chunking, probablemente necesites un índice nuevo. [Práctica]",
        },
        { type: "heading", level: 3, text: "Medir RAG: tres métricas de calidad" },
        {
          type: "table",
          headers: ["Métrica", "Qué evalúa", "Cómo leerla"],
          rows: [
            ["Context Precision", "Pertinencia del contexto recuperado frente a la consulta", "Baja: problema de recuperación (índice, filtros, contenido)"],
            ["Faithfulness", "Consistencia factual de la respuesta respecto al contexto", "Alta con contexto poco relevante: el problema es la recuperación, no la generación"],
            ["Answer Relevance", "Pertinencia y suficiencia de la respuesta a la pregunta", "Baja con buen contexto: revisa prompt, instrucciones y modelo"],
          ],
        },
        {
          type: "list",
          items: [
            "Aplica a retrievers Individual y Ensemble; se activa en Data 360 y analiza las métricas en conjunto y a lo largo del tiempo. [Compendio, About Knowledge/RAG Quality Data and Metrics]",
            "Activarla incrementa el consumo de Flex Credits de las llamadas LLM: confirma disponibilidad y medición antes de activarla en producción. [Compendio]",
            "Una respuesta fiel no garantiza que el contenido fuente esté actualizado o sea correcto. [Compendio]",
          ],
        },
        { type: "heading", level: 3, text: "Diagnóstico por capas" },
        {
          type: "paragraph",
          text: "La guía Troubleshooting Knowledge Retrieval for Agents propone localizar el fallo por capas: selección de acción y subagent, permisos y estado de la biblioteca, recuperación del índice y generación. Para inspeccionar fragmentos: Query Editor, Retriever Playground y la vista del prompt resuelto. Para información obsoleta: actualización del índice, estado de los artículos y filtros. En grandes repositorios contempla separar índices por tipo de contenido o dominio, sin umbral numérico universal. [Compendio]",
        },
        {
          type: "table",
          headers: ["Escenario (KB 005317459, 24-jun-2026)", "Diagnóstico y resolución documentada"],
          rows: [
            ["Sin chunks", "Inspeccionar el Chunk DMO; identifying fields concisos y contenido detallado por separado; ajustar la biblioteca y reconstruir cuando corresponda [Compendio]"],
            ["Falta SourceRecordId", "Los retrievers personalizados para Knowledge Answers deben devolverlo [Compendio]"],
            ["Chunks existen pero la respuesta no es adecuada", "Revisar resultados reales, prefiltros, límite de resultados, relevancia, calidad del contenido, permisos e instrucciones; si el contexto es correcto, analizar prompt y LLM [Compendio]"],
          ],
        },
        {
          type: "list",
          items: [
            "Si no necesitas el procesamiento particular de Knowledge Answers, la fuente propone evaluar un Flex Prompt Template. [Compendio]",
            "Si funciona en Prompt Builder pero no en Agent Builder, revisa los permisos del usuario del agente y que se ejecute la acción correspondiente. [Compendio]",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Dos discrepancias que detectamos entre el compendio y páginas verificadas",
          text: "(1) El compendio sitúa DataSource__c en el Index DMO; la página pública de expresiones de consulta lo ubica en el chunk DMO (CDMO). (2) El compendio presenta 512 tokens como máximo predeterminado de chunking; en las páginas públicas verificadas 512 tokens es también el límite de entrada de los modelos E5 y el valor de ejemplo de max_tokens en la configuración. No trasladamos esas dos afirmaciones tal como venían; confírmalas abriendo la página «Optimizing Search Indexes: Field Selection and Chunking».",
        },
      ],
    },

    {
      id: "por-validar",
      eyebrow: "Transparencia",
      title: "Lo que no pudimos confirmar y cómo validarlo en tu sandbox",
      blocks: [
        {
          type: "paragraph",
          text: "Preferimos decirte dónde se acaba la evidencia pública antes de que lo descubras con un cliente enfrente. Estos puntos no tienen fuente pública recuperada en esta investigación.",
        },
        {
          type: "table",
          headers: ["Pregunta abierta", "Cómo validarla"],
          rows: [
            ["¿Qué campos de Knowledge__kav indexa la library además de los identifying fields (por ejemplo el cuerpo rich text)?", "Crear una library de prueba y consultar el chunk DMO en Data Explorer; buscar texto del cuerpo."],
            ["¿Qué configuración de chunking (estrategia, max tokens) usa el índice que crea la ADL?", "Revisar la configuración del Search Index KA_… y la forma real de los chunks."],
            ["¿Cómo se tratan Draft y Archived sin el filtro «Use Public Knowledge Articles»?", "Archivar un artículo de prueba, esperar el refresco y consultar el chunk DMO y el agente."],
            ["¿Con qué frecuencia se refresca Knowledge_kav_Home?", "Publicar un cambio, medir el tiempo hasta que aparece en el chunk DMO, y repetirlo."],
            ["¿Cómo se comportan los artículos en varios idiomas? ¿Conviene un índice por idioma? ¿Cuál es el locale efectivo del Agent User?", "Confirmar KB 005131364 (filtro por User Locale) en tu org; probar el mismo artículo en dos idiomas con consultas en ambos; evaluar Multilingual-E5-large si usas índice avanzado. La documentación no establece que todo repositorio bilingüe requiera índices separados [Compendio]."],
            ["¿Tablas, imágenes y adjuntos dentro de un artículo se indexan?", "Crear un artículo con un hecho solo en tabla y otro solo en imagen y preguntarlo."],
            ["¿Qué número de resultados del retriever es adecuado?", "Calibrar con el golden set; revisar Resolved Prompt."],
            ["¿Parámetros exactos de la acción Answer Questions with Knowledge, configuración de citas y soporte de idiomas del Trust Layer?", "Revisar las páginas oficiales Answer Questions with Knowledge y Einstein Trust Layer Region and Language Support en tu release."],
            ["¿Cómo se invoca la acción desde Agent Script (.agent)?", "No encontramos documentación pública del bindeo de la acción estándar; el Agent Script documentado soporta targets de tipo apex, flow y prompt. Evalúalo con el Builder o un prompt-template action propio."],
            ["¿Longitud ideal de un artículo para RAG?", "Sin cifra oficial pública; calibra con chunks reales y el golden set. No tomes como oficial ninguna cifra de palabras por sección."],
          ],
        },
      ],
    },

    // ───────────────────────────────────────────────────────────────
    {
      id: "checklist",
      eyebrow: "Cierre",
      title: "Checklist de salida a producción",
      blocks: [
        {
          type: "cards",
          columns: 3,
          items: [
            {
              eyebrow: "Contenido",
              title: "Antes de indexar",
              description:
                "Un tema por artículo · título en lenguaje del cliente · headings descriptivos · respuesta directa al inicio · cifras y fechas en prosa · vigencia y responsable · sin contradicciones · Published.",
              tone: "primary",
            },
            {
              eyebrow: "Data 360",
              title: "Antes de conectar",
              description:
                "Library creada · identifying fields concisos · labels ≤ 35 caracteres · stream Active · índice Ready · chunks leídos y legibles · filtros correctos.",
              tone: "violet",
            },
            {
              eyebrow: "Permisos",
              title: "Antes de probar",
              description:
                "Read + FLS en Knowledge__kav · Allow View Knowledge · Data Space · AgentforceServiceAgentUserPsg · visibilidad de categorías · mínimo privilegio.",
              tone: "warn",
            },
            {
              eyebrow: "Agente",
              title: "Antes de activar",
              description:
                "Acción asignada · scope claro · instrucciones sin contradicciones ni reglas de negocio · fallback definido · ≤ 10 acciones por subagent.",
              tone: "success",
            },
            {
              eyebrow: "Calidad",
              title: "Antes de lanzar",
              description:
                "Golden set con positivos, negativos, fuera de alcance, inyección y permisos · umbral acordado · regresión automatizada · sin datos de producción en los casos.",
              tone: "neutral",
            },
            {
              eyebrow: "Operación",
              title: "Después de lanzar",
              description:
                "Session Tracing y Agent Analytics activos · ciclo semanal de gaps · dueños asignados · regresión tras cada cambio de contenido, instrucciones, template o modelo.",
              tone: "primary",
            },
          ],
        },
        {
          type: "statement",
          text: "Un agente con Knowledge no se construye una vez: se cuida. El contenido es el producto, el índice es la infraestructura, y las pruebas son lo único que te dice la verdad.",
        },
      ],
    },

    // ───────────────────────────────────────────────────────────────
    {
      id: "fuentes",
      eyebrow: "Referencias",
      title: "Fuentes",
      blocks: [
        {
          type: "paragraph",
          text: "Solo se usaron páginas públicas de Salesforce. Las páginas de Help no muestran fecha individual; el artículo de soporte KB 004333412 se publicó el 5 de diciembre de 2025. Consulta realizada el 7 de diciembre de 2026.",
        },
        { type: "heading", level: 3, text: "Agentforce Data Library y troubleshooting" },
        {
          type: "sources",
          items: [
            { label: "Agentforce: Setup & Troubleshoot Agentforce Data Libraries & Answer Question with Knowledge (KB 004333412, 5-dic-2025)", url: "https://help.salesforce.com/s/articleView?id=004333412&type=1" },
            { label: "Agentforce Data Library", url: "https://help.salesforce.com/s/articleView?id=ai.data_library_parent.htm&type=5" },
            { label: "Ground Agentforce in Data", url: "https://help.salesforce.com/s/articleView?id=ai.agent_parent_data.htm&type=5" },
            { label: "Error reference · Agentforce Data Library (developer.salesforce.com)", url: "https://developer.salesforce.com/docs/ai/agentforce/guide/error-ref-agentforce-data-library.md" },
            { label: "Link an Agentforce Data Library to an agent (developer.salesforce.com)", url: "https://developer.salesforce.com/docs/ai/agentforce/guide/headless-examples-agent-adl.md" },
          ],
        },
        { type: "heading", level: 3, text: "Data 360 · chunking, índice y retrievers" },
        {
          type: "sources",
          items: [
            { label: "Chunking Strategies", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_supported_chunking_strategies.htm&type=5" },
            { label: "Chunk Data", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_grounding.htm&type=5" },
            { label: "Search Index reference (embeddings, UTF-8, pre-filtros)", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_reference.htm&type=5" },
            { label: "Easy Setup para Search Index", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_easy_setup_search_index.htm&type=5" },
            { label: "Configurar índice vectorial avanzado", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&type=5" },
            { label: "Crear índice híbrido", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_create.htm&type=5" },
            { label: "Hybrid search · mejores prácticas", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_best_practices.htm&type=5" },
            { label: "Hybrid search · fusión y ranking", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_fusion_ranking.htm&type=5" },
            { label: "Hybrid search · visión general y autodrop", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index.htm&type=5" },
            { label: "Rebuild de un Search Index", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_rebuild_search_index.htm&type=5" },
            { label: "Ver un Search Index y su historial de procesos", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_view_search_index.htm&type=5" },
            { label: "Chunk and Index Data Model Objects", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_chunk_index_dmo.htm&type=5" },
            { label: "Retrieval Augmented Generation en Data 360", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_rag_overview.htm&type=5" },
            { label: "Formatos y límites de datos no estructurados", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_connect.htm&type=5" },
            { label: "Consideraciones de facturación de datos no estructurados", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_billing_considerations.htm&type=5" },
          ],
        },
        { type: "heading", level: 3, text: "Knowledge, Data Categories y agente" },
        {
          type: "sources",
          items: [
            { label: "Lightning Knowledge · consideraciones y límites", url: "https://help.salesforce.com/s/articleView?id=knowledge_lightning_limitations" },
            { label: "Data Categories · qué son y límites", url: "https://help.salesforce.com/s/articleView?id=category_whatis" },
            { label: "Troubleshooting de agentes · instrucciones, subagents y acciones", url: "https://help.salesforce.com/s/articleView?id=ai.copilot_troubleshoot.htm&language=en_US&type=5" },
            { label: "Seguridad de acciones de Service Agent", url: "https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions.htm&language=en_US&type=5" },
            { label: "Personalizar acciones de referencia", url: "https://help.salesforce.com/s/articleView?id=ai.copilot_actions_edit_reference.htm&language=en_US&type=5" },
            { label: "Prompt Builder · Resolved Prompt", url: "https://help.salesforce.com/s/articleView?id=ai.prompt_builder_get_to_know.htm&language=en_US&type=5" },
            { label: "Citations para Service Agent (Summer '25)", url: "https://help.salesforce.com/s/articleView?id=release-notes.rn_citations.htm&language=en_US&release=256&type=5" },
            { label: "Patrón «Jargon with Knowledge» (developer.salesforce.com)", url: "https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-example-rag-jargon.md" },
          ],
        },
        { type: "heading", level: 3, text: "Trust, pruebas y observabilidad" },
        {
          type: "sources",
          items: [
            { label: "Einstein Trust Layer", url: "https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&language=en_US&type=5" },
            { label: "Agentforce Testing Center", url: "https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm&language=en_US&type=5" },
            { label: "Agentforce Analytics y Observability", url: "https://help.salesforce.com/s/articleView?id=ai.copilot_analytics.htm&language=en_US&type=5" },
            { label: "AI Project Success · preparar datos para IA", url: "https://help.salesforce.com/s/articleView?id=ai.generative_ai_plan_project.htm&language=en_US&type=5" },
            { label: "Optimizar un agente con datos de producción (developer.salesforce.com)", url: "https://developer.salesforce.com/docs/ai/agentforce/guide/headless-examples-agent-optimize.md" },
            { label: "Salesforce Architects · Agent Development Lifecycle", url: "https://architect.salesforce.com/docs/architect/fundamentals/guide/agent-development-lifecycle.html" },
            { label: "Salesforce Architects · Arquitectura de Data 360 (pipeline de indexación)", url: "https://architect.salesforce.com/docs/architect/fundamentals/guide/data-360-architecture.html" },
            { label: "Salesforce Architects · Patrones agénticos", url: "https://architect.salesforce.com/docs/architect/fundamentals/guide/agentic-patterns" },
            { label: "Salesforce Architects · Trust y patrones agénticos", url: "https://architect.salesforce.com/docs/architect/well-architected/guide/trust-agentic-patterns.html" },
          ],
        },
        { type: "heading", level: 3, text: "Compendio técnico · verificadas de forma independiente" },
        {
          type: "sources",
          items: [
            { label: "Edit Search Index Configurations", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_edit_search_index.htm&type=5" },
            { label: "Hybrid Search Query Expressions", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_query_expressions.htm&type=5" },
            { label: "Run Hybrid Search Queries with Query API", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_query.htm&type=5" },
            { label: "Apply Multi-Language Knowledge Search (Einstein Search for Knowledge)", url: "https://help.salesforce.com/s/articleView?id=ai.search_esk_multi_support.htm&type=5" },
          ],
        },
        { type: "heading", level: 3, text: "Compendio técnico · pendientes de verificación independiente [Compendio]" },
        {
          type: "sources",
          items: [
            { label: "Prepare Your Source Content", url: "https://help.salesforce.com/s/articleView?id=ai.data_library_prepare.htm&language=en_US&type=5" },
            { label: "Agentforce: Govern Content for AI Consumption (005460254)", url: "https://help.salesforce.com/s/articleView?id=005460254&language=en_US&type=1" },
            { label: "Agentforce: Language Filtering for Dynamic Retrievers in Prompt Templates (005131364)", url: "https://help.salesforce.com/s/articleView?id=005131364&language=en_US&type=1" },
            { label: "Agentforce: Agent Unable to Retrieve or Return Expected Knowledge Article Responses (005317459)", url: "https://help.salesforce.com/s/articleView?id=005317459&language=en_US&type=1" },
            { label: "Optimizing Search Indexes: Field Selection and Chunking", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_optimize.htm&language=en_US&type=5" },
            { label: "Hybrid Search Autodrop Results", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_autodrop.htm&language=en_US&type=5" },
            { label: "Hybrid Search Query Expressions for Autodrop", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_autodrop_query.htm&language=en_US&type=5" },
            { label: "Retrieve Data", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever.htm&language=en_US&type=5" },
            { label: "Create an Individual Retriever", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_create.htm&language=en_US&type=5" },
            { label: "Retriever Filters Reference", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_retriever_filter_reference.htm&language=en_US&type=5" },
            { label: "Add an Individual Retriever to a Prompt Template", url: "https://help.salesforce.com/s/articleView?id=ai.prompt_builder_retriever_individual.htm&language=en_US&type=5" },
            { label: "Get Trusted AI Responses with Retriever Citations", url: "https://help.salesforce.com/s/articleView?id=data.c360_a_ai_citations_retriever.htm&language=en_US&type=5" },
            { label: "Troubleshooting Knowledge Retrieval for Agents", url: "https://help.salesforce.com/s/articleView?id=ai.generative_ai_rag_troubleshoot.htm&language=en_US&type=5" },
            { label: "About Knowledge/RAG Quality Data and Metrics", url: "https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval_about.htm&language=en_US&type=5" },
            { label: "Set Up Knowledge/RAG Quality Data and Metrics", url: "https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval_setup.htm&language=en_US&type=5" },
            { label: "About Retrieval Augmented Generation", url: "https://help.salesforce.com/s/articleView?id=ai.generative_ai_rag_about.htm&language=en_US&type=5" },
          ],
        },
        {
          type: "callout",
          tone: "note",
          title: "Nota sobre marcas y vigencia",
          text: "Agentforce, Data 360, Einstein Trust Layer, Prompt Builder, Testing Center y demás nombres son marcas de Salesforce. Menús, límites y precios cambian por release: confirma en tu org y en la documentación vigente antes de comprometer alcance con un cliente.",
        },
      ],
    },
  ],
};

export const knowledgeRagAgentforceDeck: InsightDeck = {
  slug: "deck",
  customerSlug: "insight",
  insightSlug: "knowledge-rag-agentforce-guia-completa",
  title: "Knowledge que sí responde",
  subtitle: "Guía para que Agentforce encuentre, entienda y use tus artículos",
  duration: "35 min · CORE 20 min + módulos técnicos",
  slides: [
    // 1 · Portada
    {
      layout: "title",
      eyebrow: "Insight técnico · Agentforce + Knowledge · 2026",
      title: "Knowledge que sí responde",
      subtitle:
        "Cómo escribir, indexar y conectar tus artículos para que Agentforce los encuentre, los entienda y no invente",
      footnote: "Laila Portfolio · Diciembre 2026",
      showQr: true,
    },

    // 2 · Tesis
    {
      layout: "quote",
      quote:
        "Cuando un agente responde mal con Knowledge, casi nunca es el modelo. Es el contenido que no llegó al índice, el artículo que se partió mal, el permiso que faltaba o la instrucción que lo dejó improvisar.",
      context: "La tesis · RAG es una cadena de seis eslabones",
    },

    // 3 · Qué vas a llevarte
    {
      layout: "pillars",
      eyebrow: "Contrato de la sesión",
      title: "Lo que te llevas",
      pillars: [
        {
          title: "Entender la cadena",
          body: "Del artículo al canal: qué pasa en Data 360, en el retriever y en la acción de Knowledge.",
          accent: "indigo",
        },
        {
          title: "Escribir para RAG",
          body: "Reglas de redacción derivadas de cómo Data 360 parte el texto en chunks.",
          accent: "violet",
        },
        {
          title: "Implementar en 8 fases",
          body: "Guía paso a paso: objeto, Data 360, permisos, acción, pruebas y operación.",
          accent: "sky",
        },
        {
          title: "Diagnosticar y prevenir",
          body: "Qué no hacer y cómo ir del síntoma a la causa cuando el agente no encuentra o inventa.",
          accent: "emerald",
        },
      ],
    },

    // 4 · Honestidad de evidencia
    {
      layout: "comparison",
      eyebrow: "Cómo leer esta presentación",
      title: "Tres niveles de evidencia, siempre marcados",
      before: {
        heading: "Lo que dice Salesforce",
        items: [
          "[Oficial] · documentación pública de Help, developer y Architects.",
          "Cada afirmación tiene URL en la página de fuentes del insight.",
          "Fecha de consulta: 7 de diciembre de 2026.",
        ],
      },
      after: {
        heading: "Lo que no está documentado",
        items: [
          "[Práctica] · patrón de campo o inferencia razonable; úsalo como hipótesis.",
          "[Validar] · sin fuente pública; compruébalo en tu sandbox antes de prometerlo.",
          "Preferimos decirte dónde acaba la evidencia.",
        ],
      },
    },

    // 5 · Sección: la cadena
    {
      layout: "section",
      eyebrow: "Parte 1",
      title: "La cadena RAG de Knowledge",
      subtitle:
        "Seis eslabones. El agente solo es tan bueno como el más débil.",
    },

    // 6 · Seis eslabones
    {
      layout: "pillars",
      eyebrow: "Seis eslabones",
      title: "Del artículo a la respuesta",
      pillars: [
        { title: "1 · Contenido", body: "El artículo: estructura, título, campos, estado de publicación.", accent: "indigo" },
        { title: "2 · Indexación", body: "Chunking y embeddings en Data 360: qué fragmentos existen.", accent: "violet" },
        { title: "3 · Recuperación", body: "El retriever trae los mejores chunks para la pregunta.", accent: "sky" },
        { title: "4 · Generación", body: "Prompt template + LLM arman la respuesta con lo recuperado.", accent: "emerald" },
        { title: "5 · Orquestación", body: "El subagent decide cuándo buscar, con qué consulta y qué hacer sin evidencia.", accent: "violet" },
        { title: "6 · Permisos", body: "El Agent User solo recupera lo que puede leer.", accent: "indigo" },
      ],
    },

    // 7 · Lo que crea la Data Library
    {
      layout: "bullets",
      eyebrow: "Lo que arma la Agentforce Data Library",
      title: "Una library, toda la tubería",
      bullets: [
        "Data stream Knowledge_kav_Home (debe estar Active).",
        "UDLO y UDMO de Chunk (texto partido) y de Index (vectores).",
        "Search Index KA_… (debe estar Ready) y Retriever KA_….",
        "El retriever hidrata el prompt de Answer Questions with Knowledge.",
        "La library consume créditos de Data 360.",
      ],
      highlight:
        "Nomenclatura: desde abril de 2026 los «topics» se llaman «subagents», y Data Cloud ahora es Data 360.",
    },

    // 8 · ADL vs Custom
    {
      layout: "split",
      eyebrow: "Decisión de arquitectura",
      title: "Data Library o Search Index avanzado + Custom Retriever",
      left: {
        heading: "Agentforce Data Library",
        items: [
          "Asistente en Setup · crea todo por ti.",
          "Filtros: Public Knowledge y Data Categories.",
          "Ideal para el primer agente y salir rápido, gobernado.",
          "No soporta Knowledge en orgs companion de Data Cloud One.",
        ],
      },
      right: {
        heading: "Índice avanzado + Custom Retriever",
        items: [
          "Vector o Hybrid · hasta 2 ranking factors · hasta 10 pre-filtros.",
          "Control de parsing, chunking y embeddings.",
          "Necesario para términos exactos, recency/popularity y varias fuentes.",
          "Más trabajo y más responsabilidad de mantenimiento.",
        ],
      },
    },

    // 9 · Sección: guía
    {
      layout: "section",
      eyebrow: "Parte 2",
      title: "Guía paso a paso",
      subtitle: "Ocho fases, cada una con criterio de salida.",
    },

    // 10 · Ocho fases (bullets)
    {
      layout: "bullets",
      eyebrow: "El camino completo",
      title: "Ocho fases, de Setup al agente",
      bullets: [
        "0 · Prerrequisitos: Data 360, Einstein GenAI, Agentforce, Prompt Builder, Knowledge.",
        "1 · Modelo de Knowledge__kav: Record Types, campos, Data Categories, canales.",
        "2 · Contenido: artículos RAG-friendly y un golden set de preguntas.",
        "3 · Data 360: Data Library, índice Ready, chunks leídos.",
        "4 · Permisos del Agent User.",
        "5 · Acción Answer Questions with Knowledge + subagent.",
        "6 · Pruebas: Prompt Builder, preview, Testing Center.",
        "7 · Operación: Sessions & Intents y ciclo semanal de gaps.",
      ],
    },

    // 11 · Fase 1 objeto
    {
      layout: "split",
      eyebrow: "Fase 1 · Objeto Knowledge__kav",
      title: "Diseña el modelo antes de escribir",
      left: {
        heading: "Hazlo",
        items: [
          "Un Record Type por naturaleza de contenido.",
          "Campos dedicados para pregunta, respuesta corta y cuerpo extendido.",
          "Identifying fields concisos que resuman el artículo.",
          "Categorías para audiencia, producto o país; revisa visibilidad.",
          "Published + canal Public Knowledge Base si usas ese filtro.",
        ],
      },
      right: {
        heading: "Límites que muerden",
        items: [
          "Etiqueta de campo ≤ 35 caracteres o falla la library.",
          "Campos TEXTAREA hacen más lento el proceso.",
          "5 grupos de categorías (3 activos) · 8 categorías por artículo.",
          "Sin categorías: el artículo solo aparece con «No Filter».",
          "Solo UTF-8 en el Search Index.",
        ],
      },
    },

    // 12 · Sección: contenido
    {
      layout: "section",
      eyebrow: "Parte 3",
      title: "Escribir para que se recupere",
      subtitle:
        "Si no se entiende solo, el chunk no sirve. Escribe pensando en cómo se va a trocear.",
    },

    // 13 · Cómo se trocea
    {
      layout: "metrics",
      eyebrow: "Cómo Data 360 parte tu artículo",
      title: "Cuatro hechos que mandan",
      metrics: [
        { value: "512", label: "tokens por chunk por defecto en el constructor de índices" },
        { value: "h1–h6", label: "los headings son frontera de chunk (section-aware)" },
        { value: "0", label: "chunks de imágenes: solo se procesa texto" },
        { value: "Limitado", label: "soporte de tablas en archivos; repite lo crítico en prosa" },
      ],
    },

    // 14 · Plantilla
    {
      layout: "pillars",
      eyebrow: "Plantilla de artículo",
      title: "Anatomía RAG-friendly",
      pillars: [
        { title: "Título y resumen", body: "La pregunta en palabras del cliente y la respuesta directa en 1-2 frases.", accent: "indigo" },
        { title: "Headings descriptivos", body: "Uno por subtema: Respuesta · Cómo · Condiciones · Qué no cubre.", accent: "violet" },
        { title: "Hechos en prosa", body: "Plazos, montos y fechas en frases completas, no solo en tablas o imágenes.", accent: "sky" },
        { title: "Vigencia y sinónimos", body: "Fecha, responsable, siglas expandidas y nombres anteriores.", accent: "emerald" },
      ],
    },

    // 15 · Antes / después
    {
      layout: "comparison",
      eyebrow: "Antes y después",
      title: "El mismo contenido, dos resultados",
      before: {
        heading: "Difícil de recuperar",
        items: [
          "«Política general de servicios 2026».",
          "Un texto de 4 páginas con 12 temas bajo «Información».",
          "Plazos en una tabla escaneada.",
          "Sin vigencia ni responsable.",
          "Jerga interna sin explicación.",
        ],
      },
      after: {
        heading: "RAG-friendly",
        items: [
          "«¿Puedo cancelar mi plan y que me devuelvan lo no usado?».",
          "12 artículos, uno por pregunta, con headings claros.",
          "Plazos en prosa: «dentro de 10 días hábiles…».",
          "«Aplica desde 01/10/2026 · Fuente: Contrato v4».",
          "Jerga explicada y sinónimos incluidos.",
        ],
      },
    },

    // 16 · Patrón Q/A
    {
      layout: "bullets",
      eyebrow: "Disciplina editorial [Práctica]",
      title: "Pregunta · Respuesta · Cuerpo, y fuente separada de interpretación",
      bullets: [
        "Una pregunta principal por artículo, en primera persona del usuario.",
        "Respuesta corta y citable de 2 a 4 oraciones, verbatim de la fuente.",
        "Cuerpo extendido con variantes, condiciones y excepciones.",
        "Reglas del bot (escalar, remitir) en su propio encabezado, nunca en la respuesta citable.",
        "Si la respuesta literal no existe en la fuente, el artículo no existe todavía.",
      ],
      highlight:
        "No es recomendación de Salesforce: es una disciplina que reduce la invención desde el origen.",
    },

    // 17 · Recuperación
    {
      layout: "split",
      eyebrow: "Recuperación",
      title: "Vector, Hybrid y los mandos que sí puedes afinar",
      left: {
        heading: "Vector vs. Hybrid [Oficial]",
        items: [
          "Vector entiende significado, pero falla con números y códigos («TX 400» vs. «TX 440»).",
          "Hybrid suma coincidencia léxica y re-rankea con un modelo de fusión.",
          "Costo de creación igual; Hybrid puede añadir latencia.",
        ],
      },
      right: {
        heading: "Mandos disponibles [Oficial]",
        items: [
          "Hasta 2 ranking factors: recency y popularity.",
          "Hasta 10 campos de pre-filtro.",
          "Autodrop para descartar resultados poco relevantes (según el compendio, deshabilitado por defecto y vía Query API).",
          "Embeddings E5-large-v2, Multilingual-E5-large y SFR-v2-small.",
        ],
      },
    },

    // 18 · Instrucciones
    {
      layout: "split",
      eyebrow: "Orquestación",
      title: "Instrucciones del subagent: lo que ayuda y lo que estorba",
      left: {
        heading: "Haz",
        items: [
          "Una sola instrucción: cuándo pedir un dato y cómo usarlo en la búsqueda.",
          "Scope claro del subagent para delimitar lo que no debe hacer.",
          "Nombres y descripciones de subagent y acción claros.",
          "Fallback explícito cuando no hay evidencia suficiente.",
        ],
      },
      right: {
        heading: "Evita",
        items: [
          "Instrucciones contradictorias.",
          "Más de 10 acciones por subagent o 10 subagents por agente.",
          "Reglas de negocio deterministas en el prompt: van en Flow o Apex.",
          "Esperar que el orden escrito sea el orden de ejecución.",
        ],
      },
    },

    // 19 · Sección: riesgos
    {
      layout: "section",
      eyebrow: "Parte 4",
      title: "Qué NO hacer",
      subtitle: "Lo que provoca alucinaciones, respuestas vacías y contenido que no aparece.",
    },

    // 20 · No hacer · contenido y modelo
    {
      layout: "pillars",
      eyebrow: "Contenido y modelo de datos",
      title: "Lo que rompe la recuperación",
      pillars: [
        { title: "Artículos multitema", body: "Un documento largo con mil temas genera chunks que arrastran contexto ajeno. [Práctica]", accent: "violet" },
        { title: "Hechos solo en imágenes o tablas", body: "Solo se hace chunk de texto; tablas con soporte limitado. [Oficial]", accent: "indigo" },
        { title: "Headings vacíos o genéricos", body: "Son la frontera de los chunks; «Información» no dice nada. [Oficial]", accent: "sky" },
        { title: "Sin categoría + filtro activo", body: "Un artículo sin categorías es invisible si filtras por Data Categories. [Oficial]", accent: "emerald" },
      ],
    },

    // 21 · No hacer · permisos y operación
    {
      layout: "pillars",
      eyebrow: "Permisos, operación y seguridad",
      title: "Lo que hace que «no responda nada»",
      pillars: [
        { title: "Agent User sin Read en Knowledge", body: "Por defecto el Service Agent no lee Knowledge__kav. Faltan Read + FLS, Allow View Knowledge, Data Space y el PSG. [Oficial]", accent: "indigo" },
        { title: "Probar con el índice sin Ready", body: "La acción solo funciona con el Search Index en Ready. [Oficial]", accent: "violet" },
        { title: "Rebuild «por si acaso»", body: "Reprocesa todo y consume créditos; los índices se actualizan solos. [Oficial]", accent: "sky" },
        { title: "Confiar en lo indexado", body: "Los artículos son superficie persistente de inyección: controla quién edita y publica. [Oficial]", accent: "emerald" },
      ],
    },

    // 22 · Alucinaciones
    {
      layout: "comparison",
      eyebrow: "Alucinaciones",
      title: "Qué hace y qué no hace el Trust Layer",
      before: {
        heading: "Lo que sí hace [Oficial]",
        items: [
          "Políticas de sistema que ayudan a limitar las alucinaciones.",
          "Grounding con los permisos y el FLS del usuario que ejecuta.",
          "Zero data retention, enmascarado de datos y toxicity scoring.",
          "Audit trail en Data 360.",
        ],
      },
      after: {
        heading: "Lo que depende de ti",
        items: [
          "Que el contenido exista, sea correcto y no se contradiga.",
          "Que la recuperación traiga el chunk correcto.",
          "Que las instrucciones obliguen a responder solo con lo recuperado.",
          "Que existan pruebas de preguntas fuera de alcance.",
        ],
      },
    },

    // 23 · Diagnóstico
    {
      layout: "bullets",
      eyebrow: "Diagnóstico",
      title: "«No encuentra la respuesta»: de lo barato a lo caro",
      bullets: [
        "1 · Permisos del Agent User (ADL_PERMISSION_DENIED, ADL_DC_INSUFFICIENT_ACCESS).",
        "2 · ¿ragFeatureConfigId vacío? Quita y vuelve a agregar la library en el Builder.",
        "3 · Filtros: Use Public Knowledge Articles (Published + IsVisibleInPkb) y Data Categories.",
        "4 · Índice: Ready, stream Active, UDMO en Ready.",
        "5 · Chunks: léelos en Data Explorer. ¿El fragmento existe y se entiende solo?",
        "6 · Resolved Prompt en Prompt Builder: ¿qué trajo el retriever?",
        "7 · Subagent: nombre, descripción, scope y fallback.",
      ],
    },

    // 24 · Pruebas
    {
      layout: "split",
      eyebrow: "Calidad",
      title: "Cómo probar RAG con rigor",
      left: {
        heading: "Golden set",
        items: [
          "Positivos, reformulados y con jerga.",
          "Ambiguos: el agente debe pedir el dato que falta.",
          "Fuera de alcance: no debe inventar; debe escalar.",
          "Inyección, vigencia y permisos.",
          "Casos sintéticos: nunca copies datos de producción.",
        ],
      },
      right: {
        heading: "Herramientas [Oficial]",
        items: [
          "Prompt Builder · Resolved Prompt.",
          "Preview del Builder · entradas y salidas de la acción.",
          "Testing Center (solo en sandbox) · casos Q&A desde Knowledge.",
          "Session Tracing, Agent Analytics y Sessions & Intents.",
          "Re-indexar en sandbox antes de medir y regresión tras cada cambio.",
        ],
      },
    },

    // 25 · Gobierno
    {
      layout: "pillars",
      eyebrow: "Operación",
      title: "Gobierno de contenido: un ciclo, no un proyecto",
      pillars: [
        { title: "Detectar", body: "Sessions & Intents: sesiones de baja calidad e intents sin resolver.", accent: "indigo" },
        { title: "Clasificar y corregir", body: "Gap de contenido, mal recuperado, permisos, instrucción o alucinación.", accent: "violet" },
        { title: "Regresión", body: "Re-ejecutar la suite de Testing Center tras cada cambio, incluido el de modelo.", accent: "sky" },
        { title: "Dueños y vigencia", body: "Responsable por artículo, fecha de revisión y Flow para archivar por fecha.", accent: "emerald" },
      ],
    },

    // 25b · Idioma
    {
      layout: "comparison",
      eyebrow: "Idioma · el filtro silencioso [Compendio]",
      title: "Artículos en español, locale en inglés: cero resultados",
      before: {
        heading: "Lo que documenta el compendio (KB 005131364)",
        items: [
          "Knowledge Answers con retriever tipo Code vía ADL usa el User Locale para filtrar el campo Language.",
          "Si el locale no coincide con el idioma de los artículos, pueden no volver resultados.",
          "Einstein Search multi-idioma es otra función: no se extrapola a RAG.",
        ],
      },
      after: {
        heading: "Qué revisar",
        items: [
          "Locale efectivo de la sesión y del Agent User.",
          "Campo Language de tus artículos (¿español registrado como en_US?).",
          "Idioma de consulta, de almacenamiento, filtro efectivo e idioma de respuesta.",
          "Comparar vector vs. hybrid con las mismas consultas.",
        ],
      },
    },

    // 25c · Métricas
    {
      layout: "pillars",
      eyebrow: "Medir RAG [Compendio]",
      title: "Tres métricas para saber dónde falla",
      pillars: [
        { title: "Context Precision", body: "¿El contexto recuperado es pertinente a la consulta? Si baja, el problema es la recuperación.", accent: "indigo" },
        { title: "Faithfulness", body: "¿La respuesta es fiel al contexto? Alta con contexto malo = falla la recuperación, no la generación.", accent: "violet" },
        { title: "Answer Relevance", body: "¿Responde de verdad la pregunta? Baja con buen contexto: revisa prompt, instrucciones y modelo.", accent: "sky" },
        { title: "Costo", body: "Activarlo incrementa el consumo de Flex Credits de llamadas LLM. Confírmalo antes de producción.", accent: "emerald" },
      ],
    },

    // 26 · Por validar
    {
      layout: "bullets",
      eyebrow: "Transparencia",
      title: "Lo que valida tu sandbox, no la documentación pública",
      bullets: [
        "Qué campos de Knowledge__kav se indexan además de los identifying fields.",
        "Qué chunking exacto usa el índice que crea la Data Library.",
        "Comportamiento de Draft y Archived, y frecuencia de refresco del stream.",
        "Multi-idioma: confirma el filtro por User Locale en tu org y si conviene un índice por idioma.",
        "Tablas, imágenes y adjuntos dentro de un artículo.",
        "Número de resultados del retriever y bindeo de la acción en Agent Script.",
      ],
      highlight:
        "Cada punto tiene su prueba concreta en el insight completo.",
    },

    // 27 · Cierre
    {
      layout: "closing",
      title: "Siete cosas para empezar mañana",
      bullets: [
        "Lista las 50 preguntas reales que el agente debe contestar: ese es tu golden set.",
        "Une cada pregunta con un artículo; si no existe, es un gap de contenido.",
        "Reescribe un artículo con la plantilla: un tema, título del cliente, headings, hechos en prosa.",
        "Crea la Data Library en sandbox y lee los chunks en Data Explorer.",
        "Revisa los permisos del Agent User antes de culpar al modelo.",
        "Define el fallback: sin evidencia, el agente lo dice y escala.",
        "Corre la regresión después de cada cambio.",
      ],
      cta: "El contenido es el producto, el índice es la infraestructura y las pruebas son lo único que te dice la verdad.",
    },

    // 28 · Gracias
    {
      layout: "thanks",
      eyebrow: "Insight · Knowledge + RAG para Agentforce",
      title: "Gracias",
      subtitle:
        "Un agente con Knowledge no se construye una vez: se cuida.",
    },
  ],
};
