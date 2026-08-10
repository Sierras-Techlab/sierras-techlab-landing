import { describe, expect, it } from "vitest";
import { contactChannels, siteConfig, teamMembers } from "@/content/site";

describe("site content", () => {
  it("exposes the approved conversion and contact data", () => {
    expect(siteConfig.primaryCta).toBe("Contanos tu idea");
    expect(siteConfig.email).toBe("contacto@sierrastechlab.com");
    expect(contactChannels.filter((item) => item.kind === "whatsapp")).toHaveLength(2);
    expect(teamMembers.map((member) => member.role)).toEqual([
      "Co-founder & Full-stack Developer",
      "Co-founder & Full-stack Developer",
    ]);
  });
});
