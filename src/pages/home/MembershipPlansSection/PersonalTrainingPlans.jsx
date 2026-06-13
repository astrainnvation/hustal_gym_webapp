// src/sections/membership/PersonalTrainingPlans.jsx

import React from "react";
import { Grid } from "@mui/material";

import { personalPlans } from "./data";
import PersonalPlanCard from "./PersonalPlanCard";

export default function PersonalTrainingPlans() {
  return (
    <Grid
      container
      sx={{
        justifyContent: "center",
        alignItems: "center",
      }}
      spacing={4}
    >
      {personalPlans.map((plan, index) => (
        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
          <PersonalPlanCard plan={plan} />
        </Grid>
      ))}
    </Grid>
  );
}
