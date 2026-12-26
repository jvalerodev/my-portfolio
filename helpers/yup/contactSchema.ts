import * as Yup from 'yup';

export const CONTACT_FIELD_LIMITS = {
  name: 120,
  email: 254,
  subject: 200,
  msg: 5000
} as const;

export interface ContactValidationMessages {
  nameRequired: string;
  emailInvalid: string;
  emailRequired: string;
  subjectRequired: string;
  msgRequired: string;
  nameMax?: string;
  emailMax?: string;
  subjectMax?: string;
  msgMax?: string;
}

export const defaultContactValidationMessages: Required<ContactValidationMessages> = {
  nameRequired: 'Name is required.',
  emailInvalid: 'Enter a valid email.',
  emailRequired: 'Email address is required.',
  subjectRequired: 'Subject is required.',
  msgRequired: 'Message is required.',
  nameMax: `Name must be ${CONTACT_FIELD_LIMITS.name} characters or fewer.`,
  emailMax: `Email address must be ${CONTACT_FIELD_LIMITS.email} characters or fewer.`,
  subjectMax: `Subject must be ${CONTACT_FIELD_LIMITS.subject} characters or fewer.`,
  msgMax: `Message must be ${CONTACT_FIELD_LIMITS.msg} characters or fewer.`
};

export function createContactSchema(
  messages: ContactValidationMessages = defaultContactValidationMessages
) {
  const resolved = {
    nameRequired: messages.nameRequired,
    emailInvalid: messages.emailInvalid,
    emailRequired: messages.emailRequired,
    subjectRequired: messages.subjectRequired,
    msgRequired: messages.msgRequired,
    nameMax: messages.nameMax ?? defaultContactValidationMessages.nameMax,
    emailMax: messages.emailMax ?? defaultContactValidationMessages.emailMax,
    subjectMax: messages.subjectMax ?? defaultContactValidationMessages.subjectMax,
    msgMax: messages.msgMax ?? defaultContactValidationMessages.msgMax
  };

  return Yup.object({
    name: Yup.string()
      .trim()
      .required(resolved.nameRequired)
      .max(CONTACT_FIELD_LIMITS.name, resolved.nameMax),
    email: Yup.string()
      .trim()
      .required(resolved.emailRequired)
      .max(CONTACT_FIELD_LIMITS.email, resolved.emailMax)
      .email(resolved.emailInvalid),
    subject: Yup.string()
      .trim()
      .required(resolved.subjectRequired)
      .max(CONTACT_FIELD_LIMITS.subject, resolved.subjectMax),
    msg: Yup.string()
      .trim()
      .required(resolved.msgRequired)
      .max(CONTACT_FIELD_LIMITS.msg, resolved.msgMax),
    website: Yup.string().optional().default('')
  });
}

export type ContactFormValues = Yup.InferType<ReturnType<typeof createContactSchema>>;

const contactSchema = createContactSchema();

export default contactSchema;
