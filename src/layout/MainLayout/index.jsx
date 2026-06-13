// src/layout/MainLayout.jsx

import React from "react";
import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";


const MainLayout = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#050505",
        color: "#fff",
        overflowX: "hidden",
      }}
    >
      {/* Header */}
      <Header />

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          width: "100%",
          // minHeight: "100vh",
        }}
      >
        <Toolbar/>
        <Outlet />
      </Box>

      {/* Footer */}
      <Footer />
    </Box>
  );
};

export default MainLayout;