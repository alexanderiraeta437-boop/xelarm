import type { TranslationDictionary } from "./types";

export const es: TranslationDictionary = {
  brand: {
    company: "Xela",
    product: "Xelarm",
    sloganPrimary: "Innovación que te protege",
    sloganSecondary: "Tu seguridad, en tus manos",
  },
  nav: {
    home: "Inicio",
    about: "Acerca de Xela",
    features: "Características",
    download: "Descargar Xelarm",
    login: "Iniciar sesión",
    register: "Crear cuenta",
    openMenu: "Abrir menú de navegación",
    closeMenu: "Cerrar menú de navegación",
  },
  hero: {
    badge: "Ecosistema Xela · Arquitectura v1.0.0",
    title: "Xelarm — Alarmas inteligentes, siempre contigo",
    subtitle: "Tu seguridad, en tus manos",
    description:
      "Precisión cronométrica, ciclos de descanso calibrados al minuto y sincronización segura bajo la ingeniería de Xela. Ajusta el dial en vivo para experimentar la fluidez de nuestra interfaz.",
    ctaDownload: "Descargar APK v1.0.0",
    ctaCreateAccount: "Crear cuenta gratis",
    trustPill1: "Cifrado extremo a extremo",
    trustPill2: "Sin anuncios ni rastreadores",
    trustPill3: "Web + Android APK",
    mockupNightTitle: "Modo Nocturno Xela",
    mockupNightSubtitle: "Vigilancia silenciosa de ciclo",
    mockupNightNextAlarm: "Próxima alarma",
    mockupNightStatus: "Protección activa",
    mockupNightToggle: "Alarma inteligente",
    mockupDialTitle: "Dial Circular de Sueño",
    mockupDialSubtitle: "Arrastra la luna o la campana",
    mockupDialBedtime: "Dormir",
    mockupDialWake: "Despertar",
    mockupDialSleepGoal: "Descanso total",
    mockupDialHoursUnit: "hr",
    mockupDialMinutesUnit: "min",
    mockupDialHint: "Demo interactiva en tiempo real · 24h",
  },
  about: {
    eyebrow: "Ingeniería de Confianza",
    title: "Acerca de Xela",
    lead: "Innovación que te protege en cada segundo del día.",
    storyTitle: "Nuestra historia y propósito",
    storyBody1:
      "Xela nació con una convicción clara: las herramientas cotidianas que custodian tu tiempo y tu descanso merecen la misma rigurosidad técnica que los sistemas críticos de seguridad. Demasiadas aplicaciones de alarma sacrifican la estabilidad, invaden tu privacidad con telemetría innecesaria o fallan cuando más necesitas puntualidad.",
    storyBody2:
      "Xelarm es la materialización de esa filosofía: un ecosistema ligero, visualmente preciso y diseñado para operar con fiabilidad tanto en tu dispositivo Android como en tu panel web de consulta, manteniendo tus horarios bajo tu control absoluto.",
    missionTitle: "Misión de seguridad y puntualidad digital",
    missionBody:
      "Proteger la continuidad de tu rutina mediante interfaces claras, sincronización resiliente y un consumo energético mínimo, garantizando que cada minuto programado responda con exactitud matemática.",
    pillars: {
      encryption: {
        title: "Cifrado y Privacidad Activa",
        badge: "AES-256 / TLS 1.3",
        desc: "Tus credenciales Xela ID y tus programaciones de alarma viajan cifradas y se almacenan con aislamiento estricto de cuenta, sin comercialización ni perfilado publicitario.",
      },
      sync: {
        title: "Sincronización en la Nube",
        badge: "Multi-dispositivo",
        desc: "Consulta tus alarmas activas y verifica el estado de sincronización desde cualquier navegador web mientras tu app Android ejecuta los avisos nativos con puntualidad.",
      },
      battery: {
        title: "Bajo Consumo de Batería",
        badge: "Despertar Nativo",
        desc: "Motor optimizado mediante APIs exactas de programación del sistema operativo para evitar procesos en segundo plano innecesarios durante toda la noche.",
      },
    },
  },
  features: {
    eyebrow: "Capacidades del Ecosistema",
    title: "Características Principales",
    subtitle:
      "Cada módulo de Xelarm combina estética nocturna de alta legibilidad con control táctil preciso.",
    cards: [
      {
        id: "custom-alarms",
        title: "Alarmas personalizables",
        desc: "Configura ciclos de sueño, días recurrentes, etiquetas claras y ventanas suaves de despertar mediante el dial circular de 24 horas.",
        tag: "Precisión",
      },
      {
        id: "realtime-notifications",
        title: "Notificaciones en tiempo real",
        desc: "Alertas locales de alta prioridad en Android con recordatorios previos al horario de dormir y confirmaciones de estado.",
        tag: "Puntualidad",
      },
      {
        id: "multisync",
        title: "Sincronización multidispositivo",
        desc: "Mantén respaldo continuo de tus horarios entre la plataforma web Xela ID y tu aplicación móvil para no perder tu configuración.",
        tag: "Nube Xela",
      },
      {
        id: "max-security",
        title: "Máxima seguridad",
        desc: "Validación robusta de sesiones, arquitectura libre de trackers de terceros y control total de tus datos desde tu cuenta.",
        tag: "Protección",
      },
      {
        id: "modern-ui",
        title: "Interfaz moderna",
        desc: "Superficies translúcidas oscuras diseñadas para evitar deslumbramiento nocturno y tipografía tabular sin saltos visuales.",
        tag: "UX Nocturna",
      },
      {
        id: "web-and-apk",
        title: "Disponible en Web y APK",
        desc: "Portal web accesible desde cualquier equipo y paquete Android APK oficial firmado para ejecución nativa sin intermediarios.",
        tag: "Multiplataforma",
      },
    ],
    comparison: {
      eyebrow: "Transparencia Funcional",
      title: "Versión Web vs. App Android APK",
      subtitle:
        "Conoce exactamente qué puedes gestionar desde el portal web y qué funciones nativas desbloquea la app Android.",
      colFeature: "Funcionalidad",
      colWeb: "Versión Web",
      colApk: "App Android APK",
      badgeIncluded: "Incluido",
      badgeApkOnly: "Nativo APK",
      rows: [
        {
          feature: "Información oficial de Xela y guía de producto",
          detail: "Documentación, arquitectura y centro legal",
          web: true,
          apk: true,
        },
        {
          feature: "Descarga directa del instalador APK v1.0.0",
          detail: "Verificación de requisitos y guía paso a paso",
          web: true,
          apk: false,
        },
        {
          feature: "Creación y gestión de cuenta Xela ID",
          detail: "Registro seguro y control de sesión",
          web: true,
          apk: true,
        },
        {
          feature: "Consulta de alarmas y estado de sincronización",
          detail: "Supervisión remota de horarios respaldados",
          web: true,
          apk: true,
        },
        {
          feature: "Crear, editar y activar alarmas nativas",
          detail: "Programación exacta en el sistema Android",
          web: false,
          apk: true,
        },
        {
          feature: "Cronómetro y Temporizador de precisión",
          detail: "Medición con marcas de vuelta y alertas instantáneas",
          web: false,
          apk: true,
        },
        {
          feature: "Calendario, Recordatorios y Estadísticas de sueño",
          detail: "Historial de cumplimiento y métricas semanales",
          web: false,
          apk: true,
        },
        {
          feature: "Notificaciones locales de alta prioridad",
          detail: "Disparo sonoro incluso sin conexión a internet",
          web: false,
          apk: true,
        },
      ],
    },
  },
  apkModal: {
    badge: "Instalador Oficial Android",
    title: "Descargar Xelarm APK v1.0.0",
    subtitle:
      "Sigue esta guía verificada para instalar Xelarm de forma segura en tu teléfono Android.",
    versionLabel: "Versión",
    sizeLabel: "Tamaño estimado",
    minAndroidLabel: "Requisito mínimo",
    packageLabel: "Identificador",
    shaLabel: "Firma SHA-256",
    stepsTitle: "Guía paso a paso de instalación",
    steps: [
      {
        title: "1. Descarga el paquete oficial",
        desc: "Guarda el archivo xelarm-v1.0.0.apk en la carpeta Descargas de tu dispositivo Android.",
      },
      {
        title: "2. Habilita orígenes confiables",
        desc: "Al abrir el archivo, Android solicitará permiso para 'Instalar aplicaciones desconocidas' desde tu navegador o gestor de archivos. Actívalo únicamente para esta instalación.",
      },
      {
        title: "3. Concede permisos de alarma exacta",
        desc: "Al iniciar Xelarm, permite las notificaciones y el permiso de 'Alarmas y recordatorios' y desactiva la optimización agresiva de batería para garantizar puntualidad absoluta.",
      },
    ],
    noticeTitle: "Estado de compilación — Paso 1",
    noticeBody:
      "Esta entrega corresponde al Portal Web Público (Paso 1). El paquete binario APK firmado se generará y vinculará al completar la compilación nativa Android con Capacitor en el Paso 3.",
    downloadBtn: "Generar enlace de descarga v1.0.0",
    downloadingMsg:
      "Preparando manifiesto de compilación Xelarm v1.0.0 (com.xela.xelarm). Disponible tras el empaquetado nativo del Paso 3.",
    closeBtn: "Cerrar guía",
  },
  auth: {
    backHome: "Volver al inicio",
    phaseNote: "Interfaz validada · Conexión con servidor Xela ID prevista para el Paso 2.",
    emailLabel: "Correo electrónico",
    emailPlaceholder: "nombre@correo.com",
    passwordLabel: "Contraseña",
    passwordPlaceholder: "Mínimo 8 caracteres",
    showPassword: "Mostrar contraseña",
    hidePassword: "Ocultar contraseña",
    fullNameLabel: "Nombre completo",
    fullNamePlaceholder: "Ej. Sofía Mendoza",
    confirmPasswordLabel: "Confirmar contraseña",
    confirmPasswordPlaceholder: "Repite tu contraseña",
    errors: {
      emailInvalid: "Ingresa un correo electrónico válido (ej. usuario@dominio.com).",
      passwordTooShort: "La contraseña debe tener al menos 8 caracteres.",
      passwordMismatch: "Las contraseñas no coinciden.",
      nameRequired: "Ingresa tu nombre completo (mínimo 2 caracteres).",
      legalRequired: "Debes aceptar los documentos legales para continuar.",
    },
    strength: {
      label: "Seguridad de contraseña",
      weak: "Débil",
      fair: "Regular",
      good: "Buena",
      strong: "Fuerte",
      rules: {
        length: "Al menos 8 caracteres",
        upperLower: "Mayúsculas y minúsculas",
        number: "Al menos un número",
        symbol: "Un carácter especial (!@#$%)",
      },
    },
    login: {
      title: "Iniciar sesión en Xela ID",
      subtitle: "Accede para consultar tus alarmas sincronizadas y el estado de tus dispositivos.",
      rememberMe: "Mantener sesión en este dispositivo",
      forgotPassword: "¿Olvidaste tu contraseña?",
      submitBtn: "Iniciar sesión",
      noAccount: "¿Aún no tienes cuenta Xela ID?",
      createLink: "Crear cuenta gratis",
      previewTitle: "Validación local completada",
      previewBody:
        "Tus credenciales pasaron la validación en tiempo real. La autenticación real con la nube de Xela se activará en el Paso 2.",
    },
    register: {
      title: "Crear cuenta Xela ID",
      subtitle: "Protege tus horarios con sincronización cifrada entre la web y tu app Android.",
      legalPrefix: "He leído y acepto los ",
      legalTerms: "Términos y Condiciones",
      legalAnd: ", la ",
      legalPrivacy: "Política de Privacidad",
      legalCookies: "Política de Cookies",
      legalSuffix: " de Xela / Xelarm.",
      submitBtn: "Crear cuenta gratis",
      hasAccount: "¿Ya tienes una cuenta Xela ID?",
      loginLink: "Iniciar sesión",
      previewTitle: "Registro verificado en modo vista previa",
      previewBody:
        "Todos los campos y el consentimiento legal fueron validados correctamente. El alta definitiva en base de datos se habilitará en el Paso 2.",
    },
  },
  cookiesBanner: {
    title: "Control de privacidad y cookies en Xelarm",
    description:
      "Utilizamos almacenamiento local esencial para recordar tu sesión e idioma preferido. Puedes aceptar todas las categorías, limitarte a las esenciales o personalizar tu elección en cualquier momento.",
    policyLink: "Leer Política de Cookies",
    acceptAll: "Aceptar todas",
    onlyEssential: "Solo esenciales",
    customize: "Personalizar cookies",
    modalTitle: "Preferencias de Cookies y Almacenamiento",
    modalSubtitle:
      "Configura qué categorías deseas autorizar en este navegador. Tu selección se guarda localmente y puedes cambiarla cuando lo necesites.",
    savePrefs: "Guardar preferencias",
    alwaysActive: "Siempre activas",
    categories: {
      technical: {
        title: "Cookies Técnicas y de Sesión",
        desc: "Indispensables para la estabilidad de navegación, seguridad de formularios y almacenamiento de tu consentimiento de privacidad.",
      },
      language: {
        title: "Preferencias de Idioma (ES / EN)",
        desc: "Permiten recordar automáticamente tu selección de idioma entre visitas sin necesidad de volver a configurarla.",
      },
      analytics: {
        title: "Analítica Técnica Anonimizada",
        desc: "Métricas agregadas y sin identificación personal sobre rendimiento de interfaz y estabilidad de carga para mejorar Xelarm.",
      },
    },
  },
  footer: {
    tagline: "Innovación que te protege · Tu seguridad, en tus manos.",
    productTitle: "Ecosistema Xelarm",
    legalTitle: "Marco Legal y Privacidad",
    links: {
      terms: "Términos y Condiciones",
      privacy: "Política de Privacidad",
      cookies: "Política de Cookies",
      cookieSettings: "Configurar cookies",
    },
    rights: "© 2026 Xela. Todos los derechos reservados sobre Xela y Xelarm.",
    phaseBadge: "Entrega Paso 1 · Portal Web & Sistema Legal",
  },
  legalPages: {
    lastUpdatedLabel: "Última actualización:",
    lastUpdatedDate: "8 de diciembre de 2026",
    backToHome: "Volver a Xelarm",
    tableOfContents: "Índice de secciones",
    terms: {
      badge: "Documento Legal Vinculante",
      title: "Términos y Condiciones de Uso",
      subtitle:
        "Condiciones generales que rigen el acceso y uso del portal web de Xelarm, las cuentas Xela ID y la aplicación móvil desarrollada por Xela.",
      sections: [
        {
          id: "objeto",
          title: "1. Objeto del servicio Xelarm",
          paragraphs: [
            "Los presentes Términos y Condiciones regulan el acceso, navegación y utilización de la plataforma digital Xelarm (en adelante, el 'Servicio'), operada y desarrollada bajo la marca tecnológica Xela. El Servicio comprende el portal web informativo y de consulta, el sistema de identidad unificada Xela ID y, en su despliegue nativo, la aplicación Android Xelarm.",
            "Xelarm ha sido diseñado como una herramienta de gestión personal del tiempo, programación de alarmas inteligentes, planificación de ciclos de descanso y sincronización de horarios entre dispositivos autorizados por el usuario.",
          ],
        },
        {
          id: "registro",
          title: "2. Registro y seguridad de cuenta Xela ID",
          paragraphs: [
            "Para acceder a las funcionalidades de respaldo y sincronización en la nube, el usuario deberá crear una cuenta Xela ID proporcionando un correo electrónico válido y una contraseña robusta. El usuario declara que toda la información facilitada es veraz, exacta y se mantiene actualizada.",
            "La custodia de las credenciales de acceso es responsabilidad exclusiva del titular de la cuenta. Xela recomienda utilizar contraseñas únicas y no compartir el acceso con terceros. Cualquier actividad realizada desde una sesión autenticada se presumirá efectuada por su titular, salvo notificación previa de compromiso de seguridad.",
          ],
          bullets: [
            "El usuario debe ser mayor de 14 años o contar con autorización verificable de su representante legal según la legislación local aplicable.",
            "Xela se reserva la facultad de suspender temporalmente cuentas ante indicios fundados de automatización abusiva, intrusión o suplantación de identidad.",
          ],
        },
        {
          id: "propiedad",
          title: "3. Propiedad intelectual e industrial de Xela",
          paragraphs: [
            "Todos los elementos que integran Xelarm —incluyendo, de forma enunciativa y no limitativa, el código fuente, los gráficos vectoriales SVG (el emblema de escudo de Xelarm, la luna creciente y el dial circular interactivo), el diseño de interfaz, las hojas de estilo, la arquitectura de software, los textos, las marcas denominativas 'Xela' y 'Xelarm', y los lemas 'Innovación que te protege' y 'Tu seguridad, en tus manos'— son propiedad exclusiva de Xela o cuentan con licencia legítima de uso.",
            "Queda prohibida la reproducción total o parcial, ingeniería inversa, redistribución comercial del paquete APK modificado o explotación de la identidad visual de Xela sin autorización previa y por escrito.",
          ],
        },
        {
          id: "uso-permitido",
          title: "4. Uso permitido y prohibiciones",
          paragraphs: [
            "El usuario se compromete a utilizar Xelarm exclusivamente para fines personales, legítimos y conformes a la buena fe. No está permitido emplear el Servicio para sobrecargar deliberadamente la infraestructura, eludir mecanismos de autenticación o distribuir copias alteradas del instalador Android fuera de los canales oficiales de Xela.",
          ],
        },
        {
          id: "disponibilidad",
          title: "5. Disponibilidad, mantenimiento y evolución",
          paragraphs: [
            "Xela aplica estándares elevados de disponibilidad y resiliencia para mantener el portal web y los servicios de sincronización operativos de forma continua. No obstante, podrán producirse interrupciones programadas por mantenimiento técnico, actualizaciones de seguridad o causas de fuerza mayor ajenas al control razonable de Xela.",
          ],
        },
        {
          id: "limitacion-responsabilidad",
          title: "6. Cláusula explícita de limitación de responsabilidad (Alarmas Críticas)",
          highlight:
            "ADVERTENCIA CRÍTICA DE USO: Xelarm es una herramienta de asistencia digital personal y no sustituye dispositivos médicos, sistemas de emergencia, equipos de seguridad industrial ni mecanismos redundantes de aviso crítico.",
          paragraphs: [
            "El usuario comprende y acepta expresamente que la ejecución puntual de cualquier alarma en un dispositivo móvil o navegador web depende de factores hardware y del sistema operativo fuera del control directo de Xela. En particular, Xela no será responsable por retrasos, silenciamiento o fallos de disparo de alarmas derivados de:",
          ],
          bullets: [
            "Agotamiento total de la batería, apagado del dispositivo o fallos eléctricos del terminal.",
            "Activación de modos de ahorro extremo de energía, optimización agresiva de batería del fabricante (OEM) o restricciones en segundo plano de Android.",
            "Denegación o revocación por parte del usuario de permisos esenciales del sistema operativo Android, tales como 'Alarmas y recordatorios exactos', 'Notificaciones' o 'Superposición sobre otras aplicaciones'.",
            "Configuraciones del sistema como 'No molestar', volumen multimedia/alarma silenciado, actualizaciones automáticas del sistema operativo durante la noche o fallos de red en sincronizaciones pendientes.",
          ],
        },
        {
          id: "modificaciones",
          title: "7. Modificaciones de los Términos",
          paragraphs: [
            "Xela podrá actualizar estos Términos y Condiciones cuando incorpore nuevas capacidades (como el despliegue de sincronización en la nube o la aplicación nativa Android) o para adaptarse a cambios normativos. Las modificaciones relevantes se notificarán con antelación razonable a través del portal web o mediante aviso en la cuenta Xela ID.",
          ],
        },
        {
          id: "legislacion",
          title: "8. Legislación aplicable y jurisdicción",
          paragraphs: [
            "Estos Términos se interpretarán de conformidad con los principios generales de contratación digital y la normativa vigente de protección al consumidor y comercio electrónico aplicable al domicilio operativo del usuario o de Xela, sometiéndose cualquier controversia a los tribunales competentes correspondientes tras agotar una vía de resolución amistosa.",
          ],
        },
      ],
    },
    privacy: {
      badge: "Protección de Datos Personales",
      title: "Política de Privacidad",
      subtitle:
        "Transparencia absoluta sobre cómo Xela recopila, cifra, utiliza y protege tu información dentro del ecosistema Xelarm.",
      sections: [
        {
          id: "responsable",
          title: "1. Responsable del tratamiento",
          paragraphs: [
            "El responsable del tratamiento de los datos personales recabados a través del portal web y de la aplicación Xelarm es Xela, titular del producto Xelarm ('Innovación que te protege'). Para cualquier consulta relacionada con privacidad, puedes dirigirte a través de los canales oficiales de soporte de Xela habilitados dentro de tu cuenta.",
          ],
        },
        {
          id: "datos-recopilados",
          title: "2. Datos que recopilamos",
          paragraphs: [
            "Xelarm aplica el principio de minimización estricta de datos: únicamente solicitamos y procesamos la información estrictamente necesaria para prestar el servicio de alarma inteligente y sincronización.",
          ],
          bullets: [
            "Datos identificativos de cuenta Xela ID: nombre visible o alias y dirección de correo electrónico.",
            "Identificadores técnicos internos: identificador único de usuario (UUID) y tokens de sesión cifrados.",
            "Datos funcionales de programación: horarios de dormir y despertar, días de recurrencia, etiquetas de alarmas sincronizadas y estado de activación.",
            "Preferencias de interfaz: idioma seleccionado (Español o Inglés) y preferencias de consentimiento de almacenamiento local.",
          ],
        },
        {
          id: "finalidad",
          title: "3. Finalidad y base jurídica del tratamiento",
          paragraphs: [
            "Tus datos se utilizan exclusivamente para: (a) crear y autenticar tu cuenta Xela ID; (b) sincronizar tus configuraciones de alarmas entre el portal web y tu dispositivo Android; (c) preservar la seguridad técnica e integridad del servicio; y (d) recordar tu idioma y preferencias de privacidad.",
            "Xela NO vende, alquila ni cede tus datos personales a redes publicitarias, corredores de datos ni terceros ajenos a la infraestructura técnica indispensable para operar el servicio.",
          ],
        },
        {
          id: "cifrado-seguridad",
          title: "4. Cifrado y medidas de seguridad de almacenamiento",
          paragraphs: [
            "Todas las comunicaciones entre tu dispositivo y los servicios de Xela emplean cifrado en tránsito mediante TLS 1.3. Las contraseñas se procesan exclusivamente mediante algoritmos criptográficos de hash unidireccional con sal única, por lo que ningún miembro de Xela puede visualizar tu contraseña en texto plano.",
            "Los registros de horarios sincronizados cuentan con controles de aislamiento por identificador de usuario y copias de respaldo cifradas en reposo (AES-256).",
          ],
        },
        {
          id: "derechos",
          title: "5. Derechos del usuario (ARCO y eliminación definitiva)",
          paragraphs: [
            "Como titular de tus datos, conservas en todo momento el control pleno sobre tu información y puedes ejercer los siguientes derechos:",
          ],
          bullets: [
            "Acceso: consultar qué datos personales y horarios sincronizados constan asociados a tu cuenta Xela ID.",
            "Rectificación: actualizar tu nombre visible, correo electrónico o configuraciones incorrectas.",
            "Eliminación definitiva (Derecho al olvido): solicitar el borrado total e irreversible de tu cuenta Xela ID y de todas las alarmas sincronizadas asociadas.",
            "Oposición y Portabilidad: limitar tratamientos opcionales (como analítica técnica) y exportar tus programaciones en formato estructurado.",
          ],
        },
        {
          id: "retencion",
          title: "6. Plazos de retención de datos",
          paragraphs: [
            "Conservaremos los datos de tu cuenta y tus alarmas sincronizadas mientras mantengas activa tu relación con Xelarm. Si solicitas la eliminación definitiva de tu cuenta, tus datos personales se purgarán de los sistemas activos en un plazo máximo de 30 días naturales, salvo obligación legal específica de conservación.",
            "Los datos almacenados exclusivamente de forma local en tu navegador (como el idioma o el estado del banner de cookies) permanecen bajo tu control y puedes eliminarlos al instante limpiando el almacenamiento del navegador.",
          ],
        },
      ],
    },
    cookies: {
      badge: "Almacenamiento Local y Cookies",
      title: "Política de Cookies",
      subtitle:
        "Detalle técnico completo de las cookies y claves de localStorage empleadas por Xelarm, su finalidad exacta y cómo gestionarlas.",
      sections: [
        {
          id: "que-son",
          title: "1. ¿Qué son las cookies y el almacenamiento local (localStorage)?",
          paragraphs: [
            "Las cookies son pequeños archivos de texto que un sitio web solicita almacenar en tu navegador para recordar información entre páginas o visitas. De forma complementaria, las aplicaciones web modernas utilizan almacenamiento local del navegador (localStorage), un espacio seguro dentro de tu propio dispositivo que permite guardar preferencias como el idioma o la configuración de privacidad sin enviar datos innecesarios en cada petición de red.",
            "En Xelarm priorizamos un enfoque minimalista y transparente: no utilizamos cookies publicitarias ni rastreadores de terceros entre sitios web.",
          ],
        },
        {
          id: "categorias",
          title: "2. Categorías utilizadas en Xelarm",
          paragraphs: [
            "Agrupamos el almacenamiento en tres categorías claras que puedes revisar y modificar en cualquier momento desde el enlace 'Configurar cookies' situado en el pie de página:",
          ],
          bullets: [
            "Técnicas / Sesión (Esenciales): necesarias para garantizar la seguridad de los formularios, la estabilidad de la interfaz y recordar tu decisión en el banner de consentimiento.",
            "Preferencias de Idioma (Funcionales): memorizan si prefieres visualizar Xelarm en Español (ES) o Inglés (EN).",
            "Analítica Técnica (Opcional): únicamente si la autorizas expresamente, registra métricas anónimas de rendimiento y tiempos de carga para optimizar la aplicación.",
          ],
        },
        {
          id: "inventario",
          title: "3. Inventario detallado de cookies y claves localStorage",
          paragraphs: [
            "La siguiente tabla enumera cada clave técnica que Xelarm utiliza o reserva dentro del ecosistema web:",
          ],
        },
      ],
      tableHeaders: {
        name: "Nombre / Clave",
        storage: "Mecanismo",
        category: "Categoría",
        purpose: "Finalidad técnica",
        duration: "Duración",
      },
      inventory: [
        {
          name: "xelarm_cookie_consent",
          storageType: "localStorage",
          category: "Técnica / Esencial",
          purpose:
            "Almacena tus preferencias de cookies (esenciales, idioma, analítica) y la fecha del consentimiento.",
          duration: "Persistente (hasta limpieza manual)",
        },
        {
          name: "xelarm_locale",
          storageType: "localStorage",
          category: "Preferencias de Idioma",
          purpose:
            "Guarda el idioma elegido ('es' o 'en') para aplicar el cambio instantáneo sin recargar.",
          duration: "Persistente (si autorizas Preferencias)",
        },
        {
          name: "xelarm_session_token",
          storageType: "Cookie HttpOnly (Paso 2)",
          category: "Técnica / Sesión",
          purpose:
            "Reservada para mantener la sesión autenticada de tu cuenta Xela ID de forma segura.",
          duration: "Sesión / 7 días",
        },
        {
          name: "xelarm_perf_metrics",
          storageType: "localStorage",
          category: "Analítica (Opcional)",
          purpose:
            "Registra tiempos agregados de renderizado de los componentes interactivos sin datos personales.",
          duration: "30 días (solo si aceptas Analítica)",
        },
      ],
      browsersTitle: "4. Cómo desactivar o eliminar cookies y localStorage en tu navegador",
      browsers: [
        {
          name: "Google Chrome / Chromium / Brave",
          instructions:
            "Configuración > Privacidad y seguridad > Datos de sitios y cookies de terceros > Ver todos los datos y permisos de sitios > busca este dominio y selecciona Eliminar.",
        },
        {
          name: "Mozilla Firefox",
          instructions:
            "Ajustes > Privacidad y seguridad > Cookies y datos del sitio > Administrar datos > selecciona el sitio de Xelarm y pulsa Eliminar seleccionados.",
        },
        {
          name: "Safari (macOS e iOS)",
          instructions:
            "Ajustes o Preferencias > Privacidad > Gestionar datos de sitios web > busca Xelarm y selecciona Eliminar.",
        },
        {
          name: "Microsoft Edge",
          instructions:
            "Configuración > Cookies y permisos del sitio > Administrar y eliminar cookies y datos del sitio > Ver todas las cookies y datos del sitio.",
        },
      ],
    },
  },
};
