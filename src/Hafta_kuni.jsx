// src/components/Hafta_kuni.jsx
import React from "react";
import { useParams } from "react-router-dom";

const Hafta_kuni = () => {
  const { id } = useParams(); // URL dan id oladi
  const days = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
  
  // Id sonini tekshirib, hafta kunini olamiz
  const dayIndex = parseInt(id, 10); // stringni raqamga aylantiramiz
  const dayName = (dayIndex >= 0 && dayIndex <= 6) ? days[dayIndex] : "Noto'g'ri hafta kuni";

  return (
    <div>
      <h2>Hafta kuni: {dayName}</h2>
    </div>
  );
};

export default Hafta_kuni;