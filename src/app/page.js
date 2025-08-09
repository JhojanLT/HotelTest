"use client";
// import Navbar from '../components/Navbar'
// import Footer from '../components/Footer'
import { useHotels } from "@/hooks/useHotels";
import AppBar from "@/components/AppBar";
import Hero from "@/components/Hero";
import HotelCard from "@/components/HotelCard";

// const swiper = new Swiper('.swiper', {
//   modules: [Navigation, Pagination],
//   ...
// });

export default function Home() {
  const {
    hotels,
    pagination,
    filters,
    loading,
    error,
    hasFilters,
    hasResults,
    isEmpty,
    updateFilters,
    changePage,
    changeLimit,
    clearFilters,
    refresh,
    totalResults,
  } = useHotels();

  const handleHotelClick = (hotel) => {
    console.log("elegiste: ", hotel);
  };
  return (
    <>
      <AppBar />
      <main>
        <Hero clearFilters={clearFilters} hasFilters={hasFilters} updateFilters={updateFilters} filters={filters} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} onClick={handleHotelClick} />
          ))}
        </div>

        {/* Aquí irían otros componentes como RoomList, Services, etc. */}
      </main>
      {/* <Footer /> */}
    </>
  );
}
