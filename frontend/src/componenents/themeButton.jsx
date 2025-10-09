import React from "react";

import { useContext }  from "react";
import { IconButton } from "@mui/material";
import { Brightness4, Brightness7 } from "@mui/icons-material";
import { ThemeContext } from "../pages/context_provider"; // import your ThemeContext


const ThemeToggleButton = () => {
 const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <IconButton onClick={toggleTheme} color="inherit">
      {theme === "light" ? <Brightness4 /> : <Brightness7 />}
    </IconButton>
  );
};

export default ThemeToggleButton;