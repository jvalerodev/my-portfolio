import * as Yup from 'yup';

export interface ContactValidationMessages {
  nameRequired: string;
  emailInvalid: string;
  emailRequired: string;
  subjectRequired: string;
  msgRequired: string;
}

export const defaultContactValidationMessages: ContactValidationMessages = {
  nameRequired: 'Name is required.',
  emailInvalid: 'Enter a valid email.',
  emailRequired: 'Email address is required.',
  subjectRequired: 'Subject is required.',
  msgRequired: 'Message is required.'
};

export function createContactSchema(
  messages: ContactValidationMessages = defaultContactValidationMessages
) {
  return Yup.object({
    name: Yup.string().trim().required(messages.nameRequired),
    email: Yup.string().trim().email(messages.emailInvalid).required(messages.emailRequired),
    subject: Yup.string().trim().required(messages.subjectRequired),
    msg: Yup.string().trim().required(messages.msgRequired),
    website: Yup.string().optional().default('')
  });
}

export type ContactFormValues = Yup.InferType<ReturnType<typeof createContactSchema>>;

const contactSchema = createContactSchema();

export default contactSchema;
