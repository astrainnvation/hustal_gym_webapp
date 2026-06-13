import React from "react";
import { Box, Grid, Stack, Typography } from "@mui/material";

const HeroFeatures = ({ features }) => {
  return (
    <Grid container spacing={{ xs: 3, md: 5 }}>
      {features.map((item) => {
        const Icon = item.icon;

        return (
          <Grid
            key={item.title}
            size={{
              xs: 12,
              sm: 4,
            }}
          >
            <Stack
              direction="row"
              spacing={1.5}
              alignItems="flex-start"
            >
              <Box sx={{ color: "#ff2d20", mt: "2px" }}>
                <Icon size={28} />
              </Box>

              <Typography
                sx={{
                  fontFamily: "'Orbitron', sans-serif",
                  fontWeight: 700,
                  whiteSpace: "pre-line",
                  textTransform: "uppercase",
                  lineHeight: 1.7,
                  color: "#fff",
                }}
              >
                {item.title}
              </Typography>
            </Stack>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default HeroFeatures;