import React from "react";
import CustomSelect from "./atoms/CustomSelect";
import CustomButton from "./atoms/CustomButton/CustomButton";
import { MESSAGES, PRICE_RANGES } from "@/constants";
import { useFilters } from "@/hooks/useFilters";

function NavBar({ updateFilters, filters, hasFilters, clearFilters }) {
  const { cityOptions } = useFilters();

  const handleFilterChange = (key, value) => {
    updateFilters({ [key]: value });
  };
  const handlePriceRangeChange = (range) => {
    if (!range) {
      updateFilters({ minPrice: "", maxPrice: "" });
      return;
    }

    const [min, max] = range.split("-");
    updateFilters({
      minPrice: min || "",
      maxPrice: max || "",
    });
  };
  const getCurrentPriceRange = () => {
    if (!filters.minPrice && !filters.maxPrice) return "";
    return `${filters.minPrice || "0"}-${filters.maxPrice || "1000000"}`;
  };

  return (
    <div className="w-full z-10 flex flex-col justify-center items-center  text-center text-white px-4">
      <div className="bg-white/90 w-4/5 md:w-3/5 p-3 md:py-4 md:flex">
        {/*Buscador de ciudad */}
        <div className="w-full text-black text-left border-b md:border-b-0 md:border-r border-gray-300 px-2 pt-3 md:py-0">
          <p className="text-sm pl-2 text-gray-400">Ciudad</p>
          <CustomSelect
            options={cityOptions}
            placeholder="Seleccione una ciudad"
            onChange={(e) => handleFilterChange("city", e.target.value)}
            selectedItem={filters.city}
          />
        </div>
        {/* Buscador de fechas */}
        <div className="w-full text-black text-left border-b md:border-b-0 md:border-r border-gray-300 px-2 pt-3 md:py-0">
          <p className="text-sm pl-2 text-gray-400">Precio</p>
          <CustomSelect
            options={PRICE_RANGES}
            placeholder="Precio"
            onChange={(e) => handlePriceRangeChange(e.target.value)}
            selectedItem={getCurrentPriceRange()}
          />
        </div>
        {/*Boton limpiar */}
        <div className="w-full flex justify-center items-center order-b md:border-b-0 border-gray-300 px-2 pt-3 md:py-0">
          <CustomButton disabled={!hasFilters} onClick={clearFilters}>
            {MESSAGES.CLEAR_FILTERS}
          </CustomButton>
        </div>
      </div>
    </div>
  );
}

export default NavBar;
