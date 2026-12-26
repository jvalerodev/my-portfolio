import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Jesús Valero — Software Engineer',
    short_name: 'JValero',
    description:
      'Software Engineer building full-stack web applications, workflow automations, and production-ready AI agents.',
    start_url: '/',
    display: 'standalone',
    background_color: '#E3DDD1',
    theme_color: '#1C1A17',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml'
      },
      {
        src: '/favicon.ico',
        sizes: '48x48 32x32 16x16',
        type: 'image/x-icon'
      }
    ]
  };
}
