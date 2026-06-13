import React from "react";
import {
  Box,
  Container,
  Grid,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";

import {
  IconUsers,
  IconBarbell,
  IconFlame,
  IconAward,
} from "@tabler/icons-react";

const stats = [
  {
    icon: IconUsers,
    value: "12K+",
    label: "ACTIVE MEMBERS",
  },
  {
    icon: IconBarbell,
    value: "50+",
    label: "EXPERT TRAINERS",
  },
  {
    icon: IconFlame,
    value: "2M+",
    label: "CALORIES BURNED",
  },
  {
    icon: IconAward,
    value: "5K+",
    label: "SUCCESS STORIES",
  },
];

export default function StatsSection() {
  const theme = useTheme();

  return (
    <Box sx={{py:1}}>
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <Grid key={index} size={{ xs: 6, md: 3 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  {/* ICON */}
                  <Box
                    sx={{
                      color: theme.palette.primary.main,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon size={34} stroke={1.8} />
                  </Box>

                  {/* TEXT */}
                  <Box>
                    <Typography
                      sx={{
                        color: theme.palette.text.primary,
                        fontWeight: 800,
                        fontSize: {
                          xs: "1.2rem",
                          md: "1.8rem",
                        },
                        lineHeight: 1,
                      }}
                    >
                      {item.value}
                    </Typography>

                    <Typography
                      sx={{
                        color: theme.palette.text.secondary,
                        fontSize: {
                          xs: "0.7rem",
                          md: "0.78rem",
                        },
                        fontWeight: 600,
                        letterSpacing: 1,
                        textTransform: "uppercase",
                        mt: 0.5,
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Box>
                </Stack>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
