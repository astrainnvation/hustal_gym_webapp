// src/theme/palette.js

const palette = {
  mode: "dark",

  /* ======================================================
     PRIMARY BRAND COLORS
  ====================================================== */

  primary: {
    main: "#E52B20",       // Logo Red
    light: "#FF5A4F",
    dark: "#B71C14",
    contrastText: "#FFFFFF",
  },

  secondary: {
    main: "#3A3A3F",       // Metallic Graphite
    light: "#5C5C63",
    dark: "#1F1F22",
    contrastText: "#FFFFFF",
  },

  /* ======================================================
     BACKGROUND COLORS
  ====================================================== */

  background: {
    default: "#050505",    // Pure Premium Black
    paper: "#0D0D0D",      // Card Background
  },

  /* ======================================================
     SURFACE COLORS
  ====================================================== */

  surface: {
    main: "#121212",
    light: "#1A1A1A",
    glass: "rgba(255,255,255,0.04)",
  },

  /* ======================================================
     TEXT COLORS
  ====================================================== */

  text: {
    primary: "#FFFFFF",

    secondary: "#A1A1AA",

    disabled: "#66666D",
  },

  /* ======================================================
     BORDER / DIVIDER
  ====================================================== */

  divider: "rgba(255,255,255,0.08)",

  border: {
    primary: "rgba(229,43,32,0.18)",
    secondary: "rgba(255,255,255,0.08)",
  },

  /* ======================================================
     STATUS COLORS
  ====================================================== */

  success: {
    main: "#00D26A",
  },

  warning: {
    main: "#FFB020",
  },

  error: {
    main: "#FF3B3B",
  },

  info: {
    main: "#00B8FF",
  },

  /* ======================================================
     CUSTOM HUSTLE COLORS
  ====================================================== */

  hustle: {
    red: "#E52B20",

    darkRed: "#8B1111",

    black: "#050505",

    graphite: "#2C2C30",

    metallic: "#6E6E76",

    silver: "#BDBDC7",

    white: "#FFFFFF",
  },

  /* ======================================================
     GRADIENTS
  ====================================================== */

  gradients: {
    primary:
      "linear-gradient(135deg,#E52B20 0%,#FF5A4F 100%)",

    dark:
      "linear-gradient(180deg,#111111 0%,#050505 100%)",

    hero:
      `
      linear-gradient(
        90deg,
        rgba(0,0,0,0.92) 0%,
        rgba(0,0,0,0.72) 45%,
        rgba(0,0,0,0.45) 100%
      )
      `,

    glass:
      `
      linear-gradient(
        135deg,
        rgba(255,255,255,0.08),
        rgba(255,255,255,0.02)
      )
      `,

    redGlow:
      `
      radial-gradient(
        circle,
        rgba(229,43,32,0.28),
        transparent 70%
      )
      `,
  },
};

export default palette;