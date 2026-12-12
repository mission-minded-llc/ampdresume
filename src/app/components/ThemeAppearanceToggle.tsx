import { useContext } from "react";
import { Box, Switch } from "@mui/material";
import { Icon } from "@iconify/react";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { useIsResumePage } from "@/hooks/useIsResumePage";
import { ThemeAppearanceContext } from "./ThemeContext";

/**
 * The theme appearance toggle component in all its glory,
 * with the ability to toggle between light and dark mode like a champ.
 */
export const ThemeAppearanceToggle = () => {
  const { themeAppearance, setThemeAppearance } = useContext(ThemeAppearanceContext);
  const isDesktop = useIsDesktop();
  const isResumePage = useIsResumePage();

  const toggleThemeAppearance = () => {
    setThemeAppearance(themeAppearance === "light" ? "dark" : "light");
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        height: "50px",
        backgroundColor: "transparent",
        marginRight: isDesktop && !isResumePage ? "1em" : 0,
        padding: "0 0.75em",
        borderRadius: "8px",
      }}
    >
      <Icon icon="solar:sun-bold" />
      <Switch checked={themeAppearance === "dark"} onChange={toggleThemeAppearance} />
      <Icon icon="solar:moon-bold" />
    </Box>
  );
};
