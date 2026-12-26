'use client';

import { useLocale } from '@/app/providers';
import useContact from '@/hooks/useContact';

export default function ContactForm() {
  const { copy } = useLocale();
  const { result, loading, errors, register, handleSubmit, onSubmit } = useContact();
  const { fields } = copy.contact;

  const inputClasses =
    'min-h-12 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-input)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/75 transition-colors focus:border-[var(--accent)] aria-[invalid=true]:border-[var(--status-error)]';

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-labelledby="contact-form-heading"
      className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-6 lg:col-span-7"
    >
      <h3
        id="contact-form-heading"
        className="font-display-heading text-lg font-bold text-[var(--text-primary)]"
      >
        {copy.contact.formTitle}
      </h3>

      {/* Honeypot field hidden from users & assistive technologies */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
          {...register('website')}
        />
      </div>

      <div className="flex flex-1 flex-col gap-3.5">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
            >
              {fields.name} <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              enterKeyHint="next"
              required
              placeholder={fields.namePlaceholder}
              aria-invalid={errors.name ? 'true' : undefined}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className={inputClasses}
              {...register('name')}
            />
            {errors.name && (
              <p
                id="contact-name-error"
                className="mt-1.5 text-xs font-medium text-[var(--status-error)]"
              >
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
            >
              {fields.email} <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              required
              placeholder={fields.emailPlaceholder}
              aria-invalid={errors.email ? 'true' : undefined}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className={inputClasses}
              {...register('email')}
            />
            {errors.email && (
              <p
                id="contact-email-error"
                className="mt-1.5 text-xs font-medium text-[var(--status-error)]"
              >
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
          >
            {fields.subject} <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            enterKeyHint="next"
            required
            placeholder={fields.subjectPlaceholder}
            aria-invalid={errors.subject ? 'true' : undefined}
            aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            className={inputClasses}
            {...register('subject')}
          />
          {errors.subject && (
            <p
              id="contact-subject-error"
              className="mt-1.5 text-xs font-medium text-[var(--status-error)]"
            >
              {errors.subject.message}
            </p>
          )}
        </div>

        <div className="flex flex-1 flex-col">
          <label
            htmlFor="contact-msg"
            className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
          >
            {fields.msg} <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-msg"
            rows={4}
            required
            placeholder={fields.msgPlaceholder}
            aria-invalid={errors.msg ? 'true' : undefined}
            aria-describedby={errors.msg ? 'contact-msg-error' : undefined}
            className={`${inputClasses} min-h-32 flex-1 resize-y`}
            {...register('msg')}
          />
          {errors.msg && (
            <p
              id="contact-msg-error"
              className="mt-1.5 text-xs font-medium text-[var(--status-error)]"
            >
              {errors.msg.message}
            </p>
          )}
        </div>
      </div>

      {result && (
        <output
          aria-live="polite"
          className={`block rounded-xl border px-4 py-3 text-sm font-medium ${
            result.success
              ? 'border-[var(--border-sage)] bg-[var(--bg-sage)] text-[var(--sage-ink)]'
              : 'border-[var(--status-error)]/40 bg-[var(--status-error)]/10 text-[var(--status-error)]'
          }`}
        >
          {result.msg}
        </output>
      )}

      <div className="flex justify-end pt-1">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--btn-primary-bg)] px-7 py-2.5 text-sm font-bold text-[var(--btn-primary-fg)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
        >
          {loading ? copy.contact.submitting : `${copy.contact.submit} →`}
        </button>
      </div>
    </form>
  );
}
