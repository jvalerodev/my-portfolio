import type { ContactValidationMessages } from '@/helpers/yup/contactSchema';

export type Locale = 'es' | 'en';
export type FolderTabId = 'cover' | 'craft' | 'about' | 'contact';

export const FOLDER_TAB_ORDER: readonly FolderTabId[] = ['cover', 'craft', 'about', 'contact'];

export const DIRECT_EMAIL = 'jvalerodev@gmail.com';
export const CAREER_START_YEAR = 2021;

export const CORE_TOOLBOX: readonly string[] = [
  'TypeScript',
  'Next.js',
  'React',
  'Node.js',
  'Bun',
  'Tailwind CSS',
  'PostgreSQL',
  'MongoDB',
  'AI Agents / MCP',
  'Vitest',
  'Oxlint'
];

export interface SocialLink {
  id: 'github' | 'linkedin';
  name: string;
  handle: string;
  url: string;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@jvalerodev',
    url: 'https://github.com/jvalerodev'
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'jesusvalerog',
    url: 'https://www.linkedin.com/in/jesusvalerog'
  }
];

export type SpecialtyIconName = 'layers' | 'sparkles' | 'workflow' | 'shield';
export type PrincipleIconName = 'compass' | 'cpu' | 'zap';

export interface SpecialtyItem {
  num: string;
  icon: SpecialtyIconName;
  tag: string;
  title: string;
  desc: string;
  bullets: readonly [string, string];
  surface: 'neutral' | 'warm' | 'sage';
  span: 'wide' | 'narrow';
}

export interface WorkflowStep {
  num: string;
  title: string;
  desc: string;
}

export interface PrincipleItem {
  icon: PrincipleIconName;
  title: string;
  desc: string;
}

export interface PortfolioCopy {
  tabsAriaLabel: string;
  tabs: Record<FolderTabId, string>;
  controls: {
    switchToSpanish: string;
    switchToEnglish: string;
    switchToDark: string;
    switchToLight: string;
  };
  cover: {
    status: string;
    name: string;
    headlineLine1: string;
    headlineLine2: string;
    subcopy: string;
    ctaCraft: string;
    ctaContact: string;
    highlights: readonly { label: string; detail: string }[];
    portraitAlt: string;
    portraitCaptionLeft: string;
    portraitCaptionRight: string;
  };
  craft: {
    title: string;
    subtitle: string;
    counter: string;
    stackLabel: string;
    items: readonly SpecialtyItem[];
  };
  about: {
    title: string;
    eyebrow: string;
    expUnit: string;
    expSub: string;
    workflowTitle: string;
    workflow: readonly WorkflowStep[];
    headline: string;
    body: string;
    principles: readonly PrincipleItem[];
    focusTitle: string;
    focusTags: readonly string[];
  };
  contact: {
    title: string;
    subtitle: string;
    emailLabel: string;
    copy: string;
    copied: string;
    copyAriaLabel: string;
    metaRows: readonly { label: string; value: string }[];
    openToTitle: string;
    openToItems: readonly string[];
    socialsTitle: string;
    formTitle: string;
    fields: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      subject: string;
      subjectPlaceholder: string;
      msg: string;
      msgPlaceholder: string;
    };
    submit: string;
    submitting: string;
    validation: ContactValidationMessages;
    feedback: {
      success: string;
      error: string;
      networkError: string;
    };
  };
  footer: {
    label: string;
  };
}

export const dictionary: Record<Locale, PortfolioCopy> = {
  es: {
    tabsAriaLabel: 'Secciones del portafolio',
    tabs: {
      cover: 'Portada',
      craft: 'Qué hago',
      about: 'Sobre mí',
      contact: 'Contacto'
    },
    controls: {
      switchToSpanish: 'Cambiar idioma a español',
      switchToEnglish: 'Cambiar idioma a inglés',
      switchToDark: 'Cambiar a tema oscuro',
      switchToLight: 'Cambiar a tema claro'
    },
    cover: {
      status: 'Software Engineer · Disponible',
      name: 'Jesús Valero',
      headlineLine1: 'Diseño software, automatizaciones',
      headlineLine2: 'y agentes de IA que escalan.',
      subcopy:
        'Ingeniero de software enfocado en crear sistemas completos: aplicaciones web veloces, integraciones automatizadas y flujos inteligentes listos para producción.',
      ctaCraft: 'Ver especialidades',
      ctaContact: 'Conversemos',
      highlights: [
        { label: 'End-to-End', detail: 'Apps web & APIs sólidas' },
        { label: 'AI-Native', detail: 'Agentes y flujos con LLMs' },
        { label: 'Automatización', detail: 'Procesos sin trabajo manual' }
      ],
      portraitAlt:
        'Retrato ilustrado estilo Studio Ghibli de Jesús Valero de la cintura hacia arriba',
      portraitCaptionLeft: 'J. Valero',
      portraitCaptionRight: 'Software Eng.'
    },
    craft: {
      title: 'Qué construyo',
      subtitle: 'Cuatro pilares de ingeniería moderna, del producto a la automatización.',
      counter: '04 áreas',
      stackLabel: 'Stack habitual',
      items: [
        {
          num: '01',
          icon: 'layers',
          tag: 'Producto & Arquitectura',
          title: 'Desarrollo Web Full-Stack',
          desc: 'Aplicaciones completas de extremo a extremo: interfaces 100% responsive y accesibles respaldadas por APIs rápidas, seguras y bases de datos bien diseñadas.',
          bullets: ['Apps en Next.js & React', 'APIs REST y modelado de datos'],
          surface: 'neutral',
          span: 'wide'
        },
        {
          num: '02',
          icon: 'sparkles',
          tag: 'IA Aplicada',
          title: 'Agentes de IA & Flujos Inteligentes',
          desc: 'Diseño e integración de agentes autónomos, herramientas (MCP / function calling) y orquestación con LLMs para resolver tareas reales.',
          bullets: ['Agentes con herramientas', 'Orquestación multi-paso'],
          surface: 'warm',
          span: 'narrow'
        },
        {
          num: '03',
          icon: 'workflow',
          tag: 'Eficiencia Operativa',
          title: 'Automatizaciones & Integraciones',
          desc: 'Pipelines, webhooks, bots y sincronización entre servicios que eliminan cuellos de botella y tareas repetitivas.',
          bullets: ['Webhooks & conectores', 'Procesos en segundo plano'],
          surface: 'sage',
          span: 'narrow'
        },
        {
          num: '04',
          icon: 'shield',
          tag: 'Ingeniería Sostenible',
          title: 'Calidad, Rendimiento & DevEx',
          desc: 'TypeScript estricto, pruebas automatizadas por módulo, optimización de Core Web Vitals y tooling moderno para equipos rápidos.',
          bullets: ['Testing + Oxlint/Oxfmt', 'SEO técnico y velocidad'],
          surface: 'neutral',
          span: 'wide'
        }
      ]
    },
    about: {
      title: 'Sobre mí',
      eyebrow: 'Dossier Personal',
      expUnit: 'años',
      expSub: 'construyendo software en producción',
      workflowTitle: 'Cómo trabajo',
      workflow: [
        {
          num: '01',
          title: 'Entender el problema',
          desc: 'Antes de escribir código, alineo el impacto real y la arquitectura más limpia.'
        },
        {
          num: '02',
          title: 'Construir & automatizar',
          desc: 'Iteraciones cortas, tipado estricto y cero fricción manual repetitiva.'
        },
        {
          num: '03',
          title: 'Medir & verificar',
          desc: 'Pruebas reales, rendimiento verificado y código fácil de mantener.'
        },
        {
          num: '04',
          title: 'Desplegar & iterar',
          desc: 'Puesta en producción ordenada, observabilidad y mejora continua con el equipo.'
        }
      ],
      headline: 'Ingeniería con criterio de producto y obsesión por la claridad.',
      body: 'Más allá de implementar pantallas o endpoints, me enfoco en resolver el problema completo: desde experiencias web rápidas y agradables hasta automatizaciones y agentes de IA que multiplican la capacidad de un equipo.',
      principles: [
        {
          icon: 'compass',
          title: 'Visión integral',
          desc: 'Conecto experiencia de usuario, arquitectura backend y mantenimiento a largo plazo.'
        },
        {
          icon: 'cpu',
          title: 'Automatizar lo repetitivo',
          desc: 'Si un proceso quita foco al equipo, diseño una herramienta o agente que lo resuelva.'
        },
        {
          icon: 'zap',
          title: 'Velocidad con calidad',
          desc: 'Entregas constantes respaldadas por pruebas, accesibilidad y buen gusto visual.'
        }
      ],
      focusTitle: 'Enfoque actual',
      focusTags: [
        'Sistemas Full-Stack',
        'Agentes de IA',
        'Automatización de Flujos',
        'Web Performance'
      ]
    },
    contact: {
      title: 'Conversemos',
      subtitle:
        '¿Tienes un producto, automatización o reto técnico en mente? Escríbeme y coordinamos.',
      emailLabel: 'Correo directo',
      copy: 'Copiar',
      copied: '¡Copiado!',
      copyAriaLabel: 'Copiar correo electrónico',
      metaRows: [
        { label: 'Ubicación', value: 'Venezuela · Remoto (UTC-4)' },
        { label: 'Respuesta habitual', value: 'En menos de 24 horas' }
      ],
      openToTitle: 'Ideal para conversar sobre',
      openToItems: [
        'Desarrollo de productos web de principio a fin',
        'Automatizaciones e implementación de agentes IA',
        'Roles remotos o consultoría de ingeniería'
      ],
      socialsTitle: 'También me encuentras en',
      formTitle: 'Envíame un mensaje',
      fields: {
        name: 'Nombre',
        namePlaceholder: 'Alex Rivera',
        email: 'Correo electrónico',
        emailPlaceholder: 'alex@estudio.com',
        subject: 'Asunto',
        subjectPlaceholder: 'Colaboración de producto o agente IA',
        msg: 'Mensaje',
        msgPlaceholder: 'Cuéntame brevemente sobre tu proyecto, equipo o idea...'
      },
      submit: 'Enviar mensaje',
      submitting: 'Enviando...',
      validation: {
        nameRequired: 'El nombre es obligatorio.',
        emailInvalid: 'Ingresa un correo electrónico válido.',
        emailRequired: 'El correo electrónico es obligatorio.',
        subjectRequired: 'El asunto es obligatorio.',
        msgRequired: 'El mensaje es obligatorio.',
        nameMax: 'El nombre no puede superar los 120 caracteres.',
        emailMax: 'El correo no puede superar los 254 caracteres.',
        subjectMax: 'El asunto no puede superar los 200 caracteres.',
        msgMax: 'El mensaje no puede superar los 5000 caracteres.'
      },
      feedback: {
        success: 'Mensaje enviado con éxito. Te responderé pronto.',
        error: 'No se pudo enviar el mensaje. Intenta de nuevo.',
        networkError: 'Error de conexión. Revisa tu red e intenta de nuevo.'
      }
    },
    footer: {
      label: 'JESÚS VALERO · SOFTWARE ENGINEER'
    }
  },
  en: {
    tabsAriaLabel: 'Portfolio sections',
    tabs: {
      cover: 'Cover',
      craft: 'What I Do',
      about: 'About',
      contact: 'Contact'
    },
    controls: {
      switchToSpanish: 'Switch language to Spanish',
      switchToEnglish: 'Switch language to English',
      switchToDark: 'Switch to dark theme',
      switchToLight: 'Switch to light theme'
    },
    cover: {
      status: 'Software Engineer · Available',
      name: 'Jesús Valero',
      headlineLine1: 'Building software, automations',
      headlineLine2: '& AI agents built to scale.',
      subcopy:
        'Software engineer crafting end-to-end systems: fast web applications, reliable workflow automations, and production-ready AI agents.',
      ctaCraft: 'Explore specialties',
      ctaContact: "Let's talk",
      highlights: [
        { label: 'End-to-End', detail: 'Web apps & resilient APIs' },
        { label: 'AI-Native', detail: 'Agents & LLM workflows' },
        { label: 'Automation', detail: 'Zero-friction pipelines' }
      ],
      portraitAlt: 'Studio Ghibli-style waist-up illustrated portrait of Jesús Valero',
      portraitCaptionLeft: 'J. Valero',
      portraitCaptionRight: 'Software Eng.'
    },
    craft: {
      title: 'What I build',
      subtitle:
        'Four pillars of modern software engineering—from product UI to intelligent automation.',
      counter: '04 areas',
      stackLabel: 'Core toolbox',
      items: [
        {
          num: '01',
          icon: 'layers',
          tag: 'Product & Architecture',
          title: 'Full-Stack Web Engineering',
          desc: 'End-to-end applications combining 100% responsive, accessible interfaces with fast, secure APIs and clean database modeling.',
          bullets: ['Next.js & React systems', 'REST APIs & data modeling'],
          surface: 'neutral',
          span: 'wide'
        },
        {
          num: '02',
          icon: 'sparkles',
          tag: 'Applied AI',
          title: 'AI Agents & Intelligent Workflows',
          desc: 'Designing autonomous agents, custom tools (MCP / function calling), and reliable LLM orchestration built for real-world outcomes.',
          bullets: ['Tool-using agents', 'Multi-step orchestration'],
          surface: 'warm',
          span: 'narrow'
        },
        {
          num: '03',
          icon: 'workflow',
          tag: 'Operational Leverage',
          title: 'Automations & Integrations',
          desc: 'Resilient pipelines, webhooks, bots, and cross-service integrations that eliminate manual bottlenecks.',
          bullets: ['Webhooks & connectors', 'Automated workflows'],
          surface: 'sage',
          span: 'narrow'
        },
        {
          num: '04',
          icon: 'shield',
          tag: 'Sustainable Engineering',
          title: 'Quality, Performance & DevEx',
          desc: 'Strict TypeScript, colocated automated testing, Core Web Vitals optimization, and modern tooling for high-velocity teams.',
          bullets: ['Testing + Oxlint/Oxfmt', 'Technical SEO & speed'],
          surface: 'neutral',
          span: 'wide'
        }
      ]
    },
    about: {
      title: 'About',
      eyebrow: 'Personal Dossier',
      expUnit: 'years',
      expSub: 'shipping production software',
      workflowTitle: 'How I work',
      workflow: [
        {
          num: '01',
          title: 'Understand first',
          desc: 'Align on the real problem and cleanest architecture before writing code.'
        },
        {
          num: '02',
          title: 'Build & automate',
          desc: 'Tight iterations, strict types, and zero unnecessary manual friction.'
        },
        {
          num: '03',
          title: 'Measure & verify',
          desc: 'Real tests, verified speed, and calm code built to last.'
        },
        {
          num: '04',
          title: 'Ship & iterate',
          desc: 'Smooth production rollouts, clear documentation, and steady iteration.'
        }
      ],
      headline: 'Product-minded engineering shaped by clarity and craft.',
      body: 'Beyond writing UI components or API routes, I focus on solving the whole system—from snappy, intuitive interfaces to automations and AI agents that multiply a team’s leverage.',
      principles: [
        {
          icon: 'compass',
          title: 'Systems perspective',
          desc: 'Connecting user experience, backend architecture, and long-term maintainability.'
        },
        {
          icon: 'cpu',
          title: 'Automate repetition',
          desc: 'When a manual process slows a team down, I build a tool or agent to solve it.'
        },
        {
          icon: 'zap',
          title: 'Speed with craft',
          desc: 'Consistent shipping backed by automated tests, accessibility, and clean design.'
        }
      ],
      focusTitle: 'Current focus',
      focusTags: ['Full-Stack Systems', 'AI Agents', 'Workflow Automation', 'Web Performance']
    },
    contact: {
      title: "Let's talk",
      subtitle: 'Have a product, automation, or engineering challenge in mind? Reach out directly.',
      emailLabel: 'Direct email',
      copy: 'Copy',
      copied: 'Copied!',
      copyAriaLabel: 'Copy email address',
      metaRows: [
        { label: 'Location', value: 'Venezuela · Remote (UTC-4)' },
        { label: 'Typical reply', value: 'Within 24 hours' }
      ],
      openToTitle: 'Best fit for',
      openToItems: [
        'End-to-end web product engineering',
        'Workflow automations & AI agent systems',
        'Remote Software Engineer roles & consulting'
      ],
      socialsTitle: 'Find me elsewhere',
      formTitle: 'Send a message',
      fields: {
        name: 'Name',
        namePlaceholder: 'Alex Rivera',
        email: 'Email address',
        emailPlaceholder: 'alex@studio.com',
        subject: 'Subject',
        subjectPlaceholder: 'AI Agent / Product collaboration',
        msg: 'Message',
        msgPlaceholder: 'Tell me briefly about your project, team, or idea...'
      },
      submit: 'Send message',
      submitting: 'Sending...',
      validation: {
        nameRequired: 'Name is required.',
        emailInvalid: 'Enter a valid email.',
        emailRequired: 'Email address is required.',
        subjectRequired: 'Subject is required.',
        msgRequired: 'Message is required.',
        nameMax: 'Name must be at most 120 characters.',
        emailMax: 'Email must be at most 254 characters.',
        subjectMax: 'Subject must be at most 200 characters.',
        msgMax: 'Message must be at most 5000 characters.'
      },
      feedback: {
        success: 'Message sent successfully. I will reply soon.',
        error: 'Could not send your message. Please try again.',
        networkError: 'Network error. Please check your connection and retry.'
      }
    },
    footer: {
      label: 'JESÚS VALERO · SOFTWARE ENGINEER'
    }
  }
};
