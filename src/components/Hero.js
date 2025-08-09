"use client";
import React, { useEffect, useState } from "react";
import NavBar from "./NavBar";

const Hero = ({ updateFilters, filters, hasFilters, clearFilters }) => {
  const [selectedLocation, setSelectedLocation] = useState("");

  return (
    <section className=" font-serif relative w-full h-screen bg-cover bg-center text-white flex justify-center items-center flex-col">
      <div
        className="relative w-full h-screen flex justify-center items-center flex-col pt-10 md:pt-0"
        style={{
          backgroundImage: `
    linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0) 100%), 
    url('/images/hotel-hero.jpg')
  `,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="text-center w-4/5">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">Bienvenido a HotelLuxe</h1>
          <p className="text-lg md:text-2xl mb-8 max-w-2xl drop-shadow-md mx-auto">
            Disfruta de una experiencia inolvidable en un hotel de lujo con todo incluido.
          </p>
        </div>

        <NavBar
          updateFilters={updateFilters}
          filters={filters}
          selectedLocation={selectedLocation}
          hasFilters={hasFilters}
          clearFilters={clearFilters}
        />
      </div>
    </section>
  );
};

export default Hero;
