'use client';

import { useLocale } from '@/app/providers';
import ContactForm from './ContactForm';
import ContactInfo from './ContactInfo';

export default function ContactTab() {
  const { copy } = useLocale();

  return (
    <div className="panel-reveal space-y-6">
      <div className="border-b border-[var(--border-hairline)] pb-4">
        <h2 className="font-display-heading text-2xl font-bold text-[var(--text-primary)] sm:text-4xl">
          {copy.contact.title}
        </h2>
        <p className="mt-1.5 text-sm text-[var(--text-muted)]">{copy.contact.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <ContactInfo />
        <ContactForm />
      </div>
    </div>
  );
}
