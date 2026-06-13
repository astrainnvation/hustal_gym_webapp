import { createTheme, responsiveFontSizes } from "@mui/material/styles";

import palette from "./palette";
import typography from "./typography";
import shadows from "./shadows";
import breakpoints from "./breakpoints";
import shape from "./shape";
import spacing from "./spacing";

import components from "./components";

import cssBaseline from "./global/cssBaseline";

let theme = createTheme({
  palette,
  typography,
  shadows,
  // breakpoints,
  shape,
  spacing,

  components: {
    // MuiCssBaseline: cssBaseline,
    ...components,
  },
});

theme = responsiveFontSizes(theme);

export default theme;