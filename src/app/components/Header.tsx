"use client";

import { Box } from "@mui/material";
import { glassSurface } from "@/app/theme/createAppTheme";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { NavPrimary } from "./NavPrimary";
import { ThemeAppearanceToggle } from "./ThemeAppearanceToggle";

export const Header = () => {
  const isDesktop = useIsDesktop();

  return (
    <Box
      component="header"
      sx={(theme) => ({
        ...glassSurface(theme.palette.mode, "overlay", theme.chromeTone),
        borderRadius: 0,
        borderLeft: "none",
        borderRight: "none",
        borderTop: "none",
        position: "sticky",
        zIndex: 9,
        top: 0,
        left: 0,
        width: "100%",
        py: 0.5,
        mb: 0,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        paddingRight: isDesktop ? 2 : 0,
        [theme.breakpoints.down("sm")]: {
          mb: 0,
          flexDirection: "row-reverse",
        },
      })}
    >
      <NavPrimary />
      {isDesktop ? <ThemeAppearanceToggle /> : null}
    </Box>
  );
};
