'use client';

import { useLocale } from '@/app/providers';
import ContactForm from './ContactForm';
import ContactInfo from './ContactInfo';

export default function ContactTab() {
  const { copy } = useLocale();

  return (
    <div className="panel-reveal flex flex-1 flex-col justify-between gap-4">
      <div className="border-b border-[var(--border-hairline)] pb-3">
        <h2 className="font-display-heading text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          {copy.contact.title}
        </h2>
        <p className="mt-1 text-xs text-[var(--text-muted)] sm:text-sm">{copy.contact.subtitle}</p>
      </div>

      <div className="grid flex-1 grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        <ContactInfo />
        <ContactForm />
      </div>
    </div>
  );
}
