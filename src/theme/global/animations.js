const animations = {
  "@keyframes glowPulse": {
    "0%": {
      boxShadow:
        "0 0 10px rgba(255,31,61,0.20)",
    },

    "50%": {
      boxShadow:
        "0 0 30px rgba(255,31,61,0.45)",
    },

    "100%": {
      boxShadow:
        "0 0 10px rgba(255,31,61,0.20)",
    },
  },

  "@keyframes floatUp": {
    "0%": {
      transform: "translateY(0px)",
    },

    "50%": {
      transform: "translateY(-10px)",
    },

    "100%": {
      transform: "translateY(0px)",
    },
  },

  "@keyframes borderGlow": {
    "0%": {
      borderColor:
        "rgba(255,31,61,0.15)",
    },

    "50%": {
      borderColor:
        "rgba(255,31,61,0.55)",
    },

    "100%": {
      borderColor:
        "rgba(255,31,61,0.15)",
    },
  },

  "@keyframes fadeInUp": {
    "0%": {
      opacity: 0,
      transform: "translateY(40px)",
    },

    "100%": {
      opacity: 1,
      transform: "translateY(0px)",
    },
  },

  "@keyframes scaleIn": {
    "0%": {
      opacity: 0,
      transform: "scale(0.92)",
    },

    "100%": {
      opacity: 1,
      transform: "scale(1)",
    },
  },

  "@keyframes marquee": {
    "0%": {
      transform: "translateX(0)",
    },

    "100%": {
      transform: "translateX(-50%)",
    },
  },
};

export default animations;