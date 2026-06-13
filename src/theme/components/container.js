const container = {
  MuiContainer: {
    defaultProps: {
      maxWidth: "xl",
    },

    styleOverrides: {
      root: {
        "@media (min-width:1536px)": {
          maxWidth: "1440px",
        },
      },
    },
  },
};

export default container;