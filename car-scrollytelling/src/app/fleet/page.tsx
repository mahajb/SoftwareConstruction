"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const mockCars = [
  { id: "1", brand: "Tesla", model: "Model S Plaid", year: 2024, price: 140, km: 5000, rating: 4.9, type: "Sedan", terrain: "City", image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1470&auto=format&fit=crop" },
  { id: "2", brand: "Mercedes", model: "G-Class AMG", year: 2023, price: 250, km: 12000, rating: 4.8, type: "SUV", terrain: "Offroad", image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?q=80&w=1469&auto=format&fit=crop" },
  { id: "3", brand: "Porsche", model: "Taycan Turbo S", year: 2024, price: 190, km: 2000, rating: 5.0, type: "Sports", terrain: "Highway", image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=1374&auto=format&fit=crop" },
  { id: "4", brand: "Land Rover", model: "Defender V8", year: 2022, price: 130, km: 24000, rating: 4.7, type: "SUV", terrain: "Offroad", image: "https://images.unsplash.com/photo-1605810731671-512c01831889?q=80&w=1470&auto=format&fit=crop" },
  { id: "5", brand: "BMW", model: "M8 Competition", year: 2023, price: 180, km: 8000, rating: 4.8, type: "Coupe", terrain: "Highway", image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=1469&auto=format&fit=crop" },
  { id: "6", brand: "Audi", model: "RS e-tron GT", year: 2024, price: 160, km: 3500, rating: 4.9, type: "Sedan", terrain: "City", image: "https://images.unsplash.com/photo-1614026480209-cd9934144671?q=80&w=1470&auto=format&fit=crop" },
];

export default function FleetPage() {
  const [filter, setFilter] = useState("All");
  
  const filteredCars = filter === "All" ? mockCars : mockCars.filter(c => c.terrain === filter);

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white pt-32 pb-24 px-6 md:px-12 relative overflow-hidden">
      {}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h4 className="text-sm md:text-base font-semibold tracking-[0.3em] text-white/40 uppercase mb-4">
              Explore Our Fleet
            </h4>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none text-[#0b0b0b]" style={{ WebkitTextStroke: '1px white' }}>
              CHOOSE YOUR <br /> WEAPON.
            </h1>
          </div>

          {}
          <div className="flex space-x-2 md:space-x-4 bg-white/5 p-2 rounded-full border border-white/10 backdrop-blur-md self-start md:self-auto">
            {["All", "City", "Highway", "Offroad"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat ? "bg-white text-[#0b0b0b]" : "text-white/60 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCars.map((car, index) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-[#141414] rounded-2xl overflow-hidden border border-white/5 hover:border-white/20 transition-all hover:shadow-[0_0_40px_rgba(255,255,255,0.05)]"
            >
              {}
              <div className="relative h-64 overflow-hidden">
                <Image 
                  src={car.image} 
                  alt={`${car.brand} ${car.model}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border border-white/10 flex items-center gap-1">
                  ⭐ {car.rating}
                </div>
              </div>

              {}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-black tracking-tight">{car.brand} {car.model}</h2>
                    <p className="text-white/40 text-sm mt-1">{car.year} • {car.km.toLocaleString()} km • {car.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">${car.price}</p>
                    <p className="text-white/40 text-xs uppercase tracking-wider">/ day</p>
                  </div>
                </div>

                <div className="w-full h-px bg-white/5 my-6" />

                {}
                <div className="grid grid-cols-3 gap-2 mb-6">
                  <button className="bg-white/5 hover:bg-white/10 py-2 rounded-lg text-xs font-semibold tracking-wider transition-colors">RENT</button>
                  <button className="bg-white/5 hover:bg-white/10 py-2 rounded-lg text-xs font-semibold tracking-wider transition-colors">LEASE</button>
                  <button className="bg-white/5 hover:bg-white/10 py-2 rounded-lg text-xs font-semibold tracking-wider transition-colors">BUY</button>
                </div>

                <Link href={`/fleet/${car.id}`} className="block w-full">
                  <button className="w-full bg-white text-[#0b0b0b] py-4 rounded-xl font-bold tracking-wide hover:bg-gray-200 transition-colors">
                    View Details
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
