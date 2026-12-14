"use client";

import { useState } from "react";
import NextLink from "next/link";
import { Box, Button, Chip, Container, Tab, Tabs, Theme, Typography } from "@mui/material";
import ChevronRight from "@mui/icons-material/ChevronRight";
import { visuallyHidden } from "@mui/utils";
import { Icon } from "@iconify/react";
import { appBrand, glassSurface } from "@/app/theme/createAppTheme";
import { MuiLink } from "@/components/MuiLink";
import { LITERARY_DEMOS } from "@/constants/literaryDemos";
import { VERTICAL_DEMO_GROUPS } from "@/constants/verticalDemos";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { DemoResumeChip } from "./DemoResumeTag";
import { ThemeAwareLogo } from "./ThemeAwareLogo";

const LITERARY_TAB_ID = "literary";

const demoCardSx = (theme: Theme) => ({
  borderRadius: "8px",
  ...glassSurface(theme.palette.mode),
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: theme.shadows[3],
  },
});

const DemoResumeCard = ({ slug, name, title }: { slug: string; name: string; title: string }) => {
  const isDesktop = useIsDesktop();

  return (
    <Box component="li" sx={demoCardSx}>
      <MuiLink
        href={`/r/${slug}`}
        aria-label={name}
        onClick={(event) => {
          if (!isDesktop || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
          }

          event.preventDefault();
          window.open(`/r/${slug}`, "_blank", "noopener,noreferrer");
        }}
        sx={{
          display: "block",
          height: "100%",
          p: 1.75,
          fontWeight: 650,
          textDecoration: "none",
          "&:hover": { textDecoration: "none" },
        }}
      >
        {name}
        <Typography
          component="span"
          color="text.secondary"
          sx={{ display: "block", mt: 0.5, fontSize: "0.9rem", lineHeight: 1.45 }}
        >
          {title}
        </Typography>
      </MuiLink>
    </Box>
  );
};

const demoGridSx = {
  m: 0,
  p: 0,
  listStyle: "none",
  display: "grid",
  gridTemplateColumns: {
    xs: "1fr",
    sm: "repeat(2, minmax(0, 1fr))",
  },
  gap: 1.5,
} as const;

const features = [
  {
    icon: "fluent-color:cloud-16",
    title: "Hosted for free",
    body: "Build your resume and keep it live on the web — no hosting bill, no domain wrangling.",
  },
  {
    icon: "fluent-color:search-visual-16",
    title: "Made to be explored",
    body: "Reviewers can open projects, skills, and history instead of skimming a flat PDF.",
  },
  {
    icon: "fluent-color:document-text-16",
    title: "Web and PDF, together",
    body: "Keep one source of truth and download a PDF whenever a job application asks for a file.",
  },
  {
    icon: "fluent-color:globe-20",
    title: "Skip the personal site",
    body: "A professional link you can share anywhere — without maintaining a website.",
  },
];

const comingSoon = [
  {
    icon: "fluent-color:design-ideas-16",
    title: "More open-source templates",
    body: (
      <>
        Help shape new looks by opening a PR — see the{" "}
        <MuiLink
          href="https://github.com/mission-minded-llc/ampdresume/blob/main/src/theme/README.md"
          target="_blank"
        >
          theme contribution guide
        </MuiLink>
        .
      </>
    ),
  },
  {
    icon: "fluent-color:bot-sparkle-16",
    title: "AI-assisted revisions",
    body: "Paste a job listing and get a tailored version of your resume — interactive and PDF — aimed at that posting.",
  },
];

/**
 * Separate path for people who are hiring, kept lighter than the resume actions.
 *
 * @param align Horizontal alignment of the hiring link under the main actions.
 * @returns A link to search resumes from people who opted in.
 */
const RecruiterPoolLink = ({ align = "center" }: { align?: "left" | "center" }) => (
  <Box
    sx={{
      mt: 2.5,
      display: "flex",
      justifyContent: align === "left" ? "flex-start" : "center",
    }}
  >
    <MuiLink
      href="/recruit"
      aria-label="Hiring? Search the resume pool"
      sx={(theme) => ({
        display: "inline-flex",
        alignItems: "center",
        flexShrink: 0,
        gap: 1.25,
        pl: 1.25,
        pr: 1,
        py: 1,
        borderRadius: "10px",
        textAlign: "left",
        textDecoration: "none",
        color: "text.primary",
        whiteSpace: "nowrap",
        ...glassSurface(theme.palette.mode, "overlay"),
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        "&:hover": {
          textDecoration: "none",
          color: "text.primary",
          transform: "translateY(-2px)",
          boxShadow: theme.shadows[3],
        },
        "&:focus-visible": {
          outline: `2px solid ${theme.palette.secondary.main}`,
          outlineOffset: 3,
        },
      })}
    >
      <Icon icon="fluent-color:people-community-16" width={28} height={28} />
      <Box component="span" sx={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Box
          component="span"
          sx={{
            fontSize: "0.68rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "text.secondary",
            lineHeight: 1.2,
          }}
        >
          Hiring
        </Box>
        <Box component="span" sx={{ fontWeight: 650, fontSize: "0.95rem", lineHeight: 1.3 }}>
          Search the resume pool
        </Box>
      </Box>
      <ChevronRight sx={{ color: "text.secondary", fontSize: 22 }} />
    </MuiLink>
  </Box>
);

/**
 * Primary actions under a homepage pitch: edit or start a resume, and browse examples.
 *
 * @param userName Signed-in name, or null for a guest. Guests see the sign-up action.
 * @param align Horizontal alignment of the buttons and the hiring link.
 * @returns The resume actions and the hiring-desk link.
 */
const HeroCtas = ({
  userName,
  align = "center",
}: {
  userName: string | null;
  align?: "left" | "center";
}) => {
  const actions = userName ? (
    <>
      <Button component={NextLink} href="/edit/profile" variant="contained" color="secondary">
        Edit your resume
      </Button>
      <Button component={NextLink} href="#example-resumes" variant="outlined" color="secondary">
        See example resumes
      </Button>
    </>
  ) : (
    <>
      <Button component={NextLink} href="/login" variant="contained" color="secondary">
        Start building free
      </Button>
      <Button component={NextLink} href="#example-resumes" variant="outlined" color="secondary">
        See example resumes
      </Button>
    </>
  );

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1.5,
          justifyContent: align === "left" ? "flex-start" : "center",
        }}
      >
        {actions}
      </Box>
      <RecruiterPoolLink align={align} />
    </Box>
  );
};

const heroResumeSkills = ["Go", "Kubernetes", "TypeScript", "AWS"];

const heroResumeRoles = [
  {
    company: "Northline Control Systems",
    title: "Staff Software Engineer",
    dates: "2021 — Present",
  },
  {
    company: "Harborline Software",
    title: "Senior Software Engineer",
    dates: "2019 — 2021",
  },
];

/**
 * Shows a live sample beside the hero so the page opens with a resume, not only a description.
 *
 * @returns A preview of Maya Chen's resume that opens her public page.
 */
const HeroResumeExample = () => {
  const isDesktop = useIsDesktop();

  return (
    <Box sx={{ display: "flex", justifyContent: { xs: "flex-start", md: "flex-end" } }}>
      <MuiLink
        href="/r/maya-chen"
        aria-label="View Maya Chen's example resume"
        onClick={(event) => {
          if (!isDesktop || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
          }

          event.preventDefault();
          window.open("/r/maya-chen", "_blank", "noopener,noreferrer");
        }}
        sx={(theme) => ({
          display: "block",
          width: "100%",
          maxWidth: 400,
          p: 2.75,
          borderRadius: "12px",
          textAlign: "left",
          textDecoration: "none",
          color: "text.primary",
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor:
            theme.palette.mode === "dark" ? "rgba(237,233,254,0.14)" : "rgba(109,40,217,0.1)",
          boxShadow:
            theme.palette.mode === "dark"
              ? "0 24px 50px rgba(0,0,0,0.4)"
              : "0 22px 50px rgba(48, 32, 84, 0.14)",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          "&:hover": {
            textDecoration: "none",
            transform: "translateY(-4px)",
            boxShadow: theme.shadows[8],
          },
        })}
      >
        <Box aria-hidden="true">
          <Box
            sx={{
              width: 48,
              height: 4,
              mb: 2,
              borderRadius: 999,
              bgcolor: "primary.main",
            }}
          />
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 1.5,
            }}
          >
            <Box>
              <Typography
                component="p"
                sx={{
                  m: 0,
                  fontWeight: 750,
                  fontSize: "1.35rem",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.15,
                }}
              >
                Maya Chen
              </Typography>
              <Typography
                component="p"
                sx={{ m: 0, mt: 0.75, fontWeight: 650, color: "text.secondary" }}
              >
                Staff Software Engineer
              </Typography>
              <Typography
                component="p"
                variant="body2"
                sx={{ m: 0, mt: 0.5, color: "text.secondary" }}
              >
                Seattle, WA
              </Typography>
            </Box>
            <DemoResumeChip />
          </Box>
          <Typography sx={{ mt: 2, lineHeight: 1.6, fontSize: "0.95rem" }}>
            Builds distributed control planes for fleets that cannot pause for a region outage.
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mt: 2 }}>
            {heroResumeSkills.map((skill) => (
              <Chip
                key={skill}
                label={skill}
                size="small"
                sx={{
                  bgcolor: "primary.light",
                  color: "text.primary",
                  fontWeight: 650,
                  height: 26,
                }}
              />
            ))}
          </Box>
          <Box sx={{ mt: 2.5, display: "grid", gap: 1.5 }}>
            {heroResumeRoles.map((role) => (
              <Box key={role.company}>
                <Typography sx={{ fontWeight: 700, lineHeight: 1.3 }}>{role.company}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {role.title}
                  <Box component="span" sx={{ mx: 0.75, opacity: 0.45 }}>
                    ·
                  </Box>
                  {role.dates}
                </Typography>
              </Box>
            ))}
          </Box>
          <Typography sx={{ mt: 2.5, color: "primary.main", fontWeight: 750, fontSize: "0.95rem" }}>
            View this resume
          </Typography>
        </Box>
      </MuiLink>
    </Box>
  );
};

/**
 * Shows a job application form with the resume link called out in the bolt orange.
 *
 * @returns A decorative application mock.
 */
const JobApplicationMock = () => (
  <Box
    aria-hidden="true"
    sx={(theme) => ({
      width: "100%",
      maxWidth: 420,
      mx: "auto",
      p: 3,
      borderRadius: "10px",
      ...glassSurface(theme.palette.mode, "overlay"),
    })}
  >
    <Typography variant="overline" sx={{ color: "text.secondary", letterSpacing: 1.2 }}>
      Job application
    </Typography>
    {[
      { label: "Full name", value: "Alex Rivera" },
      { label: "Email", value: "alex@email.com" },
      { label: "Resume", value: "alex-rivera.pdf" },
    ].map((field) => (
      <Box key={field.label} sx={{ mt: 2 }}>
        <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 0.5 }}>
          {field.label}
        </Typography>
        <Box
          sx={{
            px: 1.5,
            py: 1.1,
            borderRadius: "8px",
            bgcolor: "primary.light",
            color: "text.secondary",
            fontSize: "0.95rem",
          }}
        >
          {field.value}
        </Box>
      </Box>
    ))}
    <Box sx={{ mt: 2 }}>
      <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 0.5 }}>
        Website URL
      </Typography>
      <Box
        sx={{
          px: 1.5,
          py: 1.1,
          borderRadius: "8px",
          border: "1px solid",
          borderColor: appBrand.bolt,
          bgcolor: (theme) =>
            theme.palette.mode === "dark" ? "rgba(255,140,40,0.16)" : "rgba(255,140,40,0.12)",
          fontWeight: 650,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
        }}
      >
        <Box
          component="span"
          sx={(theme) => ({
            color: theme.palette.mode === "dark" ? appBrand.bolt : "#C2410C",
            fontWeight: 750,
          })}
        >
          ampdresume.com/r/you
        </Box>
        <Chip
          size="small"
          label="this one"
          sx={{
            bgcolor: appBrand.bolt,
            color: appBrand.ink,
            fontWeight: 750,
            backgroundImage: `linear-gradient(135deg, ${appBrand.boltGlow} 0%, ${appBrand.bolt} 72%)`,
            "& .MuiChip-label": { color: appBrand.ink, fontWeight: 750 },
          }}
        />
      </Box>
    </Box>
  </Box>
);

export const HomePageView = ({ userName }: { userName: string | null }) => {
  const [selectedDemoId, setSelectedDemoId] = useState(VERTICAL_DEMO_GROUPS[0].id);
  const selectedVertical =
    VERTICAL_DEMO_GROUPS.find((group) => group.id === selectedDemoId) ?? VERTICAL_DEMO_GROUPS[0];
  const isLiteraryTab = selectedDemoId === LITERARY_TAB_ID;

  return (
    <Box>
      <Box
        sx={(theme) => ({
          position: "relative",
          overflow: "hidden",
          px: { xs: 2, sm: 3 },
          pt: { xs: 4, sm: 6 },
          pb: { xs: 7, sm: 10 },
          background:
            theme.palette.mode === "dark"
              ? "radial-gradient(ellipse 80% 55% at 12% 0%, rgba(196,181,253,0.2), transparent 58%), radial-gradient(ellipse 50% 40% at 100% 0%, rgba(109,40,217,0.22), transparent 52%)"
              : "radial-gradient(ellipse 80% 55% at 12% -8%, rgba(109,40,217,0.12), transparent 58%), radial-gradient(ellipse 50% 42% at 100% 0%, rgba(196,181,253,0.5), transparent 55%)",
          "@keyframes ampDrift": {
            "0%, 100%": { transform: "translate3d(0, 0, 0)" },
            "50%": { transform: "translate3d(14px, -16px, 0)" },
          },
        })}
      >
        <Box
          sx={{
            position: "absolute",
            width: 220,
            height: 220,
            borderRadius: "50%",
            top: 40,
            right: "12%",
            background: "radial-gradient(circle, rgba(196,181,253,0.55), transparent 68%)",
            filter: "blur(8px)",
            animation: "ampDrift 9s ease-in-out infinite",
            pointerEvents: "none",
          }}
        />
        <Container maxWidth="lg" sx={{ position: "relative" }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.05fr) minmax(280px, 0.95fr)" },
              gap: { xs: 5, md: 6 },
              alignItems: "center",
            }}
          >
            <Box sx={{ textAlign: "left" }}>
              <Box
                component="h1"
                sx={{
                  display: "flex",
                  justifyContent: "flex-start",
                  overflow: "visible",
                  m: 0,
                  maxWidth: { xs: 240, sm: 300 },
                }}
              >
                <Box component="span" sx={visuallyHidden}>
                  Amp&apos;d Resume
                </Box>
                <ThemeAwareLogo hideDomain maxWidth="100%" />
              </Box>
              <Typography
                component="p"
                sx={{
                  mt: 1.5,
                  fontSize: { xs: "1.15rem", sm: "1.45rem" },
                  fontWeight: 650,
                  letterSpacing: "-0.02em",
                }}
              >
                Your resume, alive on the web.
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 520, lineHeight: 1.7 }}>
                A free interactive resume you can share in any application — plus a PDF when you
                need a file. No website to maintain.
              </Typography>
              <Box sx={{ mt: 3 }} />
              <HeroCtas userName={userName} align="left" />
              <Typography
                component="p"
                color="text.secondary"
                sx={{
                  mt: 3,
                  fontSize: "0.9rem",
                  fontWeight: 500,
                  letterSpacing: "0.01em",
                }}
              >
                {["Free forever", "Hosted for you", "PDF export"].map((label, index) => (
                  <Box component="span" key={label}>
                    {index > 0 ? (
                      <Box component="span" aria-hidden="true" sx={{ mx: 1.25, opacity: 0.45 }}>
                        ·
                      </Box>
                    ) : null}
                    {label}
                  </Box>
                ))}
              </Typography>
            </Box>
            <HeroResumeExample />
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 }, pb: 8 }}>
        <Typography
          component="h2"
          variant="h4"
          sx={{ textAlign: "center", mb: 1, mt: { xs: 1, sm: 2 } }}
        >
          What is Amp&apos;d Resume?
        </Typography>
        <Typography
          color="text.secondary"
          sx={{ textAlign: "center", mx: "auto", maxWidth: 640, mb: 5, lineHeight: 1.7 }}
        >
          Build your resume in sections, host it at no cost, and give reviewers something they can
          actually click through.
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 2.5,
          }}
        >
          {features.map((feature) => (
            <Box
              key={feature.title}
              sx={(theme) => ({
                p: 3.5,
                borderRadius: "8px",
                ...glassSurface(theme.palette.mode),
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: theme.shadows[3],
                },
              })}
            >
              <Icon icon={feature.icon} width={40} height={40} />
              <Typography variant="h6" component="h3" sx={{ mt: 1.5, mb: 1, fontWeight: 750 }}>
                {feature.title}
              </Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
                {feature.body}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            mt: { xs: 8, sm: 10 },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: { xs: 4, md: 6 },
            alignItems: "center",
          }}
        >
          <Box>
            <Typography component="h2" variant="h4" sx={{ mb: 2 }}>
              Who is it for?
            </Typography>
            <Typography sx={{ lineHeight: 1.8, mb: 2 }}>
              Ever freeze at the field that asks for a website URL? Not everyone has the time — or
              desire — to keep a personal site online.
            </Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.8, mb: 2 }}>
              Amp&apos;d Resume is a multi-purpose web presence based on your real work history and
              skills: interactive for reviewers, and a PDF when you need one, all in the same place.
            </Typography>
            <Typography>
              Peek at the founder&apos;s resume <MuiLink href="/r/missionmike">here</MuiLink>.
            </Typography>
          </Box>
          <JobApplicationMock />
        </Box>

        <Box
          id="example-resumes"
          sx={{ mt: { xs: 8, sm: 10 }, scrollMarginTop: { xs: 80, sm: 96 } }}
        >
          <Typography component="h2" variant="h4" sx={{ textAlign: "center", mb: 1 }}>
            Example resumes
          </Typography>
          <Typography
            color="text.secondary"
            sx={{ textAlign: "center", mx: "auto", maxWidth: 560, mb: 4, lineHeight: 1.7 }}
          >
            Browse sample resumes by industry or literary character, then click a name to see a
            finished resume.
          </Typography>
          <Box sx={{ maxWidth: { xs: 720, md: 1040 }, mx: "auto" }}>
            <Tabs
              value={selectedDemoId}
              onChange={(_, value: string) => setSelectedDemoId(value)}
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
              aria-label="Sample resumes"
              sx={{
                mb: 3,
                "& .MuiTabs-flexContainer": { gap: 0.5 },
                "& .MuiTab-root": {
                  textTransform: "none",
                  fontWeight: 650,
                  minHeight: 44,
                  px: 1.75,
                },
              }}
            >
              <Tab
                value={LITERARY_TAB_ID}
                label="Literary"
                id={`demo-tab-${LITERARY_TAB_ID}`}
                aria-controls={`demo-panel-${LITERARY_TAB_ID}`}
              />
              {VERTICAL_DEMO_GROUPS.map((group) => (
                <Tab
                  key={group.id}
                  value={group.id}
                  label={group.shortLabel}
                  id={`demo-tab-${group.id}`}
                  aria-controls={`demo-panel-${group.id}`}
                />
              ))}
            </Tabs>
            {isLiteraryTab ? (
              <Box
                role="tabpanel"
                id={`demo-panel-${LITERARY_TAB_ID}`}
                aria-labelledby={`demo-tab-${LITERARY_TAB_ID}`}
              >
                <Typography variant="h6" component="h3" sx={{ fontWeight: 750 }}>
                  Literary
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 0.5, mb: 2.5, lineHeight: 1.6 }}>
                  Four public-domain characters with finished interactive resumes — Holmes, Alice,
                  Arthur, and Robin Hood.
                </Typography>
                <Box component="ul" sx={demoGridSx}>
                  {LITERARY_DEMOS.map((character) => (
                    <DemoResumeCard
                      key={character.slug}
                      slug={character.slug}
                      name={character.name}
                      title={character.title}
                    />
                  ))}
                </Box>
              </Box>
            ) : (
              <Box
                role="tabpanel"
                id={`demo-panel-${selectedVertical.id}`}
                aria-labelledby={`demo-tab-${selectedVertical.id}`}
              >
                <Typography variant="h6" component="h3" sx={{ fontWeight: 750 }}>
                  {selectedVertical.label}
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 0.5, mb: 2.5, lineHeight: 1.6 }}>
                  {selectedVertical.blurb}
                </Typography>
                <Box component="ul" sx={demoGridSx}>
                  {selectedVertical.resumes.map((resume) => (
                    <DemoResumeCard
                      key={resume.slug}
                      slug={resume.slug}
                      name={resume.name}
                      title={resume.title}
                    />
                  ))}
                </Box>
              </Box>
            )}
          </Box>
        </Box>

        <Box sx={{ mt: { xs: 8, sm: 10 } }}>
          <Typography component="h2" variant="h4" sx={{ textAlign: "center", mb: 1 }}>
            On the way
          </Typography>
          <Typography
            color="text.secondary"
            sx={{ textAlign: "center", mx: "auto", maxWidth: 560, mb: 4, lineHeight: 1.7 }}
          >
            Amp&apos;d Resume keeps picking up new features. Next up:
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2.5,
            }}
          >
            {comingSoon.map((item) => (
              <Box
                key={item.title}
                sx={(theme) => ({
                  p: 3.5,
                  borderRadius: "8px",
                  ...glassSurface(theme.palette.mode),
                })}
              >
                <Icon icon={item.icon} width={36} height={36} />
                <Typography variant="h6" component="h3" sx={{ mt: 1.5, mb: 1, fontWeight: 750 }}>
                  {item.title}
                </Typography>
                <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {item.body}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>

      <Box
        sx={(theme) => ({
          py: { xs: 6, sm: 8 },
          px: 2,
          textAlign: "center",
          background:
            theme.palette.mode === "dark"
              ? "linear-gradient(180deg, rgba(196,181,253,0.14), transparent)"
              : "linear-gradient(180deg, rgba(109,40,217,0.08), rgba(196,181,253,0.16))",
        })}
      >
        <Typography component="h2" variant="h4" sx={{ mb: 1.5 }}>
          Ready when you are
        </Typography>
        <Typography
          color="text.secondary"
          sx={{ mb: 3, mx: "auto", maxWidth: 480, lineHeight: 1.7 }}
        >
          Sign in and start building your resume today. It&apos;s free.
        </Typography>
        <HeroCtas userName={userName} />
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          px: 2,
          py: { xs: 4, sm: 6 },
        }}
      >
        <ThemeAwareLogo maxWidth={440} />
      </Box>
    </Box>
  );
};
