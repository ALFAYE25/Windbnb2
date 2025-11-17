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
    <header className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-6 bg-gray-100 dark:bg-gray-800">
      <div className="flex items-center gap-4 w-full lg:w-auto">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Windbnb</h1>
        <button onClick={toggleDarkMode} className="ml-4 px-3 py-2 rounded border">
          {isDarkMode ? "☀️ Claro" : "🌙 Oscuro"}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row items-start lg:items-center w-full lg:w-2/3 gap-4">
        {/* Select de ciudades */}
        <select
          value={selectedCity}
          onChange={handleCityChange}
          className="p-2 rounded bg-gray-800 text-white border border-gray-700"
        >
          <option value="">Todas las ciudades</option>
          {uniqueLocations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        {/* Filtros existentes */}
        <Filters onFilter={handleFilter} />
      </div>
    </header>
  );
};

export default Header;


