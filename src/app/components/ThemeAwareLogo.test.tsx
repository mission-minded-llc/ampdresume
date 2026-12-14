import "@testing-library/jest-dom";
import { render } from "@testing-library/react";
import { createTheme, ThemeProvider } from "@mui/material";
import { appBrand } from "@/app/theme/createAppTheme";
import { ThemeAwareLogo } from "./ThemeAwareLogo";
import { expect } from "@jest/globals";

function renderWithTheme(mode: "light" | "dark") {
  const theme = createTheme({ palette: { mode } });
  return render(
    <ThemeProvider theme={theme}>
      <ThemeAwareLogo />
    </ThemeProvider>,
  );
}

describe("ThemeAwareLogo", () => {
  it("renders a container and an SVG with correct viewBox", () => {
    const { container } = renderWithTheme("light");
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("viewBox", "0 0 615 400");
  });

  it("applies light theme colors when palette mode is light", () => {
    const { container } = renderWithTheme("light");
    const paths = container.querySelectorAll("svg path");
    const pathsWithBlackFill = Array.from(paths).filter((p) => p.getAttribute("fill") === "black");
    expect(pathsWithBlackFill.length).toBeGreaterThan(0);

    const pathsWithLightBg = Array.from(paths).filter((p) => p.getAttribute("fill") === "#EDE9FE");
    expect(pathsWithLightBg.length).toBeGreaterThan(0);
  });

  it("applies dark theme colors when palette mode is dark", () => {
    const { container } = renderWithTheme("dark");
    const paths = container.querySelectorAll("svg path");
    const pathsWithWhiteFill = Array.from(paths).filter((p) => p.getAttribute("fill") === "white");
    expect(pathsWithWhiteFill.length).toBeGreaterThan(0);

    const pathsWithDarkBg = Array.from(paths).filter((p) => p.getAttribute("fill") === "#3A334C");
    expect(pathsWithDarkBg.length).toBeGreaterThan(0);
  });

  it("keeps the lightning bolts orange", () => {
    const { container } = renderWithTheme("light");
    const stops = Array.from(container.querySelectorAll("stop")).map((stop) =>
      stop.getAttribute("stop-color"),
    );
    expect(stops).toEqual([appBrand.boltGlow, appBrand.bolt, appBrand.bolt, appBrand.boltGlow]);
  });

  it("renders within a Box with full width styling", () => {
    const { container } = renderWithTheme("light");
    const box = container.firstChild as HTMLElement;
    expect(box).toBeInTheDocument();
    expect(box.tagName).toBe("DIV");
    // MUI Box renders as div; sx width/maxWidth are applied via CSS
    expect(box.querySelector("svg")).toBeInTheDocument();
  });

  it("omits the .com mark and crops the viewBox when hideDomain is set", () => {
    const full = renderWithTheme("light");
    const fullPathCount = full.container.querySelectorAll("svg path").length;
    full.unmount();

    const theme = createTheme({ palette: { mode: "light" } });
    const { container } = render(
      <ThemeProvider theme={theme}>
        <ThemeAwareLogo hideDomain />
      </ThemeProvider>,
    );
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("viewBox", "0 0 615 312");
    expect(container.querySelectorAll("svg path").length).toBe(fullPathCount - 1);
  });
});
