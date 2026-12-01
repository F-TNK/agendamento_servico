"use client";

import { useState } from "react";

const un = 15;
const min = 15;
const max = 480;

// Gera [15, 30, 45, ..., 480]
const options = Array.from(
  { length: (max - min) / un + 1 },
  (_, index) => min + index * un,
);

export function DuracaoSelect() {
  const [selectedValue, setSelectedValue] = useState < number > min;

  return (
    <select
      value={selectedValue}
      onChange={(e) => setSelectedValue(Number(e.target.value))}
    >
      {options.map((min) => (
        <option key={min} value={min}>
          {min} min
        </option>
      ))}
    </select>
  );
}
