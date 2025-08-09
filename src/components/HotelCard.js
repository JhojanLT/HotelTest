"use client";
import { Star, MapPin, Wifi, Car, Utensils, Dumbbell } from "lucide-react";
import { HOTEL_DEFAULTS } from "../constants";

const HotelCard = ({ hotel, onClick }) => {
  const formatPrice = (price, currency = HOTEL_DEFAULTS.CURRENCY) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: currency === "COP" ? "COP" : "USD",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const renderStars = (stars) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star key={index} className={`w-4 h-4 ${index < stars ? "text-black fill-current" : "text-gray-300"}`} />
    ));
  };

  const getAmenityIcon = (amenity) => {
    const amenityLower = amenity.toLowerCase();
    if (amenityLower.includes("wifi")) return <Wifi className="w-4 h-4" />;
    if (amenityLower.includes("parking") || amenityLower.includes("valet")) return <Car className="w-4 h-4" />;
    if (amenityLower.includes("restaurant") || amenityLower.includes("bar")) return <Utensils className="w-4 h-4" />;
    if (amenityLower.includes("gym") || amenityLower.includes("fitness")) return <Dumbbell className="w-4 h-4" />;
    return <span className="w-4 h-4 text-center text-xs">•</span>;
  };

  const handleImageError = (e) => {
    e.target.src = HOTEL_DEFAULTS.IMAGE_PLACEHOLDER;
  };

  return (
    <div
      className="bg-white m-4 font-serif shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-[1.02] overflow-hidden"
      onClick={() => onClick?.(hotel)}
    >
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <img
          src={hotel.images?.[0] || HOTEL_DEFAULTS.IMAGE_PLACEHOLDER}
          alt={hotel.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          onError={handleImageError}
        />

        {hotel.available && (
          <div className="absolute top-3 right-3 bg-white text-black px-2 font-medium py-1 rounded-full text-xs">
            Disponible
          </div>
        )}

        {hotel.rating > 0 && (
          <div className="absolute top-3 left-3 bg-black bg-opacity-70 text-white px-2 py-1 rounded-lg text-sm font-medium flex items-center gap-1">
            <Star className="w-3 h-3 text-white fill-current" />
            {hotel.rating.toFixed(1)}
          </div>
        )}
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 line-clamp-2 flex-1 mr-2">{hotel.name}</h3>
          <div className="flex items-center gap-1">{renderStars(hotel.stars)}</div>
        </div>

        <div className="flex items-center gap-1 text-gray-600 mb-3">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span className="text-sm line-clamp-1">
            {hotel.city}, {hotel.country}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{hotel.description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {hotel.amenities?.slice(0, 4).map((amenity, index) => (
            <div
              key={index}
              className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-full text-xs text-gray-700"
            >
              {getAmenityIcon(amenity)}
              <span className="hidden sm:inline">{amenity}</span>
            </div>
          ))}
          {hotel.amenities?.length > 4 && (
            <div className="bg-gray-100 px-2 py-1 rounded-full text-xs text-gray-700">
              +{hotel.amenities.length - 4} más
            </div>
          )}
        </div>

        <div className="flex justify-between items-center pt-3 border-t border-gray-100">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-gray-900">{formatPrice(hotel.price, hotel.currency)}</span>
            <span className="text-xs text-gray-500">por noche</span>
          </div>

          {hotel.totalReviews > 0 && (
            <div className="text-right">
              <div className="text-sm font-medium text-gray-900">{hotel.rating.toFixed(1)}/5</div>
              <div className="text-xs text-gray-500">{hotel.totalReviews} reseñas</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
