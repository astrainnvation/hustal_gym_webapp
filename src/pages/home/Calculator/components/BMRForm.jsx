// src/sections/calculators/BMR/BMRForm.jsx

import React from "react";

import {
  alpha,
  Button,
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
  useTheme,
} from "@mui/material";

import {
  IconArrowRight,
  IconBolt,
  IconGenderMale,
  IconRulerMeasure,
  IconScale,
} from "@tabler/icons-react";

export default function BMRForm({
  age,
  gender,
  height,
  weight,
  setAge,
  setGender,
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
      {/* AGE */}
      <TextField
        fullWidth
        label="Age"
        value={age}
        onChange={(e) =>
          setAge(
            Number(e.target.value)
          )
        }
        sx={textFieldStyles}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <IconBolt
                color={
                  theme.palette.primary
                    .main
                }
              />
            </InputAdornment>
          ),
        }}
      />

      {/* GENDER */}
      <TextField
        select
        fullWidth
        label="Gender"
        value={gender}
        onChange={(e) =>
          setGender(
            e.target.value
          )
        }
        sx={textFieldStyles}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <IconGenderMale
                color={
                  theme.palette.primary
                    .main
                }
              />
            </InputAdornment>
          ),
        }}
      >
        <MenuItem value="male">
          Male
        </MenuItem>

        <MenuItem value="female">
          Female
        </MenuItem>
      </TextField>

      {/* HEIGHT */}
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

      {/* WEIGHT */}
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

      {/* BUTTON */}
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

          boxShadow: `0 10px 30px ${alpha(
            theme.palette.primary.main,
            0.35
          )}`,

          "&:hover": {
            transform:
              "translateY(-2px)",
          },

          transition:
            "all .3s ease",
        }}
      >
        CALCULATE BMR
      </Button>
    </Stack>
  );
}