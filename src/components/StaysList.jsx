// src/components/StaysList.jsx
import React from "react";
import StayCard from "./StayCard";

const StaysList = ({ stays, onSelectStay }) => {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {stays.map((stay, index) => (
        <StayCard key={index} stay={stay} onSelect={onSelectStay} />
      ))}
    </div>
  );
};

export default StaysList;

