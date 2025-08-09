import React from "react";
import CustomButton from "@/components/atoms/CustomButton/CustomButton";
import "animate.css";

function AppBar() {
  return (
    <section className="w-full bg-white/80 h-20 absolute z-10 text-black font-serif">
      <div className="w-full h-full flex">
        <h1 className="w-2/5 md:w-1/10 p-3 h-full  text-5xl flex items-center justify-center  animate__animated animate__zoomIn cursor-default">
          HL
        </h1>
        <div className="w-full flex items-center justify-end px-10 space-x-6 font-medium">
          <CustomButton variant="secondary">Nuestros hoteles</CustomButton>
          <CustomButton variant="secondary">Reservas</CustomButton>
        </div>
      </div>
    </section>
  );
}

export default AppBar;
