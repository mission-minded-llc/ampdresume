import { expect } from "@jest/globals";
import { createAppTheme } from "./createAppTheme";

describe("createAppTheme", () => {
  it("uses modest corners and un-uppercased buttons in both modes", () => {
    const light = createAppTheme("light");
    const dark = createAppTheme("dark");

    expect(light.shape.borderRadius).toBe(8);
    expect(dark.shape.borderRadius).toBe(8);
    expect(light.typography.button?.textTransform).toBe("none");
    expect(dark.typography.button?.textTransform).toBe("none");
  });

  it("uses light lavender surfaces and purple actions", () => {
    const light = createAppTheme("light");
    const dark = createAppTheme("dark");

    expect(light.palette.background.default).toBe("#F7F6FC");
    expect(light.palette.background.paper).toBe("#FFFFFF");
    expect(light.palette.primary.main).toBe("#6D28D9");
    expect(dark.palette.background.default).toBe("#1A1724");
    expect(dark.palette.background.paper).not.toBe("#000");
    expect(dark.palette.primary.main).toBe("#C4B5FD");
  });

  it("uses white and gray surfaces for the frame around a resume", () => {
    const light = createAppTheme("light", "neutral");
    const dark = createAppTheme("dark", "neutral");

    expect(light.chromeTone).toBe("neutral");
    expect(light.palette.background.default).toBe("#F5F5F5");
    expect(light.palette.background.paper).toBe("#FFFFFF");
    expect(light.palette.primary.main).toBe("#3F3F46");
    expect(light.palette.text.primary).toBe("#171717");
    expect(dark.palette.background.default).toBe("#141414");
    expect(dark.palette.background.paper).toBe("#1F1F1F");
    expect(dark.palette.primary.main).toBe("#E4E4E7");
    expect(dark.palette.text.primary).toBe("#F5F5F5");
  });

  it("frosts overlays that sit above the page", () => {
    const light = createAppTheme("light");
    const paper = light.components?.MuiDialog?.styleOverrides?.paper as {
      backdropFilter?: string;
      borderRadius?: number;
    };

    expect(paper.backdropFilter).toContain("blur");
    expect(paper.borderRadius).toBe(10);
  });
});
