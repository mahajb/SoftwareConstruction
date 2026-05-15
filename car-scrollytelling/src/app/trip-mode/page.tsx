"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";


const mockCars = [
  { id: "1", brand: "Tesla", model: "Model S Plaid", year: 2024, price: 140, km: 5000, rating: 4.9, type: "Sedan", terrain: "City", image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1470&auto=format&fit=crop" },
  { id: "2", brand: "Mercedes", model: "G-Class AMG", year: 2023, price: 250, km: 12000, rating: 4.8, type: "SUV", terrain: "Offroad", image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?q=80&w=1469&auto=format&fit=crop" },
  { id: "3", brand: "Porsche", model: "Taycan Turbo S", year: 2024, price: 190, km: 2000, rating: 5.0, type: "Sports", terrain: "Highway", image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=1374&auto=format&fit=crop" },
];

export default function TripModePage() {
  const [step, setStep] = useState(1);
  const [terrain, setTerrain] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [recommended, setRecommended] = useState<any[]>([]);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    // Simulate AI calculation delay
    setTimeout(() => {
      setIsAnalyzing(false);
      setStep(3);
      // Mock logic: just filter by terrain loosely or return everything if none match
      const results = mockCars.filter(c => c.terrain === terrain);
      setRecommended(results.length > 0 ? results : mockCars);
    }, 2000);
  };

  return (
    // Unique Theme: Deep slate/blue gradient instead of pure black
    <main className="min-h-screen bg-gradient-to-br from-[#0f172a] to-[#020617] text-white pt-32 pb-24 px-6 md:px-12 relative overflow-hidden">
      
      {}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        
        {step === 1 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/20 text-indigo-300 text-sm font-bold tracking-widest uppercase mb-8 border border-indigo-500/30">
              Trip Mode Active
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
              LET AI DESIGN <br/>YOUR JOURNEY.
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12">
              Tell us where you are going and who is coming with you. Our intelligent algorithm will pair you with the ultimate machine for the terrain.
            </p>
            <button 
              onClick={() => setStep(2)}
              className="bg-white text-[#0f172a] px-12 py-5 rounded-full font-bold text-lg tracking-wide hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.2)]"
            >
              Start Configuration
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="text-left bg-white/5 p-8 md:p-12 rounded-3xl backdrop-blur-xl border border-white/10 shadow-2xl">
            <h2 className="text-3xl font-black tracking-tight mb-8">Mission Parameters</h2>
            
            <div className="space-y-8">
              <div>
                <label className="block text-slate-400 text-sm font-bold uppercase tracking-widest mb-4">Select Terrain</label>
                <div className="grid grid-cols-3 gap-4">
                  {["City", "Highway", "Offroad"].map(t => (
                    <button 
                      key={t}
                      onClick={() => setTerrain(t)}
                      className={`py-4 rounded-xl font-semibold transition-all border ${terrain === t ? 'bg-indigo-500 border-indigo-400 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)]' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-sm font-bold uppercase tracking-widest mb-4">Passengers</label>
                <div className="flex items-center space-x-6">
                  <button onClick={() => setPassengers(Math.max(1, passengers - 1))} className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-2xl font-light">-</button>
                  <span className="text-4xl font-black w-8 text-center">{passengers}</span>
                  <button onClick={() => setPassengers(Math.min(7, passengers + 1))} className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-2xl font-light">+</button>
                </div>
              </div>
            </div>

            <div className="mt-12 flex justify-end">
              <button 
                onClick={handleAnalyze}
                disabled={!terrain || isAnalyzing}
                className="bg-indigo-500 text-white px-10 py-4 rounded-xl font-bold tracking-wide hover:bg-indigo-400 transition-all disabled:opacity-50 flex items-center gap-3"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ANALYZING...
                  </>
                ) : (
                  "FIND MY WEAPON"
                )}
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <h2 className="text-4xl font-black tracking-tight mb-4">Optimum Matches Found</h2>
            <p className="text-indigo-400 font-medium tracking-wide mb-12">Calibrated for {terrain} • {passengers} Passengers</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {recommended.map((car, index) => (
                <div key={car.id} className="bg-white/5 rounded-2xl overflow-hidden border border-white/10 relative group">
                  <div className="absolute top-4 right-4 z-20 bg-indigo-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    {index === 0 ? "98% MATCH" : "94% MATCH"}
                  </div>
                  <div className="relative h-56 overflow-hidden">
                    <Image src={car.image} alt={car.model} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-black">{car.brand} {car.model}</h3>
                    <p className="text-slate-400 text-sm mt-2">{car.type} • {car.rating} Rating</p>
                    <div className="mt-6 flex justify-between items-center">
                      <span className="text-xl font-bold">${car.price}<span className="text-sm font-normal text-slate-500">/day</span></span>
                      <Link href={`/fleet/${car.id}`}>
                        <button className="bg-white text-slate-900 px-6 py-2 rounded-lg font-bold text-sm hover:bg-indigo-500 hover:text-white transition-colors">Select</button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <button onClick={() => setStep(2)} className="mt-12 text-slate-400 hover:text-white transition-colors text-sm font-bold tracking-widest uppercase">
              ← Reconfigure Parameters
            </button>
          </motion.div>
        )}
      </div>
    </main>
  );
}
