import { describe, expect, it } from 'vitest';
import { yupResolver } from '@hookform/resolvers/yup';
import type { Resolver } from 'react-hook-form';
import contactSchema, {
  CONTACT_FIELD_LIMITS,
  createContactSchema,
  type ContactFormValues
} from '../contactSchema';

describe('contactSchema', () => {
  it('accepts valid trimmed contact payload and defaults omitted website honeypot', async () => {
    const valid = await contactSchema.validate({
      name: '  Alex Rivera  ',
      email: '  alex@example.com  ',
      subject: '  AI Agent collaboration  ',
      msg: '  Let us build something great.  '
    });

    expect(valid).toEqual({
      name: 'Alex Rivera',
      email: 'alex@example.com',
      subject: 'AI Agent collaboration',
      msg: 'Let us build something great.',
      website: ''
    });
  });

  it('rejects whitespace-only required fields', async () => {
    await expect(
      contactSchema.validate(
        {
          name: '   ',
          email: 'alex@example.com',
          subject: 'Hi',
          msg: '   '
        },
        { abortEarly: false }
      )
    ).rejects.toThrow();
  });

  it('enforces maximum field lengths to prevent oversized payloads', async () => {
    await expect(
      contactSchema.validate(
        {
          name: 'a'.repeat(CONTACT_FIELD_LIMITS.name + 1),
          email: `${'a'.repeat(CONTACT_FIELD_LIMITS.email)}@example.com`,
          subject: 's'.repeat(CONTACT_FIELD_LIMITS.subject + 1),
          msg: 'm'.repeat(CONTACT_FIELD_LIMITS.msg + 1)
        },
        { abortEarly: false }
      )
    ).rejects.toMatchObject({
      errors: expect.arrayContaining([
        expect.stringContaining(`${CONTACT_FIELD_LIMITS.name}`),
        expect.stringContaining(`${CONTACT_FIELD_LIMITS.email}`),
        expect.stringContaining(`${CONTACT_FIELD_LIMITS.subject}`),
        expect.stringContaining(`${CONTACT_FIELD_LIMITS.msg}`)
      ])
    });
  });

  it('rejects invalid email and empty fields with localized Spanish messages', async () => {
    const esSchema = createContactSchema({
      nameRequired: 'El nombre es obligatorio.',
      emailInvalid: 'Ingresa un correo electrónico válido.',
      emailRequired: 'El correo electrónico es obligatorio.',
      subjectRequired: 'El asunto es obligatorio.',
      msgRequired: 'El mensaje es obligatorio.'
    });

    try {
      await esSchema.validate(
        { name: '', email: 'not-an-email', subject: '', msg: '' },
        { abortEarly: false }
      );
      expect.unreachable('Expected schema validation to fail');
    } catch (error) {
      const errors = (error as { errors: string[] }).errors;
      expect(errors).toContain('El nombre es obligatorio.');
      expect(errors).toContain('Ingresa un correo electrónico válido.');
      expect(errors).toContain('El asunto es obligatorio.');
      expect(errors).toContain('El mensaje es obligatorio.');
    }
  });

  it('integrates cleanly with @hookform/resolvers/yup and react-hook-form types', async () => {
    const resolver: Resolver<ContactFormValues> = yupResolver(contactSchema);
    const result = await resolver(
      {
        name: '  Jesús Valero ',
        email: '  jesus@example.com ',
        subject: ' Consulting ',
        msg: ' Looking to collaborate. ',
        website: ''
      },
      undefined,
      { fields: {}, shouldUseNativeValidation: false }
    );

    expect(result.errors).toEqual({});
    expect(result.values).toEqual({
      name: 'Jesús Valero',
      email: 'jesus@example.com',
      subject: 'Consulting',
      msg: 'Looking to collaborate.',
      website: ''
    });
  });
});
