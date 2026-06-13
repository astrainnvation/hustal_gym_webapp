// src/layout/footer/Footer.jsx

import React from "react";

import {
  Box,
  Container,
  Grid,
  Stack,
  Typography,
  TextField,
  Button,
  useTheme,
  alpha,
  IconButton,
} from "@mui/material";

import {
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconArrowRight,
} from "@tabler/icons-react";

import LOGO from "../../assets/hustle-logo.png";

const Footer = () => {
  const theme = useTheme();

  const quickLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Programs", id: "video" },
    { label: "Membership", id: "membership" },
    { label: "Contact", id: "calculator" },
  ];

  const programs = [
    { label: "Strength Training", id: "membership" },
    { label: "Fat Loss", id: "transformations" },
    { label: "CrossFit", id: "gallery" },
    { label: "Yoga", id: "about" },
    { label: "Muscle Building", id: "video" },
  ];

  const socialLinks = [
    {
      icon: IconBrandInstagram,
      link: "https://www.instagram.com/hustlegymofficial?utm_source=qr",
    },
    {
      icon: IconBrandWhatsapp,
      link: "https://wa.me/917276263946",
    },
  ];
  const handleScroll = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <Box
      component="footer"
      sx={{
        pt: {
          xs: 8,
          md: 10,
        },

        pb: 4,

        bgcolor: theme.palette.background.default,

        borderTop: `1px solid ${alpha(theme.palette.common.white, 0.08)}`,

        position: "relative",

        overflow: "hidden",
      }}
    >
      {/* Gradient Blur */}
      <Box
        sx={{
          position: "absolute",

          top: -120,
          right: -120,

          width: 300,
          height: 300,

          borderRadius: "50%",

          background: alpha(theme.palette.primary.main, 0.12),

          filter: "blur(100px)",
        }}
      />

      <Container maxWidth="xl">
        <Grid
          container
          spacing={{
            xs: 5,
            md: 8,
          }}
        >
          {/* LEFT */}
          <Grid
            size={{
              xs: 12,
              md: 4,
            }}
          >
            <Box
              component="img"
              src={LOGO}
              alt="Hustal Gym"
              sx={{
                height: {
                  xs: 42,
                  md: 64,
                  lg: 128,
                },

                width: "auto",
              }}
            />

            <Typography
              sx={{
                color: alpha(theme.palette.text.primary, 0.7),

                lineHeight: 1.9,

                maxWidth: 420,

                mb: 3,
              }}
            >
              Build strength. Build confidence. Transform your body with elite
              fitness programs, premium equipment, and expert trainers.
            </Typography>

            {/* SOCIALS */}
            <Stack direction="row" spacing={1.5}>
              {socialLinks.map((item, index) => {
                const Icon = item.icon;

                return (
                  <IconButton
                    key={index}
                    component="a"
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      width: 44,
                      height: 44,

                      borderRadius: "14px",

                      bgcolor: alpha(theme.palette.common.white, 0.04),

                      border: `1px solid ${alpha(
                        theme.palette.common.white,
                        0.08,
                      )}`,

                      color: theme.palette.text.primary,

                      transition: "0.3s ease",

                      "&:hover": {
                        bgcolor: theme.palette.primary.main,

                        transform: "translateY(-4px)",
                      },
                    }}
                  >
                    <Icon size={20} />
                  </IconButton>
                );
              })}
            </Stack>
          </Grid>

          {/* QUICK LINKS */}
          <Grid
            size={{
              xs: 6,
              md: 2,
            }}
          >
            <Typography
              fontWeight={800}
              mb={3}
              sx={{
                color: theme.palette.text.primary,
              }}
            >
              Quick Links
            </Typography>

            <Stack spacing={2}>
              {quickLinks.map((item) => (
                <Typography
                  key={item.label}
                  onClick={() => handleScroll(item.id)}
                  sx={{
                    color: alpha(theme.palette.text.primary, 0.7),

                    cursor: "pointer",

                    transition: "0.3s ease",

                    "&:hover": {
                      color: theme.palette.primary.main,

                      transform: "translateX(6px)",
                    },
                  }}
                >
                  {item.label}
                </Typography>
              ))}
            </Stack>
          </Grid>

          {/* PROGRAMS */}
          <Grid
            size={{
              xs: 6,
              md: 3,
            }}
          >
            <Typography
              fontWeight={800}
              mb={3}
              sx={{
                color: theme.palette.text.primary,
              }}
            >
              Programs
            </Typography>

            <Stack spacing={2}>
              {programs.map((item) => (
                <Typography
                  key={item.label}
                  onClick={() => handleScroll(item.id)}
                  sx={{
                    color: alpha(theme.palette.text.primary, 0.7),

                    cursor: "pointer",

                    transition: "0.3s ease",

                    "&:hover": {
                      color: theme.palette.primary.main,

                      transform: "translateX(6px)",
                    },
                  }}
                >
                  {item.label}
                </Typography>
              ))}
            </Stack>
          </Grid>

          {/* NEWSLETTER */}
          <Grid
            size={{
              xs: 12,
              md: 3,
            }}
          >
            <Typography
              fontWeight={800}
              mb={3}
              sx={{
                color: theme.palette.text.primary,
              }}
            >
              Newsletter
            </Typography>

            <Typography
              sx={{
                color: alpha(theme.palette.text.primary, 0.7),

                mb: 3,

                lineHeight: 1.8,
              }}
            >
              Subscribe to receive workout tips, nutrition advice, and exclusive
              fitness offers.
            </Typography>

            <Stack spacing={2}>
              <Button
                variant="contained"
                endIcon={<IconBrandWhatsapp size={20} />}
                component="a"
                href="https://wa.me/917276263946"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  py: 1.5,

                  borderRadius: "14px",

                  fontWeight: 700,

                  textTransform: "none",

                  boxShadow: "none",

                  bgcolor: theme.palette.primary.main,

                  "&:hover": {
                    bgcolor: theme.palette.primary.dark,

                    boxShadow: "none",
                  },
                }}
              >
                Chat on WhatsApp
              </Button>
            </Stack>
          </Grid>
        </Grid>

        {/* BOTTOM */}
        <Box
          sx={{
            mt: {
              xs: 6,
              md: 8,
            },

            pt: 3,

            borderTop: `1px solid ${alpha(theme.palette.common.white, 0.08)}`,

            display: "flex",

            flexDirection: {
              xs: "column",
              md: "row",
            },

            alignItems: "center",

            justifyContent: "space-between",

            gap: 2,
          }}
        >
          <Typography
            sx={{
              color: alpha(theme.palette.text.primary, 0.5),

              textAlign: {
                xs: "center",
                md: "left",
              },
            }}
          >
            © 2026 Hustal Gym. All Rights Reserved.
          </Typography>

          <Stack
            direction="row"
            spacing={3}
            flexWrap="wrap"
            justifyContent="center"
          >
            {["Privacy Policy", "Terms & Conditions", "Support"].map((item) => (
              <Typography
                key={item}
                sx={{
                  color: alpha(theme.palette.text.primary, 0.5),

                  cursor: "pointer",

                  transition: "0.3s ease",

                  "&:hover": {
                    color: theme.palette.primary.main,
                  },
                }}
              >
                {item}
              </Typography>
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
