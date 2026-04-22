const es = {
  // Sidebar
  sidebar: {
    inicio:       "Inicio",
    classes:      "Clases",
    assignments:  "Tareas",
    chat:         "Chat",
    organization: "Organización",
    students:     "Estudiantes",
    settings:     "Ajustes",
    manage:       "Administrar",
    learn:        "Aprender",
    account:      "Cuenta",
    createClass:  "Crear clase",
    collapse:     "Contraer menú",
    expand:       "Expandir menú",
  },

  // Profile dropdown
  profile: {
    viewProfile: "Ver perfil",
    settings:    "Ajustes",
    signOut:     "Cerrar sesión",
  },

  // Top bar
  topbar: {
    searchPlaceholder: "Buscar clases, tareas…",
    notifications:     "Notificaciones",
  },

  // Common
  common: {
    save:       "Guardar",
    cancel:     "Cancelar",
    edit:       "Editar",
    delete:     "Eliminar",
    create:     "Crear",
    submit:     "Enviar",
    loading:    "Cargando…",
    language:   "Idioma",
    spanish:    "Español",
    english:    "Inglés",
    teacher:    "Profesor",
    student:    "Estudiante",
    role:       "Rol",
    search:     "Buscar",
    viewAll:    "Ver todo",
    back:       "Volver",
    days:       "días",
    day:        "día",
    daysLeft:   "días restantes",
    dueToday:   "Vence hoy",
    overdue:    "Vencida",
    urgent:     "Urgente",
    pending:    "Pendiente",
  },

  // Dashboard / Inicio
  dashboard: {
    welcome:              "Bienvenido de nuevo",
    subtitleStudent:      (n: number) => `Tienes ${n} tareas pendientes este mes.`,
    subtitleTeacher:      (n: number) => `Tienes ${n} tareas por revisar.`,
    enrolledClasses:      "Clases inscritas",
    pendingTasks:         "Tareas pendientes",
    upcomingDeadlines:    "Próximas fechas límite",
    pendingTasksTitle:    "Tareas pendientes",
    recentSubmissions:    "Entregas recientes",
    pendingReview:        "pendientes de revisar",
    yourClasses:          "Tus clases",
    manageAll:            "Administrar todas",
    allCaughtUp:          "¡Todo al día!",
    students:             "estudiantes",
    topics:               "temas",
  },

  // Landing
  landing: {
    // Nav
    navFeatures:    "Características",
    navHowItWorks:  "Cómo funciona",
    navForTeachers: "Para profesores",
    navForStudents: "Para estudiantes",
    login:          "Iniciar sesión",
    getStarted:     "Comenzar",

    // Hero
    heroBadge:       "La nueva forma de aprender y enseñar en línea",
    heroTitle1:      "La escuela virtual",
    heroTitle2:      "que tus clases merecen",
    heroSubtitle:    "MarHub reúne clases, tareas, calificaciones y comunicación entre profesores y estudiantes en un solo lugar. Moderno, sencillo y diseñado para cómo estudias hoy.",
    heroCtaPrimary:  "Empezar gratis",
    heroCtaSecondary:"Ver cómo funciona",
    trustedBy:       (students: number, teachers: number) => `Usado por más de ${students.toLocaleString('es')} estudiantes y ${teachers}+ profesores`,

    // Features
    featuresEyebrow:    "Características",
    featuresTitle:      "Todo lo que tu aula necesita",
    featuresSubtitle:   "Herramientas pensadas para profesores y estudiantes en entornos virtuales reales.",

    classesFeatureTitle: "Clases organizadas",
    classesFeatureDesc:  "Cada clase tiene sus propios temas, materiales y tareas. Los profesores publican contenido y los estudiantes acceden cuando lo necesiten.",
    assignFeatureTitle:  "Tareas con fechas claras",
    assignFeatureDesc:   "Los estudiantes entregan desde el navegador, los profesores califican y comentan. Las fechas límite se ven en el calendario.",
    calendarFeatureTitle:"Calendario integrado",
    calendarFeatureDesc: "Un calendario mensual con todas las entregas marcadas. Rojo para lo urgente, verde para lo que ya entregaste.",
    chatFeatureTitle:    "Chat con profesores",
    chatFeatureDesc:     "Preguntas fuera del aula, aclaración de dudas o retroalimentación: todo en mensajes directos con tus profesores.",
    rolesFeatureTitle:   "Roles diferenciados",
    rolesFeatureDesc:    "La interfaz cambia según seas estudiante o profesor. Cada quien ve exactamente lo que necesita para su trabajo.",
    progressFeatureTitle:"Progreso visible",
    progressFeatureDesc: "Califica­ciones, entregas a tiempo y porcentaje de avance. Siempre sabes dónde estás parado.",

    // Classes section
    classesEyebrow:  "Clases",
    classesTitle:    "Una clase, un espacio de aprendizaje",
    classesSubtitle: "Cada clase agrupa temas, materiales y tareas. Los estudiantes siguen el ritmo, los profesores publican contenido nuevo cuando lo necesitan.",
    classesBullet1:  "Temas con lecciones, videos y documentos",
    classesBullet2:  "Tareas vinculadas directamente a cada tema",
    classesBullet3:  "Progreso personal por clase y por estudiante",

    // Assignments section
    assignmentsEyebrow:   "Tareas",
    assignmentsTitle:     "Entrega, califica, retroalimenta",
    assignmentsSubtitle:  "Los estudiantes envían su trabajo desde cualquier dispositivo. Los profesores revisan, ponen calificación y dejan notas personalizadas.",
    assignmentsBullet1:   "Subida de archivos y respuestas escritas",
    assignmentsBullet2:   "Calificación sobre 100 con comentarios del profesor",
    assignmentsBullet3:   "Indicadores visuales para fechas urgentes y vencidas",

    // Dashboard preview
    dashboardEyebrow:  "Dashboard",
    dashboardTitle:    "Todo lo importante, al abrir la app",
    dashboardSubtitle: "Tareas pendientes a la izquierda, calendario a la derecha. Así de simple. Nada de abrir cinco pestañas para saber qué hacer hoy.",

    // How it works
    howItWorksEyebrow:  "Cómo funciona",
    howItWorksTitle:    "Empieza en minutos",
    howItWorksSubtitle: "Ya sea que seas estudiante o profesor, en tres pasos estás dentro.",
    step1Title:         "Crea tu cuenta",
    step1Desc:          "Regístrate eligiendo tu rol: estudiante o profesor. Sin tarjetas ni configuración complicada.",
    step2Title:         "Entra a tus clases",
    step2Desc:          "Los estudiantes se unen con un código. Los profesores crean clases y suben el primer tema en minutos.",
    step3Title:         "Aprende o enseña",
    step3Desc:          "Todas las herramientas están donde deben estar: tareas, calendario, chat y materiales organizados.",

    // Auth section
    authEyebrow:        "Empieza ahora",
    authTitleLogin:     "Bienvenido de nuevo",
    authTitleRegister:  "Únete a MarHub hoy",
    authSubtitleLogin:  "Inicia sesión y continúa tu aprendizaje.",
    authSubtitleRegister: "Crea tu cuenta y empieza tu camino.",
    authTabLogin:       "Iniciar sesión",
    authTabRegister:    "Registrarse",
    authIam:            "Soy",
    authFullName:       "Nombre completo",
    authFullNamePh:     "Alex García",
    authEmail:          "Correo electrónico",
    authEmailPh:        "tu@correo.com",
    authPassword:       "Contraseña",
    authPasswordPh:     "Al menos 6 caracteres",
    authPasswordPhLogin:"Tu contraseña",
    authLoginBtn:       "Iniciar sesión en MarHub",
    authRegisterBtn:    "Crear cuenta",
    authLoading:        "Un momento…",
    authNoAccount:      "¿No tienes cuenta?",
    authHaveAccount:    "¿Ya tienes cuenta?",
    authSignUpLink:     "Regístrate",
    authLoginLink:      "Inicia sesión",
    authBackHome:       "Volver al inicio",
    authErrorFields:    "Por favor completa todos los campos.",
    authErrorName:      "Por favor ingresa tu nombre.",
    authErrorPassword:  "La contraseña debe tener al menos 6 caracteres.",
    authErrorGeneric:   "Algo salió mal. Inténtalo de nuevo.",

    // Footer
    footerRights: "Todos los derechos reservados.",
  },

  // Settings
  settings: {
    title:               "Ajustes",
    subtitle:            "Administra las preferencias de tu cuenta",
    profileTab:          "Perfil",
    notificationsTab:    "Notificaciones",
    appearanceTab:       "Apariencia",
    languageTab:         "Idioma",
    securityTab:         "Seguridad",

    profileTitle:        "Perfil",
    profileSubtitle:     "Actualiza tu información personal",
    changeAvatar:        "Cambiar avatar",
    avatarHint:          "JPG, PNG hasta 2MB",
    firstName:           "Nombre",
    lastName:            "Apellido",
    email:               "Correo electrónico",
    bio:                 "Biografía",
    bioOptional:         "(opcional)",
    bioPlaceholder:      "Cuéntanos un poco sobre ti…",
    saveChanges:         "Guardar cambios",
    saved:               "¡Guardado!",

    notificationsTitle:    "Notificaciones",
    notificationsSubtitle: "Elige cómo quieres recibir avisos",
    emailNotif:            "Notificaciones por correo",
    emailNotifSub:         "Recibe avisos por correo electrónico",
    pushNotif:             "Notificaciones push",
    pushNotifSub:          "Notificaciones en el navegador",
    deadlineNotif:         "Recordatorios de fechas",
    deadlineNotifSub:      "Recibe aviso antes de las fechas límite",
    gradeNotif:            "Actualizaciones de calificaciones",
    gradeNotifSub:         "Cuando un profesor califique tu trabajo",

    appearanceTitle:    "Apariencia",
    appearanceSubtitle: "Personaliza la apariencia de MarHub",
    theme:              "Tema",
    themeDark:          "Oscuro",
    themeLight:         "Claro",
    themeSystem:        "Sistema",
    appearanceNote:     "MarHub usa un tema oscuro optimizado para sesiones largas. Más temas próximamente.",

    languageTitle:    "Idioma",
    languageSubtitle: "Elige tu idioma preferido",

    securityTitle:    "Seguridad",
    securitySubtitle: "Administra tu contraseña y seguridad",
    currentPassword:  "Contraseña actual",
    newPassword:      "Nueva contraseña",
    confirmPassword:  "Confirmar contraseña",
    currentPasswordPh:"Contraseña actual",
    newPasswordPh:    "Al menos 6 caracteres",
    confirmPasswordPh:"Repite la contraseña nueva",
    updatePassword:   "Actualizar contraseña",
  },
};

export default es;
export type Translations = typeof es;
