// src/pages/home/Home.jsx

import React from "react";

import { Box, Grid } from "@mui/material";

import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import TransformationStoriesSections from "./TransformationStoriesSections";
import GallerySection from "./GallerySection";
import MembershipPlansSection from "./MembershipPlansSection";
import BmiBmrSection from "./Calculator";
import GymVideoSection from "./GymVideoSection";

const Home = () => {
  return (
    <Box>
      <Grid container spacing={0}>
        <Grid size={12} id="home">
          <HeroSection />
        </Grid>

        <Grid size={12} id="about">
          <AboutSection />
        </Grid>

        <Grid size={12} id="video">
          <GymVideoSection />
        </Grid>

        <Grid size={12} id="transformations">
          <TransformationStoriesSections />
        </Grid>

        <Grid size={12} id="membership">
          <MembershipPlansSection />
        </Grid>

        <Grid size={12} id="gallery">
          <GallerySection />
        </Grid>

        <Grid size={12} id="calculator">
          <BmiBmrSection />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Home;