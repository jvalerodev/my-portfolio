import { describe, expect, it } from 'vitest';
import contactSchema, { createContactSchema } from '../contactSchema';

describe('contactSchema', () => {
  it('accepts valid trimmed contact payload', async () => {
    const valid = await contactSchema.validate({
      name: '  Alex Rivera  ',
      email: '  alex@example.com  ',
      subject: '  AI Agent collaboration  ',
      msg: '  Let us build something great.  ',
      website: ''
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
});
