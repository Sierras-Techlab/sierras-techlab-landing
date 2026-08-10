import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "@/app/page";

describe("homepage", () => {
  it("presenta la propuesta, los servicios, el caso real y el equipo", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Transformamos la forma en que gestionás tu negocio.",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Sistemas de gestión a medida")).toBeInTheDocument();
    expect(screen.getByTestId("featured-service")).toHaveClass("featured");
    expect(
      screen.getByTestId("featured-service").querySelector(".featured-mark"),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Bastardos/i })).toBeInTheDocument();
    expect(screen.getAllByText("Co-founder & Full-stack Developer")).toHaveLength(2);
    expect(screen.getByRole("heading", { name: "Contanos tu idea o problema" })).toBeInTheDocument();
  });
});
