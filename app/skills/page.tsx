"use client";

import * as React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardHeader,
  Divider,
  Chip,
  Stack,
  TextField,
} from "@mui/material";
import Grid from "@mui/material/Grid"; // MUI v6 Grid with `size`

type Section = { title: string; items: string[] };

const SECTIONS: Section[] = [
  { title: "Programming Languages", items: ["PHP", "C#", "Java", "TypeScript", "JavaScript", "HTML", "CSS"] },
  { title: "Frameworks & Libraries", items: ["React", "Next.js", "Vue.js", "Nuxt.js", "Laravel", "Symfony"] },
  { title: "Databases", items: ["MySQL", "MariaDB", "SQLite", "MongoDB", "Neo4j"] },
  { title: "DevOps & Cloud", items: ["Docker", "AWS", "DigitalOcean", "CI/CD (Envoyer)", "Forge"] },
  { title: "Tools & Services", items: ["Amazon S3", "Firebase", "Google Maps API", "Google Vision API", "Microsoft AD", "GitHub", "Sentry.io", "Pusher.io"] },
  { title: "AI & Automation", items: ["ChatGPT API", "Custom AI features", "ComfyUI", "n8n", "Windsurf", "GitHub Copilot", "Google AI Studio"] },
  { title: "Soft Skills", items: ["Communication", "Problem-solving", "Collaborative & friendly"] },
];

function SkillChip({ label }: { label: string }) {
  return (
    <Chip
      label={label}
      variant="outlined"
      // No color overrides — respects your theme
      sx={{ borderRadius: "999px", "& .MuiChip-label": { px: 1.25, fontWeight: 600, letterSpacing: "0.02em" } }}
    />
  );
}

function SkillSection({ title, items }: Section) {
  return (
    <Card variant="outlined" sx={{ borderRadius: 3 }}>
      <CardHeader
        titleTypographyProps={{ fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase" }}
        title={title}
      />
      <Divider />
      <CardContent>
        <Stack direction="row" useFlexGap flexWrap="wrap" gap={1}>
          {items.slice().sort((a, b) => a.localeCompare(b)).map((item) => (
            <SkillChip key={item} label={item} />
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <Card variant="outlined" sx={{ height: "100%", borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h4" sx={{ fontWeight: 900, lineHeight: 1 }}>
          {value}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          {label}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default function Skills() {
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SECTIONS;
    const match = (s: string) => s.toLowerCase().includes(q);
    return SECTIONS
      .map((s) => ({
        ...s,
        items: s.items.slice().sort((a, b) => {
          const aM = match(a) ? 0 : 1;
          const bM = match(b) ? 0 : 1;
          return aM - bM || a.localeCompare(b);
        }),
      }))
      .filter((s) => s.items.some(match));
  }, [query]);

  return (
    <Box /* no background/color overrides — uses your theme */>
      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <Typography variant="h3" sx={{ fontWeight: 900, letterSpacing: "-0.02em", mb: 1, lineHeight: 1.1 }}>
          Skills
        </Typography>
        <Typography sx={{ minWidth: "100%", mb: 4, opacity: 0.8 }}>
          Full-stack developer with 7 years of experience delivering end-to-end solutions,
          from architecture and design to deployment and strategy. Skilled in coding,
          project management, and business strategy, with a proven track record of
          building three major projects from scratch, both independently and in small
          teams. Seeking opportunities to tackle complex, high-impact challenges with a
          focus on integrating AI technologies into innovative products
        </Typography>

        {/* Quick filter */}
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Filter skills (e.g. Laravel, AWS, Neo4j)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          sx={{ mb: { xs: 3, md: 4 } }}
        />

        {/* Skill sections */}
        <Grid container spacing={3}>
          {filtered.map((s) => (
            <Grid key={s.title} size={{ xs: 12, md: 6 }}>
              <SkillSection {...s} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
