import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "theme";

function getInitialTheme() {
  if (typeof document === "undefined") return "light";
  // index.html applies the class before React loads; read it back
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // Keep every toggle on the page (and other tabs) in sync
  useEffect(() => {
    const sync = () => setTheme(getInitialTheme());
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) setTheme(e.newValue);
    };
    window.addEventListener("themechange", sync);
    window.addEventListener("storage", onStorage);

    // Follow the OS setting until the user picks a theme
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystem = (e) => {
      if (!localStorage.getItem(STORAGE_KEY)) setTheme(e.matches ? "dark" : "light");
    };
    mq.addEventListener("change", onSystem);

    return () => {
      window.removeEventListener("themechange", sync);
      window.removeEventListener("storage", onStorage);
      mq.removeEventListener("change", onSystem);
    };
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.classList.toggle("dark", next === "dark");
    setTheme(next);
    window.dispatchEvent(new Event("themechange"));
  };

  return { theme, toggle };
}

export default function ThemeToggle({ className = "" }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={`flex items-center justify-center rounded-full text-orange-500
        transition hover:scale-110 active:scale-95 ${className}`}
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}
