// src/components/common/Loader.jsx

import React from "react";
import { Box, CircularProgress } from "@mui/material";

const Loader = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#050505",
      }}
    >
      <CircularProgress
        size={50}
        sx={{
          color: "#f5b400",
        }}
      />
    </Box>
  );
};

export default Loader;