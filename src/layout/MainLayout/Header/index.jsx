// src/layout/header/Header.jsx

import React, { useState } from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Stack,
  Button,
  Box,
  useTheme,
  alpha,
} from "@mui/material";

import {
  IconMenu2,
  IconArrowRight,
  IconBrandWhatsapp,
} from "@tabler/icons-react";

import NavLinks from "./NavLinks";
import MobileDrawer from "./MobileDrawer";

import LOGO from "../../../assets/hustle-logo.png";
import { openWhatsApp } from "../../../utils/openWhatsApp";

const Header = () => {
  const theme = useTheme();

  const [openDrawer, setOpenDrawer] = useState(false);

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: alpha(theme.palette.background.default, 0.7),
          backdropFilter: "blur(12px)",
          borderBottom: `1px solid ${alpha(theme.palette.common.white, 0.06)}`,
        }}
      >
        <Toolbar
          sx={{
            minHeight: "80px !important",
            px: {
              xs: 2,
              md: 4,
              lg: 6,
            },
            display: "flex",
            justifyContent: "space-between",
          }}
        >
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

              objectFit: "contain",

              cursor: "pointer",
            }}
          />

          {/* Desktop Nav */}
          <Box
            sx={{
              display: {
                xs: "none",
                lg: "block",
              },
            }}
          >
            <NavLinks />
          </Box>

          {/* Right */}
          <Stack direction="row" spacing={2} alignItems="center">
            {/* Join Button */}
            <Button
              variant="contained"
              endIcon={<IconBrandWhatsapp size={20} />}
              onClick={() => openWhatsApp("Hi, I want to join Hustal Gym 💪")}
              sx={{
                display: {
                  xs: "none",
                  sm: "flex",
                },

                px: 3,
                py: 1.2,

                borderRadius: "10px",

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
              Join Now
            </Button>

            {/* Mobile Menu */}
            <IconButton
              onClick={() => setOpenDrawer(true)}
              sx={{
                display: {
                  xs: "flex",
                  lg: "none",
                },

                color: theme.palette.text.primary,

                border: `1px solid ${alpha(theme.palette.common.white, 0.12)}`,

                borderRadius: 2,
              }}
            >
              <IconMenu2 size={22} />
            </IconButton>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <MobileDrawer open={openDrawer} onClose={() => setOpenDrawer(false)} />
    </>
  );
};

export default Header;
