// src/pages/NotFound.jsx

import React from "react";

import { alpha, Box, Button, Stack, Typography, useTheme } from "@mui/material";

import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  const theme = useTheme();

  return (
    <Box
      sx={{
        minHeight: "100vh",

        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        px: 2,

        background: theme.palette.background.default,

        position: "relative",

        overflow: "hidden",

        "&::before": {
          content: '""',

          position: "absolute",

          inset: 0,

          background: theme.palette.gradients.redGlow,

          opacity: 0.8,
        },
      }}
    >
      <Stack
        spacing={3}
        alignItems="center"
        textAlign="center"
        sx={{
          position: "relative",

          zIndex: 2,

          width: "100%",
          maxWidth: 520,

          p: {
            xs: 4,
            sm: 6,
          },

          borderRadius: "28px",

          bgcolor: alpha(theme.palette.background.paper, 0.9),

          border: `1px solid ${theme.palette.divider}`,

          backdropFilter: "blur(18px)",

          boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
        }}
      >
        <Typography
          variant="h1"
          sx={{
            fontSize: {
              xs: "5rem",
              sm: "7rem",
            },

            fontWeight: 900,

            lineHeight: 1,

            background: theme.palette.gradients.primary,

            WebkitBackgroundClip: "text",

            WebkitTextFillColor: "transparent",
          }}
        >
          404
        </Typography>

        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,

            color: theme.palette.text.primary,
          }}
        >
          Page Not Found
        </Typography>

        <Typography
          sx={{
            maxWidth: 420,

            lineHeight: 1.7,

            color: theme.palette.text.secondary,
          }}
        >
          The page you are looking for does not exist or may have been moved.
          Let’s get you back to Hustle Gym.
        </Typography>

        <Button
          variant="contained"
          size="large"
          onClick={() => navigate("/")}
          sx={{
            mt: 1,

            px: 4,
            py: 1.4,

            borderRadius: "14px",

            fontWeight: 700,

            textTransform: "none",

            background: theme.palette.gradients.primary,

            boxShadow: "none",

            "&:hover": {
              boxShadow: "0 12px 24px rgba(229,43,32,0.35)",

              transform: "translateY(-2px)",
            },

            transition: "all 0.3s ease",
          }}
        >
          Back to Home
        </Button>
      </Stack>
    </Box>
  );
};

export default NotFound;
