"use client";

import { use, useState } from "react";
import Link from "next/link";
import { Star, Check, Shield, Truck, RotateCcw, Minus, Plus } from "lucide-react";

const PRODUCTS_DATA: Record<string, any> = {
  "1": { name: "BOOST Starter Kit", price: 24.95, desc: "Erdbeere & Hanf", rating: 4.8, reviews: 127, img: "https://images.unsplash.com/photo-1610970881699-44a558dc9cc0?q=80&w=800" },
  "2": { name: "BOOST Refill", price: 11.95, desc: "Erdbeere & Hanf", rating: 4.9, reviews: 84, img: "https://images.unsplash.com/photo-1590159746766-0217036641bc?q=80&w=800" },
  "3": { name: "DRIZZLE Starter Kit", price: 14.95, desc: "Omega-3 Algenöl", rating: 4.7, reviews: 56, img: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=800" }
};

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = PRODUCTS_DATA[id] || PRODUCTS_DATA["1"];
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [flavor, setFlavor] = useState("Erdbeere & Hanf");

  return (
    <div className="bg-background min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Gallery */}
          <div className="space-y-6">
            <div className="aspect-square bg-white rounded-3xl overflow-hidden shadow-sm border border-primary/5">
              <div className="w-full h-full bg-cover bg-center transition-transform hover:scale-105 duration-700" style={{ backgroundImage: `url(${product.img})` }} />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="aspect-square bg-white rounded-xl overflow-hidden border border-primary/10 cursor-pointer hover:border-secondary transition-colors">
                  <div className="w-full h-full bg-cover bg-center opacity-60 hover:opacity-100 transition-opacity" style={{ backgroundImage: `url(${product.img})` }} />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="flex flex-col">
            <nav className="text-sm text-foreground/40 mb-6 flex gap-2">
              <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
              <span>/</span>
              <span className="text-foreground/80">{product.name}</span>
            </nav>

            <h1 className="font-serif text-4xl md:text-5xl mb-2">{product.name}</h1>
            <p className="text-xl text-foreground/60 mb-6">{product.desc}</p>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex text-secondary">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill={i < 4 ? "currentColor" : "none"} stroke="currentColor" />)}
              </div>
              <span className="text-sm font-bold text-foreground/40">{product.rating}/5 ({product.reviews} Bewertungen)</span>
            </div>

            <p className="text-3xl font-bold mb-8">{product.price.toFixed(2)}€</p>

            <div className="space-y-8 mb-10">
              {/* Flavor Selection */}
              <div>
                <label className="block text-sm font-bold mb-4 uppercase tracking-widest text-foreground/60">Geschmacksrichtung</label>
                <div className="flex flex-wrap gap-3">
                  {["Erdbeere & Hanf", "Kakao & Kokos", "Beeren-Mix"].map(f => (
                    <button 
                      key={f}
                      onClick={() => setFlavor(f)}
                      className={`px-6 py-2 rounded-full border-2 transition-all text-sm font-medium ${flavor === f ? "border-primary bg-primary text-white" : "border-primary/10 hover:border-primary/30"}`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex items-center gap-4">
                <div className="flex items-center border-2 border-primary/10 rounded-full px-4 py-2">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-1 hover:text-primary transition-colors"><Minus size={18} /></button>
                  <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-1 hover:text-primary transition-colors"><Plus size={18} /></button>
                </div>
                <button className="flex-grow bg-primary text-white py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all transform hover:scale-[1.02] active:scale-100 shadow-lg">
                  In den Warenkorb
                </button>
              </div>

              <button className="w-full bg-secondary/10 border-2 border-secondary text-primary py-4 rounded-full font-bold text-lg hover:bg-secondary/20 transition-all">
                Als Abo kaufen & 15% sparen
              </button>
            </div>

            {/* Features list */}
            <ul className="space-y-4 pt-8 border-t border-primary/10">
              <li className="flex items-center gap-3 text-sm font-medium text-foreground/70"><Check size={18} className="text-secondary" /> Versandkostenfrei ab 50€</li>
              <li className="flex items-center gap-3 text-sm font-medium text-foreground/70"><Shield size={18} className="text-secondary" /> 30 Tage Geld-zurück-Garantie</li>
              <li className="flex items-center gap-3 text-sm font-medium text-foreground/70"><Truck size={18} className="text-secondary" /> Lieferung in 2-3 Werktagen</li>
            </ul>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-24">
          <div className="flex border-b border-primary/10 overflow-x-auto">
            {["Beschreibung", "Inhaltsstoffe", "Anwendung", "Bewertungen"].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`px-8 py-4 font-serif text-lg whitespace-nowrap transition-all border-b-2 ${activeTab === tab.toLowerCase() ? "border-primary text-primary" : "border-transparent text-foreground/40 hover:text-primary"}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="py-12 max-w-3xl">
            {activeTab === "beschreibung" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <h3 className="text-2xl font-serif">Ein Teelöffel. 100% Tagesbedarf.</h3>
                <p className="text-foreground/70 leading-relaxed text-lg">
                  VITAFLAVOR BOOST ist das erste Nährstoff-Topping, das Vitamine unsichtbar in dein Essen integriert. 
                  Einfach auf Müsli, Porridge, Smoothie-Bowl oder Joghurt streuen – fertig.
                </p>
                <ul className="space-y-2 list-disc list-inside text-foreground/70">
                  <li>Mikroverkapselte Vitamine (geschmacksneutral)</li>
                  <li>Klinisch präzise Dosierung (1 TL = 100% NRV)</li>
                  <li>Hitzestabil bis 160°C (auch zum Backen)</li>
                  <li>100% vegan, ohne Zusatzstoffe</li>
                </ul>
              </div>
            )}
            
            {activeTab === "inhaltsstoffe" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <p className="font-bold uppercase tracking-widest text-sm text-foreground/40">Zutatenliste</p>
                <p className="text-foreground/70 leading-relaxed">
                  Gefriergetrocknete Erdbeeren (30%), geschälte Hanfsamen (20%), Vitamin-Mineral-Premix* (15%), Kokos-Chips (10%), ...
                </p>
                <p className="text-sm text-foreground/50 italic">
                  *Enthält: Methylcobalamin (Vitamin B12), Cholecalciferol (Vitamin D3 aus Flechten), Folsäure, Selen, Jod
                </p>
              </div>
            )}

            {activeTab === "anwendung" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <ol className="space-y-4">
                  <li className="flex gap-4"><span className="font-serif text-2xl text-secondary">01.</span> <span className="text-foreground/70 pt-1">Schüttle die Dose vor Gebrauch leicht durch.</span></li>
                  <li className="flex gap-4"><span className="font-serif text-2xl text-secondary">02.</span> <span className="text-foreground/70 pt-1">Streue 1 gestrichenen Teelöffel (5g) auf dein Essen.</span></li>
                  <li className="flex gap-4"><span className="font-serif text-2xl text-secondary">03.</span> <span className="text-foreground/70 pt-1">Genieße deine Mahlzeit – ohne Geschmacksveränderung.</span></li>
                </ol>
              </div>
            )}

            {activeTab === "bewertungen" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                {[
                  { name: "Sarah M.", date: "vor 2 Wochen", text: "Endlich eine Lösung für meine morgendliche Routine. Schmeckt wirklich nach nichts!" },
                  { name: "Lukas K.", date: "vor 1 Monat", text: "Die Blutwerte beim Arzt waren zum ersten Mal seit Jahren wieder perfekt." }
                ].map((rev, i) => (
                  <div key={i} className="border-b border-primary/5 pb-8 last:border-0">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-bold">{rev.name}</span>
                      <span className="text-xs text-foreground/40 uppercase font-bold tracking-widest">{rev.date}</span>
                    </div>
                    <div className="flex text-secondary mb-3">
                      {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                    </div>
                    <p className="text-foreground/70 leading-relaxed">{rev.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
