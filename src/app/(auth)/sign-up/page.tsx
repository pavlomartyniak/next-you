"use client";

import AppleButton from "@/components/auth/AppleButton";
import GoogleButton from "@/components/auth/GoogleButton";
import CardWidget from "@/components/ui/CardWidget";
import {
  Box,
  Button,
  CardMedia,
  Divider,
  Grid,
  Link,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import NextLink from "next/link";

export default function SignUp() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

  return (
    <Box height="100vh" width="100vw" alignContent="center">
      <CardWidget>
        <Grid height={550} container>
          <Grid item xs={0} md={6}>
            <CardMedia
              sx={{ height: "100%" }}
              image="/images/hero-image.webp"
            />
          </Grid>

          <Grid paddingBlock={2} paddingInline={4} item xs={12} md={6}>
            <Box display="flex" flexDirection="column" gap={2}>
              <Typography color="grey.700" alignSelf="end" variant="body2">
                Already have account?{" "}
                <Link
                  component={NextLink}
                  underline="hover"
                  fontWeight="600"
                  color="grey.900"
                  href="/sign-in"
                >
                  Sign in
                </Link>
              </Typography>

              <Typography variant="h1">Create your account</Typography>
              <Box display="flex" width="100%" gap={2}>
                <GoogleButton />
                <AppleButton />
              </Box>

              <Box mt={3} width="100%" display="flex">
                <Divider sx={{ width: "100%" }}>
                  <Typography variant="body2">
                    Or register with your email
                  </Typography>
                </Divider>
              </Box>

              <TextField
                label="Email"
                variant="outlined"
                size={isMobile ? "small" : "medium"}
              />
              <TextField
                label="Create password"
                variant="outlined"
                size={isMobile ? "small" : "medium"}
              />
              <TextField
                label="Confirm password"
                variant="outlined"
                size={isMobile ? "small" : "medium"}
              />

              <Link href="/onboarding" component={NextLink}>
                <Button sx={{ width: "100%" }} variant="contained" size="large">
                  Start Progress
                </Button>
              </Link>
            </Box>
          </Grid>
        </Grid>
      </CardWidget>
    </Box>
  );
}
