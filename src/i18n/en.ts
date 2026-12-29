export const en = {
  common: {
    siteTitle: 'Miqueas Moreno, Fullstack Developer',
    skipToContent: 'Skip to content',
  },
  nav: {
    items: [
      { id: 'hero', label: 'Intro' },
      { id: 'coder', label: 'Coder' },
      { id: 'projects', label: 'Productions' },
      { id: 'contact', label: 'Contact' },
    ],
    ariaTop: 'Back to top',
    ariaLang: 'Switch to Spanish',
  },
  hero: {
    title: 'Fullstack Developer',
    tagline: 'everything by Miqueas Moreno',
    subtitle:
      'I build web products end to end: backend, frontend, and the details people actually notice.',
    ctaContact: 'Get in touch',
    portraitAlt: 'Portrait of Miqueas Moreno',
  },
  demo: {
    bootline: 'running miqueas.intro',
    greeting:
      'GREETINGS TO CODERS + RECRUITERS + CLIENTS + THE CURIOUS ++ THIS SITE RUNS ON A KEYBOARD ++ J/K TO MOVE · L FOR ESPAÑOL · CTRL+K FOR COMMANDS ++ NO TRACKERS WERE HARMED ++ ',
    greetingTouch:
      'GREETINGS TO CODERS + RECRUITERS + CLIENTS + THE CURIOUS ++ SWIPE · TAP · EXPLORE ++ NO TRACKERS WERE HARMED ++ ',
    greetinx:
      'GREETINX TO · THE PATIENT · THE CURIOUS · THE ONES WHO PRESSED A KEY · AND YOU · ',
    greetinxTouch:
      'GREETINX TO · THE PATIENT · THE CURIOUS · THE ONES WHO SCROLLED BY · AND YOU · ',
    parts: {
      coder: 'Part 01 · The Coder',
      productions: 'Part 02 · The Productions',
      contact: 'Part 03 · Contact',
    },
    maker: 'the maker · argentina',
    unreleased: 'Unreleased',
    wipNote: 'still in the party coding room',
    channel: 'Channel',
    handle: 'Handle',
    status: 'Status',
    statusOnline: 'Online',
    statusSoon: 'Soon',
    actions: 'Actions',
    endLine: 'END OF DEMO',
  },
  keyboardGuide: {
    title: 'Controls',
    intro: 'This site runs on keys. Try them:',
    openAria: 'Show controls',
    closeAria: 'Close controls',
    or: 'or',
    shortcuts: [
      { keys: ['J', 'K'], description: 'Navigate elements' },
      { keys: ['1-4'], description: 'Jump to section' },
      { keys: ['L'], description: 'Toggle language' },
      { keys: ['Ctrl+K', '/'], description: 'Command palette' },
      { keys: ['Enter'], description: 'Activate' },
      { keys: ['Esc'], description: 'Close' },
      { keys: ['H'], description: 'Toggle controls' },
    ],
  },
  about: {
    heading: 'about the coder',
    summary:
      'I like taking a product all the way, from how the data is stored to how it feels in the hand.',
    principlesTitle: 'How I work',
    principles: [
      'The problem first, the tools second, never the other way around.',
      'Ship fast, but don’t write code that’s scary to touch later.',
      'Boring where it counts: clear boundaries, clean interfaces, no magic.',
    ],
  },
  contactInfo: {
    tooltipEmail: 'Click to copy email',
    tooltipLinkedIn: 'View profile',
    tooltipGitHub: 'View repositories',
    copied: 'Copied',
    failed: 'Failed',
    viewProfile: 'View professional profile',
    viewRepositories: 'Browse repositories & contributions',
    connectText: 'Pick a channel and say hi.',
    reveal: 'Show email',
    copy: 'Copy',
    copyAria: 'Copy email address to clipboard',
    pending: 'Soon',
    writeEmail: 'Write email',
    emailAria: 'Copy email address',
  },
  projects: {
    heading: 'The productions',
    intro:
      'Things I’ve built or am building, each with its notes. Anything stamped UNRELEASED is still on the bench.',
    cards: [
      {
        id: 'portfolio-dev',
        name: 'Portfolio-Dev',
        role: 'Design, code & copy',
        summary:
          'The site you’re on: a static, keyboard-driven, bilingual portfolio with no trackers.',
        technologies: ['Astro', 'TypeScript', 'Tailwind CSS'],
        githubUrl: 'https://github.com/mike-eki/Portfolio-Dev',
        liveUrl: 'https://mike-eki.github.io',
        image: {
          src: 'images/projects/portfolio-dev-thumb.png',
          alt: 'Artwork of this site’s intro screen',
        },
        caseStudy: {
          problem:
            'Most developer portfolios look the same: same hero, same card grid, same footer. I wanted the site itself to be the proof of work: static and fast, fully keyboard-navigable, bilingual without duplicating routes, and honest about content that isn’t ready yet.',
          decisions:
            'Vanilla TypeScript instead of a framework runtime, so the whole page ships a few KB of JS. Astro for static output, Tailwind for tokens, plain DOM APIs for the keyboard controller. One generic data-i18n binding layer translates every element, so no component carries per-locale code. Pending channels render as “soon”, never fake links.',
          results:
            'You’re looking at it. Press J, K, L or Ctrl+K and the interface answers.',
          schema: [['en / es dict', 'data-i18n', 'dom']],
        },
      },
      {
        id: 'cam-cursos',
        name: 'CAM Cursos',
        role: 'Frontend site',
        summary: 'Course and institute website for CAM, built with Astro.',
        technologies: ['Astro', 'TypeScript'],
        githubUrl: 'https://github.com/mike-eki/CAM-Cursos-Web',
        draft: true,
        image: {
          src: 'images/projects/cam-cursos-thumb.png',
          alt: 'Artwork for CAM Cursos: a panel of stacked course rows',
        },
        caseStudy: { problem: '', decisions: '', results: '', schema: [] },
      },
      {
        id: 'educativa-downloader',
        name: 'Educativa Downloader',
        role: 'Automation script',
        summary:
          'An automation script that downloads student projects from the Educativa web platform and unzips them.',
        technologies: ['Python', 'Selenium'],
        githubUrl: 'https://github.com/mike-eki/Auto-Download-EcuativaProjects',
        draft: true,
        image: {
          src: 'images/projects/educativa-downloader-thumb.png',
          alt: 'Artwork for Educativa Downloader: an arrow dropping files into a tray',
        },
        caseStudy: { problem: '', decisions: '', results: '', schema: [] },
      },
      {
        id: 'loan-api',
        name: 'LoanAPI',
        role: 'Backend API',
        summary: 'A backend Web API for loans, written in C# with ASP.NET.',
        technologies: ['C#', 'ASP.NET', 'Entity Framework'],
        githubUrl: 'https://github.com/mike-eki/LoanAPI',
        draft: true,
        image: {
          src: 'images/projects/loan-api-thumb.png',
          alt: 'Artwork for LoanAPI: a ledger-style data grid',
        },
        caseStudy: { problem: '', decisions: '', results: '', schema: [] },
      },
    ],
    buttons: {
      github: 'GitHub',
      liveDemo: 'Run it',
      info: 'info',
    },
    zoomImage: 'Enlarge image',
    zoomCloseAria: 'Close image',
    inProgress: 'Unreleased',
    stackLabel: 'stack:',
    modal: {
      subtitle: 'info screen',
      closeAria: 'Close details',
      pendingSection:
        'Still in the party coding room. This section lands with the real project.',
    },
    caseStudyStructure: {
      problem: 'Problem',
      decisions: 'How it’s built',
      schema: 'Diagram',
      results: 'Results & impact',
    },
  },
  contactSection: {
    heading: 'Contact',
    intro:
      'Want to work together, have a question, or just feel like saying hi? Pick a channel.',
  },
  palette: {
    triggerAria: 'Open command palette',
    title: 'Command palette',
    placeholder: 'Type a command…',
    empty: 'No matching commands',
    goToPrefix: 'Go to',
    toggleLang: 'Toggle language (ES/EN)',
    copyEmail: 'Copy email address',
    writeEmail: 'Write email',
    openGitHub: 'Open GitHub profile',
    openLinkedIn: 'Open LinkedIn profile',
    toggleGuide: 'Toggle controls',
    hintNavigate: 'navigate',
    hintRun: 'run',
    hintClose: 'close',
  },
  footer: {
    built: 'Built with',
    source: 'Source on GitHub',
    noTracking: 'No trackers were harmed',
    revision: 'v1.0 · first public release',
  },
};

export type EnDict = typeof en;
