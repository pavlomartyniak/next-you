// ConclusionScreen.tsx
import CardWidget from "@/components/ui/CardWidget";
import { Box, Typography, Button, Stack, Link } from "@mui/material";
import React from "react";
import NextLink from "next/link";
import CelebrationIcon from "@mui/icons-material/Celebration";

const ConclusionScreen = () => {
  const userStage = "burnout without inner support";
  const nextStep = "restore yourself and reconnect with what you truly want";

  return (
    <CardWidget>
      <Box
        sx={{
          minHeight: 550,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "0 1.5rem",
          textAlign: "center",
        }}
      >
        <Stack spacing={3} alignItems="center">
          <CelebrationIcon color="primary" sx={{ fontSize: 48 }} />

          <Typography variant="h5" fontWeight={600}>
            Thank you. We've heard you.
          </Typography>

          <Box>
            <Typography color="text.secondary">Your current stage:</Typography>
            <Typography variant="body1" fontWeight={500} sx={{ color: "#333" }}>
              “{userStage}”
            </Typography>
          </Box>

          <Box>
            <Typography color="text.secondary">
              Your next meaningful direction:
            </Typography>
            <Typography variant="body1" fontWeight={500} sx={{ color: "#333" }}>
              “{nextStep}”
            </Typography>
          </Box>

          <Typography variant="body2" sx={{ color: "#666", maxWidth: 360 }}>
            Together, we'll walk your first route to help clear the path ahead.
          </Typography>

          <Link href="/" component={NextLink}>
            <Button variant="contained" size="large" sx={{ mt: 2 }}>
              Start the “Return to Self” Journey
            </Button>
          </Link>
        </Stack>
      </Box>
    </CardWidget>
  );
};

export default ConclusionScreen;
