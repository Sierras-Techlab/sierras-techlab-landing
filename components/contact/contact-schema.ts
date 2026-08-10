export type ContactFields = {
  name: string;
  contact: string;
  problem: string;
};

export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  const name = fields.name.trim();
  const contact = fields.contact.trim();
  const problem = fields.problem.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const phoneDigits = contact.replace(/\D/g, "");
  const isPhone = phoneDigits.length >= 8 && phoneDigits.length <= 15;

  if (name.length < 2) errors.name = "Ingresá tu nombre.";
  if (!isEmail && !isPhone) errors.contact = "Ingresá un email o teléfono válido.";
  if (problem.length < 20) {
    errors.problem = "Contanos un poco más sobre tu idea o problema.";
  }

  return errors;
}
