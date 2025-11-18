"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPinIcon } from "@heroicons/react/24/solid";

export default function Header() {
  const [location, setLocation] = useState("Detecting...");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      setLocation(`Lat: ${position.coords.latitude}, Lng: ${position.coords.longitude}`);
    }, () => {
      setLocation("Location Unavailable");
    });
  }, []);

  return (
    <motion.header 
      className="bg-[var(--secondary-bg)] p-4 flex justify-between items-center shadow-lg"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-2 text-[var(--text-color)]">
        <MapPinIcon className="w-6 h-6 text-red-500" />
        <span>{location}</span>
      </div>

      <h1 className="text-xl font-bold">DealBasket</h1>

      <motion.button 
        whileHover={{ scale: 1.1 }} 
        whileTap={{ scale: 0.9 }} 
        className="px-4 py-2 bg-[var(--accent-color)] text-white rounded-md"
      >
        Login
      </motion.button>
    </motion.header>
  );
}
