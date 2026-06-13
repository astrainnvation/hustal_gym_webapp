// src/sections/calculators/BmiBmrSection.jsx

import React, { useMemo, useState } from "react";

import { Box, Container, Grid, useTheme } from "@mui/material";

import { calculateBMI, getBMICategory } from "../../../utils/bmiUtils";

import { calculateBMR, getBMRCategory } from "../../../utils/bmrUtils";

import CalculatorHeader from "./CalculatorHeader";

import BMICard from "./components/BMICard";

import BMRCard from "./components/BMRCard";

export default function BmiBmrSection() {
  const theme = useTheme();

  // BMI STATES
  const [height, setHeight] = useState(175);

  const [weight, setWeight] = useState(70);

  // BMR STATES
  const [age, setAge] = useState(24);

  const [gender, setGender] = useState("male");

  // BMI
  const bmi = useMemo(() => calculateBMI(height, weight), [height, weight]);

  const bmiCategory = useMemo(() => getBMICategory(bmi, theme), [bmi, theme]);

  // BMR
  const bmr = useMemo(
    () =>
      calculateBMR({
        gender,
        weight,
        height,
        age,
      }),
    [gender, weight, height, age],
  );

  const bmrCategory = useMemo(() => getBMRCategory(bmr, theme), [bmr, theme]);

  return (
    <Box
      sx={{
        py: { xs: 8, md: 14 },

        position: "relative",

        overflow: "hidden",

        background: `
          radial-gradient(
            circle at top,
            rgba(229,43,32,0.12),
            transparent 35%
          ),
          ${theme.palette.background.default}
        `,
      }}
    >
      <Container maxWidth="xl">
        <CalculatorHeader />

        <Grid container spacing={4}>
          {/* BMI */}
          <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <BMICard
              height={height}
              weight={weight}
              setHeight={setHeight}
              setWeight={setWeight}
              bmi={bmi}
              bmiCategory={bmiCategory}
            />
          </Grid>

          {/* BMR */}
          <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <BMRCard
              age={age}
              gender={gender}
              height={height}
              weight={weight}
              setAge={setAge}
              setGender={setGender}
              setHeight={setHeight}
              setWeight={setWeight}
              bmr={bmr}
              bmrCategory={bmrCategory}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
