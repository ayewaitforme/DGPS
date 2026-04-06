"use client";

import Link from "next/link";
import { ArrowRight, Star, CheckCircle2, ShieldCheck, Beaker } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-background">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/20 z-10" />
          {/* Placeholder for Cinematic Image */}
          <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1490818387583-1baba5e638af?q=80&w=2000')] bg-cover bg-center" />
        </div>
        
        <div className="relative z-20 max-w-4xl mx-auto text-center px-6">
          <h1 className="font-serif text-5xl md:text-7xl text-white mb-6 drop-shadow-lg">
            Vitamine, die <span className="italic">DU</span> schmeckst
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto drop-shadow-md">
            Ein Teelöffel auf dein Müsli. 100% Tagesbedarf an B12, D3, Omega-3. Ohne den Geschmack zu verändern.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/shop" className="bg-secondary text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105 w-full sm:w-auto">
              Jetzt entdecken
            </Link>
            <button className="bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/30 transition-all w-full sm:w-auto">
              Wie funktioniert das?
            </button>
          </div>
        </div>
      </section>

      {/* 2. Das Problem */}
      <section className="bg-primary text-white py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
            <div className="space-y-4">
              <span className="text-6xl md:text-8xl font-serif text-secondary block">92%</span>
              <p className="text-xl md:text-2xl font-medium max-w-xs mx-auto">Aller Veganer haben einen Vitamin-B12-Mangel</p>
              <p className="text-white/60 text-xs italic">*Quelle: Nationale Verzehrsstudie II</p>
            </div>
            <div className="space-y-4">
              <span className="text-6xl md:text-8xl font-serif text-secondary block">73%</span>
              <p className="text-xl md:text-2xl font-medium max-w-xs mx-auto">Der Veganer nehmen Supplements unregelmäßig</p>
              <p className="text-white/60 text-xs italic">*Quelle: Interne Umfrage 2023</p>
            </div>
          </div>
          <Link href="#solution" className="inline-flex items-center gap-2 mt-16 text-secondary hover:text-white transition-colors group text-lg font-semibold">
            Die Lösung <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* 3. Die Lösung */}
      <section id="solution" className="bg-background py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl text-center mb-16">Einfach. Wissenschaftlich. Genussvoll.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: "1", title: "Streue 1 TL auf dein Essen", desc: "Egal ob Müsli, Bowl oder Joghurt. Ein gestrichener Teelöffel genügt." },
              { step: "2", title: "Mikroverkapselung wirkt", desc: "Die Vitamine sind in einer pflanzlichen Schutzschicht eingeschlossen." },
              { step: "3", title: "100% Tagesbedarf", desc: "Erst im Magen werden die Vitamine freigesetzt. Null Eigengeschmack." }
            ].map((item, i) => (
              <div key={i} className="text-center group p-8 rounded-2xl border border-primary/10 hover:border-secondary transition-all hover:shadow-xl bg-white">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-serif mx-auto mb-6 group-hover:bg-secondary transition-colors">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-foreground/70">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/science" className="text-primary font-semibold hover:underline decoration-secondary underline-offset-4">
              Mehr zur Technologie erfahren &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Produkt-Showcase */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl mb-4">Wähle deinen BOOST</h2>
              <p className="text-foreground/60">Alle Produkte sind 100% vegan und laborgeprüft.</p>
            </div>
            <Link href="/shop" className="hidden sm:block text-primary font-semibold hover:underline">
              Alle Produkte ansehen
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "BOOST Starter Kit", price: "24,95€", desc: "Erdbeere & Hanf | 30 Portionen", img: "https://images.unsplash.com/photo-1610970881699-44a558dc9cc0?q=80&w=800" },
              { name: "BOOST Refill", price: "11,95€", desc: "Erdbeere & Hanf | 30 Portionen", img: "https://images.unsplash.com/photo-1590159746766-0217036641bc?q=80&w=800" },
              { name: "DRIZZLE Starter Kit", price: "14,95€", desc: "Omega-3 Algenöl | Neutral", img: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=800" }
            ].map((product, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-background mb-4">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url(${product.img})` }} />
                  <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-primary text-white px-6 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap">
                    In den Warenkorb
                  </button>
                </div>
                <h3 className="font-serif text-xl mb-1">{product.name}</h3>
                <p className="text-sm text-foreground/60 mb-2">{product.desc}</p>
                <p className="font-bold text-lg">{product.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Social Proof */}
      <section className="bg-background py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center gap-1 text-secondary mb-6">
            {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={24} />)}
          </div>
          <blockquote className="font-serif text-2xl md:text-3xl mb-8 leading-relaxed italic">
            "Endlich Vitamine, an die ich nicht denken muss. Schmeckt nach nichts – funktioniert perfekt. Meine Blutwerte sind nach 3 Monaten top."
          </blockquote>
          <cite className="not-italic font-bold text-primary block mb-12">
            – Sarah M., Berlin
          </cite>
          
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale transition-all hover:grayscale-0">
            <span className="font-bold text-sm tracking-widest uppercase">✓ Made in EU</span>
            <span className="font-bold text-sm tracking-widest uppercase">✓ 100% Vegan</span>
            <span className="font-bold text-sm tracking-widest uppercase">✓ Laborgeprüft</span>
          </div>
        </div>
      </section>

      {/* 6. Value Proposition */}
      <section className="bg-primary text-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl text-center mb-16">Mehr als ein Topping.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
            <div className="space-y-4">
              <CheckCircle2 size={40} className="text-secondary mx-auto md:mx-0" />
              <h3 className="text-2xl font-bold">Keine Verhaltensänderung</h3>
              <p className="text-white/70 leading-relaxed">Du musst nichts ändern. Einfach drüberstreuen über dein gewohntes Frühstück. Keine lästigen Kapseln.</p>
            </div>
            <div className="space-y-4">
              <Beaker size={40} className="text-secondary mx-auto md:mx-0" />
              <h3 className="text-2xl font-bold">Klinisch präzise dosiert</h3>
              <p className="text-white/70 leading-relaxed">1 TL = exakt 100% Tagesbedarf. Keine Über- oder Unterdosierung mehr möglich. Wissenschaftlich fundiert.</p>
            </div>
            <div className="space-y-4">
              <ShieldCheck size={40} className="text-secondary mx-auto md:mx-0" />
              <h3 className="text-2xl font-bold">Unsichtbar wirksam</h3>
              <p className="text-white/70 leading-relaxed">Die Mikroverkapselung macht Vitamine geschmacksneutral. Du schmeckst nur dein Essen, nicht die Nährstoffe.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Newsletter + Instagram */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="bg-background p-10 md:p-16 rounded-3xl">
            <h2 className="font-serif text-3xl md:text-4xl mb-4">10% auf deine erste Bestellung</h2>
            <p className="text-foreground/70 mb-8 text-lg">Plus exklusive Rezepte direkt in dein Postfach. Werde Teil der VITAFLAVOR Community.</p>
            <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Deine E-Mail" 
                className="flex-grow px-6 py-4 rounded-full border border-primary/20 focus:outline-none focus:ring-2 focus:ring-secondary text-lg"
              />
              <button className="bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-opacity-90 transition-colors text-lg">
                Anmelden
              </button>
            </form>
            <p className="text-xs text-foreground/40 mt-4 px-2">Abmeldung jederzeit möglich. Datenschutz wird bei uns groß geschrieben.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-8">
              <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400')] bg-cover" />
              </div>
              <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=400')] bg-cover" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=400')] bg-cover" />
              </div>
              <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
                <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1494390248081-4e521a5940db?q=80&w=400')] bg-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
