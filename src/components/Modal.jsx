import React, { useEffect } from "react";

const Modal = ({ stay, onClose }) => {
  // useEffect debe ir antes del return (y sin condicionales arriba)
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // el condicional va después del hook
  if (!stay) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-lg relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón para cerrar */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white"
        >
          ✕
        </button>

        {/* Contenido del modal */}
        <img
          src={stay.photo}
          alt={stay.title}
          className="w-full h-64 object-cover rounded-t-2xl"
        />

        <div className="p-6">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {stay.superHost ? "⭐ Super Host" : stay.type}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Beds: {stay.beds ?? "N/A"}
            </p>
          </div>

          <h3 className="text-xl font-semibold mb-2">{stay.title}</h3>

          <p className="text-gray-600 dark:text-gray-300 mb-3">
            Max guests: {stay.maxGuests}
          </p>

          <p className="text-gray-700 dark:text-gray-200">{stay.rating} ⭐</p>
        </div>
      </div>
    </div>
  );
};

export default Modal;


