"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface LocationData {
  city: string;
  zipCode: string;
}

interface LocationContextType {
  location: LocationData;
  setLocation: (city: string, zipCode: string) => void;
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const DEFAULT_LOCATION: LocationData = {
  city: "New York",
  zipCode: "10001",
};

const STORAGE_KEY = "vmax_location";

const LocationContext = createContext<LocationContextType>({
  location: DEFAULT_LOCATION,
  setLocation: () => {},
  isModalOpen: false,
  openModal: () => {},
  closeModal: () => {},
});

export function LocationProvider({ children }: { children: ReactNode }) {
  const [location, setLocationState] = useState<LocationData>(DEFAULT_LOCATION);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as LocationData;
        if (parsed.city && parsed.zipCode) {
          setLocationState(parsed);
        }
      }
    } catch {
      // Ignore parse errors
    }
    setIsLoaded(true);
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(location));
    }
  }, [location, isLoaded]);

  const setLocation = (city: string, zipCode: string) => {
    setLocationState({ city: city.trim(), zipCode: zipCode.trim() });
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <LocationContext.Provider
      value={{ location, setLocation, isModalOpen, openModal, closeModal }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  return useContext(LocationContext);
}
