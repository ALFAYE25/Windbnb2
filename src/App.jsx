// src/App.jsx
import React, { useState, useMemo } from "react";
import Header from "./components/Header";
import StaysList from "./components/StaysList";
import Modal from "./components/Modal";
import { useFetchStays } from "./hooks/useFetchStays";
import { useDarkMode } from "./hooks/useDarkMode";

const App = () => {
  // datos
  const { stays, loading, error } = useFetchStays();

  // theme: usamos nombres consistentes del hook
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  // filtros y modal
  const [filters, setFilters] = useState({
    city: "",
    guests: 0,
    type: "",
    minPrice: 0,
    maxPrice: 0,
    beds: 0,
    amenities: []
  });
  const [selectedStay, setSelectedStay] = useState(null);

  // unique locations
  const uniqueLocations = useMemo(() => {
    if (!stays) return [];
    return [...new Set(stays.map((s) => s.city))];
  }, [stays]);

  const handleApplyFilters = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  // filtrado robusto (useMemo por performance)
  const filteredStays = useMemo(() => {
    if (!stays || stays.length === 0) return [];

    return stays.filter((s) => {
      const cityMatch = !filters.city || s.city.toLowerCase().includes(filters.city.toLowerCase());
      const guestsMatch = !filters.guests || s.maxGuests >= filters.guests;
      const typeMatch = !filters.type || s.type === filters.type;
      const minOk = !filters.minPrice || s.price >= filters.minPrice;
      const maxOk = !filters.maxPrice || filters.maxPrice === 0 || s.price <= filters.maxPrice;
      const bedsOk = !filters.beds || s.beds >= filters.beds;
      const amenitiesOk =
        !filters.amenities ||
        filters.amenities.length === 0 ||
        filters.amenities.every((a) => (s.amenities || []).map(x => x.toLowerCase()).includes(a.toLowerCase()));

      return cityMatch && guestsMatch && typeMatch && minOk && maxOk && bedsOk && amenitiesOk;
    });
  }, [stays, filters]);

  const handleSelectStay = (s) => setSelectedStay(s);
  const handleCloseModal = () => setSelectedStay(null);

  if (loading) return <p className="text-center mt-10">Cargando estancias...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error.message || error.toString()}</p>;

  return (
    // El hook aplica la clase "dark" en <html>, así Tailwind dark:* funciona.
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
      <Header
        onApplyFilters={handleApplyFilters}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}   // nombre claro y consistente
        uniqueLocations={uniqueLocations}
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-xl font-semibold mb-4">Estancias ({filteredStays.length})</h2>
        <StaysList stays={filteredStays} onSelectStay={handleSelectStay} />
      </main>

      {selectedStay && <Modal stay={selectedStay} onClose={handleCloseModal} />}
    </div>
  );
};

export default App;