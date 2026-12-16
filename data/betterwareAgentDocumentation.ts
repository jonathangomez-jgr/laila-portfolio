export type AgentCategory =
  | "Atención y seguridad"
  | "Servicio y trámites"
  | "Puntos y programas"
  | "Pedidos y logística"
  | "Red y datos comerciales"
  | "Saldos y pagos";

export type AgentActionDoc = { name: string; target: string; description?: string };

export type AgentSubagentDoc = {
  id: string;
  number: number;
  name: string;
  category: AgentCategory;
  // sections
  descripcion: string;
  activacion: string;
  respuestas: string;
  acciones: AgentActionDoc[];
  criterios: string[];
};

export type AgentDocumentation = {
  name: string;
  developerName: string;
  version: string;
  revision: string;
  base: string;
  subagents: AgentSubagentDoc[];
};

export const CATEGORIES: AgentCategory[] = [
  "Atención y seguridad",
  "Servicio y trámites",
  "Puntos y programas",
  "Pedidos y logística",
  "Red y datos comerciales",
  "Saldos y pagos",
];

export const betterwareAgentDocs: AgentDocumentation = {
  name: "Betty",
  developerName: "FDE_BW_Service_Agent_V2",
  version: "v73",
  revision: "16-dic-2026",
  base: "Agente de servicio de Betterware para distribuidoras por WhatsApp. 15 subagentes (14 más el router). Principio de arquitectura: el modelo entiende, el código decide. La clasificación de intención, la extracción del texto libre y la redacción conversacional son del modelo; las decisiones de flujo, la elección de códigos, folios e importes, el horario, la confirmación de transacciones y el pase a una persona viven en Apex, flows y variables de estado.\n\nQué lo compone hoy: 42 destinos de acción, de los cuales 39 son componentes propios (prefijo FDE_) y 3 son consultas públicas de bodega y cobertura; más de 20 flows propios activos; motores deterministas para la autenticación (FDE_Auth_*), el pedido extemporáneo (FDE_BW_V3_*) y el escalamiento único (FDE_Esc_*); y un permset propio, FDE_BW_Service_Agent_V2_Data, que concentra el acceso a las clases del agente. Todas las clases del camino del agente se ejecutan con sharing.\n\nSeguridad por diseño: toda consulta sobre otra persona valida pertenencia al linaje en servidor (pedidos, rastreo, puntos, premios, tickets, ficha); los folios o tickets ajenos y los inexistentes reciben el mismo mensaje; los datos de terceros y de conductor o vehículo no se entregan; las URLs que devuelve una acción se citan literales y nunca se inventan; los teléfonos solo vienen de Knowledge.\n\nNovedades recientes (dic-2026): limpieza de acciones (46 de 60 acciones endurecidas, fusionadas o retiradas), convenio de cobranza con la semana vigente de toda la carga, bloqueo por linaje en tickets de ServiceNow, pedido extemporáneo con dudas, ayuda y oferta de ejecutivo, reset de contraseña por código, consulta de hijas de linaje con sharing y cierre con encuesta dentro de WhatsApp.",
  subagents: [
    {
      id: "agent_router",
      number: 1,
      name: "Agent Router",
      category: "Atención y seguridad",
      descripcion:
        "Punto de entrada de cada mensaje. Clasifica la intención y transfiere al subagente del dominio correcto; no ejecuta acciones de negocio ni responde por su cuenta. Antes de clasificar corre el prefiltro determinista de escalamiento (emergencia o agravio) y reinicia los contadores por mensaje. Un código de distribuidora mencionado dentro del texto se valida por código antes de consultar datos de otra persona.",
      activacion:
        "En cada turno en que Betty no está dentro de un subagente de dominio. Los saludos y mensajes ambiguos van a Pregunta Ambigua; los pedidos de pedido extemporáneo, a su subagente dedicado; los pedidos de ejecutivo, a Transferencia con Asesor. El cierre con encuesta no se elige por intención: solo se llega cuando la distribuidora ya confirmó que no necesita nada más.",
      respuestas:
        "No produce mensajes: transfiere en silencio y el subagente destino saluda o pide lo que necesite.",
      acciones: [
        { name: "go_to_auth", target: "@utils.transition", description: "A Autenticación y Recuperación de Acceso" },
        { name: "go_to_account", target: "@utils.transition", description: "A Cuenta e Información del Distribuidor" },
        { name: "go_to_orders", target: "@utils.transition", description: "A Pedidos y Entregas" },
        { name: "go_to_payments", target: "@utils.transition", description: "A Pagos y Finanzas" },
        { name: "go_to_rewards", target: "@utils.transition", description: "A Premios y Lealtad BW+" },
        { name: "go_to_content", target: "@utils.transition", description: "A Contenido Digital Comercial" },
        { name: "go_to_extemporaneo", target: "@utils.transition", description: "A Pedido Extemporáneo" },
        { name: "go_to_faq", target: "@utils.transition", description: "A Preguntas Generales (FAQ)" },
        { name: "go_to_escalation", target: "@utils.transition", description: "A Transferencia con Asesor" },
        { name: "go_to_off_topic", target: "@utils.transition", description: "A Fuera de Tema" },
        { name: "go_to_ambiguous", target: "@utils.transition", description: "A Pregunta Ambigua (fallback)" },
        { name: "fde_esc_prefiltro", target: "apex://FDE_Esc_Prefiltro", description: "Detecta emergencia o agravio antes de clasificar y devuelve el motivo del pase" },
        { name: "preparar_codigo_linaje", target: "apex://FDE_PrepararCodigoLinaje", description: "Clasifica un código mencionado en el texto: propio, ajeno por validar, no es código o formato inválido" },
      ],
      criterios: [
        "Dado que el usuario escribe un saludo o un mensaje corto, cuando el router lo recibe, entonces transfiere a Pregunta Ambigua y nunca a Transferencia con Asesor.",
        "Dado que el mensaje menciona un código de otra distribuidora, cuando el router lo procesa, entonces el código se valida contra el linaje antes de consultar cualquier dato.",
        "Dado que hay un flujo guiado en curso (pedido extemporáneo, reset de un asociado, consulta de premios), cuando llega el siguiente mensaje, entonces el router lo devuelve al subagente que lo atiende.",
      ],
    },
    {
      id: "auth_and_security",
      number: 2,
      name: "Autenticación y Recuperación de Acceso",
      category: "Atención y seguridad",
      descripcion:
        "Identifica a la distribuidora por código de distribuidora con su teléfono registrado o, de forma alterna, por referencia bancaria, y genera el enlace de restablecimiento de contraseña. El motor de autenticación vive en Apex (FDE_Auth_*): valida el código, cruza el teléfono, cuenta los intentos y decide el texto y el siguiente paso; el modelo solo extrae el valor que escribe la persona y lo entrega. La referencia bancaria es un acceso temporal que no permite restablecer contraseña.",
      activacion:
        "Cuando la persona pide algo que requiere identificarse y aún no lo está, y cuando pide restablecer su contraseña (propia o de una asociada de su red).",
      respuestas:
        "Pide el código con una frase corta. Los textos de código inexistente, teléfono que no coincide, intentos agotados y oferta del acceso alterno los entrega el sistema tal cual. Para el reset entrega el enlace que devuelve la acción; si se rechaza, explica el motivo con el mensaje del sistema, sin repetir la negativa.",
      acciones: [
        { name: "auth_turno", target: "apex://FDE_Auth_Turno", description: "Atiende cada turno de la persona sin autenticar: código propuesto, evento o turno automático; devuelve estado, contadores y texto" },
        { name: "generar_url_reset", target: "apex://FDE_BW_InvGenerarURLResetChatbotV3", description: "Genera el enlace de restablecimiento por código (propio o de una asociada de su red); valida teléfono y red, bloquea referencia bancaria y devuelve motivo de rechazo" },
        { name: "go_to_faq_sin_auth", target: "@utils.transition", description: "A Preguntas Generales cuando la duda no requiere identificarse" },
        { name: "go_back_router", target: "@utils.transition", description: "Regreso al router al terminar la autenticación" },
      ],
      criterios: [
        "Dado que la persona escribe un código que no existe, cuando el motor lo valida, entonces responde con el texto ratificado y cuenta el intento sin revelar si el código existe.",
        "Dado que la persona entró por referencia bancaria, cuando pide restablecer su contraseña, entonces se le pide autenticarse con código y teléfono; la acción de reset no se ejecuta.",
        "Dado que pide el reset de una asociada, cuando ya capturó el código y confirmó de forma explícita, entonces se ejecuta una sola vez y el estado del reset se limpia.",
      ],
    },
    {
      id: "account_and_info",
      number: 3,
      name: "Cuenta e Información del Distribuidor",
      category: "Red y datos comerciales",
      descripcion:
        "Datos de la distribuidora autenticada y de su red: perfil, ficha comercial, clasificación y venta acumulada, venta por catálogo, límite de crédito, estado de altas, asociadas, hijas de linaje y tickets de ServiceNow. Toda consulta sobre otra persona pasa primero por la validación de linaje en servidor; los tickets solo se muestran si pertenecen a la distribuidora o a su red.",
      activacion:
        "Cuando la persona pide un dato de su cuenta, de su ficha comercial o de su red de linaje, o consulta un ticket. Si lo que quiere es modificar un dato, se arma la solicitud con el dato validado y se pasa a un ejecutivo.",
      respuestas:
        "Responde con las cifras que devuelve cada acción, sin cálculos propios. En el límite de crédito entrega el estado tal como lo informa el sistema. Si un ticket no corresponde a su red, responde con el mensaje fijo de que no puede compartirse.",
      acciones: [
        { name: "informacion_distribuidor", target: "flow://FDE_BW_InformacionDistribuidor", description: "Perfil de la distribuidora autenticada (correo, dirección, teléfono)" },
        { name: "venta_por_catalogo", target: "flow://FDE_BW_ConsultarVentaCatalogo", description: "Venta por catálogo" },
        { name: "clasificacion_venta_acumulada", target: "flow://FDE_BW_ConsultarClasificacionYVentaAcumulada", description: "Clasificación comercial y venta acumulada" },
        { name: "limite_credito_liberado", target: "flow://FDE_BW_ConsultarLimiteCreditoLiberado", description: "Límite de crédito liberado" },
        { name: "informacion_comercial_general", target: "flow://FDE_BW_ConsultarInformacionComercialGeneralDeUnDistribuidor", description: "Ficha comercial: día de facturación, garantía de entrega, fecha de activación, mamá de linaje" },
        { name: "validar_formato_dato", target: "apex://FDE_ValidarFormatoDato", description: "Valida y normaliza teléfono, correo o folio antes de pasar a un ejecutivo" },
        { name: "estado_alta_distribuidora", target: "apex://FDE_ConsultarEstadoAltaWrapper", description: "Estado de alta de una nueva distribuidora" },
        { name: "consultar_asociados_data_cloud", target: "apex://FDE_BWPlusAffiliateLookupAction", description: "Consulta de una asociada, con validación de pertenencia" },
        { name: "altas_asociados", target: "apex://FDE_M010_ConsultarAltasAsociados", description: "Altas recientes de asociadas (tope de 5 por consulta)" },
        { name: "validar_linaje", target: "flow://FDE_ValidarLinaje", description: "Valida que un código pertenezca a la red de la distribuidora" },
        { name: "consultar_hijas_linaje", target: "apex://FDE_ConsultarHijasLinaje", description: "Cuenta las hijas de linaje y su clasificación (clase con sharing)" },
        { name: "service_now_tickets", target: "apex://FDE_InvServiceNowTickets", description: "Tickets de ServiceNow; solo propios o de su red, validado en servidor" },
      ],
      criterios: [
        "Dado que pide un ticket que no es suyo ni de su red, cuando el Apex lo valida, entonces responde con el mensaje fijo y no entrega número, estatus ni descripción.",
        "Dado que pide cuántas hijas de linaje tiene, cuando se consulta con el código de su sesión, entonces responde total, activas y clasificadas con cifras que cuadran entre sí.",
        "Dado que pide el perfil de una cuenta que no es la suya, cuando el sistema lo valida, entonces consulta siempre la cuenta autenticada.",
      ],
    },
    {
      id: "orders_and_delivery",
      number: 4,
      name: "Pedidos y Entregas",
      category: "Pedidos y logística",
      descripcion:
        "Operación de pedidos: estatus y facturación, último pedido, rastreo Drivin, guía de paquetería, cobertura por código postal, bodegas, venta retenida y devoluciones. El estatus de un folio solo se entrega si es de la distribuidora o de su red; un folio ajeno e uno inexistente reciben exactamente el mismo mensaje. Las devoluciones se consultan por semana, por recolección o por folio DVL (bonificación y reenvío en una sola acción).",
      activacion:
        "Cuando la persona pregunta por un pedido, factura, rastreo, guía, cobertura, bodega, venta retenida o devolución. Los pedidos fuera de tiempo se atienden en su subagente dedicado.",
      respuestas:
        "Entrega estatus, fechas y enlaces de evidencia tal como los devuelve la acción. No muestra datos de conductor ni de vehículo ni datos de terceros. Si la venta retenida admite una oferta aceptada, pasa a un ejecutivo.",
      acciones: [
        { name: "estatus_pedido_facturacion", target: "apex://FDE_ConsultaStatusPedidoFactAction", description: "Estatus, factura y monto de un pedido; normaliza el folio y falla cerrado si no es de su red (con sharing)" },
        { name: "ultimo_pedido_facturado", target: "apex://FDE_ConsultarFacturacionPedidoAction", description: "Último pedido facturado" },
        { name: "tracking_drivin", target: "apex://FDE_InvConsultarDrivin", description: "Rastreo Drivin con validación de linaje en servidor; sin dueño ni payload crudo" },
        { name: "guia_paqueteria", target: "apex://FDE_ConsultarGuiaPaqueteria", description: "Guía de paquetería" },
        { name: "consultar_cobertura", target: "apex://BW_ConsultarCoberturaAction", description: "Cobertura por código postal (consulta pública)" },
        { name: "bodega_asignada", target: "apex://BW_ConsultarBodegaAsignadaAction", description: "Bodega asignada a un código postal (consulta pública)" },
        { name: "consultar_bodega", target: "apex://BW_ConsultarBodegaAction", description: "Directorio de bodegas (consulta pública)" },
        { name: "venta_retenida", target: "flow://FDE_BW_ConsultarVentaRetenida", description: "Venta retenida" },
        { name: "devoluciones_bwplus", target: "apex://FDE_InvConsultarDevolucionesBwPlus", description: "Devoluciones por semana" },
        { name: "recoger_devolucion", target: "apex://FDE_ConsultarRecoleccionDevolucion", description: "Recolección de una devolución por RMA" },
        { name: "estado_devolucion_dvl", target: "apex://FDE_ConsultarEstadoDevolucionDVL", description: "Estado de una devolución por folio DVL: bonificación y reenvío" },
        { name: "horario_area", target: "apex://FDE_Esc_HorarioArea", description: "Informa si el área está abierta antes de ofrecer un ejecutivo" },
        { name: "validar_formato_dato", target: "apex://FDE_ValidarFormatoDato", description: "Valida y normaliza teléfono, correo o folio OV" },
        { name: "validar_linaje", target: "flow://FDE_ValidarLinaje", description: "Valida pertenencia de un código a la red" },
      ],
      criterios: [
        "Dado un folio de otra distribuidora y uno inexistente, cuando se consultan, entonces ambos reciben el mismo mensaje genérico y no se revela nada.",
        "Dado un folio propio, cuando se consulta el estatus, entonces entrega estatus, factura y monto correctos.",
        "Dado un rastreo con evidencia de entrega, cuando se responde, entonces cita los enlaces literales y omite los datos de conductor y vehículo.",
      ],
    },
    {
      id: "payments_and_finance",
      number: 5,
      name: "Pagos y Finanzas",
      category: "Saldos y pagos",
      descripcion:
        "Pagos realizados, saldo, descuentos y comisiones, convenios de cobranza y Credilazos. Los importes se entregan con formato de moneda y por periodo tal como los devuelve cada acción; el saldo se presenta por periodo sin que el modelo lo recompute. El convenio usa la semana vigente de toda la carga. El pago fuera de tiempo se registra en dos pasos: se fija y se entrega al bot a través del motor único de escalamiento.",
      activacion:
        "Cuando la persona consulta pagos, saldos, descuentos, comisiones, convenio o Credilazos, o quiere registrar un pago fuera de tiempo.",
      respuestas:
        "Entrega cifras tal cual vienen de la acción, un concepto por línea en descuentos, con las cuentas de depósito enmascaradas. Para registrar un pago nuevo deriva con un ejecutivo o con el bot de Pagos Fuera de Tiempo.",
      acciones: [
        { name: "consultar_pagos", target: "apex://FDE_ConsultaPagosAction", description: "Historial de pagos" },
        { name: "saldo_restante_fde", target: "flow://FDE_BW_ConsultarSaldoRestante", description: "Saldo por periodo; acepta consulta propia o de su red" },
        { name: "detalle_descuentos", target: "apex://FDE_BW_ConsultaDescuentos", description: "Descuentos y comisiones con cargos detallados; semana y año opcionales" },
        { name: "consultar_convenio_cobranza", target: "flow://FDE_Consultar_convenio_de_cobranza", description: "Convenio de cobranza de la semana vigente" },
        { name: "consultar_prestamo_credilazos", target: "flow://FDE_Consultar_prestamo_Credilazos", description: "Préstamo Credilazos, con leyenda de corte" },
        { name: "consultar_saldo_credilazos", target: "flow://FDE_Consultar_saldo_Credilazos", description: "Saldo Credilazos, con leyenda de corte" },
        { name: "validar_linaje_payments", target: "flow://FDE_ValidarLinaje", description: "Valida pertenencia de un código a la red" },
        { name: "horario_area", target: "apex://FDE_Esc_HorarioArea", description: "Horario del área de Cobranza o Credilazos" },
        { name: "escalate_pago_fuera_de_tiempo", target: "@utils.transition", description: "Entrega al bot de Pagos Fuera de Tiempo por el motor único de escalamiento" },
      ],
      criterios: [
        "Dado que pide su convenio, cuando se consulta, entonces usa la semana más reciente de toda la carga, sin filtrar por distribuidora.",
        "Dado que pide un saldo, cuando se responde, entonces el desglose por periodo es el literal de la acción.",
        "Dado que pide pagar fuera de tiempo, cuando confirma, entonces se registra el paso y se entrega al bot por el motor único.",
      ],
    },
    {
      id: "rewards_and_loyalty",
      number: 6,
      name: "Premios y Lealtad BW+",
      category: "Puntos y programas",
      descripcion:
        "Puntos BW+, velocímetro, Haz Linaje y Gana Más, premios canjeados (BW+ y Drivin) y traspasos de asociadas. Antes de mostrar puntos de otra persona se valida el linaje en servidor. Arranca y Gana, Recluta Asociados y Duplica Velocímetro se retiraron porque no tenían respuesta; esas dudas se resuelven con Knowledge.",
      activacion:
        "Cuando la persona pregunta por sus puntos, el velocímetro, programas de lealtad, premios o traspasos.",
      respuestas:
        "Entrega el resumen de puntos y el estado de premios que devuelve la acción, sin falsos ceros cuando la API falla. Si los traspasos tienen desacuerdo o falla, pasa a un ejecutivo.",
      acciones: [
        { name: "resumen_puntos", target: "apex://FDE_OrcPuntosGuard", description: "Resumen de puntos BW+ con validación de linaje en servidor; reporta el estado de la consulta sin falso cero" },
        { name: "velocimetro", target: "apex://FDE_ConsultarVelocimetro", description: "Velocímetro" },
        { name: "haz_linaje_y_gana", target: "apex://FDE_ConsultarHazLinaje", description: "Puntos del programa Haz Linaje y Gana Más" },
        { name: "premios_estatus", target: "apex://FDE_EstatusPremio", description: "Historial de premios canjeados o estatus por folio, con su ruta de entrega" },
        { name: "traspasos", target: "apex://FDE_ConsultarTraspasos", description: "Traspasos de asociadas" },
        { name: "validar_linaje_rewards", target: "flow://FDE_ValidarLinaje", description: "Valida pertenencia de un código a la red" },
      ],
      criterios: [
        "Dado que pide los puntos de una distribuidora que no es de su red, cuando se valida el linaje, entonces se rechaza con un mensaje único y se ofrecen alternativas.",
        "Dado que la API de puntos falla, cuando se responde, entonces no se informa cero puntos: se avisa que no se pudo consultar.",
        "Dado un folio de premio que no existe, cuando se consulta, entonces responde sin error y pide el año y la semana.",
      ],
    },
    {
      id: "digital_content",
      number: 7,
      name: "Contenido Digital Comercial",
      category: "Servicio y trámites",
      descripcion:
        "Catálogo, flyer, oportunidades, combos, reglas comerciales, Última Oportunidad y guía de nuevos productos. El contenido lo entregan los bots de contenido; Betty identifica el material y lo entrega por el motor único de escalamiento. Los reclamos sobre el contenido pasan a un ejecutivo.",
      activacion:
        "Cuando la persona pide cualquier material comercial o contenido digital.",
      respuestas:
        "Confirma lo que se va a entregar y entrega el material por el bot correspondiente.",
      acciones: [
        { name: "escalate_contenido", target: "@utils.transition", description: "Entrega al bot de contenido por el motor único de escalamiento" },
        { name: "go_to_escalation", target: "@utils.transition", description: "Reclamo por contenido incorrecto o desactualizado" },
        { name: "go_to_faq", target: "@utils.transition", description: "Dudas de producto que no es contenido digital" },
        { name: "go_back_router", target: "@utils.transition", description: "Regreso al router" },
      ],
      criterios: [
        "Dado que pide el catálogo vigente, cuando se identifica el material, entonces se entrega por el bot de contenido sin pasar por un ejecutivo.",
        "Dado que reclama que un contenido llegó con un precio distinto, cuando se detecta, entonces pasa a un ejecutivo.",
      ],
    },
    {
      id: "pedido_extemporaneo",
      number: 8,
      name: "Pedido Extemporáneo",
      category: "Servicio y trámites",
      descripcion:
        "Registro guiado de solicitudes de facturación fuera de día (propia o de una distribuidora de su red). Es un motor determinista en Apex: el código decide horario, validaciones, consentimiento, linaje (la asociada cuenta como linaje, no como propia) y la escritura del registro; el modelo solo clasifica el mensaje y copia datos. Las dudas durante el proceso se responden con Knowledge sin perder el avance; con la quinta duda se ofrece un ejecutivo.",
      activacion:
        "Cuando la persona pide un pedido extemporáneo, pedido anexo o liberar un pedido fuera de su día, y mientras dure el proceso, incluidas las dudas de horario.",
      respuestas:
        "Guía paso a paso con los textos del sistema. Nunca informa un registro sin el folio que devuelve el sistema. Si hay duda, la responde y retoma la solicitud.",
      acciones: [
        { name: "pe_avanzar", target: "apex://FDE_BW_V3_PE_Avanzar", description: "Avanza la solicitud un paso: valida y devuelve el texto y el siguiente paso; se llama una vez por turno" },
        { name: "knowledge_faq", target: "flow://FDE_AnswerQuestionsWithKnowledge", description: "Responde dudas con Knowledge sin salir del proceso" },
        { name: "salir", target: "@utils.transition", description: "Salida del proceso al router" },
        { name: "salir_ejecutivo", target: "@utils.transition", description: "Salida a Transferencia con Asesor cuando la persona pide un ejecutivo" },
      ],
      criterios: [
        "Dado que pregunta una duda a media solicitud, cuando se responde, entonces el proceso se retoma en el mismo paso.",
        "Dado que ya hizo cinco dudas, cuando pregunta de nuevo, entonces se le ofrece un ejecutivo.",
        "Dado que confirma la solicitud, cuando el sistema la registra, entonces responde con el folio devuelto y no antes.",
      ],
    },
    {
      id: "general_faq",
      number: 9,
      name: "Preguntas Generales (FAQ)",
      category: "Servicio y trámites",
      descripcion:
        "Responde con Knowledge preguntas sobre políticas, programas y procesos de Betterware. No requiere autenticación. Si Knowledge no respalda la respuesta, lo dice y ofrece un ejecutivo en lugar de inventar. Tiene un tope al rebote con el router para que una pregunta sin respuesta no entre en bucle.",
      activacion:
        "Cuando la pregunta es general (cómo funciona algo, requisitos, reglas, pasos) y ninguna acción de datos la responde.",
      respuestas:
        "Respuesta breve basada en Knowledge. Los teléfonos solo se citan si vienen de Knowledge.",
      acciones: [
        { name: "knowledge_faq", target: "flow://FDE_AnswerQuestionsWithKnowledge", description: "Busca y responde con Knowledge" },
        { name: "horario_area", target: "apex://FDE_Esc_HorarioArea", description: "Horario del área antes de ofrecer un ejecutivo" },
        { name: "go_to_escalation", target: "@utils.transition", description: "Pase cuando aceptó la oferta de un ejecutivo" },
        { name: "go_back_router", target: "@utils.transition", description: "Regreso al router" },
      ],
      criterios: [
        "Dado que Knowledge no respalda la pregunta, cuando se responde, entonces no inventa y ofrece un ejecutivo.",
        "Dado que la pregunta rebota con el router dos veces, cuando vuelve a entrar, entonces ya no regresa al router y responde o escala.",
      ],
    },
    {
      id: "escalation",
      number: 10,
      name: "Transferencia con Asesor",
      category: "Atención y seguridad",
      descripcion:
        "Punto único de entrada de todo pase a una persona. Fija el motivo del pase con un código cerrado y entrega la decisión al motor único. Solo escala quien está autenticada; a las demás se les pide primero identificarse.",
      activacion:
        "Cuando alguna ruta pide pasar a un ejecutivo: petición literal, emergencia o agravio, reclamos y gestiones que requieren a una persona.",
      respuestas:
        "No redacta el pase: el sistema decide y entrega el texto.",
      acciones: [
        { name: "fijar_motivo_pase", target: "@utils.setVariables", description: "Fija el motivo del pase con un código cerrado" },
        { name: "go_decidir", target: "@utils.transition", description: "Pasa a la Decisión del motor único" },
        { name: "go_back_router", target: "@utils.transition", description: "Regreso al router si lo que pide no es hablar con una persona" },
      ],
      criterios: [
        "Dado que la persona no está autenticada, cuando pide un ejecutivo, entonces primero se le pide identificarse.",
        "Dado que ya está autenticada y pide un ejecutivo, cuando se fija el motivo, entonces el motor decide el pase.",
      ],
    },
    {
      id: "escalation_decision",
      number: 11,
      name: "Decisión de Escalamiento",
      category: "Atención y seguridad",
      descripcion:
        "Ejecuta el motor único de escalamiento (FDE_Esc_Motor) y obedece su decisión: ESCALA, FUERA_HORARIO, NO_APLICA o ERROR. El motor decide si procede, el horario del área y el destino (cola o bot); el flow de transferencia hace el ruteo y arma el resumen para la persona que atiende.",
      activacion:
        "Solo por transición desde Transferencia con Asesor o desde los subagentes que entregan a un bot.",
      respuestas:
        "Informa el resultado con el texto del sistema: transferencia, fuera de horario con el horario, o continúa por otra vía.",
      acciones: [
        { name: "fde_esc_decidir", target: "apex://FDE_Esc_Motor", description: "Motor único: decide si procede el pase, el horario del área y el destino" },
        { name: "handoff_asesor", target: "@utils.escalate", description: "Ejecuta el pase hacia la cola o el bot decididos" },
        { name: "handoff_asesor_error", target: "@utils.escalate", description: "Pase de respaldo si el motor devuelve error" },
        { name: "back_to_ambiguous", target: "@utils.transition", description: "Regreso si llegó por un saludo" },
        { name: "go_to_cancelacion", target: "@utils.transition", description: "A Pedidos y Entregas para validar el folio de una cancelación" },
        { name: "go_to_actualizacion", target: "@utils.transition", description: "A Cuenta para completar el dato de una actualización" },
        { name: "go_back_router", target: "@utils.transition", description: "Regreso al router" },
      ],
      criterios: [
        "Dado que el motor devuelve FUERA_HORARIO, cuando se responde, entonces informa el horario del área y no promete una transferencia.",
        "Dado que el motor devuelve ESCALA, cuando se ejecuta, entonces la sesión se rutea a la cola o el bot decididos.",
      ],
    },
    {
      id: "off_topic",
      number: 12,
      name: "Fuera de Tema",
      category: "Atención y seguridad",
      descripcion:
        "Redirige con cortesía lo que no pertenece a Betterware (clima, trivia, conocimiento general) y regresa al servicio.",
      activacion:
        "Cuando el mensaje no tiene relación con Betterware.",
      respuestas:
        "Una respuesta amable que vuelve al servicio. Nunca da información externa.",
      acciones: [
        { name: "go_back_router", target: "@utils.transition", description: "Regreso al router" },
        { name: "go_to_Cierre_Encuesta", target: "@utils.transition", description: "Cierre cuando la persona se despide" },
      ],
      criterios: [
        "Dado que pregunta por el clima, cuando se responde, entonces redirige a lo que sí puede atender.",
      ],
    },
    {
      id: "ambiguous",
      number: 13,
      name: "Pregunta Ambigua",
      category: "Atención y seguridad",
      descripcion:
        "Pide una aclaración cuando el mensaje no basta para clasificar. Fallback de saludos y mensajes cortos.",
      activacion:
        "Cuando la persona saluda o escribe algo demasiado breve para identificar el dominio.",
      respuestas:
        "Un saludo y una pregunta abierta sobre en qué puede ayudar.",
      acciones: [
        { name: "go_to_Cierre_Encuesta", target: "@utils.transition", description: "Cierre cuando la persona se despide" },
      ],
      criterios: [
        "Dado un saludo, cuando se recibe, entonces saluda y pregunta cómo ayudar sin escalar.",
      ],
    },
    {
      id: "cierre_encuesta",
      number: 14,
      name: "Cierre con Encuesta",
      category: "Atención y seguridad",
      descripcion:
        "Cierra la conversación con la encuesta de satisfacción dentro de WhatsApp. Marca la sesión y la transfiere al bot de encuesta, con la cola Gestión como respaldo si el bot no puede tomarla.",
      activacion:
        "Solo cuando la distribuidora confirma que no necesita nada más o se despide, por transición desde otro subagente o desde el router.",
      respuestas:
        "Si la sesión quedó marcada, no escribe texto: el bot de encuesta envía la despedida y la encuesta. Si no se pudo marcar, escribe una despedida fija y cierra.",
      acciones: [
        { name: "FDE_MarcarEncuestaBot", target: "flow://FDE_MarcarEncuestaBot", description: "Marca la sesión para enrutarla al bot de encuesta; corre sola al entrar al subagente, solo si la persona está autenticada" },
        { name: "enviar_encuesta", target: "@utils.escalate", description: "Transfiere la conversación al bot de encuesta" },
        { name: "cerrar_conversacion", target: "@utils.end_session", description: "Cierra la conversación con la despedida fija si no se pudo preparar la encuesta" },
      ],
      criterios: [
        "Dado que responde que no necesita nada más, cuando Betty cierra, entonces marca la sesión y la manda al bot de encuesta.",
        "Dado que la marca falla, cuando se cierra, entonces la conversación termina con el texto de respaldo, sin error.",
      ],
    },
    {
      id: "analizar_adjuntos",
      number: 15,
      name: "Analizar Adjuntos",
      category: "Servicio y trámites",
      descripcion:
        "Reservado para fotos y PDFs. Con el modo de archivos administrado por la plataforma, los adjuntos se reciben antes del razonamiento del agente; el subagente queda declarado pero sin actividad propia, y la decisión de su alcance está pendiente.",
      activacion:
        "No se elige por intención; queda disponible por si el modo de adjuntos cambia.",
      respuestas:
        "Describe el contenido del archivo y continúa con la solicitud, cuando se activa.",
      acciones: [
      ],
      criterios: [
        "Pendiente de definir el alcance del manejo de adjuntos.",
      ],
    },
  ],
};
