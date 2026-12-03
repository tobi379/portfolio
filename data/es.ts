import type { Content } from "./types";

export const es: Content = {
  lang: "es",
  locale: "es_AR",
  meta: {
    title: "Tobías Pazos · Desarrollador full stack y mobile",
    description:
      "Desarrollador full stack y mobile freelance en Argentina. Construyo plataformas completas para empresas: SaaS de obras y finanzas, plataformas escolares con apps iOS/Android, apps nativas para iPhone y CRMs con WhatsApp.",
  },
  ui: {
    skip: "Ir al contenido",
    nav: { services: "Servicios", work: "Proyectos", process: "Cómo trabajo", other: "Otros trabajos", skills: "Tecnologías", about: "Sobre mí", contact: "Contacto" },
    cta: "Contame tu proyecto",
    ctaSubject: "Nuevo proyecto",
    switchLang: "English",
    themeToLight: "Cambiar a tema claro",
    themeToDark: "Cambiar a tema oscuro",
    downloadCv: "Descargar CV",
    sheet: "Hoja",
    role: "Rol",
    period: "Período",
    status: "Estado",
    links: "Enlaces",
    readCase: "Ver el caso completo",
    backToWork: "Volver a proyectos",
    problem: "El problema",
    myRole: "Mi rol",
    workOn: "En qué trabajé",
    decisions: "Decisiones clave",
    tradeoffs: "Concesiones",
    stack: "Tecnologías",
    flow: "Cómo se mueven los datos",
    newTab: "se abre en una pestaña nueva",
    workIntro:
      "Seis sistemas que usa gente real todos los días. Cada uno es un caso completo: el problema, las decisiones que tomé y lo que costaron.",
    otherIntro: "Productos y sitios para clientes, construidos y entregados.",
  },
  hero: {
    role: "Desarrollador full stack & mobile",
    headline: "Construyo plataformas completas para empresas, desde la base de datos hasta la app en las tiendas.",
    lede:
      "Freelance desde 2024. En el último año lancé un SaaS de gestión de obras y finanzas, una plataforma escolar con apps para iOS y Android, una app nativa para iPhone y un CRM con WhatsApp. Trabajo directo con los dueños de cada negocio y entrego por etapas.",
    meta: [
      { label: "Base", value: "Argentina (UTC−3)" },
      { label: "Inglés", value: "C1 · Cambridge CAE" },
      { label: "Disponibilidad", value: "Abierto a nuevos proyectos" },
    ],
    stats: [
      { value: "5", label: "sistemas en producción, más una app en beta" },
      { value: "3", label: "apps móviles: iOS nativo, Expo y Capacitor" },
      { value: "4.000+", label: "commits propios en los últimos 13 meses" },
      { value: "191", label: "tablas con aislamiento por empresa en el SaaS más grande" },
    ],
  },
  services: {
    title: "Servicios",
    intro: "Lo que podés contratarme. Cada proyecto lo hago yo, de punta a punta, y queda funcionando en producción.",
    items: [
      {
        title: "Plataformas y SaaS para empresas",
        body: "Plataformas multiempresa con roles, cobros y tableros, para manejar tu propia operación o para vender como suscripción mensual.",
      },
      {
        title: "Apps para iPhone y Android",
        body: "Nativas en Swift o multiplataforma con Expo, publicadas en App Store y Google Play con las cuentas de tu empresa.",
      },
      {
        title: "WhatsApp, IA y automatización",
        body: "Campañas y bots con la API oficial de WhatsApp, copilotos y extracción de datos con IA, e integraciones que eliminan trabajo manual.",
      },
      {
        title: "Modernizar sistemas viejos",
        body: "Llevar apps de escritorio y planillas a la web sin frenar el negocio, conectando con bases de datos que no se pueden tocar.",
      },
      {
        title: "Sitios web y catálogos",
        body: "Sitios y catálogos de productos rápidos y autogestionables para marcas y empresas, con un panel que tu equipo puede usar.",
      },
      {
        title: "Mantenimiento y hosting",
        body: "Monitoreo, backups, actualizaciones y hosting en Vercel, Railway o tu propio servidor, con un plan mensual de horas.",
      },
    ],
  },
  process: {
    title: "Cómo trabajo",
    intro: "Etapas claras, precios fijos y nada que te ate a mí.",
    steps: [
      {
        title: "Llamada y definición",
        body: "Acordamos qué construir primero, un precio fijo por etapa y criterios de aceptación por escrito.",
      },
      {
        title: "Entregas por etapas",
        body: "Software usable cada pocas semanas y una reunión semanal. Pagás por etapa aprobada.",
      },
      {
        title: "Calidad que se puede verificar",
        body: "Tests automáticos, integración continua y chequeos de seguridad en cada cambio, más backups que ya se restauraron.",
      },
      {
        title: "Tu código, tus cuentas",
        body: "Código, bases de datos, servidores y cuentas de las tiendas a nombre de tu empresa desde el primer día.",
      },
    ],
  },
  projects: [
    {
      slug: "sheltr",
      title: "Sheltr",
      kind: "SaaS de gestión de obras y finanzas para estudios de arquitectura",
      context: "Sheltr · construction-tech · Buenos Aires",
      oneLiner:
        "Una plataforma multiempresa que maneja las obras de punta a punta: presupuestos, compras, contratistas, facturación al cliente y finanzas del estudio, con la cotización del dólar guardada en cada movimiento.",
      role: "Desarrollador full stack principal. Autor del 82 % de los commits del proyecto, en un equipo de cinco.",
      period: "Abr 2026 – Dic 2026",
      status: { label: "En producción", live: true },
      metrics: [
        { value: "93", label: "pantallas" },
        { value: "273", label: "endpoints de API" },
        { value: "191", label: "tablas con seguridad por fila" },
        { value: "47", label: "procesos programados" },
      ],
      cardBullets: [
        "Presupuesto, compras, caja chica, flujo de caja proyectado y seguimiento de presupuesto contra costo real por obra. El precio real de compra alimenta la próxima cotización.",
        "Contratistas y proveedores cargan gastos, aprobaciones y documentos por WhatsApp, con deshacer, protecciones de escritura y evaluaciones de IA semanales en CI.",
        "Capa de IA: copiloto que elige entre modelos de Claude, inteligencia de precios de proveedores, riesgo de contratistas y predicción de atrasos.",
      ],
      stack: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Supabase / Postgres",
        "pgvector",
        "Vercel AI SDK",
        "Claude",
        "WhatsApp Business",
        "Capacitor",
        "Sentry",
      ],
      shots: [
        {
          src: "/work/sheltr-budget.jpg",
          alt: "Presupuesto contra real de una obra de demo: previsto, pagado, restante y desvío por rubro, con sus contratistas (datos de demo)",
          frame: "browser",
          width: 1600,
          height: 1000,
        },
        {
          src: "/work/sheltr-project.jpg",
          alt: "Resumen de obra: saldo del cliente, avance contra tiempo, costo por m² con proyección, tareas urgentes e hitos activos (datos de demo)",
          frame: "browser",
          width: 1600,
          height: 1000,
        },
        {
          src: "/work/sheltr-forecast.jpg",
          alt: "Proyección del cierre: escenarios de inflación y el desglose de lo previsto al cierre proyectado (datos de demo)",
          frame: "browser",
          width: 1600,
          height: 1000,
        },
        {
          src: "/work/sheltr-purchases.jpg",
          alt: "Compras: pedidos por obra y rubro con cantidades, fechas, montos en ARS y USD y estado (datos de demo)",
          frame: "browser",
          width: 1600,
          height: 1000,
        },
        {
          src: "/work/sheltr-budget-mobile.jpg",
          alt: "Presupuesto contra real en el celular (datos de demo)",
          frame: "phone",
          width: 508,
          height: 1100,
        },
      ],
      links: [{ label: "sheltrhousing.com", href: "https://www.sheltrhousing.com" }],
      detail: {
        problem:
          "Un estudio de arquitectura y dirección de obra manejaba sus proyectos con decenas de planillas y grupos de WhatsApp. La obra y la plata vivían en lugares distintos, y cada número financiero se distorsionaba al mezclar pesos y dólares en una economía con inflación alta. Tres usuarios muy distintos necesitaban una sola fuente de verdad: directores de obra y arquitectos en la computadora, contratistas por WhatsApp desde la obra y clientes mirando un resumen financiero claro.",
        role:
          "Desarrollador full stack principal entre abril y diciembre de 2026, autor del 82 % de los commits en un equipo de cinco. Me ocupé de funcionalidades completas, desde el modelo de datos hasta lo que ve el usuario, participé en las decisiones de arquitectura y programé con herramientas de IA como forma principal de trabajo.",
        workOn: [
          {
            title: "Presupuestos, compras y costos reales.",
            body: "Cotizaciones, presupuestos por rubro, órdenes de compra, inventario, caja chica, honorarios y seguimiento de presupuesto contra costo real por obra. Los precios reales de compra vuelven al catálogo, así cada cotización nueva parte de lo que las cosas cuestan de verdad.",
          },
          {
            title: "Finanzas confiables en dos monedas.",
            body: "Cada movimiento guarda su cotización histórica, lo que mantiene los reportes correctos aunque el dólar se mueva todas las semanas: libro mayor del estudio, flujo de caja proyectado, préstamos entre obras y estados de cuenta de clientes.",
          },
          {
            title: "Multiempresa desde el diseño.",
            body: "Cada estudio es una organización aislada a nivel de base de datos, con seguridad por fila en 191 tablas, seis roles jerárquicos y chequeos automáticos que rechazan cualquier consulta de listado sin filtro de organización.",
          },
          {
            title: "WhatsApp como interfaz completa.",
            body: "Contratistas y proveedores informan gastos, aprobaciones, documentos y pagos desde la obra. El bot le pide a una persona que elija cuando una coincidencia es ambigua, permite deshacer y tiene procesos de vigilancia y recuperación.",
          },
          {
            title: "IA dentro del producto.",
            body: "Un copiloto con enrutador entre modelos de Claude, límites de uso, anonimización de datos personales y auditoría, más embeddings de proveedores, detección de anomalías y predicción de atrasos.",
          },
          {
            title: "Controles en cada commit.",
            body: "Más de 20 chequeos automáticos de seguridad, rendimiento y corrección: firma de archivos subidos, autenticación de crons en tiempo constante, escape de inyección en CSV, timeouts y límites de tasa.",
          },
        ],
      },
    },
    {
      slug: "school-platform",
      title: "Plataforma académica y de cobranzas",
      kind: "Panel web de administración y app para iOS y Android para un instituto de inglés",
      context: "Instituto privado de inglés con clases online · Argentina",
      oneLiner:
        "Reemplazó las planillas con las que un instituto manejaba inscripciones, asistencia, notas, cuotas y sueldos docentes, con una sola app para familias, alumnos, docentes y administración.",
      role: "Desarrollador único: producto, backend, web, app móvil e infraestructura.",
      period: "Jul 2026 – Nov 2026",
      status: { label: "Web en producción · apps en revisión de tiendas", live: true },
      metrics: [
        { value: "~2.260", label: "casos de test automáticos" },
        { value: "156", label: "endpoints de API" },
        { value: "~46", label: "pantallas móviles" },
        { value: "49", label: "modelos de datos" },
      ],
      cardBullets: [
        "Motor de cuotas con descuento por hermanos, prorrateo y crédito por inasistencias avisadas, verificado con un test automático contra la planilla original del instituto.",
        "Una app en Expo para cuatro roles: las familias pagan y suben comprobantes, los docentes toman asistencia desde el celular, la administración aprueba y todos reciben notificaciones.",
        "Infraestructura como código, con backups diarios cifrados y una restauración ensayada.",
      ],
      stack: [
        "Next.js 16",
        "Expo / React Native",
        "TypeScript",
        "PostgreSQL",
        "Prisma",
        "Zod",
        "Railway",
        "Cloudflare R2",
        "Expo Push",
        "Playwright",
      ],
      shots: [
        {
          src: "/work/school-payments.jpg",
          alt: "App de familias, pagos por mes: cuotas pendientes, pagadas y parciales de cada hijo",
          frame: "phone",
          width: 506,
          height: 1100,
        },
        {
          src: "/work/school-fee.jpg",
          alt: "Detalle de una cuota: descuento por hermanos, un pago parcial por transferencia y el saldo restante",
          frame: "phone",
          width: 506,
          height: 1100,
        },
      ],
      privateNote: "Sistema interno · las capturas usan datos de demo",
      detail: {
        problem:
          "El instituto manejaba inscripciones, asistencia, notas, cuotas y sueldos docentes con planillas y WhatsApp. Las reglas de las cuotas eran complejas (descuento por hermanos, altas a mitad de mes, crédito por inasistencias avisadas) y vivían en un Excel y en la cabeza de una persona. Las familias no podían ver cuánto debían ni por qué, y los sueldos se calculaban a mano todos los meses.",
        role:
          "Desarrollador único durante cuatro meses y medio: decisiones de producto, modelo de datos, API, panel de administración, app móvil, migración de los datos reales del instituto (más de 200 alumnos, 270 tutores y 39 docentes), infraestructura y publicación en App Store y Google Play.",
        decisions: [
          {
            title: "Un solo contrato para web, API y móvil.",
            body: "Los esquemas de Zod en un paquete compartido son la única fuente de verdad para la API, los formularios del panel y la app, así un campo no puede significar una cosa en la web y otra en el celular.",
          },
          {
            title: "Un motor de cuotas auditable.",
            body: "Las cuotas se calculan de forma determinística y cada una muestra por qué tiene ese importe. Una batería de evaluaciones reproduce la planilla original mes a mes antes de publicar cualquier cambio.",
          },
          {
            title: "Comprobantes en lugar de pasarela de pago.",
            body: "Las familias pagan por transferencia, como ya lo hacían, y suben el comprobante. Al aprobarlo se crea el pago, y lo que se pague de más queda como saldo a favor automáticamente.",
          },
          {
            title: "Una app, cuatro roles.",
            body: "Familias, alumnos adultos, docentes y administración comparten una app con pestañas según el rol e ingreso con Face ID. La misma autenticación con tokens sirve cookies en la web y tokens en el celular.",
          },
          {
            title: "Sincronización que se puede repetir sin romper nada.",
            body: "Una sincronización diaria de Google Sheets a la base y una importación cada hora del formulario de inscripción, ambas idempotentes, que vinculan alumnos nuevos con tutores y hermanos existentes.",
          },
          {
            title: "Backups que de verdad se restauraron.",
            body: "Backups diarios cifrados en almacenamiento de objetos, una restauración ensayada contra una copia local y procesos programados para recordatorios de cuotas, alertas de asistencia sin cargar y feriados nacionales.",
          },
        ],
        tradeoffs: [
          {
            title: "Todavía sin pagos con tarjeta.",
            body: "Transferencia más comprobante coincide con cómo ya pagan las familias y evita comisiones. Se puede sumar una pasarela más adelante sin tocar el motor de cuotas.",
          },
          {
            title: "Autenticación propia en lugar de un proveedor externo.",
            body: "Control total de tokens y roles para web y móvil, a cambio de mantener código de seguridad propio, cubierto por tests unitarios y de punta a punta.",
          },
        ],
      },
    },
    {
      slug: "vayra",
      title: "Vayra",
      kind: "App nativa para iPhone que convierte videos de viajes guardados en un plan compartido",
      context: "Producto propio · iOS",
      oneLiner:
        "Compartís un video de viajes de TikTok, Instagram o YouTube y Vayra encuentra cada lugar mencionado, lo pone en el mapa y lo convierte en un plan día por día, con reservas, gastos compartidos y votación en grupo.",
      role: "Producto propio: diseño, app iOS, backend y pipeline de IA.",
      period: "Sep 2026 – hoy",
      status: { label: "Beta en TestFlight", live: false },
      metrics: [
        { value: "97,6 %", label: "de precisión detectando lugares en links reales" },
        { value: "~46 mil", label: "líneas de Swift" },
        { value: "11", label: "edge functions" },
        { value: "~2.250", label: "textos traducidos, ES/EN" },
      ],
      cardBullets: [
        "Extracción a partir del texto del post, el texto que aparece en pantalla y el audio de cada video, y después geolocalización con una segunda pasada que busca en la web.",
        "Sincronización offline-first compartida por la app, la extensión para compartir y el widget.",
        "Viajes en grupo: votación decidida en el servidor, gastos compartidos con saldos y requisitos de entrada según el pasaporte de cada viajero.",
      ],
      stack: [
        "Swift 6",
        "SwiftUI",
        "SwiftData",
        "MapKit",
        "WidgetKit",
        "Vision · Speech",
        "Foundation Models",
        "Supabase",
        "Claude",
        "APNs",
      ],
      shots: [
        {
          src: "/work/vayra-trip.jpg",
          alt: "Pantalla de un viaje: votación de lugares, pendientes, finanzas e itinerario por ciudad",
          frame: "phone",
          width: 506,
          height: 1100,
        },
        {
          src: "/work/vayra-map.jpg",
          alt: "Mapa de Lisboa con lugares guardados agrupados por categoría",
          frame: "phone",
          width: 506,
          height: 1100,
        },
        {
          src: "/work/vayra-balances.jpg",
          alt: "Finanzas del viaje: gasto total y quién le debe a quién entre amigos",
          frame: "phone",
          width: 506,
          height: 1100,
        },
      ],
      links: [{ label: "getvayra.com", href: "https://getvayra.com" }],
      detail: {
        problem:
          "La gente guarda cientos de videos de viajes y no los vuelve a mirar. Un video puede mencionar diez lugares, los links se rompen y el plan real termina repartido entre notas y grupos de WhatsApp.",
        role: "Producto propio, hecho en solitario: diseño de producto e interacción, la app iOS con su extensión para compartir y su widget, el backend en Supabase y el pipeline de extracción con IA.",
        decisions: [
          {
            title: "Varias señales, no una.",
            body: "El texto del post, OCR sobre cuadros exactos del video, reconocimiento de voz en el dispositivo y un paso de extracción con un LLM, y después geolocalización con MapKit y una segunda pasada con búsqueda web. La precisión pasó del 83 % al 97,6 % sobre un benchmark de links reales.",
          },
          {
            title: "Primero en el dispositivo.",
            body: "Los modelos de Apple que corren en el iPhone hacen la extracción cuando pueden. Claude queda para los casos difíciles, así que la mayoría de los guardados no cuesta nada y los datos no salen del teléfono.",
          },
          {
            title: "Sincronización offline-first.",
            body: "SwiftData en el dispositivo y Supabase por REST, con un solo almacenamiento compartido entre la app, la extensión y el widget. Guardar desde TikTok tarda alrededor de un segundo.",
          },
          {
            title: "Sin pantalla de login.",
            body: "Las cuentas arrancan anónimas. El ingreso con Apple, Google o un código por email se pide recién cuando alguien comparte un viaje o sincroniza otro dispositivo.",
          },
          {
            title: "Seguridad verificada en el servidor.",
            body: "El backend exige App Attest, la seguridad por fila está auditada y borrar la cuenta revoca el token de Apple y limpia los archivos.",
          },
          {
            title: "Costos de IA bajo control.",
            body: "Los resultados se reutilizan entre usuarios y cada usuario tiene un límite mensual. El costo por viaje está medido, no estimado.",
          },
        ],
        tradeoffs: [
          {
            title: "Sin SDK de backend.",
            body: "Hablar con Supabase por REST mantiene la app liviana y la sincronización bajo mi control, a cambio de escribir más código de base.",
          },
          {
            title: "Primero iPhone.",
            body: "La experiencia de compartir es el producto, así que me concentré en una plataforma para hacerla bien antes de ir a Android.",
          },
        ],
      },
    },
    {
      slug: "credit-origination-fintech",
      title: "Campañas por WhatsApp y CRM",
      kind: "Campañas por WhatsApp y SMS, bandeja compartida y CRM de ventas para una financiera",
      context: "Fintech de créditos personales · 19.627 contactos en más de 150 campañas",
      oneLiner:
        "Una plataforma de dos servicios que corre campañas salientes de varios pasos por WhatsApp (Meta Cloud API): seguimientos en secuencia que se frenan apenas la persona responde y pasan la conversación a un asesor.",
      role: "Desarrollador único, trabajando directo con el dueño.",
      period: "Oct 2025 – hoy",
      status: { label: "En producción", live: true },
      metrics: [
        { value: "19.627", label: "contactos alcanzados" },
        { value: "150+", label: "campañas" },
        { value: "~800", label: "casos de test automáticos" },
        { value: "134", label: "endpoints de API" },
      ],
      cardBullets: [
        "Elegí un despachador con bloqueo en PostgreSQL en lugar de una cola Redis/BullMQ: la misma garantía de envío único con mucha menos infraestructura que operar.",
        "Cada paso automático se vuelve a verificar justo antes de enviarse, así un seguimiento nunca le llega a alguien que ya respondió.",
        "Recuperación ante caídas incorporada al modelo de datos (lease más heartbeat), así dos réplicas nunca procesan el mismo trabajo.",
      ],
      stack: [
        "TypeScript",
        "Next.js",
        "React",
        "Node",
        "Express",
        "PostgreSQL",
        "Prisma",
        "WhatsApp Cloud API",
        "SMS",
        "Cloudflare R2",
        "Railway",
      ],
      shots: [
        {
          src: "/work/crm-inbox.jpg",
          alt: "Bandeja compartida: la conversación de WhatsApp de una prospecta, con el asesor que la atiende, su campaña y su etapa en el CRM (datos de demo)",
          frame: "browser",
          width: 1600,
          height: 1049,
        },
        {
          src: "/work/crm-board.jpg",
          alt: "Tablero de ventas del CRM con etapas, prioridades, notas, próximas acciones y responsables (datos de demo)",
          frame: "browser",
          width: 1600,
          height: 1049,
        },
        {
          src: "/work/crm-stats.jpg",
          alt: "Estadísticas: tasa de respuesta, mensajes enviados y recibidos, y el embudo de las campañas (datos de demo)",
          frame: "browser",
          width: 1600,
          height: 1049,
        },
        {
          src: "/work/crm-inbox-mobile.jpg",
          alt: "La misma conversación en el celular (datos de demo)",
          frame: "phone",
          width: 508,
          height: 1100,
        },
      ],
      flow: ["Webhook de Meta", "Gateway", "Backoffice", "Bloqueo en Postgres", "WhatsApp / SMS"],
      privateNote: "Sistema interno del cliente · las capturas usan datos de demo",
      detail: {
        problem:
          "Una financiera de créditos necesitaba contactar y calificar listas grandes de prospectos por WhatsApp. No envíos masivos, sino seguimientos en secuencia (hasta cinco pasos con plantillas y demoras configurables) que se frenan en cuanto la persona responde y pasan la conversación a un asesor. Los contactos venían de planillas de Excel tipo bureau con teléfonos argentinos en formatos desprolijos, y la misma persona no podía recibir mensajes de dos campañas a la vez. Nunca enviar dos veces, nunca escribirle a quien pidió la baja, nunca seguir escribiéndole a quien ya respondió, y seguir funcionando ante caídas del servidor o de la API de Meta.",
        role: "Único ingeniero full stack, de punta a punta. Diseñé el modelo de datos en PostgreSQL, el gateway de WhatsApp, el backoffice en Next.js, la capa de máquinas de estado, la importación de contactos y el despliegue. A medida que el negocio creció sumé campañas por SMS, una bandeja compartida y un tablero de ventas.",
        decisions: [
          {
            title: "Dos procesos, un límite claro.",
            body: "Un gateway liviano y sin estado se ocupa de todo lo de WhatsApp: verifica la firma del webhook, guarda los archivos entrantes, normaliza lo que manda Meta y lo reenvía con un token interno. Nunca toca la base de datos. Toda la lógica de negocio vive en el backoffice, en capas: rutas, servicios, máquinas de estado puras y base de datos.",
          },
          {
            title: "Reclamar y verificar en lugar de una cola de mensajes.",
            body: "Un proceso cada 60 segundos avanza las campañas. Cada envío pendiente se reclama con una actualización atómica condicional (solo un worker gana) y se vuelve a validar justo antes de llamar a Meta, así un paso automático nunca le llega a alguien que respondió en el medio.",
          },
          {
            title: "Recuperación ante caídas dentro del modelo.",
            body: "Los envíos que quedaron trabados por un worker caído se recuperan pasado un umbral de tiempo. Las importaciones masivas cortadas a la mitad se retoman al arrancar con un token de lease y heartbeat por worker, así dos réplicas no procesan el mismo trabajo.",
          },
          {
            title: "Reintentos en dos ejes.",
            body: "Por tiempo (6 h, después 24 h, después se abandona) y por teléfono: si Meta informa que un número no tiene WhatsApp, reintenta con el teléfono alternativo del contacto, solo en el primer paso, y los pasos siguientes quedan en el número que funcionó.",
          },
          {
            title: "Idempotencia y concurrencia optimista del lado humano.",
            body: "Las acciones del panel usan una capa de idempotencia al estilo Stripe (clave más hash del contenido). Tomar una conversación usa una columna de versión y un bloqueo con vencimiento, así dos asesores no agarran el mismo contacto.",
          },
          {
            title: "Pensado para quienes lo usan.",
            body: "Varias personas del equipo son mayores, así que el contraste, las áreas táctiles de 44 px y el tamaño mínimo de letra se verifican con tests automáticos de accesibilidad en cada cambio.",
          },
        ],
        tradeoffs: [
          {
            title: "Un proceso periódico en lugar de un broker.",
            body: "El volumen no justificaba Redis ni SQS, y un bloqueo en Postgres da la misma garantía de envío único con mucho menos que operar. Un broker es el camino si el volumen lo pide.",
          },
          {
            title: "Parte de la lógica quedó en las rutas.",
            body: "Pragmático para un desarrollo en solitario. Las reglas realmente difíciles (transiciones de estado, concurrencia, retomar secuencias) están aisladas en módulos puros y con tests.",
          },
        ],
      },
    },
    {
      slug: "dal-santo",
      title: "Sistema de vendedores Dal Santo",
      kind: "App web de pedidos para vendedores, con GPS en cada pedido, que escribe en la base heredada de la fábrica",
      context: "Dal Santo · fábrica de bicicletas (Fire Bird, Raleigh, KTM) · cliente desde dic 2024",
      oneLiner:
        "Modernicé la aplicación de escritorio para Windows que usaban los vendedores y la convertí en una app web para el celular. Cada pedido queda con su ubicación GPS, así la administración ve desde dónde se generó, y los pedidos llegan a la base heredada de la fábrica sin modificarla, aunque esa base esté caída.",
      role: "Desarrollador único, cliente continuo. También hice los tres sitios de marca y la tienda online.",
      period: "Dic 2024 – hoy",
      status: { label: "En producción", live: true },
      metrics: [
        { value: "100 %", label: "de los pedidos con ubicación GPS verificada" },
        { value: "0", label: "cambios al esquema de la base heredada" },
        { value: "Windows → web", label: "app de escritorio reemplazada por una app para el celular" },
      ],
      cardBullets: [
        "Los vendedores cobran viáticos y la administración sospechaba que algunos cargaban pedidos desde su casa. Ahora ningún pedido se guarda sin una ubicación GPS válida, verificada en el servidor.",
        "Una bandeja de salida persistente en lugar de escribir directo en la base de la fábrica: los pedidos se guardan primero en Postgres, así los vendedores siguen vendiendo aunque la fábrica se caiga.",
        "Integrado a un sistema heredado que no podía modificar, respetando su formato histórico exacto sin cortar una operación en marcha.",
      ],
      stack: ["TypeScript", "Next.js", "React", "PostgreSQL", "SQL Server", "Zod", "Tailwind", "Coolify", "Docker"],
      flow: ["Celular + GPS", "Bandeja en Postgres", "Worker de sincronización", "SQL Server heredado"],
      privateNote: "Sistema interno · no es público",
      detail: {
        problem:
          "Dal Santo fabrica bicicletas (Fire Bird, Raleigh y KTM) y las vende al por mayor a distribuidores. Sus vendedores visitan a esos distribuidores y cargan los pedidos en el momento, con una aplicación de escritorio para Windows que ya estaba vieja. A los vendedores se les pagan viáticos, y la administración sospechaba que algunos generaban los pedidos desde su casa y cobraban igual los viajes. La empresa quería un reemplazo moderno que demostrara desde dónde se carga cada pedido. Además tenía que escribir en la base de datos existente de la fábrica sin modificarla, y seguir funcionando cuando esa base no estuviera disponible.",
        role: "Desarrollador único, de punta a punta: el modelo de datos, la sincronización con la base heredada de la fábrica, la app de ventas, las reglas de GPS y antifraude, y el despliegue.",
        decisions: [
          {
            title: "El GPS como regla de negocio en el servidor.",
            body: "Ningún pedido se guarda sin una ubicación válida: el servidor verifica precisión, antigüedad y coherencia de horarios, y la administración ve en cada pedido desde dónde se cargó. Las señales de geolocalización por IP y de VPN marcan anomalías para revisar, pero nunca frenan una venta.",
          },
          {
            title: "Bandeja de salida separada de la base de la fábrica.",
            body: "Los pedidos se guardan primero en mi propia base PostgreSQL, marcados como pendientes, y un proceso en segundo plano los sincroniza con el SQL Server heredado. Un corte de luz en la planta ya no frena las ventas.",
          },
          {
            title: "Integrado a un sistema heredado que no podía tocar.",
            body: "El dueño del sistema original exigió que el esquema quedara intacto, así que la sincronización respeta el formato histórico exacto de la tabla de pedidos: una fila por ítem, los formatos de ID y fecha heredados y los tipos de columna exactos.",
          },
          {
            title: "Idempotencia sin índice en la tabla heredada.",
            body: "Esa tabla no tiene una clave para evitar duplicados, así que guardo un ID de pedido generado por el cliente dentro del registro y lo verifico antes de insertar, respaldado por una restricción UNIQUE de mi lado.",
          },
          {
            title: "Reclamo concurrente de la cola.",
            body: "El worker reclama los pedidos pendientes con FOR UPDATE SKIP LOCKED y una corrida posterior libera lo que quedó trabado. Pensado para varios workers sin envíos dobles.",
          },
          {
            title: "Vinculación de dispositivos con aprobación.",
            body: "Una cookie de dispositivo firmada con HMAC-SHA256. El primer celular de cada vendedor se aprueba solo; los siguientes esperan a que un administrador los valide.",
          },
        ],
        tradeoffs: [
          {
            title: "Dos bases de datos en lugar de una.",
            body: "Tener mi propio Postgres al lado del SQL Server heredado suma piezas, pero es lo que hace al sistema resistente a las caídas de la fábrica y me da mi propio registro de auditoría.",
          },
          {
            title: "Antifraude que marca pero no bloquea.",
            body: "Las diferencias entre IP y GPS o las señales de VPN se registran para revisar en lugar de rechazar el pedido, así un falso positivo nunca frena una venta legítima.",
          },
        ],
      },
    },
    {
      slug: "de-brasi",
      title: "De Brasi Propiedades",
      kind: "Catálogo de propiedades y panel de carga para una inmobiliaria",
      context: "Inmobiliaria · zona norte de Buenos Aires",
      oneLiner:
        "Un catálogo de propiedades autogestionado que reemplazó un sitio lento y viejo y la dependencia de los portales inmobiliarios: un sitio público para los compradores y un panel donde el equipo, sin conocimientos técnicos, carga las propiedades.",
      role: "Desarrollador único, unos dos meses hasta producción.",
      period: "Nov 2025 – 2026",
      status: { label: "En producción", live: true },
      metrics: [
        { value: "8", label: "estados de propiedad en el flujo" },
        { value: "USD/ARS", label: "doble moneda" },
        { value: "~2", label: "meses hasta producción" },
      ],
      cardBullets: [
        "Resolví los archivos huérfanos desde tres lados (limpieza por vencimiento, borrado en dos pasos y un script de conciliación), así el almacenamiento nunca acumula basura.",
        "Los archivos son una entidad propia con máquina de estados, y se suben directo al almacenamiento con una confirmación diferida e idempotente.",
        "Modelo de datos pensado para el negocio: flujo de 8 estados por propiedad, dos monedas y galerías ordenables arrastrando.",
      ],
      stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Cloudflare R2", "sharp", "Google Places", "Tailwind"],
      shots: [
        {
          src: "/work/debrasi-site.jpg",
          alt: "Inicio del sitio de De Brasi: una pileta y un jardín con el título 'Encontrá tu próximo lugar'",
          frame: "browser",
          width: 1440,
          height: 900,
        },
      ],
      links: [{ label: "debrasi.com.ar", href: "https://debrasi.com.ar" }],
      detail: {
        problem:
          "La inmobiliaria tenía un sitio viejo, lento y casi sin funciones, y dependía de los portales inmobiliarios para la mayor parte de sus consultas. Necesitaba su propio catálogo rápido y autogestionado: un sitio público donde los compradores pudieran ver propiedades y consultar, y un panel donde el equipo cargara propiedades y leyera las consultas sin depender de nadie.",
        role: "Desarrollador único, unos dos meses, en producción en debrasi.com.ar. La base visual se generó con v0; todo lo demás es mío: el modelo de datos, la capa de negocio, todas las rutas de la API, la autenticación, el procesamiento de imágenes, la geolocalización, los procesos programados y las herramientas de mantenimiento.",
        decisions: [
          {
            title: "Los archivos como entidad propia.",
            body: "Fotos, planos y videos viven en su propio modelo con una máquina de estados explícita (subiendo, listo, huérfano, borrando, borrado) y borrado lógico, en lugar de URLs colgadas de la fila de la propiedad.",
          },
          {
            title: "Subida directa al almacenamiento con confirmación diferida.",
            body: "El navegador sube directo al almacenamiento con URLs firmadas a una carpeta temporal. Recién al confirmar, el servidor procesa el archivo (rotación, variantes WebP en varios tamaños, imagen borrosa de carga) y lo marca como listo. Las confirmaciones son idempotentes.",
          },
          {
            title: "Lo difícil: los archivos huérfanos.",
            body: "Una limpieza por vencimiento para las subidas abandonadas, un borrado en dos pasos y un script de conciliación que compara todo el almacenamiento contra la base y borra solo los huérfanos reales, dentro de las carpetas del proyecto y en modo prueba por defecto.",
          },
          {
            title: "Geolocalización que no rompe el formulario.",
            body: "La carga de direcciones usa Google Places. Si la API falla, el formulario sigue funcionando y el administrador puede escribir la dirección igual.",
          },
        ],
        tradeoffs: [
          {
            title: "Un solo usuario administrador.",
            body: "La inmobiliaria usa un solo acceso, así que la autenticación es una cookie firmada. Si el equipo crece, el paso siguiente son usuarios en la base de datos.",
          },
          {
            title: "Limpieza programada en lugar de una cola de trabajos.",
            body: "Los borrados de archivos corren por horario, que es más simple de operar a esta escala.",
          },
        ],
      },
    },
  ],
  otherWork: [
    {
      title: "Dal Santo · fábrica de bicicletas",
      items: [
        { name: "Fire Bird", summary: "Sitio de catálogo de la marca: modelos, fichas y dónde comprar.", href: "https://bicicletasfirebird.com.ar" },
        { name: "Raleigh", summary: "Sitio de catálogo de la marca: modelos, fichas y dónde comprar.", href: "https://bicicletasraleigh.com.ar" },
        {
          name: "KTM",
          summary: "Empezó como e-commerce; pasó a catálogo cuando la empresa decidió seguir vendiendo solo al por mayor.",
          href: "https://ktmbikesargentina.com.ar",
        },
        {
          name: "De Bicicletas",
          summary: "Tienda en Tienda Nube para vender las tres marcas directo al público. Desarrollada, por lanzar.",
          note: "Por lanzar",
        },
      ],
    },
    {
      title: "Productos y plataformas",
      items: [
        {
          name: "Rutinas de Bienestar",
          summary: "Plataforma de bienestar: checkout, acceso a cursos y backoffice con indicadores.",
          href: "https://www.rutinasdebienestar.com.ar/",
        },
        {
          name: "Mood",
          summary: "Empresa de construcción modular: catálogo con modelos y planos.",
          note: "En desarrollo",
        },
      ],
    },
    {
      title: "Sitios para clientes",
      items: [
        { name: "Abepol", summary: "Sitio institucional.", href: "https://www.abepol.com.ar/" },
        { name: "Agrícola Marcos Paz", summary: "Sitio de empresa agrícola.", href: "https://www.agricolamp.com/" },
        { name: "Cabinas Rex", summary: "Sitio institucional con catálogo de productos.", href: "https://www.cabinasrex.com.ar/" },
        { name: "Dinámica", summary: "Sitio de estudio con blog autogestionado.", href: "https://dinamicastudio.com.ar/" },
        { name: "Buen Puerto", summary: "Sitio de estudio de diseño.", href: "https://buenpuertodesign.com.ar/" },
      ],
    },
  ],
  skills: [
    {
      title: "Backend y datos",
      skills: ["Node.js", "TypeScript", "PostgreSQL", "Supabase", "Prisma", "SQL Server", "APIs REST", "Procesos en segundo plano", "Zod"],
    },
    {
      title: "Web",
      skills: ["Next.js (App Router)", "React", "Tailwind CSS", "Accesibilidad", "i18n (ES/EN)"],
    },
    {
      title: "Mobile",
      skills: ["Swift / SwiftUI", "Expo / React Native", "Capacitor", "Notificaciones push", "App Store y Google Play"],
    },
    {
      title: "IA",
      skills: ["API de Claude", "Vercel AI SDK", "Embeddings / pgvector", "Evaluaciones de LLM", "Claude Code"],
    },
    {
      title: "Integraciones",
      skills: ["WhatsApp Cloud API", "SMS", "Google Sheets", "Google Places", "Bases de datos heredadas"],
    },
    {
      title: "Infraestructura",
      skills: ["Vercel", "Railway", "Coolify / VPS", "Docker", "Cloudflare R2", "GitHub Actions", "Sentry"],
    },
  ],
  about: {
    body: [
      "Soy desarrollador y vivo en Argentina. Construyo y opero productos completos para pymes y empresas medianas: el modelo de datos, el backend, las apps web y móviles, y la infraestructura donde corren.",
      "Trabajo directo con los dueños, entrego por etapas con criterios de aceptación acordados y dejo cada sistema con tests automáticos, backups y las cuentas a nombre del cliente. Programo con herramientas de IA, con tests y chequeos automáticos que validan cada cambio, lo que permite que un desarrollador entregue lo que antes requería un equipo.",
    ],
    educationTitle: "Formación",
    education: [
      {
        title: "Certified Tech Developer",
        org: "Digital House",
        detail: "2023–2025 · Programa intensivo de desarrollo full stack.",
      },
      {
        title: "Licenciatura en Gestión de Tecnología Informática",
        org: "Universidad Abierta Interamericana (UAI)",
        detail: "En curso, 2025–2028.",
      },
      { title: "Inglés C1", org: "Cambridge CAE" },
    ],
  },
  contact: {
    title: "Contacto",
    body: "Disponible para nuevos proyectos, freelance o de largo plazo. La forma más rápida de contactarme es por email.",
  },
};
