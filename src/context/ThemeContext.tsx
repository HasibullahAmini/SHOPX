import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

// Safely read saved theme
function getSavedTheme(): Theme {
  try {
    const savedTheme = localStorage.getItem("shopx-theme");

    return savedTheme === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(getSavedTheme);

  useEffect(() => {
    // Apply theme to the entire HTML document
    document.documentElement.classList.toggle("dark", theme === "dark");

    // Tell the browser which color scheme is active
    document.documentElement.style.colorScheme = theme;

    // Safely save theme preference
    try {
      localStorage.setItem("shopx-theme", theme);
    } catch {
      // Theme still works even if storage is unavailable
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// This hook is intentionally exported alongside ThemeProvider.
// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
