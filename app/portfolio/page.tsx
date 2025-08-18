"use client";

import * as React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardHeader,
  CardContent,
  Stack,
  Chip,
  Divider,
} from "@mui/material";
import Grid from "@mui/material/Grid"; // MUI v6 Grid with `size`

type Experience = {
  company: string;
  role: string;
  location: string;
  period: string; // e.g., "Nov 2022 – Present"
  bullets: string[];
  tech?: string[];
  logo?: string; // place files in /public/logos/... e.g. "/logos/tavasta.png"
};

const EXPERIENCES: Experience[] = [
  {
    company: "Tavasta ApS",
    role: "Lead Full-Stack Developer · System Architect",
    location: "Helsingør, Denmark",
    period: "Nov 2022 – Present",
    bullets: [
      "Designed & built an ISO management platform with docs, templates, and page builder.",
      "Implemented tasks, deviation handling, org mgmt (CVR integration), and real-time chat/notifications.",
      "Set up secure storage, cron jobs, event logging, and highly available server architecture.",
      "Impact: −70% onboarding time; improved document traceability & compliance.",
    ],
    tech: ["Laravel", "Reverb/WebSockets", "MySQL", "Docker", "AWS", "CI/CD"],
    logo: "/logos/tavasta.jpg",
  },
  {
    company: "ScanDesign Media",
    role: "Lead Full-Stack Developer",
    location: "Denmark",
    period: "Jun 2021 – Nov 2022",
    bullets: [
      "Led Peasy.ooo (food delivery & table booking) with restaurant dashboards.",
      "Live order feeds and state management via WebSockets/Pusher.",
      "Performance fixes & optimizations across client projects.",
      "Impact: European delivery with high availability and ease of use.",
    ],
    tech: ["Laravel", "Vue", "Pusher", "Stripe", "AWS"],
    logo: "/logos/scandesign.jpg",
  },
  {
    company: "Camping Vision",
    role: "Full-Stack Developer",
    location: "Denmark",
    period: "2018 – 2021",
    bullets: [
      "Campsite management tool with calendar UI: allotments, availability, data access.",
      "Contributed to skiing platform & microsites; UX improvements and new features.",
      "Automated booking workflows to reduce manual processing.",
      "Impact: −80% administration; higher client satisfaction.",
    ],
    tech: ["PHP", "Symfony", "MariaDB", "Redis"],
    logo: "/logos/campingvision.jpg",
  },
  {
    company: "L. Entertainment ApS",
    role: "CEO · Full-Stack Developer",
    location: "Denmark",
    period: "2019 – 2024",
    bullets: [
      "Founded and led a social platform: product, engineering, operations.",
      "Stripe integration, S3 + Lambda@Edge media delivery, zero-downtime CI/CD.",
    ],
    tech: ["Stripe", "AWS S3", "CloudFront", "CI/CD"],
    logo: "",
  },
];

/** Square, overflow-hidden logo with graceful fallback to initials */
function CompanyLogoSquare({
  company,
  src,
  size = 48,
  radius = 8,
}: {
  company: string;
  src?: string;
  size?: number;
  radius?: number;
}) {
  const initials = company
    .split(/\s+/)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("")
    .slice(0, 3);

  return (
    <Box
      aria-label={`${company} logo`}
      sx={{
        width: size,
        height: size,
        borderRadius: radius,
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.paper",
        border: 1,
        borderColor: "divider",
        userSelect: "none",
      }}
    >
      {src ? (
        <Box
          component="img"
          src={src}
          alt={`${company} logo`}
          loading="lazy"
          sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      ) : (
        <Typography variant="button">{initials}</Typography>
      )}
    </Box>
  );
}

function ExperienceCard({ exp }: { exp: Experience }) {
  return (
    <Card variant="outlined" sx={{ borderRadius: 3 }}>
      <CardHeader
        avatar={<CompanyLogoSquare company={exp.company} src={exp.logo} />}
        titleTypographyProps={{ fontWeight: 800 }}
        subheaderTypographyProps={{ component: "div" }}
        title={`${exp.role} — ${exp.company}`}
        subheader={
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
            <Typography variant="body2">{exp.location}</Typography>
            <Divider orientation="vertical" flexItem />
            <Typography variant="body2">{exp.period}</Typography>
          </Stack>
        }
      />
      <Divider />
      <CardContent>
        <Stack spacing={1.25}>
          {exp.bullets.map((b, i) => (
            <Typography key={i} variant="body2">
              • {b}
            </Typography>
          ))}
        </Stack>

        {exp.tech?.length ? (
          <Stack direction="row" useFlexGap flexWrap="wrap" gap={1} sx={{ mt: 2 }}>
            {exp.tech.map((t) => (
              <Chip key={t} size="small" label={t} variant="outlined" />
            ))}
          </Stack>
        ) : null}
      </CardContent>
    </Card>
  );
}

export default function Portfolio() {
  return (
    <Box>
      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <Typography variant="h3" sx={{ fontWeight: 900, letterSpacing: "-0.02em", mb: 1, lineHeight: 1.1 }}>
          Portfolio
        </Typography>
        <Typography sx={{ maxWidth: 800, mb: { xs: 3, md: 6 }, opacity: 0.8 }}>
          A selection of projects that showcase my skills in full-stack development, from concept to deployment.
        </Typography>

        {/* Simple stack of cards; no side rail/extra column */}
        <Grid container spacing={3}>
          {EXPERIENCES.map((exp, idx) => (
            <Grid key={exp.company + idx} size={{ xs: 12 }}>
              <ExperienceCard exp={exp} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
