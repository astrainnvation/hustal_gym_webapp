// src/sections/calculators/BMR/BMRGauge.jsx

import React from "react";

import { alpha, Box, Grid, Typography, useTheme } from "@mui/material";

import { IconFlame } from "@tabler/icons-react";

export default function BMRGauge({ bmr, bmrCategory }) {
  const theme = useTheme();

  const category = bmrCategory || {
    label: "MODERATE",

    range: "2,000 - 2,400",

    color: theme.palette.success.main,
  };

  return (
    <>
      {/* GAUGE */}
      <Grid container spacing={2} justifyContent="center" mt={6}>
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
                    ${theme.palette.primary.light},
                    ${theme.palette.primary.main},
                    ${theme.palette.primary.dark},
                    ${theme.palette.primary.light}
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
                <IconFlame size={38} color={theme.palette.primary.main} />

                <Typography variant="h1" fontWeight={900} mt={2}>
                  {bmr || 0}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 24,

                    fontWeight: 800,

                    color: category.color,
                  }}
                >
                  {category.label}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  {category.range}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Grid>

        {/* DYNAMIC LEVELS */}
        <Grid size={{ xs: 12 }} container spacing={2} mt={3}>
          {[
            {
              label: "Low Activity",

              range: "1,600 - 1,900",

              color: theme.palette.info.main,
            },

            {
              label: "Moderate",

              range: "2,000 - 2,400",

              color: theme.palette.success.main,
            },

            {
              label: "Active",

              range: "2,500 - 3,000",

              color: theme.palette.warning.main,
            },

            {
              label: "Athlete",

              range: "3000+",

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
      </Grid>
    </>
  );
}
