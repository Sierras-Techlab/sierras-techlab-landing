"use client";

import { FormEvent, useState } from "react";
import {
  ContactErrors,
  ContactFields,
  validateContact,
} from "./contact-schema";

const initialFields: ContactFields = { name: "", contact: "", problem: "" };

export function ContactForm() {
  const [fields, setFields] = useState(initialFields);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    const form = new FormData();
    form.append("access_key", accessKey);
    form.append("subject", "Nueva consulta desde Sierras Techlab");
    form.append("from_name", fields.name.trim());
    form.append("email_o_telefono", fields.contact.trim());
    form.append("mensaje", fields.problem.trim());

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: form,
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error("Submission failed");
      setFields(initialFields);
      setErrors({});
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function update(field: keyof ContactFields, value: string) {
    setFields((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
    if (status !== "idle") setStatus("idle");
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="name">Nombre</label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          value={fields.name}
          onChange={(event) => update("name", event.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          placeholder="¿Cómo te llamás?"
        />
        {errors.name && <span id="name-error" className="field-error">{errors.name}</span>}
      </div>
      <div className="field">
        <label htmlFor="contact">Email o teléfono</label>
        <input
          id="contact"
          name="contact"
          autoComplete="email"
          value={fields.contact}
          onChange={(event) => update("contact", event.target.value)}
          aria-invalid={Boolean(errors.contact)}
          aria-describedby={errors.contact ? "contact-error" : undefined}
          placeholder="¿Dónde podemos contactarte?"
        />
        {errors.contact && <span id="contact-error" className="field-error">{errors.contact}</span>}
      </div>
      <div className="field">
        <label htmlFor="problem">Idea, necesidad o problema</label>
        <textarea
          id="problem"
          name="problem"
          rows={5}
          value={fields.problem}
          onChange={(event) => update("problem", event.target.value)}
          aria-invalid={Boolean(errors.problem)}
          aria-describedby={errors.problem ? "problem-error" : undefined}
          placeholder="Contanos qué te gustaría mejorar en tu negocio."
        />
        {errors.problem && <span id="problem-error" className="field-error">{errors.problem}</span>}
      </div>
      <button className="button button-primary form-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Enviando…" : "Enviar consulta"}
        <span aria-hidden="true">↗</span>
      </button>
      {status === "success" && (
        <p className="form-message success" role="status">¡Gracias! Recibimos tu consulta y te contactaremos pronto.</p>
      )}
      {status === "error" && (
        <p className="form-message error" role="alert">No pudimos enviar el mensaje. Escribinos por email o WhatsApp.</p>
      )}
    </form>
  );
}
