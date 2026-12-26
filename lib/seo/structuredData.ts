import { CORE_TOOLBOX, DIRECT_EMAIL, SOCIAL_LINKS } from '@/lib/i18n/dictionary';

export const SITE_URL = 'https://jvalero.dev';

export function buildStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Jesús Valero',
        url: SITE_URL,
        image: `${SITE_URL}/img/jesus-valero-ghibli.jpg`,
        jobTitle: 'Software Engineer',
        description:
          'Software Engineer building full-stack web applications, workflow automations, and production-ready AI agents.',
        email: `mailto:${DIRECT_EMAIL}`,
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'VE'
        },
        sameAs: SOCIAL_LINKS.map((link) => link.url),
        knowsAbout: [
          'Software Engineering',
          'Full-Stack Web Development',
          'AI Agents',
          'Workflow Automation',
          ...CORE_TOOLBOX
        ]
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Jesús Valero — Software Engineer',
        description:
          'Portfolio of Jesús Valero, Software Engineer building full-stack web applications, workflow automations, and production-ready AI agents.',
        inLanguage: ['en', 'es'],
        author: {
          '@id': `${SITE_URL}/#person`
        }
      }
    ]
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
