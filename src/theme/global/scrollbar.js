const scrollbar = {
  "::-webkit-scrollbar": {
    width: "8px",
    height: "8px",
  },

  "::-webkit-scrollbar-track": {
    background: "#0a0a0a",
  },

  "::-webkit-scrollbar-thumb": {
    background:
      "linear-gradient(180deg,#ff1f3d,#ff0055)",

    borderRadius: "999px",
  },

  "::-webkit-scrollbar-thumb:hover": {
    background:
      "linear-gradient(180deg,#ff4d67,#ff1f3d)",
  },
};

export default scrollbar;