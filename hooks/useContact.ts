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

const FEEDBACK_TIMEOUT_MS = 5000;

export default function useContact() {
  const { copy } = useLocale();
  const [result, setResult] = useState<ContactResult | null>(null);
  const [loading, setLoading] = useState(false);
  const inFlightRef = useRef(false);

  const schema = useMemo(
    () => createContactSchema(copy.contact.validation),
    [copy.contact.validation]
  );

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset
  } = useForm<ContactFormValues>({
    resolver: yupResolver(schema),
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

  const onSubmit = async (data: ContactFormValues) => {
    if (inFlightRef.current) return;
    inFlightRef.current = true;
    setLoading(true);
    setResult(null);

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

      if (response.ok && payload?.success) {
        setResult({ success: true, msg: copy.contact.feedback.success });
        reset();
      } else {
        setResult({ success: false, msg: copy.contact.feedback.error });
      }
    } catch {
      setResult({ success: false, msg: copy.contact.feedback.networkError });
    } finally {
      inFlightRef.current = false;
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!result) return;

    const timerId = window.setTimeout(() => {
      setResult(null);
    }, FEEDBACK_TIMEOUT_MS);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [result]);

  return {
    result,
    loading,
    errors,
    register,
    handleSubmit,
    onSubmit
  };
}
