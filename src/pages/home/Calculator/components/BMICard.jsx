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

import { IconActivityHeartbeat } from "@tabler/icons-react";

import BMIForm from "./BMIForm";
import BMIGauge from "./BMIGauge";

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
            size={{ xs: 12, md: 12 }}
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
              <IconActivityHeartbeat size={38} color="#fff" />
            </Box>

            {/* TEXT */}
            <Box>
              <Typography variant="h4" fontWeight={800}>
                BMI Calculator
              </Typography>

              <Typography color="text.secondary">
                Measure your body mass index instantly
              </Typography>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            {/* FORM */}
            <BMIForm {...props} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            {/* GAUGE */}
            <BMIGauge bmi={props.bmi} bmiCategory={props.bmiCategory} />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
