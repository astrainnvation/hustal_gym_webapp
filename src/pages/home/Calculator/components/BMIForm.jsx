// src/sections/calculators/BMI/BMIForm.jsx

import React from "react";

import {
  alpha,
  Button,
  InputAdornment,
  Stack,
  TextField,
  useTheme,
} from "@mui/material";

import {
  IconArrowRight,
  IconRulerMeasure,
  IconScale,
} from "@tabler/icons-react";

export default function BMIForm({
  height,
  weight,
  setHeight,
  setWeight,
}) {
  const theme = useTheme();

  const textFieldStyles = {
    "& .MuiOutlinedInput-root": {
      borderRadius: 3,

      background: alpha(
        theme.palette.common.white,
        0.02
      ),

      "& fieldset": {
        borderColor:
          theme.palette.divider,
      },

      "&:hover fieldset": {
        borderColor:
          theme.palette.primary.main,
      },

      "&.Mui-focused fieldset": {
        borderColor:
          theme.palette.primary.main,

        boxShadow: `0 0 0 3px ${alpha(
          theme.palette.primary.main,
          0.15
        )}`,
      },
    },
  };

  return (
    <Stack spacing={3}>
      <TextField
        fullWidth
        label="Height (cm)"
        value={height}
        onChange={(e) =>
          setHeight(
            Number(e.target.value)
          )
        }
        sx={textFieldStyles}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <IconRulerMeasure
                color={
                  theme.palette.primary
                    .main
                }
              />
            </InputAdornment>
          ),

          endAdornment: (
            <InputAdornment position="end">
              cm
            </InputAdornment>
          ),
        }}
      />

      <TextField
        fullWidth
        label="Weight (kg)"
        value={weight}
        onChange={(e) =>
          setWeight(
            Number(e.target.value)
          )
        }
        sx={textFieldStyles}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <IconScale
                color={
                  theme.palette.primary
                    .main
                }
              />
            </InputAdornment>
          ),

          endAdornment: (
            <InputAdornment position="end">
              kg
            </InputAdornment>
          ),
        }}
      />

      <Button
        fullWidth
        size="large"
        endIcon={<IconArrowRight />}
        sx={{
          py: 2,

          borderRadius: 3,

          fontSize: 18,

          fontWeight: 800,

          color: "#fff",

          background:
            theme.palette.gradients
              .primary,
        }}
      >
        CALCULATE BMI
      </Button>
    </Stack>
  );
}