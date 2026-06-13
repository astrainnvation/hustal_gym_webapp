// src/sections/membership/MembershipHeader.jsx

import React from "react";

import { Box, Button, Grid, Typography, useTheme } from "@mui/material";

export default function MembershipHeader({ tab, setTab }) {
  const theme = useTheme();

  return (
    <Grid
      container
      sx={{
        mb: {
          xs: 7,
          md: 10,
        },
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* ================================================= */}
      {/* CONTENT */}
      {/* ================================================= */}

      <Grid
        size={12}
        sx={{
          textAlign: "center",
        }}
      >
        {/* SMALL LABEL */}
        <Typography
          sx={{
            color: theme.palette.primary.main,

            fontWeight: 800,

            letterSpacing: 4,

            textTransform: "uppercase",

            fontSize: "0.82rem",

            position: "relative",

            display: "inline-block",

            mb: 2,

            "&::before": {
              content: '""',

              position: "absolute",

              left: -50,
              top: "50%",

              transform: "translateY(-50%)",

              width: 35,
              height: 1,

              background: theme.palette.primary.main,
            },

            "&::after": {
              content: '""',

              position: "absolute",

              right: -50,
              top: "50%",

              transform: "translateY(-50%)",

              width: 35,
              height: 1,

              background: theme.palette.primary.main,
            },
          }}
        >
          Membership Plans
        </Typography>
      </Grid>
      <Grid xs={12}>
        {/* ================================================= */}
        {/* TOGGLE */}
        {/* ================================================= */}

        <Box
          sx={{
            display: "inline-flex",

            alignItems: "center",

            gap: 1,

            p: "6px",

            borderRadius: "999px",

            background: theme.palette.background.paper,

            border: `1px solid ${theme.palette.divider}`,

            backdropFilter: "blur(20px)",

            boxShadow: `
              0 10px 40px rgba(0,0,0,0.4),
              inset 0 1px 0 rgba(255,255,255,0.04)
            `,
          }}
        >
          <Button
            variant={tab === "gym" ? "contained" : "text"}
            onClick={() => setTab("gym")}
            sx={{
              minWidth: {
                xs: 145,
                sm: 190,
              },

              py: 1.5,

              borderRadius: "999px",

              fontWeight: 800,

              textTransform: "none",

              fontSize: "0.95rem",

              transition: "0.3s ease",

              ...(tab !== "gym" && {
                color: theme.palette.text.secondary,

                "&:hover": {
                  background: "rgba(255,255,255,0.04)",
                },
              }),
            }}
          >
            Gym Membership
          </Button>

          <Button
            variant={tab === "pt" ? "contained" : "text"}
            onClick={() => setTab("pt")}
            sx={{
              minWidth: {
                xs: 145,
                sm: 190,
              },

              py: 1.5,

              borderRadius: "999px",

              fontWeight: 800,

              textTransform: "none",

              fontSize: "0.95rem",

              transition: "0.3s ease",

              ...(tab !== "pt" && {
                color: theme.palette.text.secondary,

                "&:hover": {
                  background: "rgba(255,255,255,0.04)",
                },
              }),
            }}
          >
            Personal Training
          </Button>
        </Box>
      </Grid>
    </Grid>
  );
}
