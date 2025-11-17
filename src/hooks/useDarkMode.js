// src/hooks/useDarkMode.js
import { useEffect, useState } from "react";

/*
  useDarkMode:
  - Detecta preferencia del sistema la primera vez.
  - Si el usuario ya guardó preferencia en localStorage, la respeta.
  - Permite alternar con toggle(), y aplica la clase "dark" en <html>.
*/
export function useDarkMode() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // si hay preferencia guardada, úsala
    const saved = localStorage.getItem("theme");
    if (saved === "dark") return true;
    if (saved === "light") return false;

    // si no hay guardado, checa preferencia del sistema
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // aplicar clase "dark" y guardar en localStorage cuando cambie
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const toggle = () => setIsDarkMode((v) => !v);

  return { isDarkMode, toggle };
}
