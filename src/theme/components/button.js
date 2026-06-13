const button = {
  MuiButton: {
    defaultProps: {
      disableElevation: true,
    },

    styleOverrides: {
      root: {
        minHeight: 52,
        borderRadius: 14,
        paddingInline: 28,
        transition: "all .3s ease",
      },

      containedPrimary: {
        background:
          "linear-gradient(135deg,#ff1f3d,#ff0055)",

        "&:hover": {
          transform: "translateY(-3px)",
        },
      },
    },
  },
};

export default button;