import { createContext, useContext, useEffect, useState } from "react";


// Context for managing the theme (light/dark) of the app
// localStorage key for storing the theme

const KEY = "theme";
const ThemeContext = createContext(null);

// Load the theme from localStorage, defaulting to "light" if not found or invalid
function loadTheme() {
  try {
    const saved = localStorage.getItem(KEY);
    return saved === "dark" || saved === "light" ? saved : "light";
  } catch {
    return "light";
  }
}

// Provider component that manages the theme state and provides it to the context
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(loadTheme);

  // when the theme changes, update the document class and save to localStorage
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      // ignore: storage blocked or full
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// accesses the theme context
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside a ThemeProvider");
  return ctx;
}