// src/sections/membership/MembershipPlansSection.jsx

import React, { useState } from "react";

import { Box, Container, Grid, useTheme } from "@mui/material";

import MembershipHeader from "./MembershipHeader";
import GymPlans from "./GymPlans";
import PersonalTrainingPlans from "./PersonalTrainingPlans";

export default function MembershipPlansSection() {
  const theme = useTheme();

  const [tab, setTab] = useState("gym");

  return (
    <Box
      id="membership"
      sx={{
        py: {
          xs: 8,
          md: 14,
        },

        position: "relative",
        overflow: "hidden",

        background: `
          radial-gradient(
            circle at top right,
            rgba(229,43,32,0.12),
            transparent 35%
          ),

          radial-gradient(
            circle at bottom left,
            rgba(229,43,32,0.08),
            transparent 30%
          ),

          ${theme.palette.background.default}
        `,
      }}
    >
      {/* TOP GLOW */}
      <Box
        sx={{
          position: "absolute",
          top: -180,
          right: -180,

          width: 500,
          height: 500,

          borderRadius: "50%",

          background: theme.palette.primary.main,

          opacity: 0.15,

          filter: "blur(140px)",

          pointerEvents: "none",
        }}
      />

      {/* BOTTOM GLOW */}
      <Box
        sx={{
          position: "absolute",
          bottom: -200,
          left: -200,

          width: 450,
          height: 450,

          borderRadius: "50%",

          background: theme.palette.primary.main,

          opacity: 0.08,

          filter: "blur(160px)",

          pointerEvents: "none",
        }}
      />

      {/* GRID OVERLAY */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,

          backgroundImage: `
            linear-gradient(
              rgba(255,255,255,0.02) 1px,
              transparent 1px
            ),

            linear-gradient(
              90deg,
              rgba(255,255,255,0.02) 1px,
              transparent 1px
            )
          `,

          backgroundSize: "40px 40px",

          maskImage:
            "radial-gradient(circle at center, black, transparent 90%)",

          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth="xl"
        sx={{
          position: "relative",
          zIndex: 2,
        }}
      >
        <Grid
          container
          sx={{
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Grid xs={12}>
            <MembershipHeader tab={tab} setTab={setTab} />
          </Grid>
          <Grid xs={12}>
            {" "}
            {tab === "gym" ? <GymPlans /> : <PersonalTrainingPlans />}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
