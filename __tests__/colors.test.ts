import { describe, it, expect } from "vitest";
import { colorMap } from "@/lib/colors";

describe("color utilities", () => {
  const expectedColors = ["emerald", "sky", "violet", "amber", "rose"];

  it("colorMap has all expected colors", () => {
    for (const c of expectedColors) {
      expect(colorMap).toHaveProperty(c);
      expect(colorMap[c as keyof typeof colorMap].border).toBeTruthy();
    }
  });

  it("colorMap entries expose icon and tag styles", () => {
    for (const c of expectedColors) {
      const style = colorMap[c as keyof typeof colorMap];
      expect(style.tag).toBeTruthy();
      expect(style.icon).toBeTruthy();
    }
  });

  it("colorMap entries expose ctaBg and badge styles", () => {
    for (const c of expectedColors) {
      const style = colorMap[c as keyof typeof colorMap];
      expect(style.ctaBg).toBeTruthy();
      expect(style.badge).toBeTruthy();
    }
  });
});
