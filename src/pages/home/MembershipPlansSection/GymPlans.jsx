// src/sections/membership/GymPlans.jsx

import React from "react";
import { Grid } from "@mui/material";

import PlanCard from "./PlanCard";
import { gymPlans } from "./data";

export default function GymPlans() {
  return (
    <Grid container spacing={4}>
      {gymPlans.map((plan, index) => (
        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
          <PlanCard plan={plan} />
        </Grid>
      ))}
    </Grid>
  );
}
