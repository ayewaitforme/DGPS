"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, SlidersHorizontal, ChevronDown } from "lucide-react";

const PRODUCTS = [
  { id: "1", name: "BOOST Starter Kit", price: 24.95, desc: "Erdbeere & Hanf", rating: 4.8, reviews: 127, type: "Topping", format: "Starter Kit", img: "https://images.unsplash.com/photo-1610970881699-44a558dc9cc0?q=80&w=800" },
  { id: "2", name: "BOOST Refill", price: 11.95, desc: "Erdbeere & Hanf", rating: 4.9, reviews: 84, type: "Topping", format: "Refill", img: "https://images.unsplash.com/photo-1590159746766-0217036641bc?q=80&w=800" },
  { id: "3", name: "DRIZZLE Starter Kit", price: 14.95, desc: "Omega-3 Algenöl", rating: 4.7, reviews: 56, type: "Öl", format: "Starter Kit", img: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=800" },
  { id: "4", name: "BOOST Bundle", price: 34.95, desc: "3x Refill (Mix)", rating: 5.0, reviews: 32, type: "Topping", format: "Bundle", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800" },
  { id: "5", name: "BOOST Starter Kit", price: 24.95, desc: "Kakao & Kokos", rating: 4.6, reviews: 91, type: "Topping", format: "Starter Kit", img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800" },
  { id: "6", name: "DRIZZLE Refill", price: 9.95, desc: "Omega-3 Algenöl", rating: 4.8, reviews: 18, type: "Öl", format: "Refill", img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800" }
];

export default function ShopPage() {
  const [filterType, setFilterType] = useState<string[]>([]);
  const [filterFormat, setFilterFormat] = useState<string[]>([]);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const toggleFilter = (set: React.Dispatch<React.SetStateAction<string[]>>, val: string) => {
    set(prev => prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]);
  };

  const filteredProducts = PRODUCTS.filter(p => {
    if (filterType.length > 0 && !filterType.includes(p.type)) return false;
    if (filterFormat.length > 0 && !filterFormat.includes(p.format)) return false;
    return true;
  });

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-12">
          
          {/* Sidebar / Filters */}
          <aside className={isMobileFilterOpen ? "fixed inset-0 z-50 bg-white p-6 md:relative md:bg-transparent md:p-0" : "hidden md:block w-64 flex-shrink-0"}>
            <div className="flex items-center justify-between mb-8 md:hidden">
              <h2 className="text-2xl font-serif">Filter</h2>
              <button onClick={() => setIsMobileFilterOpen(false)} className="text-primary font-bold">Schließen</button>
            </div>

            <div className="space-y-10">
              {/* Type Filter */}
              <div>
                <h3 className="font-serif text-lg font-bold mb-4 flex items-center justify-between">
                  Produkttyp <ChevronDown size={16} />
                </h3>
                <div className="space-y-2">
                  {["Topping", "Öl"].map(type => (
                    <label key={type} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={filterType.includes(type)}
                        onChange={() => toggleFilter(setFilterType, type)}
                        className="w-5 h-5 border-2 border-primary/20 rounded accent-primary"
                      />
                      <span className="text-foreground/80 group-hover:text-primary transition-colors">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Format Filter */}
              <div>
                <h3 className="font-serif text-lg font-bold mb-4 flex items-center justify-between">
                  Format <ChevronDown size={16} />
                </h3>
                <div className="space-y-2">
                  {["Starter Kit", "Refill", "Bundle"].map(format => (
                    <label key={format} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={filterFormat.includes(format)}
                        onChange={() => toggleFilter(setFilterFormat, format)}
                        className="w-5 h-5 border-2 border-primary/20 rounded accent-primary"
                      />
                      <span className="text-foreground/80 group-hover:text-primary transition-colors">{format}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter Placeholder */}
              <div>
                <h3 className="font-serif text-lg font-bold mb-4">Preis</h3>
                <input type="range" className="w-full accent-primary" min="0" max="50" />
                <div className="flex justify-between text-xs text-foreground/40 mt-2">
                  <span>0€</span>
                  <span>50€</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-grow">
            {/* Header / Sort */}
            <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-4">
              <h1 className="font-serif text-3xl md:text-4xl">Unser Shop</h1>
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <button 
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="md:hidden flex items-center justify-center gap-2 border border-primary/20 px-6 py-2 rounded-full text-sm font-bold flex-grow"
                >
                  <SlidersHorizontal size={16} /> Filter
                </button>
                <div className="relative flex-grow sm:flex-grow-0">
                  <select className="appearance-none bg-white border border-primary/10 px-6 py-2 pr-10 rounded-full text-sm font-medium focus:outline-none focus:ring-1 focus:ring-primary w-full">
                    <option>Sortieren: Beliebtheit</option>
                    <option>Preis: aufsteigend</option>
                    <option>Preis: absteigend</option>
                    <option>Neuheiten</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-primary pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts.map(product => (
                <div key={product.id} className="group flex flex-col">
                  <Link href={`/product/${product.id}`} className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white mb-4 block">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url(${product.img})` }} />
                    {product.format === "Bundle" && (
                      <span className="absolute top-4 left-4 bg-secondary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">Best Value</span>
                    )}
                  </Link>
                  <div className="flex-grow">
                    <div className="flex items-center gap-1 text-secondary mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} stroke="currentColor" />
                      ))}
                      <span className="text-[10px] text-foreground/40 font-bold ml-1">({product.reviews})</span>
                    </div>
                    <Link href={`/product/${product.id}`} className="block">
                      <h3 className="font-serif text-xl mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
                    </Link>
                    <p className="text-sm text-foreground/60 mb-3">{product.desc}</p>
                    <p className="font-bold text-lg mb-4">{product.price.toFixed(2)}€</p>
                  </div>
                  <button className="w-full bg-primary text-white py-3 rounded-full font-bold hover:bg-opacity-90 transition-all transform hover:-translate-y-0.5 active:translate-y-0">
                    In den Warenkorb
                  </button>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-24">
                <p className="text-xl text-foreground/40 font-serif">Keine Produkte gefunden, die deinen Filtern entsprechen.</p>
                <button 
                  onClick={() => { setFilterType([]); setFilterFormat([]); }}
                  className="mt-6 text-primary font-bold hover:underline"
                >
                  Alle Filter zurücksetzen
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
