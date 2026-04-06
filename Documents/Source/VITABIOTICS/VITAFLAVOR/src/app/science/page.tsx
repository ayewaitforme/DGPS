"use client";

import { motion } from "framer-motion";
import { Beaker, ShieldCheck, Microscope, Zap } from "lucide-react";

export default function SciencePage() {
  const steps = [
    {
      title: "Schritt 1: Spray-Drying",
      desc: "Die Vitamine werden in winzige Tröpfchen zerstäubt und in eine Schutzschicht aus pflanzlichem Protein eingeschlossen.",
      icon: <Zap size={32} />,
    },
    {
      title: "Schritt 2: Geschmacks-Masking",
      desc: "Eine zweite Schicht aus Beta-Cyclodextrin bindet die Geschmacksmoleküle – das Vitamin wird geschmacksneutral.",
      icon: <ShieldCheck size={32} />,
    },
    {
      title: "Schritt 3: Freisetzung im Magen",
      desc: "Erst im Magen löst sich die Kapsel durch die Magensäure – die Vitamine werden dort freigesetzt, wo sie aufgenommen werden.",
      icon: <Beaker size={32} />,
    },
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="py-24 px-6 text-center max-w-4xl mx-auto">
        <h1 className="font-serif text-4xl md:text-6xl mb-8">Wie funktioniert VITAFLAVOR?</h1>
        <p className="text-xl text-foreground/70 leading-relaxed">
          "Wir nutzen Mikroverkapselung – die gleiche Technologie, die NASA für Astronautennahrung entwickelt hat. Hier ist, wie sie funktioniert."
        </p>
      </section>

      {/* Process Section */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-32">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-16 md:gap-32`}
              >
                <div className="flex-1 space-y-6">
                  <div className="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center">
                    {step.icon}
                  </div>
                  <h2 className="font-serif text-3xl md:text-4xl">{step.title}</h2>
                  <p className="text-lg text-foreground/70 leading-relaxed">{step.desc}</p>
                </div>
                <div className="flex-1 w-full aspect-square bg-background rounded-3xl relative overflow-hidden group">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div 
                      animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                      className="w-48 h-48 bg-primary/10 rounded-full flex items-center justify-center"
                    >
                      <div className="w-32 h-32 bg-secondary/20 rounded-full border-4 border-white shadow-xl flex items-center justify-center">
                        <div className="w-8 h-8 bg-primary rounded-full shadow-lg" />
                      </div>
                    </motion.div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lab / Certificates */}
      <section className="py-24 px-6 bg-primary text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl text-center mb-16">Qualität, die messbar ist</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Microscope size={40} />, title: "HPLC-Analyse", desc: "Jede Charge wird im akkreditierten Labor auf exakten Vitamingehalt geprüft." },
              { icon: <ShieldCheck size={40} />, title: "Mikrobiologische Prüfung", desc: "Keimzahl, Salmonellen, E.Coli – alle Werte liegen strikt unter den EU-Grenzwerten." },
              { icon: <Zap size={40} />, title: "Hitzestabilität", desc: "Getestet bis 160°C – unsere Toppings behalten ihre volle Wirkung auch beim Backen." }
            ].map((feature, i) => (
              <div key={i} className="space-y-4 p-8 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-secondary">{feature.icon}</div>
                <h3 className="text-2xl font-bold">{feature.title}</h3>
                <p className="text-white/70">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Science FAQ */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl text-center mb-12">Wissenschaftliche FAQs</h2>
          <div className="space-y-4">
            {[
              { q: "Warum schmeckt man die Vitamine nicht?", a: "Durch die Ummantelung mit Beta-Cyclodextrin werden die Geschmacksmoleküle physisch gebunden und können erst im Magen freigesetzt werden." },
              { q: "Wie hoch ist die Bioverfügbarkeit?", a: "Die Bioverfügbarkeit ist identisch zu herkömmlichen Kapseln, da die Schutzschicht im Magen innerhalb von 15-20 Minuten vollständig aufgelöst wird." },
              { q: "Ist das sicher für Kinder?", a: "Ja, absolut. Unsere Inhaltsstoffe sind rein pflanzlich und laborgeprüft. Die Technologie wird weltweit in der Lebensmittelindustrie eingesetzt." }
            ].map((faq, i) => (
              <details key={i} className="group bg-white rounded-2xl border border-primary/10 overflow-hidden transition-all hover:border-primary/30">
                <summary className="p-6 cursor-pointer font-bold flex items-center justify-between list-none">
                  {faq.q}
                  <ChevronDown className="transition-transform group-open:rotate-180" size={20} />
                </summary>
                <div className="p-6 pt-0 text-foreground/70 leading-relaxed border-t border-primary/5">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ChevronDown({ className, size }: { className?: string; size?: number }) {
  return (
    <svg 
      className={className} 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6"/>
    </svg>
  );
}
