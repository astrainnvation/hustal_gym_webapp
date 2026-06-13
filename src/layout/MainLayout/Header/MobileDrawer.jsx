// src/layout/header/MobileDrawer.jsx

import React from "react";

import {
  Drawer,
  Box,
  Stack,
  Typography,
  IconButton,
  Divider,
  useTheme,
  alpha,
  Grid,
} from "@mui/material";

import { IconX } from "@tabler/icons-react";

import { NavLink } from "react-router-dom";
import navItems from "./navItems";

import LOGO from "../../../assets/hustle-logo.png";

const MobileDrawer = ({ open, onClose }) => {
  const theme = useTheme();

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      sx={{
        "& .MuiDrawer-paper": {
          width: 300,
          bgcolor: theme.palette.background.default,

          color: theme.palette.text.primary,

          p: 3,

          borderRight: `1px solid ${alpha(theme.palette.common.white, 0.08)}`,
        },
      }}
    >
      {/* Top */}
      <Grid container alignItems="center" mb={3}>
        <Grid size="grow">
          <Box
            component="img"
            src={LOGO}
            alt="Hustal Gym"
            sx={{
              height: {
                xs: 42,
                md: 50,
                lg: 64,
              },

              width: "auto",
            }}
          />
        </Grid>

        <Grid>
          <IconButton onClick={onClose}>
            <IconX size={22} />
          </IconButton>
        </Grid>
      </Grid>

      {/* Divider */}
      <Divider
        sx={{
          borderColor: alpha(theme.palette.common.white, 0.08),

          mb: 3,
        }}
      />

      {/* Links */}
      <Stack spacing={3}>
        {navItems.map((item) => (
          <Typography
            key={item.label}
            component={NavLink}
            to={item.path}
            onClick={onClose}
            sx={{
              textDecoration: "none",

              color: theme.palette.text.primary,

              fontSize: "1rem",
              fontWeight: 700,
              textTransform: "uppercase",

              transition: "0.3s ease",

              "&:hover": {
                color: theme.palette.primary.main,
                transform: "translateX(6px)",
              },

              "&.active": {
                color: theme.palette.primary.main,
              },
            }}
          >
            {item.label}
          </Typography>
        ))}
      </Stack>
    </Drawer>
  );
};

export default MobileDrawer;
