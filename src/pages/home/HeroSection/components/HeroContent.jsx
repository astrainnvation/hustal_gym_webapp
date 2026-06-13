import React from "react";
import { Box, Button, Stack, Typography, useTheme } from "@mui/material";

import { IconArrowRight } from "@tabler/icons-react";
import { openWhatsApp } from "../../../../utils/openWhatsApp";

export default function HeroContent() {
  const theme = useTheme();

  return (
    <Stack spacing={5}>
      {/* TOP TEXT */}
      <Box>
        <Typography
          sx={{
            color: theme.palette.text.primary,
            fontSize: {
              xs: "0.85rem",
              sm: "1rem",
              md: "1.1rem",
            },
            fontWeight: 500,
            letterSpacing: 1.5,
            textTransform: "uppercase",
          }}
        >
          BUILD STRENGTH.{" "}
          <Box
            component="span"
            sx={{
              color: theme.palette.primary.main,
              fontWeight: 700,
            }}
          >
            BUILD CONFIDENCE.
          </Box>
        </Typography>

        <Typography
          sx={{
            color: theme.palette.text.primary,
            fontSize: {
              xs: "0.85rem",
              sm: "1rem",
              md: "1.1rem",
            },
            fontWeight: 500,
            letterSpacing: 1.5,
            textTransform: "uppercase",
          }}
        >
          BUILD COURAGE. BUILD YOU.
        </Typography>
      </Box>

      {/* MAIN TITLE */}
      <Box>
        <Typography
          sx={{
            color: theme.palette.text.primary,
            fontWeight: 900,
            lineHeight: 0.9,
            letterSpacing: 4,
            fontSize: {
              xs: "4rem",
              sm: "6rem",
              md: "8rem",
              lg: "9rem",
            },
          }}
        >
          HUSTLE
        </Typography>

        <Typography
          sx={{
            color: theme.palette.primary.main,
            fontWeight: 900,
            lineHeight: 0.9,
            letterSpacing: 4,
            fontSize: {
              xs: "4rem",
              sm: "6rem",
              md: "8rem",
              lg: "9rem",
            },
          }}
        >
          GYM
        </Typography>
      </Box>

      {/* SUBTITLE */}
      <Typography
        sx={{
          color: theme.palette.text.secondary,
          fontSize: {
            xs: "1rem",
            md: "1.35rem",
          },
          lineHeight: 1.8,
          maxWidth: 700,
        }}
      >
        Where passion meets performance.
        <br />
        Transform your body. Elevate your life.
      </Typography>

      {/* BUTTONS */}
      <Stack direction={{ xs: "column", sm: "row" }} spacing={3}>
        <Button
          variant="contained"
          endIcon={<IconArrowRight size={20} />}
          onClick={() => openWhatsApp("Hi, I want to join Hustal Gym 💪")}
          sx={{
            background: theme.palette.gradients.primary,
            color: theme.palette.primary.contrastText,
            px: 5,
            py: 2,
            borderRadius: "14px",
            fontWeight: 700,
            fontSize: "1rem",
            minWidth: 220,
            boxShadow: `0 0 30px ${theme.palette.border.primary}`,
          }}
        >
          JOIN NOW
        </Button>

        <Button
          variant="outlined"
          endIcon={<IconArrowRight size={20} />}
          onClick={() => openWhatsApp("Hi, I want to join Hustal Gym 💪")}
          sx={{
            border: `1px solid ${theme.palette.border.secondary}`,
            color: theme.palette.text.primary,
            px: 5,
            py: 2,
            borderRadius: "14px",
            fontWeight: 700,
            fontSize: "1rem",
            minWidth: 260,
            backdropFilter: "blur(10px)",
            background: theme.palette.surface.glass,
            "&:hover": {
              borderColor: theme.palette.primary.main,
              background: theme.palette.surface.glass,
            },
          }}
        >
          EXPLORE PROGRAMS
        </Button>
      </Stack>
    </Stack>
  );
}
