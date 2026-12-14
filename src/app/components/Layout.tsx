"use client";

import { SessionProvider } from "next-auth/react";
import { usePathname } from "next/navigation";
import React, { useContext } from "react";
import { Box, Container, ThemeProvider } from "@mui/material";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v14-appRouter";
import CssBaseline from "@mui/material/CssBaseline";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { createAppTheme } from "@/app/theme/createAppTheme";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { NavPrimaryProvider } from "./onboarding/NavPrimaryContext";
import { OnboardingProvider } from "./onboarding/OnboardingProvider";
import { TanstackQueryProvider } from "./TanstackContext";
import { ThemeAppearanceContext } from "./ThemeContext";

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { themeAppearance } = useContext(ThemeAppearanceContext);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isDocumentPage = pathname.startsWith("/r/") || pathname.startsWith("/demo/");
  const theme = createAppTheme(themeAppearance, isDocumentPage ? "neutral" : "brand");

  return (
    <AppRouterCacheProvider>
      <SessionProvider>
        <TanstackQueryProvider>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <ThemeProvider theme={theme}>
              <CssBaseline />
              <NavPrimaryProvider>
                <OnboardingProvider>
                  <Box
                    sx={(theme) => ({
                      display: "flex",
                      flexDirection: "column",
                      minHeight: "100vh",
                      overflowX: "clip",
                      backgroundColor: theme.palette.background.default,
                      backgroundImage: isDocumentPage
                        ? "none"
                        : theme.palette.mode === "dark"
                          ? "radial-gradient(ellipse 80% 42% at 0% 0%, rgba(196,181,253,0.16), transparent 52%), radial-gradient(ellipse 48% 32% at 100% 0%, rgba(109,40,217,0.2), transparent 48%)"
                          : "radial-gradient(ellipse 80% 42% at 0% 0%, rgba(109,40,217,0.12), transparent 54%), radial-gradient(ellipse 46% 34% at 100% 6%, rgba(196,181,253,0.45), transparent 52%)",
                    })}
                  >
                    <Header />
                    <Container
                      maxWidth={isHome ? false : "lg"}
                      disableGutters={isHome}
                      sx={{
                        backgroundColor: "transparent",
                        flex: 1,
                        py: isHome || isDocumentPage ? 0 : { xs: 3, sm: 5 },
                      }}
                    >
                      {children}
                    </Container>
                    <Footer />
                  </Box>
                </OnboardingProvider>
              </NavPrimaryProvider>
            </ThemeProvider>
          </LocalizationProvider>
        </TanstackQueryProvider>
      </SessionProvider>
    </AppRouterCacheProvider>
  );
};
