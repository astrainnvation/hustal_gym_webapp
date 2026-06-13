// src/sections/calculators/BMI/BMICard.jsx

import React from "react";

import {
  alpha,
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  useTheme,
} from "@mui/material";

import { IconActivityHeartbeat, IconFlame } from "@tabler/icons-react";

import BMIForm from "./BMIForm";
import BMIGauge from "./BMIGauge";
import BMRForm from "./BMRForm";
import BMRGauge from "./BMRGauge";

export default function BMICard(props) {
  const theme = useTheme();

  return (
    <Card
      sx={{
        height: "100%",

        borderRadius: 2,

        overflow: "hidden",

        background: theme.palette.gradients.dark,

        border: `1px solid ${theme.palette.border.primary}`,

        boxShadow: `0 0 40px ${alpha(theme.palette.primary.main, 0.18)}`,
      }}
    >
      <CardContent
        sx={{
          p: { xs: 3, md: 5 },
        }}
      >
        {/* HEADER */}
        <Grid container spacing={2} alignItems="center" mb={4}>
          {/* ICON */}
          <Grid
            size={{ xs: 12 }}
            sx={{
              display: "flex",

              alignItems: "center",

              gap: 2,
            }}
          >
            {/* ICON */}
            <Box
              sx={{
                width: 72,

                height: 72,

                borderRadius: "50%",

                background: theme.palette.gradients.primary,

                display: "flex",

                alignItems: "center",

                justifyContent: "center",

                flexShrink: 0,

                boxShadow: `0 0 25px ${alpha(theme.palette.primary.main, 0.4)}`,
              }}
            >
              <IconFlame size={38} color="#fff" />
            </Box>

            {/* TEXT */}
            <Box>
              <Typography variant="h4" fontWeight={800}>
                BMR Calculator
              </Typography>

              <Typography color="text.secondary">
                Calculate your daily calorie burn rate instantly
              </Typography>
            </Box>
          </Grid>
          <Grid  size={{ xs: 12, md: 6 }}>
            {/* FORM */}
            <BMRForm {...props} />
          </Grid>
          <Grid  size={{ xs: 12, md: 6 }}>
            {/* GAUGE */}
            <BMRGauge  bmr={props.bmr} bmiCategory={props.bmrCategory} />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
