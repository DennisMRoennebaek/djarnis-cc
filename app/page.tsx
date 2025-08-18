"use client";

import * as React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardHeader,
  CardContent,
  Chip,
  Stack,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import Image from "next/image";
import { ref, getDownloadURL } from "firebase/storage";
import { storage } from "@/lib/firebase";

// Firebase Storage object paths (video files)
const VIDEO_OBJECTS = [
  "videos/194808_OG_00001.mp4",
  "videos/194403_OG_00001.mp4",
  "videos/193625_OG_00001.mp4",
  "videos/192004_OG_00001.mp4",
];

// ✅ Constant poster URL from Firebase (renders immediately)
const POSTER_URL =
  "https://firebasestorage.googleapis.com/v0/b/djarnis-650e7.firebasestorage.app/o/videos%2Favatar.png?alt=media&token=18e3f40a-8cb7-4734-affe-a460557593e9";

function VideoFromFirebase({
  objects,
  posterUrl,
  objectFit = "cover",
  autoPlay = true,
  muted = true,
  loop = true,
  fillHeight = false,
  minHeight = { xs: 260, md: 520 },
}: {
  objects: string[];
  posterUrl: string; // use the constant firebase URL
  objectFit?: "cover" | "contain";
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  fillHeight?: boolean;
  minHeight?: number | { xs?: number; md?: number; lg?: number };
}) {
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  const [videoUrl, setVideoUrl] = React.useState<string | null>(null);
  const [ready, setReady] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  // Fetch a random video URL once
  React.useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const obj = objects[Math.floor(Math.random() * objects.length)];
        const r = ref(storage, obj.replace(/^\//, ""));
        const u = await getDownloadURL(r);
        if (mounted) setVideoUrl(u);
      } catch (e) {
        console.error(e);
        if (mounted) setError("Could not load video.");
      }
    })();
    return () => {
      mounted = false;
    };
  }, [objects]);

  const onCanPlay = React.useCallback(() => {
    setReady(true);
    const vid = videoRef.current;
    if (vid) {
      vid.play().catch(() => {
        /* autoplay might be blocked; user can tap to play */
      });
    }
  }, []);

  return (
    <Box sx={{ position: "relative", height: fillHeight ? "100%" : "auto", minHeight }}>
      <Box sx={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        {/* Video (under the poster until ready) */}
        {videoUrl && !error ? (
          <Box
            component="video"
            ref={videoRef}
            src={videoUrl}
            preload="metadata"
            playsInline
            muted={muted}
            autoPlay={autoPlay}
            loop={loop}
            onCanPlay={onCanPlay}
            onLoadedData={onCanPlay}
            aria-label="Intro video"
            sx={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: objectFit,
              display: "block",
            }}
          />
        ) : null}

        {/* Poster overlay — shown immediately, fades when video is ready */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            opacity: ready ? 0 : 1,
            transition: "opacity 600ms ease",
            pointerEvents: "none",
          }}
        >
          <Image
            src={posterUrl}
            alt="Intro poster"
            fill
            sizes="(max-width: 900px) 100vw, 33vw"
            style={{ objectFit: objectFit }}
            priority
            unoptimized   // <-- bypass optimizer so no /_next/image 404s
          />
        </Box>

        {error && (
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              px: 2,
              textAlign: "center",
            }}
          >
            <Typography variant="body2">{error}</Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}

export default function Home() {
  return (
    <Box>
      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12 }}>
            <Card variant="outlined" sx={{ borderRadius: 3, overflow: "hidden" }}>
              <Grid container spacing={0} alignItems="stretch">
                {/* LEFT: personal info (8 cols), centered on small screens */}
                <Grid size={{ xs: 12, md: 8 }} sx={{ display: "flex" }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                      height: "100%",
                      flex: 1,
                    }}
                  >
                    <CardHeader
                      sx={{
                        textAlign: { xs: "center", md: "left" },
                        alignItems: { xs: "center", md: "flex-start" },
                        px: { xs: 2, md: 3 },
                        pt: { xs: 2, md: 3 },
                        pb: 4,
                      }}
                      titleTypographyProps={{ fontWeight: 900, letterSpacing: "-0.01em" }}
                      subheaderTypographyProps={{ component: "div" }}
                      title="Dennis Rønnebæk"
                      subheader={
                        <Stack spacing={0.5}>
                          <Typography variant="body2">Full-Stack Developer - System Architect - DevOps</Typography>
                          <Typography variant="body2">7+ years — frontend, backend, cloud</Typography>
                          <Typography variant="body2">Denmark</Typography>
                        </Stack>
                      }
                    />
                    <CardContent sx={{ px: { xs: 2, md: 3 }, pb: { xs: 2, md: 3 }, pt: 2 }}>
                      <Typography sx={{ mb: 2, textAlign: { xs: "center", md: "left" } }}>
                        Building end-to-end software solutions, from architecture and data modeling to deployment and observabilit, with a focus on scalability, reliability, and seamless user experience.
                      </Typography>

                      <Stack
                        direction="row"
                        useFlexGap
                        flexWrap="wrap"
                        gap={1}
                        sx={{ mb: 2, justifyContent: { xs: "center", md: "flex-start" } }}
                      >
                        <Chip label="−70% onboarding time" variant="outlined" size="small" />
                        <Chip label="−80% administration" variant="outlined" size="small" />
                        <Chip label="3 products from scratch" variant="outlined" size="small" />
                      </Stack>

                      <Stack
                        direction="row"
                        useFlexGap
                        flexWrap="wrap"
                        gap={1}
                        sx={{ justifyContent: { xs: "center", md: "flex-start" } }}
                      >
                        <Chip label="React" variant="outlined" size="small" />
                        <Chip label="Next.js" variant="outlined" size="small" />
                        <Chip label="Laravel" variant="outlined" size="small" />
                        <Chip label="AWS" variant="outlined" size="small" />
                        <Chip label="Docker" variant="outlined" size="small" />
                        <Chip label="MySQL" variant="outlined" size="small" />
                        <Chip label="AI features" variant="outlined" size="small" />
                      </Stack>
                    </CardContent>
                  </Box>
                </Grid>

                {/* RIGHT: video (4 cols), fills height of the card */}
                <Grid size={{ xs: 12, md: 4 }} sx={{ display: "flex" }}>
                  <Box sx={{ flex: 1 }}>
                    <VideoFromFirebase
                      objects={VIDEO_OBJECTS}
                      posterUrl={POSTER_URL}
                      objectFit="cover"
                      fillHeight
                      minHeight={{ xs: 260, md: 520 }}
                    />
                  </Box>
                </Grid>
              </Grid>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
