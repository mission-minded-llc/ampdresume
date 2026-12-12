"use client";

import { Box, Typography } from "@mui/material";
import { glassSurface } from "@/app/theme/createAppTheme";
import { MuiLink } from "@/components/MuiLink";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { useIsResumePage } from "@/hooks/useIsResumePage";
import { getBaseUrl } from "@/util/url";

export const Footer = () => {
  const baseUrl = getBaseUrl();
  const isDesktop = useIsDesktop();
  const isResumePage = useIsResumePage();

  return (
    <Box
      component="footer"
      sx={(theme) => ({
        ...(isResumePage
          ? {
              ...glassSurface(theme.palette.mode, "overlay", theme.chromeTone),
              borderRadius: 0,
              borderLeft: "none",
              borderRight: "none",
              borderBottom: "none",
            }
          : {
              backgroundColor: theme.palette.background.paper,
              borderTop: `1px solid ${theme.palette.divider}`,
            }),
        position: isResumePage ? "fixed" : "relative",
        marginTop: "auto",
        height: "auto",
        overflow: "auto",
        zIndex: 2,
        bottom: 0,
        left: 0,
        width: "100%",
      })}
    >
      <Box
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: isDesktop ? "row" : "column",
          padding: { xs: 2, sm: 2.5 },
          justifyContent: "space-around",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <MuiLink href={baseUrl}>ampdresume.com</MuiLink>
        <Box>
          <Typography variant="caption" sx={{ textAlign: "center" }}>
            {isDesktop ? (
              <>&copy; {new Date().getFullYear()} Amp&apos;d Resume. All rights reserved. | </>
            ) : null}
            <MuiLink href="/about/privacy-policy">Privacy Policy</MuiLink> |{" "}
            <MuiLink href="/about/terms-of-service">Terms of Service</MuiLink>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
