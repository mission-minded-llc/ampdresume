import { render, screen } from "@testing-library/react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { expect } from "@jest/globals";
import { FloatingThemePicker } from "./FloatingThemePicker";

describe("FloatingThemePicker", () => {
  it("renders children on a frosted overlay", () => {
    render(
      <ThemeProvider theme={createTheme()}>
        <FloatingThemePicker>Dock</FloatingThemePicker>
      </ThemeProvider>,
    );

    const picker = screen.getByTestId("owner-theme-picker");
    expect(picker).toHaveTextContent("Dock");
    expect(picker).toHaveStyle({ backgroundColor: "rgba(255, 255, 255, 0.78)" });
  });
});
