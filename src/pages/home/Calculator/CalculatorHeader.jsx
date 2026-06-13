// src/sections/calculators/CalculatorHeader.jsx

import React from "react";

import {
  Box,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";

export default function CalculatorHeader() {
  const theme = useTheme();

  return (
    <Stack
      spacing={2}
      alignItems="center"
      mb={8}
    >
      <Typography
        sx={{
          color:
            theme.palette.primary.main,

          fontWeight: 700,

          letterSpacing: 3,

          fontSize: 14,
        }}
      >
        — KNOW YOUR NUMBERS —
      </Typography>

      <Typography
        variant="h2"
        fontWeight={900}
        textAlign="center"
        sx={{
          fontSize: {
            xs: "2.8rem",
            md: "5rem",
          },

          lineHeight: 1.1,
        }}
      >
        <Box
          component="span"
          sx={{
            color:
              theme.palette.primary.main,
          }}
        >
          BMI & BMR
        </Box>{" "}
        Calculators
      </Typography>

      <Typography
        color="text.secondary"
        textAlign="center"
        sx={{
          maxWidth: 700,

          fontSize: {
            xs: 16,
            md: 22,
          },
        }}
      >
        Track your health. Optimize
        your fitness.
      </Typography>
    </Stack>
  );
}