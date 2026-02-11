import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "../../lib/utils"; // Pfad ggf. anpassen, falls du alias @ nutzt

export function ThemeToggle() {
  // 1. Initial State: Wir prüfen erst localStorage, sonst Standard "light"
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    // Falls wir im Browser sind (nicht Server-Side-Rendering)
    if (typeof window !== "undefined") {
      const storedTheme = localStorage.getItem("theme");
      // Wenn User schon mal gewählt hat -> nehmen
      if (storedTheme === "dark" || storedTheme === "light") {
        return storedTheme;
      }
    }
    // SONST: STANDARD AUF LIGHT SETZEN
    return "light"; 
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    
    // 2. Wichtig: Die Wahl speichern
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "p-2 rounded-full transition-all duration-300",
        // Leichtes Styling für den Button selbst
        "hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-600 dark:text-stone-300"
      )}
      aria-label="Toggle Theme"
    >
      {/* Icon Animation: Sun = Umschalten zu Light, Moon = Umschalten zu Dark */}
      {theme === "dark" ? (
        <Sun className="w-5 h-5 animate-in spin-in-90 duration-300" />
      ) : (
        <Moon className="w-5 h-5 animate-in spin-in-90 duration-300" />
      )}
    </button>
  );
}