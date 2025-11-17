// src/components/Filters.jsx
import { useState } from "react";

const AMENITIES = ["wifi", "kitchen", "parking", "tv", "washer", "sauna", "pool"];

const Filters = ({ onFilter }) => {
  const [city, setCity] = useState("");
  const [guests, setGuests] = useState("");
  const [type, setType] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [beds, setBeds] = useState("");
  const [amenities, setAmenities] = useState([]);

  // manejar checkbox de amenidades
  const toggleAmenity = (a) => {
    setAmenities((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter({
      city: city.trim(),
      guests: Number(guests) || 0,
      type: type || "",
      minPrice: Number(minPrice) || 0,
      maxPrice: Number(maxPrice) || 0,
      beds: Number(beds) || 0,
      amenities,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow flex flex-col gap-3">
      <div className="flex gap-2 flex-wrap">
        <input
          type="text"
          placeholder="Ciudad"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="flex-1 px-3 py-2 border rounded"
        />
        <input
          type="number"
          placeholder="Huéspedes"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="w-28 px-3 py-2 border rounded"
          min="0"
        />
        <select value={type} onChange={(e) => setType(e.target.value)} className="px-3 py-2 border rounded">
          <option value="">Tipo (todo)</option>
          <option>Entire apartment</option>
          <option>Entire house</option>
          <option>Private room</option>
          <option>Entire cabin</option>
          <option>Entire cottage</option>
        </select>
      </div>

      <div className="flex gap-2 flex-wrap">
        <input type="number" placeholder="Min $"
               value={minPrice} onChange={(e)=>setMinPrice(e.target.value)} className="w-28 px-3 py-2 border rounded"/>
        <input type="number" placeholder="Max $"
               value={maxPrice} onChange={(e)=>setMaxPrice(e.target.value)} className="w-28 px-3 py-2 border rounded"/>
        <input type="number" placeholder="Beds"
               value={beds} onChange={(e)=>setBeds(e.target.value)} className="w-24 px-3 py-2 border rounded"/>
      </div>

      <div className="flex gap-2 flex-wrap items-center">
        {AMENITIES.map((a) => (
          <label key={a} className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={amenities.includes(a)} onChange={()=>toggleAmenity(a)} />
            {a}
          </label>
        ))}
      </div>

      <div className="flex gap-2 justify-end">
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Buscar</button>
      </div>
    </form>
  );
};

export default Filters;

