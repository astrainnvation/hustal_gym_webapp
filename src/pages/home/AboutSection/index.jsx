// AboutSection.jsx

import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Paper,
  useTheme,
} from "@mui/material";

import {
  IconBarbell,
  IconUsersGroup,
  IconTargetArrow,
  IconHeartbeat,
  IconArrowRight,
} from "@tabler/icons-react";
import { openWhatsApp } from "../../../utils/openWhatsApp";

const features = [
  {
    title: "PREMIUM EQUIPMENT",
    description: "World-class machines for every goal.",
    icon: <IconBarbell size={34} stroke={1.8} />,
  },
  {
    title: "EXPERT TRAINERS",
    description: "Certified professionals by your side.",
    icon: <IconUsersGroup size={34} stroke={1.8} />,
  },
  {
    title: "PERSONALIZED PLANS",
    description: "Custom plans for max results.",
    icon: <IconTargetArrow size={34} stroke={1.8} />,
  },
  {
    title: "SUPPORTIVE COMMUNITY",
    description: "Train together. Grow together.",
    icon: <IconHeartbeat size={34} stroke={1.8} />,
  },
];

const AboutSection = () => {
  const theme = useTheme();

  return (
    <Box
      id="about"
      sx={{
        py: { xs: 8, md: 12 },
        background: theme.palette.gradients.dark,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* RED GLOW */}
      <Box
        sx={{
          position: "absolute",
          top: -120,
          left: -120,
          width: 320,
          height: 320,
          borderRadius: "50%",
          background: theme.palette.gradients.redGlow,
          filter: "blur(120px)",
        }}
      />

      <Container maxWidth="xl">
        <Grid container spacing={6} alignItems="center">
          {/* LEFT SIDE */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              sx={{
                color: theme.palette.primary.main,
                fontWeight: 700,
                letterSpacing: 1.5,
                mb: 2,
                fontSize: "0.9rem",
                textTransform: "uppercase",
              }}
            >
              About Hustle Gym
            </Typography>

            <Typography
              sx={{
                color: theme.palette.text.primary,
                fontWeight: 900,
                lineHeight: 1.1,
                mb: 3,
                fontSize: {
                  xs: "2.5rem",
                  sm: "3.2rem",
                  md: "4rem",
                },
              }}
            >
              MORE THAN A GYM,
              <Box
                component="span"
                sx={{
                  display: "block",
                  color: theme.palette.primary.main,
                }}
              >
                IT’S A COMMUNITY.
              </Box>
            </Typography>

            <Typography
              sx={{
                color: theme.palette.text.secondary,
                fontSize: "1rem",
                lineHeight: 1.9,
                maxWidth: 540,
                mb: 4,
              }}
            >
              At Hustle Gym, we believe fitness is not just about lifting
              weights. It’s about lifting lives. With top-notch equipment,
              expert trainers, and a driven community, we help you become the
              strongest version of yourself.
            </Typography>

            <Button
              variant="contained"
              endIcon={<IconArrowRight size={20} />}
              onClick={() => openWhatsApp("Hi, I want to join Hustal Gym 💪")}
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: "12px",
                background: theme.palette.gradients.primary,
                color: theme.palette.primary.contrastText,
                fontWeight: 700,
                boxShadow: "0 10px 30px rgba(229,43,32,0.35)",
                transition: "all 0.3s ease",

                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 14px 40px rgba(229,43,32,0.45)",
                },
              }}
            >
              Learn More
            </Button>
          </Grid>

          {/* RIGHT SIDE */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Grid container spacing={3}>
              {features.map((item, index) => (
                <Grid size={{ xs: 12, sm: 6 }} key={index}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      height: "100%",
                      borderRadius: "24px",
                      background: theme.palette.gradients.glass,
                      border: `1px solid ${theme.palette.border.secondary}`,
                      backdropFilter: "blur(14px)",
                      transition: "all 0.35s ease",

                      "&:hover": {
                        transform: "translateY(-8px)",
                        borderColor: theme.palette.primary.main,
                        boxShadow: "0 15px 40px rgba(229,43,32,0.15)",
                      },
                    }}
                  >
                    {/* ICON */}
                    <Box
                      sx={{
                        width: 68,
                        height: 68,
                        borderRadius: "20px",
                        background: "rgba(229,43,32,0.12)",
                        color: theme.palette.primary.main,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 2.5,
                        border: `1px solid ${theme.palette.border.primary}`,
                      }}
                    >
                      {item.icon}
                    </Box>

                    {/* TITLE */}
                    <Typography
                      sx={{
                        color: theme.palette.text.primary,
                        fontWeight: 700,
                        fontSize: "1rem",
                        mb: 1,
                      }}
                    >
                      {item.title}
                    </Typography>

                    {/* DESCRIPTION */}
                    <Typography
                      sx={{
                        color: theme.palette.text.secondary,
                        lineHeight: 1.7,
                        fontSize: "0.92rem",
                      }}
                    >
                      {item.description}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AboutSection;
