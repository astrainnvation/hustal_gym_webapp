// src/sections/calculators/BMI/BMIGauge.jsx

import React from "react";

import { alpha, Box, Grid, Typography, useTheme } from "@mui/material";

import { IconActivityHeartbeat } from "@tabler/icons-react";

export default function BMIGauge({ bmi, bmiCategory }) {
  const theme = useTheme();

  // SAFE FALLBACK
  const category = bmiCategory || {
    label: "NORMAL",

    color: theme.palette.success.main,
  };

  return (
    <>
      {/* GAUGE */}
      <Grid container justifyContent="center" mt={6} spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Box
            sx={{
              display: "flex",

              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                width: 300,

                height: 300,

                borderRadius: "50%",

                position: "relative",

                background: `
                  conic-gradient(
                    ${theme.palette.info.main} 0deg 90deg,
                    ${theme.palette.success.main} 90deg 180deg,
                    ${theme.palette.warning.main} 180deg 270deg,
                    ${theme.palette.error.main} 270deg 360deg
                  )
                `,

                p: "14px",
              }}
            >
              <Box
                sx={{
                  width: "100%",

                  height: "100%",

                  borderRadius: "50%",

                  background: theme.palette.background.default,

                  border: `8px solid ${alpha("#fff", 0.05)}`,

                  display: "flex",

                  alignItems: "center",

                  justifyContent: "center",

                  flexDirection: "column",
                }}
              >
                <IconActivityHeartbeat
                  size={38}
                  color={theme.palette.primary.main}
                />

                <Typography variant="h1" fontWeight={900} mt={2}>
                  {bmi || 0}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 26,

                    fontWeight: 800,

                    color: category.color,
                  }}
                >
                  {category.label}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Grid>
        {/* LEVELS */}
        <Grid size={{ xs: 12 }} container spacing={2} mt={3}>
          {[
            {
              label: "Underweight",

              range: "< 18.5",

              color: theme.palette.info.main,
            },

            {
              label: "Normal",

              range: "18.5 - 24.9",

              color: theme.palette.success.main,
            },

            {
              label: "Overweight",

              range: "25 - 29.9",

              color: theme.palette.warning.main,
            },

            {
              label: "Obese",

              range: "≥ 30",

              color: theme.palette.error.main,
            },
          ].map((item) => (
            <Grid
              size={{
                xs: 6,
                sm: 3,
              }}
              key={item.label}
            >
              <Box
                sx={{
                  height: 10,

                  borderRadius: 10,

                  background: item.color,

                  mb: 1,
                }}
              />

              <Typography variant="body2" fontWeight={700}>
                {item.label}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: item.color,
                }}
              >
                {item.range}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Grid>{" "}
    </>
  );
}
