// GallerySection.jsx

import React from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  useTheme,
} from "@mui/material";
import { IconArrowRight } from "@tabler/icons-react";

import GALLERY_1 from "../../../assets/Gallery/gallery_2.jpg";
import GALLERY_2 from "../../../assets/Gallery/gallery_3.jpg";
import GALLERY_3 from "../../../assets/Gallery/gallery_4.jpg";
import GALLERY_4 from "../../../assets/Gallery/gallery_5.jpg";
// import GALLERY_5 from "../../../assets/Gallery/gallery_1.jpg";

const galleryImages = [GALLERY_1, GALLERY_2, GALLERY_3, GALLERY_4];

export default function GallerySection() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        py: { xs: 8, md: 10 },
        background: "linear-gradient(180deg, #050505 0%, #0A0A0A 100%)",
      }}
    >
      <Container maxWidth="xl">
        {/* TITLE */}
        <Typography
          sx={{
            color: theme.palette.primary.main,
            fontWeight: 800,
            letterSpacing: 2,
            mb: 3,
            fontSize: "0.9rem",
          }}
        >
          GALLERY
        </Typography>

        {/* GRID */}
        <Grid container spacing={2}>
          {galleryImages.map((img, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Box
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "16px",
                  height: 230,
                  cursor: "pointer",
                  border: "1px solid rgba(255,255,255,0.08)",
                  transition: "0.4s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    "& img": {
                      transform: "scale(1.08)",
                    },
                    "& .overlay": {
                      opacity: 1,
                    },
                  },
                }}
              >
                {/* IMAGE */}
                <Box
                  component="img"
                  src={img}
                  alt="gallery"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "0.5s ease",
                  }}
                />

                {/* DARK OVERLAY */}
                <Box
                  className="overlay"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.2))",
                    opacity: 0.7,
                    transition: "0.4s ease",
                  }}
                />
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* BUTTON */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 5,
          }}
        >
          <Button
            endIcon={<IconArrowRight size={18} />}
            sx={{
              px: 4,
              py: 1.4,
              borderRadius: "12px",
              fontWeight: 700,
              letterSpacing: 1,
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.2)",
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
              backdropFilter: "blur(10px)",
              transition: "0.3s ease",
              "&:hover": {
                background: theme.palette.primary.main,
                borderColor: theme.palette.primary.main,
                transform: "translateY(-2px)",
              },
            }}
          >
            VIEW ALL
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
