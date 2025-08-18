"use client";
import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";
import { createContext, useContext, useMemo, useState, useEffect } from "react";

type ColorModeContextType = {
  mode: "light" | "dark";
  toggleColorMode: () => void;
};

const ColorModeContext = createContext<ColorModeContextType | undefined>(undefined);

export function useColorMode() {
  const context = useContext(ColorModeContext);
  if (!context) throw new Error("useColorMode must be used within MuiProvider");
  return context;
}

export default function MuiProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      setMode(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    }
    setMounted(true);
  }, []);
  const colorMode = useMemo(
    () => ({
      mode,
      toggleColorMode: () => setMode((prev) => (prev === "light" ? "dark" : "light")),
    }),
    [mode]
  );
  const theme = useMemo(() =>
    createTheme({
      palette: {
        mode,
        primary: {
          main: "#d16ad5",
        },
        secondary: {
          main: "#f48fb1",
        },
        background: {
          default: mode === "dark" ? "#121212" : "#f5f5f5",
          paper: mode === "dark" ? "#1e1e1e" : "#fff",
        },
        text: {
          primary: mode === "dark" ? "#fff" : "#222",
          secondary: mode === "dark" ? "#aaa" : "#555",
        },
        error: {
          main: "#f44336",
        },
        warning: {
          main: "#ffa726",
        },
        info: {
          main: "#29b6f6",
        },
        success: {
          main: "#66bb6a",
        },
      },
    }),
  [mode]);

  if (!mounted) {
    return null;
  }
  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}
