const card = {
  MuiCard: {
    styleOverrides: {
      root: {
        background: "#111113",

        border:
          "1px solid rgba(255,255,255,0.08)",

        borderRadius: 22,

        transition: ".35s ease",

        "&:hover": {
          transform: "translateY(-5px)",
        },
      },
    },
  },
};

export default card;