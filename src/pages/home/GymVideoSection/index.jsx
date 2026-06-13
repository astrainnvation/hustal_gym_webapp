// src/sections/home/GymVideoSection.jsx

import React from "react";

import {
  alpha,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";

import {
  IconBarbell,
  IconBolt,
  IconFlame,
  IconPlayerPlayFilled,
} from "@tabler/icons-react";

import GYM_WORKOUT from "../../../assets/gym-workout.mp4";

export default function GymVideoSection() {
  const theme = useTheme();

  const stats = [
    {
      title: "10K+",
      subtitle: "Active Members",
      icon: <IconBolt size={22} />,
    },
    {
      title: "50+",
      subtitle: "Expert Trainers",
      icon: <IconBarbell size={22} />,
    },
  ];

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        py: {
          xs: 8,
          sm: 10,
          md: 12,
          lg: 14,
          xl: 18,
        },
        background:
          theme.palette.mode === "dark"
            ? "linear-gradient(180deg,#050505 0%,#111111 100%)"
            : "#fff",
      }}
    >
      {/* BACKGROUND GLOW */}
      <Box
        sx={{
          position: "absolute",
          top: -250,
          right: -250,
          width: {
            xs: 300,
            md: 600,
          },
          height: {
            xs: 300,
            md: 600,
          },
          borderRadius: "50%",
          background: alpha(theme.palette.primary.main, 0.2),
          filter: "blur(140px)",
        }}
      />

      <Container maxWidth="xl">
        <Grid
          container
          spacing={{
            xs: 4,
            sm: 5,
            md: 6,
            lg: 8,
            xl: 10,
          }}
          alignItems="center"
        >
          {/* LEFT SIDE */}
          <Grid
            size={{
              xs: 12,
              sm: 12,
              md: 5,
              lg: 5,
              xl: 5,
            }}
          >
            <Stack
              spacing={{
                xs: 3,
                md: 4,
              }}
            >
              {/* TITLE */}
              <Typography
                fontWeight={900}
                lineHeight={1}
                // sx={{
                //   fontSize: {
                //     xs: "2.7rem",
                //     sm: "3.5rem",
                //     md: "4rem",
                //     lg: "4.8rem",
                //     xl: "5.5rem",
                //   },
                // }}
              >
                TRAIN HARD
              </Typography>

              {/* DESCRIPTION */}
              <Typography
                sx={{
                  color: "text.secondary",
                  lineHeight: 1.9,
                  maxWidth: 500,
                  fontSize: {
                    xs: "0.95rem",
                    md: "1rem",
                  },
                }}
              >
                Build strength, improve fitness, and achieve your goals with
                expert trainers and premium workouts.
              </Typography>

              {/* BUTTONS */}
              <Stack
                direction={{
                  xs: "column",
                  sm: "row",
                }}
                spacing={2}
              >
                <Button
                  variant="contained"
                  startIcon={<IconPlayerPlayFilled size={18} />}
                  sx={{
                    height: 54,
                    px: 4,
                    borderRadius: 999,
                    fontWeight: 700,
                  }}
                >
                  Watch Video
                </Button>

                <Button
                  variant="outlined"
                  sx={{
                    height: 54,
                    px: 4,
                    borderRadius: 999,
                    fontWeight: 700,
                  }}
                >
                  Join Now
                </Button>
              </Stack>
            </Stack>
          </Grid>
          {/* RIGHT SIDE */}
          <Grid
            size={{
              xs: 12,
              sm: 12,
              md: 7,
              lg: 7,
              xl: 7,
            }}
          >
            <Card
              sx={{
                position: "relative",
                overflow: "hidden",
                width: "100%",
                borderRadius: {
                  xs: "20px",
                  sm: "24px",
                  md: "32px",
                  lg: "36px",
                  xl: "40px",
                },
                background: "#000",
                boxShadow: `0 30px 100px ${alpha(
                  theme.palette.common.black,
                  0.5,
                )}`,
              }}
            >
              {/* VIDEO */}
              <CardMedia
                component="video"
                src={GYM_WORKOUT}
                autoPlay
                muted
                loop
                playsInline
                controls
                sx={{
                  width: "100%",
                  aspectRatio: {
                    xs: "4 / 5",
                    sm: "16 / 10",
                    md: "16 / 9",
                    lg: "16 / 9",
                    xl: "21 / 9",
                  },
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
