import React from "react";

const CustomSelect = ({ options = [], selectedItem, onChange, placeholder }) => {
  return (
    <select
      value={selectedItem}
      onChange={onChange}
      className="w-full px-1 py-2 rounded text-gray-700 focus:outline-none focus:ring-0"
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default CustomSelect;
