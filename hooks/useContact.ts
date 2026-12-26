'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocale } from '@/app/providers';
import { createContactSchema, type ContactFormValues } from '@/helpers/yup/contactSchema';

export interface ContactResult {
  success: boolean;
  msg: string;
}

type ContactFeedbackKind = 'success' | 'error' | 'networkError';

const FEEDBACK_TIMEOUT_MS = 5000;

export default function useContact() {
  const { locale, copy } = useLocale();
  const [feedbackKind, setFeedbackKind] = useState<ContactFeedbackKind | null>(null);
  const [loading, setLoading] = useState(false);
  const inFlightRef = useRef(false);
  const mountedRef = useRef(true);

  const schema = useMemo(
    () => createContactSchema(copy.contact.validation),
    [copy.contact.validation]
  );
  const resolver = useMemo(() => yupResolver(schema), [schema]);

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
    trigger
  } = useForm<ContactFormValues>({
    resolver,
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      msg: '',
      website: ''
    }
  });

  const errorsRef = useRef(errors);
  const previousLocaleRef = useRef(locale);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    errorsRef.current = errors;
  }, [errors]);

  useEffect(() => {
    if (previousLocaleRef.current === locale) return;
    previousLocaleRef.current = locale;

    const erroredFields = Object.keys(errorsRef.current) as Array<keyof ContactFormValues>;
    if (erroredFields.length > 0) {
      void trigger(erroredFields);
    }
  }, [locale, trigger]);

  const onSubmit = async (data: ContactFormValues) => {
    if (inFlightRef.current) return;
    inFlightRef.current = true;
    setLoading(true);
    setFeedbackKind(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      let payload: { success?: boolean } | null = null;
      try {
        payload = (await response.json()) as { success?: boolean };
      } catch {
        payload = null;
      }

      if (!mountedRef.current) return;

      if (response.ok && payload?.success) {
        setFeedbackKind('success');
        reset();
      } else {
        setFeedbackKind('error');
      }
    } catch {
      if (mountedRef.current) {
        setFeedbackKind('networkError');
      }
    } finally {
      inFlightRef.current = false;
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (!feedbackKind) return;

    const timerId = window.setTimeout(() => {
      setFeedbackKind(null);
    }, FEEDBACK_TIMEOUT_MS);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [feedbackKind]);

  const result = useMemo<ContactResult | null>(
    () =>
      feedbackKind
        ? {
            success: feedbackKind === 'success',
            msg: copy.contact.feedback[feedbackKind]
          }
        : null,
    [feedbackKind, copy.contact.feedback]
  );

  return {
    result,
    loading,
    errors,
    register,
    handleSubmit,
    onSubmit
  };
}
