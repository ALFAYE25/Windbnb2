import { useState } from "react";

const SearchBar = ({ onSearch, uniqueLocations }) => {
  const [location, setLocation] = useState("");
  const [guests, setGuests] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ location, guests });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-3xl mx-auto bg-white shadow-md rounded-xl p-4 flex flex-col sm:flex-row gap-3"
    >
      {/* Selección de ubicación */}
      <select
        className="border p-2 rounded flex-1"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      >
        <option value="">Selecciona una ubicación</option>
        {uniqueLocations.map((loc, index) => (
          <option key={index} value={loc}>
            {loc}
          </option>
        ))}
      </select>

      {/* invitados */}
      <input
        type="number"
        min="1"
        max="10"
        value={guests}
        onChange={(e) => setGuests(Number(e.target.value))}
        className="border p-2 rounded w-32"
      />

      <button
        type="submit"
        className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600 font-medium"
      >
        Buscar
      </button>
    </form>
  );
};

export default SearchBar;
