import { useState } from "react";

interface PriceFilterProps {
  min: number;
  max: number;
  onChange: (value: number) => void;
}

export const PriceFilter = ({ min, max, onChange }: PriceFilterProps) => {
  const [value, setValue] = useState(min);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value);
    setValue(newValue);
    onChange(newValue);
  };

  return (
    <div className="filtros">
      <label htmlFor="priceRange">Precio</label>
      <div className="slider-container">
        {/* <span>${min}</span> */}
        <input
          className="slider"
          type="range"
          id="priceRange"
          min={min}
          max={max}
          value={value}
          onChange={handleChange}
        />
       {/*  <span>${max}</span> */}
      </div>
      <label>Mas de: ${value}</label>
    </div>
  );
};