// src/hooks/useFetchStays.js
import { useState, useEffect } from "react";

export function useFetchStays() {
  const [stays, setStays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStays = async () => {
      try {
        // importante: archivo correcto y dentro de public
        const res = await fetch("/stay.json");

        if (!res.ok) throw new Error("No se pudo cargar stay.json");

        const data = await res.json();
        setStays(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStays();
  }, []);

  return { stays, loading, error };
}


