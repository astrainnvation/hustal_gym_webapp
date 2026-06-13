// src/sections/membership/PlanCard.jsx

import React from "react";
import { Box, Button, Chip, Stack, Typography, useTheme } from "@mui/material";

import { IconCheck, IconStarFilled } from "@tabler/icons-react";
import { openWhatsApp } from "../../../utils/openWhatsApp";

export default function PlanCard({ plan }) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        position: "relative",
        height: "100%",
        borderRadius: "30px",
        p: 4,
        background: "linear-gradient(180deg,#151515 0%, #090909 100%)",
        border: plan.popular
          ? `2px solid ${theme.palette.primary.main}`
          : "1px solid rgba(255,255,255,0.08)",
        overflow: "hidden",
      }}
    >
      {plan.popular && (
        <Chip
          icon={<IconStarFilled size={14} />}
          label="MOST POPULAR"
          size="small"
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            background: theme.palette.primary.main,
            color: "#fff",
          }}
        />
      )}

      <Stack spacing={4}>
        <Box>
          <Typography
            sx={{
              color: theme.palette.primary.main,
              fontWeight: 800,
              mb: 1,
            }}
          >
            {plan.title}
          </Typography>

          <Typography variant="h3" fontWeight={900} sx={{ color: "#fff" }}>
            {plan.price}
          </Typography>
        </Box>

        <Stack spacing={2}>
          {plan.features.map((item, i) => (
            <Stack key={i} direction="row" spacing={1.5} alignItems="center">
              <IconCheck size={18} color={theme.palette.primary.main} />

              <Typography
                sx={{
                  color: "rgba(255,255,255,0.82)",
                }}
              >
                {item}
              </Typography>
            </Stack>
          ))}
        </Stack>

        <Button
          fullWidth
          variant={plan.popular ? "contained" : "outlined"}
          onClick={() => openWhatsApp("Hi, I want to join Hustal Gym 💪")}
          size="large"
          sx={{
            py: 1.5,
            borderRadius: "14px",
            fontWeight: 700,
          }}
        >
          Choose Plan
        </Button>
      </Stack>
    </Box>
  );
}
