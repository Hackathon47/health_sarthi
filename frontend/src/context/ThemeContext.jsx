// frontend/src/context/ThemeContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState("citizen"); // "citizen" | "hospital"

  // Update body background when mode changes
  useEffect(() => {
    document.body.setAttribute("data-theme", mode === "citizen" ? "citizen" : "hospital");
  }, [mode]);

  const value = {
    mode,
    isCitizen: mode === "citizen",
    isHospital: mode === "hospital",
    setMode,
    toggleMode: () =>
      setMode((prev) => (prev === "citizen" ? "hospital" : "citizen")),
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeMode() {
  return useContext(ThemeContext);
}
