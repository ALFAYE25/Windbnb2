// src/components/StayCard.jsx
import React from "react";

const StayCard = ({ stay, onSelect }) => {
  return (
    <div onClick={() => onSelect(stay)} className="rounded-2xl overflow-hidden shadow hover:shadow-lg transition cursor-pointer bg-white dark:bg-gray-800">
      <img src={stay.photo} alt={stay.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <div className="flex justify-between items-center mb-2 text-sm text-gray-600 dark:text-gray-300">
          <div>
            {stay.superHost && <span className="mr-2 px-2 py-1 border rounded-full text-xs">Super Host</span>}
            <span>{stay.type}</span>
          </div>
          <div className="font-semibold">★ {stay.rating}</div>
        </div>
        <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-1">{stay.title}</h3>
        <p className="text-sm text-gray-500 mb-2">{stay.city} · {stay.country}</p>
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-700 dark:text-gray-200 font-bold">${stay.price} / noche</div>
          <div className="text-xs text-gray-500">{stay.beds} camas • {stay.maxGuests} huéspedes</div>
        </div>
      </div>
    </div>
  );
};

export default StayCard;



