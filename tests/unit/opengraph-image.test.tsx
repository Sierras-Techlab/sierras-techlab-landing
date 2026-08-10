import { describe, expect, it } from "vitest";
import OpenGraphImage, {
  alt,
  contentType,
  size,
} from "@/app/opengraph-image";

describe("Open Graph image", () => {
  it("genera una portada social PNG de 1200 por 630", async () => {
    expect(size).toEqual({ width: 1200, height: 630 });
    expect(contentType).toBe("image/png");
    expect(alt).toBe("Sierras Techlab — Soluciones digitales a medida");

    const response = await OpenGraphImage();

    expect(response).toBeInstanceOf(Response);
    expect(response.headers.get("content-type")).toBe("image/png");
  });
});
