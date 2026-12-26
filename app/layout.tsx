import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import Providers from './providers';
import '@/styles/globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700'],
  display: 'swap',
  variable: '--font-bricolage'
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-jakarta'
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-jetbrains'
});

const colorSchemeInitScript = `
try {
  var saved = localStorage.getItem('color-scheme');
  if (saved === 'light' || saved === 'dark') {
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = saved;
  }
} catch (e) {}
`.trim();

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#E3DDD1' },
    { media: '(prefers-color-scheme: dark)', color: '#0E0D0B' }
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL('https://jvalero.dev'),
  title: 'Jesús Valero — Software Engineer',
  description:
    'Portfolio of Jesús Valero, Software Engineer building full-stack web applications, workflow automations, and production-ready AI agents.',
  keywords: [
    'Jesús Valero',
    'jvalero',
    'jvalerodev',
    'Software Engineer',
    'Full-Stack',
    'AI Agents',
    'Automations'
  ],
  openGraph: {
    type: 'website',
    url: 'https://jvalero.dev',
    title: 'Jesús Valero — Software Engineer',
    description:
      'Software Engineer building full-stack web applications, workflow automations, and production-ready AI agents.',
    images: [{ url: '/img/jesus-valero-ghibli.jpg' }],
    emails: ['jvalerodev@gmail.com']
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jesús Valero — Software Engineer',
    description:
      'Software Engineer building full-stack web applications, workflow automations, and production-ready AI agents.',
    images: ['/img/jesus-valero-ghibli.jpg']
  }
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" suppressHydrationWarning />
        <script
          id="color-scheme-init"
          dangerouslySetInnerHTML={{ __html: colorSchemeInitScript }}
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
