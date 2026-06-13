import { alpha } from "@mui/material/styles";

const input = {
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        borderRadius: 14,

        background: alpha("#ffffff", 0.03),

        "& fieldset": {
          borderColor:
            "rgba(255,255,255,0.08)",
        },

        "&.Mui-focused fieldset": {
          borderColor: "#ff1f3d",
        },
      },
    },
  },
};

export default input;