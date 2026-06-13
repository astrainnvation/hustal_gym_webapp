import scrollbar from "./scrollbar";

const cssBaseline = {
  styleOverrides: {
    "*": {
      boxSizing: "border-box",
      margin: 0,
      padding: 0,
    },

    html: {
      scrollBehavior: "smooth",
      width: "100%",
      overflowX: "hidden",
    },

    body: {
      width: "100%",
      overflowX: "hidden",

      backgroundColor: "#050505",

      color: "#ffffff",

      fontFamily: "'Inter', sans-serif",

      WebkitFontSmoothing: "antialiased",

      MozOsxFontSmoothing: "grayscale",

      backgroundImage: `
        radial-gradient(
          circle at top right,
          rgba(255,31,61,0.08),
          transparent 30%
        ),

        radial-gradient(
          circle at bottom left,
          rgba(255,0,85,0.05),
          transparent 25%
        )
      `,

      backgroundAttachment: "fixed",
    },

    "#root": {
      width: "100%",
      overflowX: "hidden",
    },

    a: {
      textDecoration: "none",
      color: "inherit",
    },

    ul: {
      listStyle: "none",
    },

    img: {
      display: "block",
      maxWidth: "100%",
      objectFit: "cover",
    },

    button: {
      fontFamily: "inherit",
    },

    section: {
      position: "relative",
    },

    "::selection": {
      background: "#ff1f3d",
      color: "#ffffff",
    },
    ...scrollbar,
  },
};

export default cssBaseline;
