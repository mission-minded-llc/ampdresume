import { ReactNode } from "react";
import { Box } from "@mui/material";
import { glassSurface } from "@/app/theme/createAppTheme";

/**
 * Compact owner-only control docked over a resume or PDF preview.
 * Frosted so the page shows through without losing the controls.
 */
export const FloatingThemePicker = ({ children }: { children: ReactNode }) => (
  <Box
    data-testid="owner-theme-picker"
    sx={(theme) => ({
      position: "fixed",
      bottom: 16,
      right: 16,
      width: 188,
      maxWidth: "calc(100vw - 32px)",
      zIndex: 1300,
      p: 1.25,
      borderRadius: "8px",
      ...glassSurface(theme.palette.mode, "overlay", theme.chromeTone),
    })}
  >
    {children}
  </Box>
);
