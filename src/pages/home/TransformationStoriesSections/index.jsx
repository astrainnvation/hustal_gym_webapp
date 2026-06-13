// ============================================
// TRANSFORMATION STORIES SECTION
// GRID SIZE STRUCTURE
// ============================================

import React from "react";

import {
  Box,
  Card,
  CardMedia,
  Container,
  Typography,
  Stack,
  IconButton,
  Grid,
  useTheme,
} from "@mui/material";

import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

// IMPORT IMAGES
import TransformationStories_1 from "../../../assets/TransformationStories/TransformationStories_1.png";
import TransformationStories_2 from "../../../assets/TransformationStories/TransformationStories_2.png";
import TransformationStories_3 from "../../../assets/TransformationStories/TransformationStories_3.png";
import TransformationStories_4 from "../../../assets/TransformationStories/TransformationStories_4.png";
import TransformationStories_5 from "../../../assets/TransformationStories/TransformationStories_5.png";

const stories = [
  {
    image: TransformationStories_1,
  },
  {
    image: TransformationStories_2,
  },
  {
    image: TransformationStories_3,
  },
  {
    image: TransformationStories_4,
  },
  {
    image: TransformationStories_5,
  },
];

export default function TransformationStories() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        py: {
          xs: 8,
          md: 14,
        },

        background: theme.palette.background.default,

        position: "relative",

        overflow: "hidden",
      }}
    >
      {/* RED GLOW */}
      <Box
        sx={{
          position: "absolute",

          top: -150,
          right: -120,

          width: 450,
          height: 450,

          borderRadius: "50%",

          background: theme.palette.gradients.redGlow,

          filter: "blur(100px)",

          opacity: 0.9,
        }}
      />

      <Container
        maxWidth="xl"
        sx={{
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* HEADER */}
        <Grid
          container
          spacing={3}
          alignItems="center"
          justifyContent="space-between"
          mb={6}
        >
          {/* LEFT */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography
              sx={{
                color: theme.palette.primary.main,

                fontWeight: 800,

                letterSpacing: 2,

                textTransform: "uppercase",

                fontSize: "0.85rem",

                mb: 1,
              }}
            >
              Transformation Stories
            </Typography>

            <Typography
              sx={{
                color: theme.palette.text.primary,

                fontWeight: 900,

                lineHeight: 1.1,

                fontSize: {
                  xs: "2rem",
                  sm: "2.8rem",
                  md: "3.5rem",
                },
              }}
            >
              Real Results.
              <Box
                component="span"
                sx={{
                  color: theme.palette.primary.main,

                  ml: 1,
                }}
              >
                Real Hustlers.
              </Box>
            </Typography>
          </Grid>

          {/* RIGHT */}
          <Grid
            size={{ xs: 12, md: 4 }}
            display="flex"
            justifyContent={{
              xs: "flex-start",
              md: "flex-end",
            }}
          >
            <Stack direction="row" spacing={2}>
              <IconButton
                className="story-prev"
                sx={{
                  width: 56,
                  height: 56,

                  borderRadius: "18px",

                  border: `1px solid ${theme.palette.border.secondary}`,

                  background: theme.palette.surface.glass,

                  backdropFilter: "blur(14px)",

                  color: theme.palette.text.primary,

                  transition: "0.35s ease",

                  "&:hover": {
                    background: theme.palette.primary.main,

                    transform: "translateY(-4px)",
                  },
                }}
              >
                <IconChevronLeft size={22} stroke={2.5} />
              </IconButton>

              <IconButton
                className="story-next"
                sx={{
                  width: 56,
                  height: 56,

                  borderRadius: "18px",

                  border: `1px solid ${theme.palette.border.secondary}`,

                  background: theme.palette.surface.glass,

                  backdropFilter: "blur(14px)",

                  color: theme.palette.text.primary,

                  transition: "0.35s ease",

                  "&:hover": {
                    background: theme.palette.primary.main,

                    transform: "translateY(-4px)",
                  },
                }}
              >
                <IconChevronRight size={22} stroke={2.5} />
              </IconButton>
            </Stack>
          </Grid>
        </Grid>

        {/* SWIPER */}
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{
            prevEl: ".story-prev",
            nextEl: ".story-next",
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          loop
          spaceBetween={24}
          breakpoints={{
            0: {
              slidesPerView: 1.1,
            },

            600: {
              slidesPerView: 2,
            },

            960: {
              slidesPerView: 3,
            },

            1280: {
              slidesPerView: 4,
            },
          }}
        >
          {stories.map((story, index) => (
            <SwiperSlide key={index}>
              <Card
                sx={{
                  position: "relative",

                  aspectRatio: "1 / 1",

                  borderRadius: "32px",

                  overflow: "hidden",

                  background: "#000",

                  border: `1px solid ${theme.palette.border.secondary}`,

                  boxShadow: "none",

                  transition: "0.4s ease",

                  cursor: "pointer",

                  "&:hover": {
                    transform: "translateY(-10px)",

                    "& .story-image": {
                      transform: "scale(1.04)",
                    },
                  },
                }}
              >
                {/* IMAGE */}
                <CardMedia
                  component="img"
                  image={story.image}
                  alt="Transformation Story"
                  className="story-image"
                  sx={{
                    width: "100%",
                    height: "100%",

                    objectFit: "contain",

                    transition: "0.6s ease",
                  }}
                />

                {/* OVERLAY */}
                <Box
                  sx={{
                    position: "absolute",

                    inset: 0,

                    background: `
                      linear-gradient(
                        to top,
                        rgba(0,0,0,0.85) 0%,
                        rgba(0,0,0,0.15) 55%,
                        rgba(0,0,0,0.02) 100%
                      )
                    `,
                  }}
                />
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </Box>
  );
}
