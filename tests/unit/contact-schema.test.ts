import { describe, expect, it } from "vitest";
import { validateContact } from "@/components/contact/contact-schema";

describe("validateContact", () => {
  it("requiere nombre, un contacto válido y una descripción suficiente", () => {
    expect(validateContact({ name: "", contact: "x", problem: "corto" })).toEqual({
      name: "Ingresá tu nombre.",
      contact: "Ingresá un email o teléfono válido.",
      problem: "Contanos un poco más sobre tu idea o problema.",
    });
  });

  it("acepta email o teléfono", () => {
    expect(
      validateContact({
        name: "Ana",
        contact: "ana@example.com",
        problem: "Necesito centralizar las ventas y el stock del negocio.",
      }),
    ).toEqual({});
    expect(
      validateContact({
        name: "Ana",
        contact: "+54 9 3541 123456",
        problem: "Quiero automatizar el seguimiento de mis clientes.",
      }),
    ).toEqual({});
  });
});
