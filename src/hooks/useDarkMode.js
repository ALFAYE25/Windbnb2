// src/hooks/useDarkMode.js
// Hook robusto para manejar modo oscuro y persistir la preferencia.
// - Usa functional updates para evitar stale closures.
// - Aplica / quita la clase "dark" en <html> para que Tailwind reaccione.
import { useEffect, useState } from "react";

export const useDarkMode = () => {
  // Inicializar leyendo localStorage (si no existe, false por defecto)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });

  // Sincroniza la clase 'dark' en <html> cada vez que isDarkMode cambie
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
    // DEBUG opcional
    // console.log("Dark mode is now:", isDarkMode);
  }, [isDarkMode]);

  // Toggle usando functional update (seguro contra stale state)
  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return { isDarkMode, toggleDarkMode };
};
