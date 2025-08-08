import CardWidget from "@/components/ui/CardWidget";
import {
  Box,
  Button,
  CardMedia,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import React from "react";

const DesiredChangeSoonScreen = ({
  nextStep,
  prevStep,
}: {
  nextStep: () => void;
  prevStep: () => void;
}) => {
  return (
    <CardWidget>
      <Grid minHeight={{ xs: 550, md: 550 }} container>
        <Grid paddingBlock={2} paddingInline={4} item xs={12} md={6}>
          <Box
            display="flex"
            flexDirection="column"
            height="100%"
            justifyContent="space-between"
          >
            <Box display="flex" flexDirection="column" gap={4}>
              <Typography maxHeight={100} variant="h1" textAlign="center">
                If you could make just one change soon — what would it be?
              </Typography>

              <TextField
                color="success"
                label="Write your answer here"
                multiline
                minRows={8}
              />
            </Box>

            <Box display="flex" justifyContent="space-between" pt={4}>
              <Button onClick={prevStep} variant="outlined">
                back
              </Button>
              <Button onClick={nextStep} variant="contained">
                Next
              </Button>
            </Box>
          </Box>
        </Grid>

        <Grid item xs={0} md={6}>
          <CardMedia
            sx={{ height: "100%" }}
            image="/images/onboarding-desired-change-soon.webp"
          />
        </Grid>
      </Grid>
    </CardWidget>
  );
};

export default DesiredChangeSoonScreen;
