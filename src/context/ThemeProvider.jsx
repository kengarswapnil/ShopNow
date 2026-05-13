import React, { Children, createContext, useState } from "react";
import { useContext } from "react";

export const ThemeContext = createContext();

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("");
  function ToggleBtn() {
    setTheme((prev) => (prev == "light"? "dark" : "light"));
  }

  return (
    <ThemeContext.Provider value={{ theme, ToggleBtn }}>
      {children}
    </ThemeContext.Provider>
  );
}


