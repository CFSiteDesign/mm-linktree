import { describe, it, expect } from "vitest";
import { PROPERTIES } from "@/lib/constants";

describe("property WhatsApp links", () => {
  it("Kampot opens the group chat Kyle sent", () => {
    const kampot = PROPERTIES.find(p => p.id === 'kampot');
    expect(kampot?.whatsappUrl).toBe('https://chat.whatsapp.com/CShGmw3FElB9QaZwRY3Ktx?s=cl&p=i&iam=2');
  });
});
