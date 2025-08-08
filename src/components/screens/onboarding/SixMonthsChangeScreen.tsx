import CardWidget from "@/components/ui/CardWidget";
import { SixMonthsChangeEnum } from "@/lib/constants";
import { whereAreYouNow, whereDoYouWantToGo } from "@/lib/options";
import {
  Box,
  Button,
  CardMedia,
  Checkbox,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import React, { useState } from "react";

const SixMonthsChangeScreen = ({
  nextStep,
  prevStep,
}: {
  nextStep: () => void;
  prevStep: () => void;
}) => {
  const [selected, setSelected] = useState<string[]>([]);

  const handleToggle = (value: string) => {
    setSelected((prevSelected) =>
      prevSelected.includes(value)
        ? prevSelected.filter((item) => item !== value)
        : [...prevSelected, value]
    );
  };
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
                What's changed in your life in 6 months if everything feels
                right?
              </Typography>

              <Stack
                maxHeight={{ xs: 330, md: 330 }}
                overflow="auto"
                spacing={2}
              >
                {whereDoYouWantToGo.sixMonthsVisionOptions.map((item, idx) => {
                  const isSelected = selected.includes(item.value);
                  return (
                    <Box
                      key={`${item.value}-${idx}`}
                      py={{ xs: 0.5, md: 1 }}
                      px={{ xs: 1, md: 2 }}
                      border={2}
                      borderColor={isSelected ? "success.main" : "grey.300"}
                      bgcolor={isSelected ? "success.50" : "unset"}
                      borderRadius={2}
                      justifyContent="space-between"
                      display="flex"
                      alignItems="center"
                      onClick={() => handleToggle(item.value)}
                      sx={{ cursor: "pointer" }}
                    >
                      <Typography variant="body2">{item.label}</Typography>
                      <Checkbox
                        checked={isSelected}
                        color="success"
                        onClick={(e) => e.stopPropagation()}
                        onChange={() => handleToggle(item.value)}
                      />
                    </Box>
                  );
                })}
              </Stack>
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
            image="/images/onboarding-six-month-changes.webp"
          />
        </Grid>
      </Grid>
    </CardWidget>
  );
};

export default SixMonthsChangeScreen;
