// src/layout/header/NavLinks.jsx

import React from "react";

import {
  Stack,
  Typography,
  useTheme,
  alpha,
} from "@mui/material";

import navItems from "./navItems";

const NavLinks = () => {
  const theme = useTheme();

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
    <Stack
      direction="row"
      spacing={4}
      alignItems="center"
    >
      {navItems.map((item) => (
        <Typography
          key={item.label}
          onClick={() => handleScroll(item.id)}
          sx={{
            cursor: "pointer",

            color: theme.palette.text.primary,

            fontSize: "0.9rem",
            fontWeight: 700,

            position: "relative",

            textTransform: "uppercase",

            letterSpacing: 0.5,

            transition: "all 0.3s ease",

            py: 1,

            "&:hover": {
              color: theme.palette.primary.main,
            },

            "&::after": {
              content: '""',

              position: "absolute",

              left: 0,
              bottom: -4,

              width: 0,
              height: "2px",

              borderRadius: 10,

              bgcolor: theme.palette.primary.main,

              transition: "width 0.3s ease",
            },

            "&:hover::after": {
              width: "100%",
            },

            "&::before": {
              content: '""',

              position: "absolute",

              inset: 0,

              borderRadius: "8px",

              bgcolor: alpha(
                theme.palette.primary.main,
                0.08
              ),

              opacity: 0,

              transition: "0.3s ease",

              zIndex: -1,
            },

            "&:hover::before": {
              opacity: 1,
            },
          }}
        >
          {item.label}
        </Typography>
      ))}
    </Stack>
  );
};

export default NavLinks;