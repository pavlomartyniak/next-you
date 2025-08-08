"use client";

import { Container, Paper } from "@mui/material";
import React from "react";

export default function CardWidget({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Container maxWidth="lg">
      <Paper
        elevation={8}
        sx={{
          bgcolor: "grey.100",
          width: "100%",
          height: { xs: 550, md: 550 },
          overflow: "hidden",
          borderRadius: 5,
        }}
      >
        {children}
      </Paper>
    </Container>
  );
}
