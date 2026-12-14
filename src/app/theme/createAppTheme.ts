import { createTheme, PaletteMode, Shadows } from "@mui/material/styles";

export const appBrand = {
  purple: "#6D28D9",
  purpleSoft: "#C4B5FD",
  lavender: "#EDE9FE",
  canvas: "#F7F6FC",
  ink: "#1C1726",
  bolt: "#FF8C28",
  boltGlow: "#FFEE00",
} as const;

/** Brand chrome for the product, or a white and gray frame around a resume. */
export type ChromeTone = "brand" | "neutral";

declare module "@mui/material/styles" {
  interface Theme {
    chromeTone?: ChromeTone;
  }
  interface ThemeOptions {
    chromeTone?: ChromeTone;
  }
}

type GlassStrength = "panel" | "overlay";

/**
 * Frosted surface for chrome that sits over the page.
 * Neutral tone stays white and gray so it does not tint the resume behind it.
 *
 * @param mode Light or dark appearance. Controls the tint and the edge highlight.
 * @param strength Overlay is more opaque for text-heavy layers such as the header and dialogs. Panel is a lighter frost for cards.
 * @param tone Brand keeps the lavender frost. Neutral uses white and gray.
 * @returns Style fields for background, blur, border, and shadow.
 */
export function glassSurface(
  mode: PaletteMode,
  strength: GlassStrength = "panel",
  tone: ChromeTone = "brand",
) {
  const isDark = mode === "dark";
  const isNeutral = tone === "neutral";
  const backgroundColor =
    strength === "overlay"
      ? isDark
        ? isNeutral
          ? "rgba(28, 28, 28, 0.86)"
          : "rgba(26, 23, 36, 0.8)"
        : isNeutral
          ? "rgba(255, 255, 255, 0.92)"
          : "rgba(255, 255, 255, 0.78)"
      : isDark
        ? isNeutral
          ? "rgba(38, 38, 38, 0.72)"
          : "rgba(36, 31, 51, 0.62)"
        : isNeutral
          ? "rgba(255, 255, 255, 0.8)"
          : "rgba(255, 255, 255, 0.55)";
  const borderColor = isNeutral
    ? isDark
      ? "rgba(255, 255, 255, 0.14)"
      : "rgba(0, 0, 0, 0.08)"
    : isDark
      ? "rgba(237, 233, 254, 0.16)"
      : "rgba(255, 255, 255, 0.72)";
  const boxShadow = isNeutral
    ? isDark
      ? "0 10px 30px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.06)"
      : "0 10px 28px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.9)"
    : isDark
      ? "0 10px 30px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.08)"
      : "0 10px 28px rgba(48, 32, 84, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.85)";

  return {
    backgroundColor,
    backgroundImage: "none",
    backdropFilter: "blur(18px) saturate(1.4)",
    WebkitBackdropFilter: "blur(18px) saturate(1.4)",
    border: `1px solid ${borderColor}`,
    boxShadow,
  };
}

/**
 * Builds the elevation scale with a single shadow color.
 *
 * @param rgb Comma-separated red, green, and blue for the shadow.
 * @returns The Material UI shadow list.
 */
function softShadows(rgb: string) {
  return [
    "none",
    ...Array.from({ length: 24 }, (_, index) => {
      const step = index + 1;
      const y = step * 2;
      const blur = 6 + step * 4;
      const alpha = Math.min(0.035 + step * 0.01, 0.24).toFixed(3);
      return `0 ${y}px ${blur}px rgba(${rgb}, ${alpha})`;
    }),
  ] as unknown as Shadows;
}

/**
 * Builds the app chrome theme.
 * Brand pages use lavender surfaces and purple actions. Resume pages use a white and gray frame so the template colors stay in the document.
 *
 * @param mode Light or dark appearance for navigation, marketing, and editing.
 * @param tone Brand for product pages. Neutral for the frame around a resume.
 * @returns A Material UI theme for the app chrome.
 */
export function createAppTheme(mode: PaletteMode, tone: ChromeTone = "brand") {
  const isDark = mode === "dark";
  const isNeutral = tone === "neutral";

  const linkColor = isNeutral
    ? isDark
      ? "#E4E4E7"
      : "#3F3F46"
    : isDark
      ? appBrand.purpleSoft
      : appBrand.purple;
  const linkHover = isNeutral ? (isDark ? "#FFFFFF" : "#18181B") : isDark ? "#EDE9FE" : "#4C1D95";
  const linkDecoration = isNeutral
    ? isDark
      ? "rgba(228, 228, 231, 0.5)"
      : "rgba(63, 63, 70, 0.4)"
    : isDark
      ? "rgba(196, 181, 253, 0.5)"
      : "rgba(109, 40, 217, 0.35)";
  const canvas = isNeutral
    ? isDark
      ? "#141414"
      : "#F5F5F5"
    : isDark
      ? "#1A1724"
      : appBrand.canvas;
  const paper = isNeutral ? (isDark ? "#1F1F1F" : "#FFFFFF") : isDark ? "#241F33" : "#FFFFFF";
  const divider = isNeutral
    ? isDark
      ? "rgba(255, 255, 255, 0.12)"
      : "rgba(0, 0, 0, 0.08)"
    : isDark
      ? "rgba(237, 233, 254, 0.1)"
      : "rgba(28, 23, 38, 0.08)";
  const primaryMain = isNeutral
    ? isDark
      ? "#E4E4E7"
      : "#3F3F46"
    : isDark
      ? appBrand.purpleSoft
      : appBrand.purple;
  const primaryLight = isNeutral
    ? isDark
      ? "#2A2A2A"
      : "#F4F4F5"
    : isDark
      ? "#342C48"
      : appBrand.lavender;
  const primaryDark = isNeutral ? (isDark ? "#FAFAFA" : "#18181B") : isDark ? "#A78BFA" : "#4C1D95";
  const contrastText = isNeutral
    ? isDark
      ? "#141414"
      : "#FFFFFF"
    : isDark
      ? appBrand.ink
      : "#FFFFFF";
  const textPrimary = isDark
    ? isNeutral
      ? "#F5F5F5"
      : "#F6F4FB"
    : isNeutral
      ? "#171717"
      : appBrand.ink;
  const textSecondary = isDark
    ? isNeutral
      ? "rgba(245, 245, 245, 0.68)"
      : "rgba(246, 244, 251, 0.68)"
    : isNeutral
      ? "#5C5C5C"
      : "#625C70";
  const visitedLink = isNeutral ? (isDark ? "#D4D4D8" : "#52525B") : isDark ? "#DDD6FE" : "#5B21B6";
  const selection = isNeutral
    ? isDark
      ? "rgba(255, 255, 255, 0.18)"
      : "rgba(0, 0, 0, 0.12)"
    : isDark
      ? "rgba(196, 181, 253, 0.28)"
      : "rgba(109, 40, 217, 0.16)";
  const containedHoverShadow = isNeutral
    ? "rgba(0, 0, 0, 0.16)"
    : isDark
      ? "rgba(196, 181, 253, 0.28)"
      : "rgba(109, 40, 217, 0.24)";
  const backdrop = isNeutral
    ? isDark
      ? "rgba(0, 0, 0, 0.55)"
      : "rgba(0, 0, 0, 0.28)"
    : isDark
      ? "rgba(16, 12, 24, 0.5)"
      : "rgba(28, 23, 38, 0.25)";
  const shadows = softShadows(isNeutral ? "0, 0, 0" : "48, 32, 84");

  return createTheme({
    chromeTone: tone,
    palette: {
      mode,
      primary: {
        main: primaryMain,
        light: primaryLight,
        dark: primaryDark,
        contrastText,
      },
      secondary: {
        main: primaryMain,
        light: primaryLight,
        dark: primaryDark,
        contrastText,
      },
      text: {
        primary: textPrimary,
        secondary: textSecondary,
      },
      background: {
        default: canvas,
        paper,
      },
      divider,
    },
    shape: {
      borderRadius: 8,
    },
    shadows,
    typography: {
      fontSize: 16,
      fontFamily: "var(--font-geist-sans), Arial, sans-serif",
      h1: {
        fontFamily: "var(--font-geist-mono), monospace",
        fontWeight: 700,
        letterSpacing: "-0.03em",
      },
      h2: {
        fontWeight: 750,
        letterSpacing: "-0.03em",
      },
      h3: {
        fontWeight: 700,
        letterSpacing: "-0.02em",
      },
      button: {
        textTransform: "none",
        fontWeight: 650,
        letterSpacing: 0.15,
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            scrollBehavior: "smooth",
          },
          body: {
            backgroundColor: canvas,
          },
          "::selection": {
            backgroundColor: selection,
          },
        },
      },
      MuiContainer: {
        styleOverrides: {
          root: {
            paddingLeft: 24,
            paddingRight: 24,
            "@media (min-width: 600px)": {
              paddingLeft: 32,
              paddingRight: 32,
            },
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            paddingInline: 22,
            paddingBlock: 10,
            boxShadow: "none",
            "&:hover": {
              boxShadow: "none",
            },
          },
          contained: {
            "&:hover": {
              boxShadow: `0 8px 22px ${containedHoverShadow}`,
            },
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            borderRadius: 8,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            border: `1px solid ${divider}`,
            boxShadow: shadows[1],
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            ...glassSurface(mode, "overlay", tone),
            borderRadius: 10,
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            ...glassSurface(mode, "overlay", tone),
            borderRadius: 8,
          },
        },
      },
      MuiPopover: {
        styleOverrides: {
          paper: {
            ...glassSurface(mode, "overlay", tone),
            borderRadius: 8,
          },
        },
      },
      MuiBackdrop: {
        styleOverrides: {
          root: {
            backgroundColor: backdrop,
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            backgroundColor: paper,
          },
        },
      },
      MuiListItem: {
        styleOverrides: {
          root: {
            paddingTop: 12,
            paddingBottom: 12,
          },
        },
      },
      MuiAccordion: {
        styleOverrides: {
          root: {
            borderRadius: "8px !important",
            boxShadow: "none",
            border: `1px solid ${divider}`,
            backgroundColor: paper,
            "&:before": {
              display: "none",
            },
            overflow: "hidden",
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 6,
            fontWeight: 600,
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            ...glassSurface(mode, "overlay", tone),
            borderRadius: 0,
          },
        },
      },
      MuiSwitch: {
        styleOverrides: {
          root: {
            padding: 8,
          },
          track: {
            borderRadius: 999,
          },
        },
      },
      MuiLink: {
        styleOverrides: {
          root: {
            color: linkColor,
            textDecoration: "underline",
            textDecorationColor: linkDecoration,
            textUnderlineOffset: "3px",
            "&:hover": {
              color: linkHover,
            },
          },
        },
      },
      MuiTypography: {
        styleOverrides: {
          root: {
            "& a": {
              color: linkColor,
              textDecoration: "underline",
              textDecorationColor: linkDecoration,
              textUnderlineOffset: "3px",
              "&:hover": {
                color: linkHover,
              },
              "&:visited": {
                color: visitedLink,
              },
            },
          },
        },
      },
    },
  });
}
