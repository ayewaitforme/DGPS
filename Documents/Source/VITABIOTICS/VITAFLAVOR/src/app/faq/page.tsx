"use client";

import { ChevronDown, Search } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const FAQ_DATA = [
  {
    category: "Produkt & Anwendung",
    items: [
      { q: "Wie schmeckt VITAFLAVOR?", a: "Nach den natürlichen Toppings (Erdbeere, Hanf, Kokos) – die Vitamine selbst sind komplett geschmacksneutral durch die Mikroverkapselung." },
      { q: "Kann ich zu viel nehmen?", a: "Nein. 1 Teelöffel = exakt 100% Tagesbedarf. Selbst bei 2 TL/Tag bist du weit unter den Höchstmengen (UL)." },
      { q: "Ist VITAFLAVOR für Kinder geeignet?", a: "Ja, ab 4 Jahren. Für Kinder unter 10 empfehlen wir ½ Teelöffel täglich." },
      { q: "Wie lange ist VITAFLAVOR haltbar?", a: "18 Monate ab Produktionsdatum (verschlossen). Nach Öffnen: 6 Monate." }
    ]
  },
  {
    category: "Versand & Rückgabe",
    items: [
      { q: "Wie hoch sind die Versandkosten?", a: "Innerhalb Deutschlands versenden wir ab 50€ versandkostenfrei. Darunter berechnen wir 4,90€ für den versicherten Versand mit DHL." },
      { q: "Wie lange dauert die Lieferung?", a: "In der Regel ist dein Paket innerhalb von 2-3 Werktagen bei dir." },
      { q: "Gibt es eine Geld-zurück-Garantie?", a: "Ja! Wir sind so überzeugt von VITAFLAVOR, dass wir dir eine 30-tägive Zufriedenheitsgarantie geben. Wenn es dir nicht gefällt, schick es zurück." }
    ]
  },
  {
    category: "Inhaltsstoffe & Allergene",
    items: [
      { q: "Ist VITAFLAVOR wirklich vegan?", a: "Ja, zu 100%. Auch unser Vitamin D3 wird nachhaltig aus Flechten gewonnen, nicht aus Wollfett." },
      { q: "Sind Allergene enthalten?", a: "Unsere Produkte können Spuren von Schalenfrüchten enthalten. Die genauen Inhaltsstoffe findest du auf jeder Produktseite und auf der Packung." }
    ]
  }
];

export default function FAQPage() {
  const [search, setSearch] = useState("");

  return (
    <div className="bg-background min-h-screen pb-24">
      {/* Hero */}
      <section className="bg-primary text-white py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className="font-serif text-4xl md:text-6xl">Häufige Fragen</h1>
          <p className="text-white/70 text-lg">Alles, was du über VITAFLAVOR wissen musst.</p>
          <div className="relative max-w-xl mx-auto mt-12">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-primary" size={20} />
            <input 
              type="text" 
              placeholder="Wonach suchst du?" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white text-primary rounded-full px-14 py-4 text-lg focus:outline-none focus:ring-4 focus:ring-secondary/20 shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto space-y-16">
          {FAQ_DATA.map((cat, i) => (
            <div key={i} className="space-y-6">
              <h2 className="font-serif text-2xl md:text-3xl border-b border-primary/10 pb-4">{cat.category}</h2>
              <div className="space-y-4">
                {cat.items.filter(item => item.q.toLowerCase().includes(search.toLowerCase()) || item.a.toLowerCase().includes(search.toLowerCase())).map((item, j) => (
                  <details key={j} className="group bg-white rounded-2xl border border-primary/5 overflow-hidden transition-all hover:border-primary/20 shadow-sm">
                    <summary className="p-6 cursor-pointer font-bold flex items-center justify-between list-none">
                      {item.q}
                      <ChevronDown className="text-secondary transition-transform group-open:rotate-180" size={20} />
                    </summary>
                    <div className="p-6 pt-0 text-foreground/70 leading-relaxed border-t border-primary/5">
                      {item.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still have questions? */}
      <section className="px-6">
        <div className="max-w-3xl mx-auto bg-secondary/10 rounded-3xl p-12 text-center space-y-6">
          <h2 className="font-serif text-3xl">Noch Fragen offen?</h2>
          <p className="text-foreground/70">Unser Team ist für dich da. Schreib uns einfach eine E-Mail.</p>
          <Link href="mailto:kontakt@vitaflavor.de" className="inline-block bg-primary text-white px-10 py-4 rounded-full font-bold hover:bg-opacity-90 transition-all">
            Kontakt aufnehmen
          </Link>
        </div>
      </section>
    </div>
  );
}
