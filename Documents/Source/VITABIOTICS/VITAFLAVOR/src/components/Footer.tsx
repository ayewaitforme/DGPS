"use client";

import Link from "next/link";
import { Instagram, Music2 } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-16 pb-8 px-6 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand & Mission */}
        <div className="space-y-4">
          <Link href="/" className="font-serif text-3xl font-bold tracking-tight">
            VITAFLAVOR
          </Link>
          <p className="text-white/80 max-w-xs text-sm leading-relaxed">
            Vitamine, die DU schmeckst. Wir machen Supplementierung unsichtbar und genussvoll.
          </p>
          <div className="flex gap-4 pt-2">
            <Link href="https://instagram.com" className="hover:text-secondary transition-colors">
              <Instagram size={20} />
            </Link>
            <Link href="https://tiktok.com" className="hover:text-secondary transition-colors">
              <Music2 size={20} />
            </Link>
          </div>
        </div>

        {/* Navigation */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-semibold">Shop & Mehr</h4>
          <ul className="space-y-2">
            <li><Link href="/shop" className="text-white/80 hover:text-white transition-colors">Alle Produkte</Link></li>
            <li><Link href="/about" className="text-white/80 hover:text-white transition-colors">Über uns</Link></li>
            <li><Link href="/science" className="text-white/80 hover:text-white transition-colors">Die Technologie</Link></li>
            <li><Link href="/faq" className="text-white/80 hover:text-white transition-colors">Häufige Fragen</Link></li>
          </ul>
        </div>

        {/* Legal */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-semibold">Rechtliches</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/legal/impressum" className="text-white/80 hover:text-white transition-colors">Impressum</Link></li>
            <li><Link href="/legal/datenschutz" className="text-white/80 hover:text-white transition-colors">Datenschutz</Link></li>
            <li><Link href="/legal/agb" className="text-white/80 hover:text-white transition-colors">AGB</Link></li>
            <li><Link href="/legal/widerruf" className="text-white/80 hover:text-white transition-colors">Widerruf</Link></li>
          </ul>
        </div>

        {/* Newsletter Snippet */}
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-semibold">Bleib informiert</h4>
          <p className="text-white/80 text-sm">Erhalte 10% auf deine erste Bestellung.</p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Deine E-Mail" 
              className="bg-white/10 border border-white/20 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-secondary w-full"
            />
            <button className="bg-secondary text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-opacity-90 transition-colors">
              Anmelden
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 pt-8 text-center text-white/60 text-xs">
        <p>&copy; {currentYear} VITAFLAVOR GbR. Alle Rechte vorbehalten.</p>
        <p className="mt-2 flex items-center justify-center gap-4">
          <span>Made in EU</span>
          <span>✓ Vegan</span>
          <span>✓ Laborgeprüft</span>
        </p>
      </div>
    </footer>
  );
}
