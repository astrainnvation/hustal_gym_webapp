import React from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";


import heroBg from "../../../assets/hero-gym.png";
import { IconArrowRight } from "@tabler/icons-react";
import StatsSection from "./components/StatsSection";
import HeroContent from "./components/HeroContent";

export default function HeroSection() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: `
          ${theme.palette.gradients.hero},
          url(${heroBg})
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        bgcolor: theme.palette.background.default,
      }}
    >
      <Container maxWidth="xl">
        <Grid
          container
          spacing={2}
          alignItems="center"
        >
          {/* LEFT CONTENT */}
          <Grid size={{ xs: 12, md: 7 }}>
            <HeroContent/>
          </Grid>

          {/* RIGHT SIDE */}
          <Grid
            size={{ xs: 12, md: 12 }}
            display={{ xs: "none", md: "flex" }}
            // justifyContent="center"
            // alignItems="center"
          />
          <StatsSection/>
        </Grid>
      </Container>
    </Box>
  );
}