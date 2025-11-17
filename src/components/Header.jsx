// src/components/Header.jsx
import Filters from "./Filters";
import { useState } from "react";

const Header = ({ onApplyFilters, isDarkMode, toggleDarkMode, uniqueLocations }) => {
  const [selectedCity, setSelectedCity] = useState("");

  const handleCityChange = (e) => {
    const city = e.target.value;
    setSelectedCity(city);
    onApplyFilters({ city }); // actualizar filtro ciudad
  };

  const handleFilter = (newFilters) => onApplyFilters(newFilters);

  return (
    <header className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-6 bg-gray-100 dark:bg-gray-800 transition-colors duration-200">
      <div className="flex items-center gap-4 w-full lg:w-auto">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Windbnb</h1>

        {/* Botón que llama la prop toggleDarkMode */}
        <button
          onClick={toggleDarkMode}
          className="ml-4 px-3 py-2 rounded border text-gray-900 bg-gray-200 hover:bg-gray-300
                     dark:bg-gray-700 dark:text-white dark:border-gray-500
                     transition-colors duration-200"
        >
          {isDarkMode ? "☀️ Claro" : "🌙 Oscuro"}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row items-start lg:items-center w-full lg:w-2/3 gap-4">
        {/* Select de ciudades — estilos que funcionan en dark y light */}
        <select
          value={selectedCity}
          onChange={handleCityChange}
          className="p-2 rounded border bg-white text-gray-900 dark:bg-gray-700 dark:text-gray-100 dark:border-gray-500 transition-colors"
        >
          <option value="">Todas las ciudades</option>
          {uniqueLocations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        <Filters onFilter={handleFilter} />
      </div>
    </header>
  );
};

export default Header;



