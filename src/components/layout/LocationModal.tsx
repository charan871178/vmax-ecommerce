"use client";

import { useState } from "react";
import { useLocation } from "@/context/LocationContext";
import { MapPin, X } from "lucide-react";

export default function LocationModal() {
  const { location, setLocation, isModalOpen, closeModal } = useLocation();
  const [zipCode, setZipCode] = useState(location.zipCode);
  const [city, setCity] = useState(location.city);
  const [error, setError] = useState("");

  if (!isModalOpen) return null;

  const handleApply = () => {
    const trimmedZip = zipCode.trim();
    const trimmedCity = city.trim();

    // Global postal code validation: 3–10 alphanumeric characters (covers US ZIP, India PIN, UK/CA codes, etc.)
    if (!trimmedZip || !/^[a-zA-Z0-9\s\-]{3,10}$/.test(trimmedZip)) {
      setError("Please enter a valid postal code (e.g. 517501, 10001, SW1A 1AA)");
      return;
    }
    if (!trimmedCity) {
      setError("Please enter a city name");
      return;
    }

    setError("");
    setLocation(trimmedCity, trimmedZip);
    closeModal();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleApply();
    if (e.key === "Escape") closeModal();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      onClick={closeModal}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" />

      {/* Modal */}
      <div
        className="relative bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-slate-900 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-orange-400 p-2 rounded-lg">
              <MapPin size={20} className="text-slate-900" />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">Choose your location</h2>
              <p className="text-gray-400 text-xs">Delivery options vary by area</p>
            </div>
          </div>
          <button
            onClick={closeModal}
            className="text-gray-400 hover:text-white transition-colors p-1 rounded-md hover:bg-slate-700"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {/* Current location display */}
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 flex items-center gap-3">
            <MapPin size={16} className="text-orange-500 flex-shrink-0" />
            <p className="text-sm text-orange-800">
              Currently delivering to <span className="font-bold">{location.city} {location.zipCode}</span>
            </p>
          </div>

          {/* City input */}
          <div>
            <label htmlFor="location-city" className="block text-sm font-medium text-gray-700 mb-1.5">
              City
            </label>
            <input
              id="location-city"
              type="text"
              value={city}
              onChange={(e) => { setCity(e.target.value); setError(""); }}
              onKeyDown={handleKeyDown}
              placeholder="e.g. Tirupati, New York, London"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all"
            />
          </div>

          {/* Postal code input */}
          <div>
            <label htmlFor="location-zip" className="block text-sm font-medium text-gray-700 mb-1.5">
              Postal / PIN / ZIP Code
            </label>
            <input
              id="location-zip"
              type="text"
              value={zipCode}
              onChange={(e) => { setZipCode(e.target.value); setError(""); }}
              onKeyDown={handleKeyDown}
              placeholder="e.g. 517501, 10001, SW1A 1AA"
              maxLength={10}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-500 text-sm bg-red-50 px-3 py-2 rounded-lg">{error}</p>
          )}

          {/* Apply button */}
          <button
            onClick={handleApply}
            className="w-full bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-bold py-3 rounded-lg transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
          >
            Apply
          </button>

          <p className="text-xs text-gray-400 text-center">
            Your location helps us show accurate delivery options
          </p>
        </div>
      </div>
    </div>
  );
}
