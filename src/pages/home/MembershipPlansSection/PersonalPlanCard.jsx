// src/sections/membership/PersonalPlanCard.jsx

import React from "react";

import { Box, Button, Chip, Stack, Typography, useTheme } from "@mui/material";

import { IconBarbell } from "@tabler/icons-react";
import { openWhatsApp } from "../../../utils/openWhatsApp";

export default function PersonalPlanCard({ plan }) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        position: "relative",
        borderRadius: "30px",
        p: 4,
        background: "linear-gradient(180deg,#151515 0%, #090909 100%)",
        border: plan.popular
          ? `2px solid ${theme.palette.primary.main}`
          : "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {plan.popular && (
        <Chip
          label="BEST VALUE"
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
        <Stack direction="row" spacing={2}>
          <Box
            sx={{
              width: 65,
              height: 65,
              borderRadius: "18px",
              background: "rgba(229,43,32,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IconBarbell size={30} color={theme.palette.primary.main} />
          </Box>

          <Box>
            <Typography variant="h4" fontWeight={900} sx={{ color: "#fff" }}>
              {plan.title}
            </Typography>

            <Typography
              sx={{
                color: theme.palette.primary.main,
                fontWeight: 700,
              }}
            >
              {plan.session}
            </Typography>
          </Box>
        </Stack>

        <Stack spacing={2}>
          {Object.entries(plan.prices).map(([month, price]) => (
            <Box
              key={month}
              sx={{
                p: 2,
                borderRadius: "14px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Typography
                sx={{
                  color: "rgba(255,255,255,0.8)",
                }}
              >
                {month}
              </Typography>

              <Typography
                sx={{
                  color: "#fff",
                  fontWeight: 800,
                }}
              >
                {price}
              </Typography>
            </Box>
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
          }}
        >
          Start Training
        </Button>
      </Stack>
    </Box>
  );
}
