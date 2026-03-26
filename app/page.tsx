"use client";

import Banner from "@/components/Banner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-black min-h-screen">
      
      <Banner />

      <div className="text-center py-20">
        <h1 className="text-4xl font-bold">
          Bienvenido a NextFLIX 🎬
        </h1>
        <p className="text-gray-600 mt-4">
          Administra tus series favoritas con NextFLIX
        </p>
      </div>

      
    </div>
  );
}