import type { EnDict } from './en';

export const es: EnDict = {
  common: {
    siteTitle: 'Miqueas Moreno, Desarrollador Fullstack',
    skipToContent: 'Saltar al contenido',
  },
  nav: {
    items: [
      { id: 'hero', label: 'Intro' },
      { id: 'coder', label: 'Coder' },
      { id: 'projects', label: 'Producciones' },
      { id: 'contact', label: 'Contacto' },
    ],
    ariaTop: 'Volver arriba',
    ariaLang: 'Cambiar a inglés',
  },
  hero: {
    title: 'Desarrollador Fullstack',
    tagline: 'todo por Miqueas Moreno',
    subtitle:
      'Construyo productos web de punta a punta: backend, frontend y los detalles que la gente sí nota.',
    ctaContact: 'Contáctame',
    portraitAlt: 'Retrato de Miqueas Moreno',
  },
  demo: {
    bootline: 'ejecutando miqueas.intro',
    greeting:
      'SALUDOS A CODERS + RECRUITERS + CLIENTES + CURIOSOS ++ ESTA PÁGINA SE MANEJA CON TECLADO ++ J/K PARA MOVERTE · L PARA ENGLISH · CTRL+K PARA COMANDOS ++ NINGÚN TRACKER FUE DAÑADO ++ ',
    greetingTouch:
      'SALUDOS A CODERS + RECRUITERS + CLIENTES + CURIOSOS ++ DESLIZA · TOCA · EXPLORA ++ NINGÚN TRACKER FUE DAÑADO ++ ',
    greetinx:
      'GREETINX PARA · LOS PACIENTES · LOS CURIOSOS · LOS QUE PULSARON UNA TECLA · Y PARA TI · ',
    greetinxTouch:
      'GREETINX PARA · LOS PACIENTES · LOS CURIOSOS · LOS QUE SCROLLEARON · Y PARA TI · ',
    parts: {
      coder: 'Parte 01 · El Coder',
      productions: 'Parte 02 · Las Producciones',
      contact: 'Parte 03 · Contacto',
    },
    maker: 'el autor · argentina',
    unreleased: 'Sin estrenar',
    wipNote: 'aún en la sala de código de la party',
    channel: 'Canal',
    handle: 'Handle',
    status: 'Estado',
    statusOnline: 'En línea',
    statusSoon: 'Pronto',
    actions: 'Acciones',
    endLine: 'FIN DE LA DEMO',
  },
  keyboardGuide: {
    title: 'Controles',
    intro: 'Este sitio se maneja con teclado. Pruébalas:',
    openAria: 'Mostrar los controles',
    closeAria: 'Cerrar los controles',
    or: 'o',
    shortcuts: [
      { keys: ['J', 'K'], description: 'Navegar elementos' },
      { keys: ['1-4'], description: 'Ir a sección' },
      { keys: ['L'], description: 'Cambiar idioma' },
      { keys: ['Ctrl+K', '/'], description: 'Paleta de comandos' },
      { keys: ['Enter'], description: 'Activar' },
      { keys: ['Esc'], description: 'Cerrar' },
      { keys: ['H'], description: 'Mostrar controles' },
    ],
  },
  about: {
    heading: 'sobre el coder',
    summary:
      'Me gusta llevar un producto completo, desde cómo se guardan los datos hasta cómo se siente al usarlo.',
    principlesTitle: 'Cómo trabajo',
    principles: [
      'Primero el problema, después las herramientas, nunca al revés.',
      'Entregar rápido sin escribir código que luego dé miedo tocar.',
      'Aburrido donde importa: límites claros, interfaces limpias, nada de magia.',
    ],
  },
  contactInfo: {
    tooltipEmail: 'Haz clic para copiar el email',
    tooltipLinkedIn: 'Ver perfil',
    tooltipGitHub: 'Ver repositorios',
    copied: 'Copiado',
    failed: 'Error',
    viewProfile: 'Ver perfil profesional',
    viewRepositories: 'Explorar repositorios y contribuciones',
    connectText: 'Elige un canal y saluda.',
    reveal: 'Mostrar correo',
    copy: 'Copiar',
    copyAria: 'Copiar el correo al portapapeles',
    pending: 'Pronto',
    writeEmail: 'Escribir correo',
    emailAria: 'Copiar el correo electrónico',
  },
  projects: {
    heading: 'Las producciones',
    intro:
      'Cosas que he construido o estoy construyendo, cada una con sus notas. Lo marcado SIN ESTRENAR sigue en el taller.',
    cards: [
      {
        id: 'portfolio-dev',
        name: 'Portfolio-Dev',
        role: 'Diseño, código y copy',
        summary:
          'La página que estás viendo: un portafolio estático, manejable por teclado, bilingüe y sin trackers.',
        technologies: ['Astro', 'TypeScript', 'Tailwind CSS'],
        githubUrl: 'https://github.com/mike-eki/Portfolio-Dev',
        liveUrl: 'https://mike-eki.github.io',
        image: {
          src: 'images/projects/portfolio-dev-thumb.png',
          alt: 'Ilustración de la pantalla de intro de este sitio',
        },
        caseStudy: {
          problem:
            'La mayoría de portafolios de desarrolladores se ven igual: mismo hero, mismo grid de tarjetas, mismo pie. Quería que el propio sitio fuera la prueba de trabajo: estático y rápido, navegable por teclado al completo, bilingüe sin duplicar rutas y honesto con el contenido que aún no está listo.',
          decisions:
            'TypeScript plano en lugar de un runtime de framework, así la página carga unos pocos KB de JS. Astro para el HTML estático, Tailwind para los tokens, APIs del DOM para el teclado y el idioma. Una sola capa genérica, los atributos data-i18n, traduce cada elemento sin código por idioma. Los canales pendientes se muestran como «pronto», nunca enlaces falsos.',
          results:
            'Lo tienes delante. Pulsa J, K, L o Ctrl+K y la interfaz responde.',
          schema: [['en / es dict', 'data-i18n', 'dom']],
        },
      },
      {
        id: 'cam-cursos',
        name: 'CAM Cursos',
        role: 'Sitio frontend',
        summary: 'Sitio web de cursos e instituto para CAM, construido con Astro.',
        technologies: ['Astro', 'TypeScript'],
        githubUrl: 'https://github.com/mike-eki/CAM-Cursos-Web',
        draft: true,
        image: {
          src: 'images/projects/cam-cursos-thumb.png',
          alt: 'Ilustración de CAM Cursos: un panel con filas de cursos apiladas',
        },
        caseStudy: { problem: '', decisions: '', results: '', schema: [] },
      },
      {
        id: 'educativa-downloader',
        name: 'Educativa Downloader',
        role: 'Script de automatización',
        summary:
          'Un script de automatización que descarga proyectos de estudiantes de la plataforma web Educativa y los descomprime.',
        technologies: ['Python', 'Selenium'],
        githubUrl: 'https://github.com/mike-eki/Auto-Download-EcuativaProjects',
        draft: true,
        image: {
          src: 'images/projects/educativa-downloader-thumb.png',
          alt: 'Ilustración de Educativa Downloader: una flecha que deja archivos en una bandeja',
        },
        caseStudy: { problem: '', decisions: '', results: '', schema: [] },
      },
      {
        id: 'loan-api',
        name: 'LoanAPI',
        role: 'API de backend',
        summary: 'Una Web API de backend para préstamos, escrita en C# con ASP.NET.',
        technologies: ['C#', 'ASP.NET', 'Entity Framework'],
        githubUrl: 'https://github.com/mike-eki/LoanAPI',
        draft: true,
        image: {
          src: 'images/projects/loan-api-thumb.png',
          alt: 'Ilustración de LoanAPI: una grilla de datos tipo libro contable',
        },
        caseStudy: { problem: '', decisions: '', results: '', schema: [] },
      },
    ],
    buttons: {
      github: 'GitHub',
      liveDemo: 'Ejecutar',
      info: 'info',
    },
    zoomImage: 'Ampliar imagen',
    zoomCloseAria: 'Cerrar imagen',
    inProgress: 'Sin estrenar',
    stackLabel: 'stack:',
    modal: {
      subtitle: 'pantalla de info',
      closeAria: 'Cerrar detalles',
      pendingSection:
        'Aún en la sala de código de la party. Esta sección llega con el proyecto real.',
    },
    caseStudyStructure: {
      problem: 'El problema',
      decisions: 'Cómo está construido',
      schema: 'Diagrama',
      results: 'Resultados e impacto',
    },
  },
  contactSection: {
    heading: 'Contacto',
    intro:
      'Si quieres trabajar conmigo, tienes una pregunta o solo vienes a saludar, elige un canal.',
  },
  palette: {
    triggerAria: 'Abrir la paleta de comandos',
    title: 'Paleta de comandos',
    placeholder: 'Escribe un comando…',
    empty: 'No hay comandos coincidentes',
    goToPrefix: 'Ir a',
    toggleLang: 'Cambiar idioma (ES/EN)',
    copyEmail: 'Copiar correo electrónico',
    writeEmail: 'Escribir correo',
    openGitHub: 'Abrir perfil de GitHub',
    openLinkedIn: 'Abrir perfil de LinkedIn',
    toggleGuide: 'Mostrar u ocultar los controles',
    hintNavigate: 'navegar',
    hintRun: 'ejecutar',
    hintClose: 'cerrar',
  },
  footer: {
    built: 'Hecho con',
    source: 'Código en GitHub',
    noTracking: 'Ningún tracker fue dañado',
    revision: 'v1.0 · primera publicación',
  },
};
