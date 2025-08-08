"use client";

import React, { useEffect, useState } from "react";
import CardWidget from "@/components/ui/CardWidget";
import { Typography, Box, Grid, CardMedia, Button } from "@mui/material";
import { motion } from "framer-motion";

const FULL_TEXT =
  "I'll be your guide on the path to clarity, wholeness, and meaningful action. Together, we'll explore where you are now, what's weighing on you, and how to move forward. Answer honestly — and your path will begin to reveal itself.";

const GreetingScreen = ({ nextStep }: { nextStep: () => void }) => {
  const [displayedText, setDisplayedText] = useState("Hi!");
  const [index, setIndex] = useState(0);
  const [startTyping, setStartTyping] = useState(false);
  const [isAnimationComplete, setIsAnimationComplete] = useState(false);

  useEffect(() => {
    const delay = setTimeout(() => {
      setStartTyping(true);
    }, 700);

    return () => clearTimeout(delay);
  }, []);

  useEffect(() => {
    if (!startTyping || index >= FULL_TEXT.length) {
      if (index >= FULL_TEXT.length) {
        setIsAnimationComplete(true);
      }
      return;
    }

    const timeout = setTimeout(() => {
      const nextChar = FULL_TEXT.charAt(index);
      setDisplayedText((prev) => prev + nextChar);
      setIndex((prev) => prev + 1);
    }, 60);

    return () => clearTimeout(timeout);
  }, [index, startTyping]);

  return (
    <CardWidget>
      <Grid minHeight={{ xs: 550, md: 550 }} container>
        <Grid paddingBlock={2} paddingInline={4} item xs={12} md={6}>
          <Box
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "0 1.5rem",
              textAlign: "center",
            }}
          >
            <Typography variant="h4" gutterBottom>
              Hi!
            </Typography>

            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ maxWidth: 600, whiteSpace: "pre-wrap", minHeight: 160 }}
            >
              {displayedText.length > 3 ? displayedText.slice(3) : ""}
              {index < FULL_TEXT.length && (
                <Box
                  component="span"
                  sx={{
                    display: "inline-block",
                    width: 8,
                    height: 24,
                    backgroundColor: "text.secondary",
                    ml: 0.5,
                    animation: "blink 1s step-end infinite",
                  }}
                />
              )}
            </Typography>

            {isAnimationComplete && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
              >
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ mt: 2 }}
                  onClick={nextStep}
                >
                  Start Onboarding!
                </Button>
              </motion.div>
            )}
          </Box>
        </Grid>
        <Grid item xs={0} md={6}>
          <CardMedia
            sx={{ height: "100%" }}
            image="/images/onboarding-greeting.webp"
          />
        </Grid>
      </Grid>

      <style>
        {`
          @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
          }
        `}
      </style>
    </CardWidget>
  );
};

export default GreetingScreen;
