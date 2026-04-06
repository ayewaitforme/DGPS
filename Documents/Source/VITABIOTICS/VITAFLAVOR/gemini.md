# instructions.md für VITAFLAVOR Website

```markdown
# VITAFLAVOR Website - Entwicklungs-Anweisungen

## Projekt-Übersicht

VITAFLAVOR ist ein Premium-D2C-Startup für funktionelle Lebensmittel, das Vitamine und Nährstoffe in Form von geschmacksneutralen Toppings und Würzölen verkauft. Die Zielgruppe sind gesundheitsbewusste Veganer und Vegetarier (25-40 Jahre), die eine Alternative zu klassischen Supplements suchen.

**Kernaussage:** "Vitamine, die DU schmeckst" – Vitamine werden unsichtbar in das tägliche Essen integriert, ohne Geschmacksveränderung.

---

## Markenidentität

### Design-Ästhetik
- **Stil:** Premium, clean, wissenschaftlich fundiert, aber warm und zugänglich
- **Vorbild-Brands:** Athletic Greens, YLUMI, Oatsome, Ritual Vitamins
- **NICHT wie:** Billig-Supplement-Shops, aggressive Fitness-Brands, Wellness-Esoterik

### Farbpalette
```
Primärfarben:
- Deep Forest Green: #4A5D4F (Hauptfarbe, Seriosität + Natur)
- Warm Cream: #F5F1E8 (Hintergrund, Premium-Feeling)
- Soft Gold: #D4AF37 (Akzente, Highlights)

Sekundärfarben:
- Pure White: #FFFFFF (Kontrast, Klarheit)
- Charcoal: #2C2C2C (Text, Eleganz)
- Sage Green: #8A9B8E (Soft-Akzente)
```

### Typografie
```
Headlines: "Orpheus Pro" oder "Freight Display" (Serif, elegant)
Body Text: "Inter" oder "Manrope" (Sans-Serif, modern, lesbar)
CTAs: "Inter Semi-Bold" (klar, direkt)
```

### Tone of Voice
- **Direkt, aber warm:** "Du" statt "Sie"
- **Wissenschaftlich, aber verständlich:** Keine Fachbegriffe ohne Erklärung
- **Selbstbewusst, aber nicht arrogant:** "Das erste Produkt seiner Art" ✅ / "Das beste Produkt der Welt" ❌
- **Nutzenorientiert:** Fokus auf "Was bringt es dir?" statt Features

**Beispiel-Sätze:**
- ✅ "Ein Teelöffel. 100% Tagesbedarf. Null Gedanken."
- ✅ "Vitamine sollen nicht geschluckt werden. Sie sollen genossen werden."
- ❌ "Revolutionäres Super-Food mit Bio-Certified Premium-Extracts"

---

## Website-Struktur

### Pflichtseiten

#### 1. Homepage (/)
**Ziel:** Sofort klarmachen, was VITAFLAVOR ist und warum es wichtig ist.

**Sektionen:**
1. **Hero Section**
   - Headline: "Vitamine, die DU schmeckst"
   - Subheadline: "Ein Teelöffel auf dein Müsli. 100% Tagesbedarf an B12, D3, Omega-3. Ohne den Geschmack zu verändern."
   - CTA: "Jetzt entdecken" (scrollt zu Produkten) + "Wie funktioniert das?" (öffnet Video/Modal)
   - Bild: Bowl von oben, Hand streut BOOST-Pulver drüber (cinematisch, warmtonig)

2. **Das Problem** (Dunkelgrüner Hintergrund, weiße Schrift)
   - Zwei große Zahlen nebeneinander:
     ```
     92%                           73%
     Aller Veganer haben einen     Der Veganer nehmen
     Vitamin-B12-Mangel            Supplements unregelmäßig
     ```
   - Unter jeder Zahl: Mini-Quellenangabe (hover für Details)
   - CTA: "Die Lösung →" (scrollt weiter)

3. **Die Lösung** (Cremefarbener Hintergrund)
   - 3-Schritt-Animation:
     ```
     Schritt 1: "Streue 1 TL auf dein Essen"
     Schritt 2: "Die Mikroverkapselung löst sich unsichtbar"
     Schritt 3: "100% Tagesbedarf – ohne Geschmack"
     ```
   - Interaktiv: Hover über jeden Schritt zeigt detaillierte Grafik
   - CTA: "Wie wir das machen" (Link zu /science)

4. **Produkt-Showcase**
   - Drei Karten nebeneinander:
     ```
     ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
     │ BOOST           │  │ BOOST           │  │ DRIZZLE         │
     │ Starter Kit     │  │ Refill          │  │ Starter Kit     │
     │                 │  │                 │  │                 │
     │ [Produktbild]   │  │ [Produktbild]   │  │ [Produktbild]   │
     │                 │  │                 │  │                 │
     │ 24,95€          │  │ 11,95€          │  │ 14,95€          │
     │                 │  │                 │  │                 │
     │ [In den Warenkorb] │ [In den Warenkorb] │ [In den Warenkorb] │
     └─────────────────┘  └─────────────────┘  └─────────────────┘
     ```
   - Bei Hover: Kurze Animation, sanfter Glow-Effekt

5. **Social Proof** (Weiß/Creme Hintergrund)
   - Testimonial-Slider mit 3-5 Kundenaussagen
   - Format:
     ```
     "Endlich Vitamine, an die ich nicht denken muss. 
      Schmeckt nach nichts – funktioniert perfekt."
     
     – Sarah M., Berlin
     [5 Sterne]
     ```
   - Darunter: Trust-Badges:
     ```
     [✓ Made in EU] [✓ Vegan] [✓ Laborgeprüft] [✓ Ohne Zusatzstoffe]
     ```

6. **Value Proposition** (Dunkelgrün, weiße Schrift)
   - Headline: "Mehr als ein Topping. Eine neue Art zu supplementieren."
   - Drei Spalten:
     ```
     Keine Verhaltens-       Klinisch präzise        Unsichtbar
     änderung nötig          dosiert                 wirksam
     
     Du musst nichts         1 TL = exakt 100%       Mikroverkapselung
     ändern. Einfach         Tagesbedarf. Keine      macht Vitamine
     drüberstreuen.          Über- oder Unter-       geschmacksneutral.
                             dosierung möglich.
     ```

7. **Newsletter + Instagram** (Creme Hintergrund)
   - Links: Newsletter-Signup
     ```
     "10% auf deine erste Bestellung + 
      exklusive Rezepte direkt in dein Postfach"
     
     [E-Mail eingeben] [Anmelden]
     ```
   - Rechts: Instagram-Feed (4-6 neueste Posts embedded)

8. **Footer**
   - Navigation: Shop | Über uns | Science | FAQ | Kontakt
   - Rechtliches: Impressum | Datenschutz | AGB | Widerruf
   - Social Media Icons (Instagram, TikTok)
   - Newsletter-Mini-Form

---

#### 2. Shop (/shop)

**Ziel:** Einfacher, schneller Kaufprozess mit klarem Wertversprechen.

**Layout:**
- **Filter-Sidebar (links):**
  ```
  Produkttyp:
  ☐ Topping (BOOST)
  ☐ Öl (DRIZZLE)
  
  Format:
  ☐ Starter Kit
  ☐ Refill
  ☐ Bundle
  
  Preis:
  [Slider: 0€ - 50€]
  ```

- **Produkt-Grid (rechts):**
  - 3 Spalten auf Desktop, 1 Spalte auf Mobile
  - Jede Produktkarte zeigt:
    ```
    [Produktbild – großes Foto, minimalistisch]
    
    VITAFLAVOR BOOST – Starter Kit
    Erdbeere & Hanf
    
    30 Portionen | 150g
    
    ⭐⭐⭐⭐⭐ (127 Bewertungen)
    
    24,95€
    
    [In den Warenkorb]
    ```

- **Quick-View Modal (bei Klick auf Produkt):**
  ```
  [Größeres Bild links]
  
  [Rechts:]
  VITAFLAVOR BOOST – Starter Kit
  
  Was ist drin?
  ✓ Vitamin B12 (100% NRV)
  ✓ Vitamin D3 (100% NRV)
  ✓ Folsäure (100% NRV)
  ✓ Selen (100% NRV)
  ✓ Jod (100% NRV)
  
  Geschmacksrichtung:
  [Dropdown: Erdbeere & Hanf | Kakao & Kokos | Beeren-Mix]
  
  Menge:
  [- 1 +]
  
  [In den Warenkorb] [Mehr erfahren →]
  ```

**Warenkorb (Slide-in von rechts):**
```
Dein Warenkorb

┌─────────────────────────────────┐
│ [Mini-Bild] BOOST Starter Kit   │
│             Erdbeere & Hanf     │
│             1x 24,95€           │
│                        [Entfernen]
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ [Mini-Bild] BOOST Refill        │
│             Kakao & Kokos       │
│             2x 11,95€           │
│                        [Entfernen]
└─────────────────────────────────┘

Zwischensumme:     48,85€
Versand:            4,90€
──────────────────────────
Gesamt:            53,75€

Ab 50€ versandkostenfrei! (+1,15€)

[Weiter einkaufen] [Zur Kasse →]
```

---

#### 3. Produktdetailseite (/produkt/vitaflavor-boost-starter-kit)

**Ziel:** Alle Informationen liefern, die ein Kunde braucht, um zu kaufen.

**Layout:**

**Oben (Split-Screen):**
```
Links: Produktbilder (Galerie)
- Hauptbild groß
- 3-4 Thumbnails darunter (klickbar)
- Zoom-Funktion bei Hover

Rechts: Produktinfos
┌─────────────────────────────────────┐
│ VITAFLAVOR BOOST – Starter Kit      │
│ Erdbeere & Hanf                     │
│                                     │
│ ⭐⭐⭐⭐⭐ 4.8/5 (127 Bewertungen)    │
│                                     │
│ 24,95€                              │
│                                     │
│ Geschmacksrichtung:                 │
│ [Dropdown-Auswahl]                  │
│                                     │
│ Menge:                              │
│ [- 1 +]                             │
│                                     │
│ [In den Warenkorb]                  │
│ [Als Abo kaufen & 15% sparen]       │
│                                     │
│ ✓ Versandkostenfrei ab 50€          │
│ ✓ 30 Tage Geld-zurück-Garantie      │
│ ✓ Lieferung in 2-3 Werktagen        │
└─────────────────────────────────────┘
```

**Unten (Tabs):**
```
[Beschreibung] [Inhaltsstoffe] [Anwendung] [Bewertungen]

───────────────────────────────────────────────────

[Tab: Beschreibung]
Ein Teelöffel. 100% Tagesbedarf.

VITAFLAVOR BOOST ist das erste Nährstoff-Topping, 
das Vitamine unsichtbar in dein Essen integriert. 
Einfach auf Müsli, Porridge, Smoothie-Bowl oder 
Joghurt streuen – fertig.

Was macht BOOST besonders?
• Mikroverkapselte Vitamine (geschmacksneutral)
• Klinisch präzise Dosierung (1 TL = 100% NRV)
• Hitzestabil bis 160°C (auch zum Backen)
• 100% vegan, ohne Zusatzstoffe

[Tab: Inhaltsstoffe]
Zutatenliste:
Gefriergetrocknete Erdbeeren (30%), geschälte 
Hanfsamen (20%), Vitamin-Mineral-Premix* (15%), 
Kokos-Chips (10%), ...

*Enthält: Methylcobalamin (Vitamin B12), 
Cholecalciferol (Vitamin D3 aus Flechten), 
Folsäure, Selen, Jod

Nährwerte pro Portion (5g):
Energie: 18 kcal
Fett: 0,8g
...

[Tab: Anwendung]
1. Schüttle die Dose vor Gebrauch
2. Streue 1 gestrichenen Teelöffel (5g) 
   auf dein Essen
3. Genieße – ohne Geschmacksveränderung

Perfekt für:
• Müsli & Porridge
• Smoothie-Bowls
• Joghurt & Quark
• Beim Backen (als Mehl-Ersatz anteilig)

[Tab: Bewertungen]
[Bewertungs-Widget mit Filter und Sortierung]
```

---

#### 4. Science-Seite (/science)

**Ziel:** Vertrauen durch Transparenz aufbauen – aber verständlich bleiben.

**Sektionen:**

1. **Hero:**
   ```
   Wie funktioniert VITAFLAVOR?
   
   "Wir nutzen Mikroverkapselung – die gleiche 
    Technologie, die NASA für Astronautennahrung 
    entwickelt hat. Hier ist, wie sie funktioniert."
   ```

2. **Das Verfahren (Interaktive 3-Schritt-Animation):**
   ```
   Schritt 1: Spray-Drying
   [Animation zeigt: Flüssiges Vitamin wird zerstäubt]
   
   Die Vitamine werden in winzige Tröpfchen 
   zerstäubt und in eine Schutzschicht aus 
   pflanzlichem Protein eingeschlossen.
   
   ───────────────────────────────────────
   
   Schritt 2: Geschmacks-Masking
   [Animation zeigt: Partikel wird ummantelt]
   
   Eine zweite Schicht aus Beta-Cyclodextrin 
   bindet die Geschmacksmoleküle – das Vitamin 
   wird geschmacksneutral.
   
   ───────────────────────────────────────
   
   Schritt 3: Freisetzung im Magen
   [Animation zeigt: Kapsel löst sich auf]
   
   Erst im Magen löst sich die Kapsel durch 
   die Magensäure – die Vitamine werden genau 
   dort freigesetzt, wo sie aufgenommen werden.
   ```

3. **Labortests & Zertifikate:**
   ```
   Qualität, die messbar ist
   
   [Icon] HPLC-Analyse
   Jede Charge wird im akkreditierten Labor 
   auf exakten Vitamingehalt geprüft.
   [Download: Musterzertifikat]
   
   [Icon] Mikrobiologische Prüfung
   Keimzahl, Salmonellen, E.Coli – 
   alle unter EU-Grenzwerten.
   
   [Icon] Hitzestabilität
   Getestet bis 160°C – perfekt zum Backen.
   ```

4. **FAQ (wissenschaftlich):**
   ```
   Häufige Fragen zur Technologie
   
   ▼ Warum schmeckt man die Vitamine nicht?
   ▼ Wie hoch ist die Bioverfügbarkeit?
   ▼ Können die Kapseln im Essen zerfallen?
   ▼ Ist das sicher für Kinder?
   ```

---

#### 5. Über Uns (/about)

**Ziel:** Sympathie aufbauen und die Geschichte erzählen.

**Sektionen:**

1. **Hero:**
   ```
   Wir sind drei Schüler, die ein Problem lösen wollten.
   
   [Foto: Carl, Leon, Maxi – casual, aber professionell]
   ```

2. **Die Story:**
   ```
   Es begann mit einer simplen Frage
   
   "Warum vergessen 73% der Veganer ihre Vitamine?"
   
   Carl stellte sich diese Frage, nachdem seine Schwester 
   trotz veganer Ernährung mit B12-Mangel diagnostiziert 
   wurde. Die Tabletten, die ihr der Arzt verschrieb? 
   Sie vergaß sie ständig.
   
   Also machten wir uns auf die Suche nach einer Lösung, 
   die keine Verhaltensänderung erfordert. Eine Lösung, 
   die einfach funktioniert – ohne dass man daran denken muss.
   
   18 Monate Entwicklung später: VITAFLAVOR.
   ```

3. **Das Team:**
   ```
   ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
   │ [Foto]          │  │ [Foto]          │  │ [Foto]          │
   │                 │  │                 │  │                 │
   │ Leon Schroth    │  │ Carl Paeslack   │  │ Maximilian      │
   │ CEO             │  │ CFO             │  │ Grzam           │
   │                 │  │                 │  │ COO             │
   │ "Ich glaube an  │  │ "Zahlen lügen   │  │ "Gute Produkte  │
   │  Produkte, die  │  │  nicht – und    │  │  brauchen keine │
   │  ein echtes     │  │  unser Geschäfts-│  │  Marketing-     │
   │  Problem lösen."│  │  modell ist     │  │  Tricks."       │
   │                 │  │  wasserdicht."  │  │                 │
   └─────────────────┘  └─────────────────┘  └─────────────────┘
   ```

4. **Unsere Werte:**
   ```
   Was uns wichtig ist
   
   Transparenz
   Alle Inhaltsstoffe, alle Quellen, 
   alle Testergebnisse – öffentlich.
   
   Qualität
   Keine Kompromisse bei Rohstoffen, 
   auch wenn's mehr kostet.
   
   Nachhaltigkeit
   Algenöl statt Fischöl. Glas statt Plastik. 
   Lokal statt global – wo es geht.
   ```

---

#### 6. FAQ (/faq)

**Kategorien:**
1. **Produkt & Anwendung**
2. **Versand & Rückgabe**
3. **Inhaltsstoffe & Allergene**
4. **Abo & Zahlung**

**Beispiel-FAQs:**

```
▼ Wie schmeckt VITAFLAVOR?
Nach den natürlichen Toppings (Erdbeere, Hanf, Kokos) – 
die Vitamine selbst sind komplett geschmacksneutral durch 
die Mikroverkapselung.

▼ Kann ich zu viel nehmen?
Nein. 1 Teelöffel = exakt 100% Tagesbedarf. Selbst bei 
2 TL/Tag bist du weit unter den Höchstmengen (UL).

▼ Ist VITAFLAVOR für Kinder geeignet?
Ja, ab 4 Jahren. Für Kinder unter 10 empfehlen wir 
½ Teelöffel täglich.

▼ Wie lange ist VITAFLAVOR haltbar?
18 Monate ab Produktionsdatum (verschlossen). 
Nach Öffnen: 6 Monate.
```

---

## Technische Anforderungen

### Framework & Stack
**Empfohlen:**
- **Frontend:** Next.js 14+ (React, TypeScript)
- **Styling:** Tailwind CSS
- **E-Commerce:** Shopify (Headless) oder Medusa.js
- **Hosting:** Vercel oder Netlify
- **CMS:** Sanity.io oder Contentful (für Blog/Rezepte später)

**Warum dieser Stack?**
- Next.js: SEO-optimiert, schnell, modern
- Shopify Headless: Professionelles Checkout, Zahlungsabwicklung, Lagerverwaltung
- Tailwind: Schnelle Anpassung des Designs

### Performance-Ziele
```
Lighthouse Score:
Performance: >90
Accessibility: >95
Best Practices: >90
SEO: >95

Core Web Vitals:
LCP (Largest Contentful Paint): <2.5s
FID (First Input Delay): <100ms
CLS (Cumulative Layout Shift): <0.1
```

### Mobile-First
- **100% responsive**
- Touch-optimierte Buttons (min. 44x44px)
- Hamburger-Menü ab Tablet-Größe
- Swipe-Gesten für Produkt-Galerien

### SEO-Anforderungen
```
Meta-Tags (jede Seite):
<title>VITAFLAVOR – Vitamine, die du schmeckst | [Seitentitel]</title>
<meta name="description" content="[Max. 160 Zeichen]">
<meta property="og:image" content="[1200x630px Bild]">

Strukturierte Daten:
- Product Schema (für Shop-Seiten)
- Organization Schema (Footer)
- FAQ Schema (FAQ-Seite)
- Review Schema (Produktseiten)

Sitemap.xml: Automatisch generiert
Robots.txt: Alle Seiten crawlbar außer /checkout, /cart
```

### Accessibility (WCAG 2.1 Level AA)
- Alle Bilder mit Alt-Text
- Farbkontrast min. 4.5:1 (Text zu Hintergrund)
- Keyboard-Navigation möglich
- Screen-Reader-optimiert
- Skip-Links für Hauptinhalt

---

## E-Commerce-Funktionen

### Muss-Features
1. **Warenkorb**
   - Persistenz (Cookie/LocalStorage)
   - Update ohne Page-Reload
   - Slide-in von rechts

2. **Checkout**
   - 1-Page-Checkout (keine Multi-Step)
   - Gastbestellung möglich
   - Zahlungsmethoden:
     - Kreditkarte (Stripe)
     - PayPal
     - Klarna
     - SEPA-Lastschrift

3. **Account-System**
   - Registrierung optional
   - Bestellhistorie
   - Lieblingsprodukte speichern
   - Adressen verwalten

4. **Abo-Funktion**
   - "Als Abo kaufen" Button auf Produktseiten
   - Rabatt: 15% auf Abos
   - Verwaltung im Account:
     - Lieferintervall ändern (2/4/6 Wochen)
     - Pausieren
     - Kündigen

5. **Versand**
   - Kostenlos ab 50€
   - Sonst: 4,90€ (DHL)
   - Tracking-Link nach Versand

### Nice-to-Have (Phase 2)
- Live-Chat (Crisp oder Intercom)
- Produktempfehlungen ("Kunden kauften auch...")
- Wishlist
- Geschenkgutscheine
- Rezept-Rechner ("Wie viele TL für 4 Personen?")

---

## Content-Richtlinien

### Produktbeschreibungen
**Struktur:**
1. **Benefit-Headline** (Was bringt es?)
2. **Kurze Erklärung** (Wie funktioniert es?)
3. **Inhaltsstoffe** (Was ist drin?)
4. **Anwendung** (Wie benutzt man es?)
5. **Social Proof** (Bewertungen)

**Beispiel:**
```
Nie wieder Vitamine vergessen

VITAFLAVOR BOOST macht Supplementierung unsichtbar. 
Ein Teelöffel auf dein Müsli – und du hast 100% 
deines Tagesbedarfs an B12, D3, Folsäure, Selen 
und Jod. Ohne Geschmacksveränderung.

Warum BOOST?
✓ Mikroverkapselt – geschmacksneutral
✓ Klinisch dosiert – 1 TL = 100% NRV
✓ Hitzestabil – auch zum Backen
✓ 100% vegan – ohne Zusatzstoffe

Anwendung:
1 gestrichener Teelöffel (5g) täglich auf 
Müsli, Porridge, Smoothie-Bowl oder Joghurt.

⭐⭐⭐⭐⭐ 4.8/5 aus 127 Bewertungen
```

### Microcopy (UI-Texte)
```
CTA-Buttons:
✅ "Jetzt entdecken" (statt "Mehr")
✅ "In den Warenkorb" (statt "Kaufen")
✅ "Kostenlos testen" (statt "Bestellen")

Formular-Labels:
✅ "Deine E-Mail" (statt "E-Mail-Adresse")
✅ "Wohin sollen wir liefern?" (statt "Lieferadresse")

Error-Messages:
✅ "Ups, diese E-Mail kennen wir schon. Einloggen?" 
   (statt "E-Mail bereits registriert")
```

---

## Animationen & Interaktionen

### Prinzipien
- **Subtil, nicht ablenkend:** Animationen unterstützen, dominieren nicht
- **Schnell:** Max. 300ms für Transitions
- **Purposeful:** Jede Animation hat einen Grund (Feedback, Richtung zeigen, Delightful Moment)

### Konkrete Animationen

**Hover-Effekte:**
```
Produkt-Karten:
- Sanfter Lift (translateY: -4px)
- Box-Shadow wird stärker
- Dauer: 200ms ease-out

CTA-Buttons:
- Background-Color leicht heller
- Sanfter Scale (1.02)
- Dauer: 150ms ease-out
```

**Scroll-Animationen:**
```
Fade-in-Up beim Scrollen:
- Elemente starten bei opacity: 0, translateY: 20px
- Beim Erreichen des Viewports: opacity: 1, translateY: 0
- Dauer: 400ms ease-out
- Delay: Kaskadierend (erste Karte 0ms, zweite 100ms, dritte 200ms)
```

**Warenkorb-Slide-In:**
```
- Startet bei translateX: 100%
- Slide zu translateX: 0
- Dauer: 300ms ease-out
- Backdrop: opacity 0 → 0.5 (dunkel overlay)
```

**Mikro-Interaktionen:**
```
"In den Warenkorb" Button:
1. Click → Button pulsiert kurz (scale: 1.1 → 1.0, 200ms)
2. Checkmark erscheint (fade-in, 150ms)
3. Text ändert sich zu "Hinzugefügt!" (300ms)
4. Nach 2s zurück zu "In den Warenkorb"
```

---

## Bilder & Assets

### Produktbilder
**Anforderungen:**
- Format: WebP (mit JPG Fallback)
- Auflösung: 2000x2000px (wird responsive skaliert)
- Hintergrund: Reinweiß (#FFFFFF) oder transparant (PNG)
- Beleuchtung: Natürlich, weich, von schräg oben
- Stil: Clean, minimalistisch, wie Apple-Produktfotos

**Benötigte Ansichten pro Produkt:**
1. Frontal (Hauptbild)
2. 45° Winkel
3. Von oben (Deckel sichtbar)
4. Inhalt (offene Dose, Pulver sichtbar)
5. In-Use (auf Bowl/Müsli)

### Lifestyle-Bilder
**Szenen:**
- Person beim Frühstück, streut BOOST auf Bowl
- Close-up: Teelöffel mit Pulver
- Fertige Bowl mit sichtbaren Toppings
- Person am Laptop mit Bowl daneben (Morning Routine Vibe)

**Stil:**
- Natürliches Licht (kein Studio-Blitz)
- Warme Farbtöne (slight orange tint)
- Ungestellt, authentisch (nicht zu "Instagram-perfect")
- Viel Weißraum

### Icons
**Style:** Line-Icons (2px Strichstärke), minimalistisch
**Farbe:** Charcoal (#2C2C2C) oder Deep Forest Green (#4A5D4F)

**Benötigte Icons:**
- Checkmark (für Features)
- Shipping-Box (Versand)
- Shield (Sicherheit/Qualität)
- Leaf (Vegan)
- Lab (Wissenschaft)
- Heart (Favoriten)
- Cart (Warenkorb)
- User (Account)

---

## Rechtliche Seiten

### Impressum
**Pflichtangaben:**
```
VITAFLAVOR GbR
Vertreten durch: Leon Schroth, Carl Paeslack, Maximilian Grzam

Adresse: [Eure Geschäftsadresse]
E-Mail: kontakt@vitaflavor.de
Telefon: [Optional, aber empfohlen]

Umsatzsteuer-ID: [Nach Anmeldung]
Plattform der EU-Kommission zur Online-Streitbeilegung: 
https://ec.europa.eu/odr
```

### Datenschutz
**Muss enthalten:**
- Welche Daten werden gesammelt? (Name, E-Mail, Adresse, Zahlungsdaten)
- Warum? (Bestellabwicklung, Newsletter, Cookies)
- Wie lange? (Bestelldaten 10 Jahre, Cookies bis Löschung)
- An wen werden Daten weitergegeben? (Shopify, Stripe, DHL)
- Rechte des Nutzers (Auskunft, Löschung, Widerspruch)

**Tool-Empfehlung:** eRecht24 oder DataGuard (generiert DSGVO-konforme Texte)

### AGB
**Kernpunkte:**
- Vertragsschluss
- Widerrufsrecht (14 Tage)
- Versandbedingungen
- Zahlungsbedingungen
- Gewährleistung
- Haftungsausschlüsse

**Tool:** Trusted Shops AGB-Generator (kostenlos)

### Widerrufsbelehrung
**Pflicht für alle Online-Shops**
- Muster vom BMJ nutzen: https://www.bmj.de/DE/Service/Formulare

---

## Analytics & Tracking

### Google Analytics 4
**Events tracken:**
```
E-Commerce:
- view_item (Produktseite)
- add_to_cart
- begin_checkout
- purchase

Custom Events:
- newsletter_signup
- faq_click
- science_video_play
- abo_selected
```

### Heatmaps & Session Recordings
**Tool:** Hotjar oder Microsoft Clarity
**Ziel:** Verstehen, wo User klicken, wie weit sie scrollen, wo sie abbrechen

### A/B-Testing (später)
**Tool:** Google Optimize oder Vercel Edge Middleware
**Test-Ideen:**
- CTA-Text ("Jetzt entdecken" vs. "Probieren")
- Produktbild-Stil (Freisteller vs. Lifestyle)
- Preis-Darstellung (11,95€ vs. 11,95€/Monat bei Abo)

---

## Launch-Checkliste

### Pre-Launch (4 Wochen vorher)
- [ ] Alle Produktbilder hochgeladen
- [ ] Produktbeschreibungen finalisiert
- [ ] Rechtliche Seiten reviewed (Anwalt!)
- [ ] Test-Bestellungen durchgeführt (Checkout funktioniert?)
- [ ] Mobile-Version auf 5+ Geräten getestet
- [ ] Ladezeit-Optimierung (Lighthouse >90)
- [ ] Newsletter-Popup eingerichtet

### Launch-Woche
- [ ] Social Media Posts vorbereitet
- [ ] Influencer-Samples verschickt
- [ ] Kundenservice-E-Mail eingerichtet (kontakt@vitaflavor.de)
- [ ] Google Analytics & Search Console verknüpft
- [ ] Backup-Plan falls Shop crashed

### Post-Launch (erste 30 Tage)
- [ ] Täglich Analytics checken
- [ ] Kundenfeedback sammeln
- [ ] Heatmaps auswerten
- [ ] Erste A/B-Tests starten
- [ ] Newsletter mit Rezepten versenden

---

## Style Guide (Zusammenfassung für Entwickler)

```css
/* Farben */
--color-primary: #4A5D4F;      /* Deep Forest Green */
--color-secondary: #D4AF37;    /* Soft Gold */
--color-background: #F5F1E8;   /* Warm Cream */
--color-text: #2C2C2C;         /* Charcoal */
--color-white: #FFFFFF;
--color-accent: #8A9B8E;       /* Sage Green */

/* Typografie */
--font-heading: 'Orpheus Pro', Georgia, serif;
--font-body: 'Inter', -apple-system, sans-serif;

--font-size-h1: 3.5rem;        /* 56px */
--font-size-h2: 2.5rem;        /* 40px */
--font-size-h3: 1.75rem;       /* 28px */
--font-size-body: 1rem;        /* 16px */
--font-size-small: 0.875rem;   /* 14px */

--line-height-heading: 1.2;
--line-height-body: 1.6;

/* Spacing */
--spacing-xs: 0.5rem;   /* 8px */
--spacing-sm: 1rem;     /* 16px */
--spacing-md: 2rem;     /* 32px */
--spacing-lg: 4rem;     /* 64px */
--spacing-xl: 6rem;     /* 96px */

/* Border Radius */
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 16px;

/* Shadows */
--shadow-sm: 0 2px 4px rgba(0,0,0,0.1);
--shadow-md: 0 4px 12px rgba(0,0,0,0.15);
--shadow-lg: 0 8px 24px rgba(0,0,0,0.2);

/* Transitions */
--transition-fast: 150ms ease-out;
--transition-base: 300ms ease-out;
--transition-slow: 500ms ease-out;
```

---

## Beispiel-Komponenten (React/Next.js)

### Product Card
```jsx
// components/ProductCard.tsx

interface ProductCardProps {
  id: string;
  name: string;
  image: string;
  price: number;
  rating: number;
  reviewCount: number;
}

export function ProductCard({ 
  id, name, image, price, rating, reviewCount 
}: ProductCardProps) {
  return (
    <div className="group cursor-pointer">
      {/* Bild mit Hover-Effect */}
      <div className="relative overflow-hidden rounded-lg mb-4 aspect-square">
        <img 
          src={image} 
          alt={name}
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
        />
        {/* Quick-Add Button (erscheint bei Hover) */}
        <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-primary text-white px-6 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          In den Warenkorb
        </button>
      </div>
      
      {/* Produktinfo */}
      <h3 className="font-heading text-lg mb-1">{name}</h3>
      
      {/* Rating */}
      <div className="flex items-center gap-2 mb-2">
        <div className="flex text-gold">
          {[...Array(5)].map((_, i) => (
            <Star key={i} filled={i < Math.floor(rating)} />
          ))}
        </div>
        <span className="text-sm text-gray-600">({reviewCount})</span>
      </div>
      
      {/* Preis */}
      <p className="font-semibold text-xl">{price.toFixed(2)}€</p>
    </div>
  );
}
```

### Newsletter Signup
```jsx
// components/NewsletterSignup.tsx

export function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
      
      if (res.ok) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="bg-cream p-8 rounded-lg">
      <h3 className="font-heading text-2xl mb-2">
        10% auf deine erste Bestellung
      </h3>
      <p className="text-gray-700 mb-4">
        Plus exklusive Rezepte direkt in dein Postfach
      </p>
      
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input 
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Deine E-Mail"
          className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:border-primary focus:outline-none"
          required
        />
        <button 
          type="submit"
          disabled={status === 'loading'}
          className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors disabled:opacity-50"
        >
          {status === 'loading' ? 'Lädt...' : 'Anmelden'}
        </button>
      </form>
      
      {status === 'success' && (
        <p className="text-green-600 mt-2">
          ✓ Danke! Check deine E-Mails für den Rabattcode.
        </p>
      )}
      
      {status === 'error' && (
        <p className="text-red-600 mt-2">
          Ups, das hat nicht geklappt. Versuch's nochmal?
        </p>
      )}
    </div>
  );
}
```

---

## Deployment

### Umgebungsvariablen (.env.local)
```bash
# Shopify (Headless)
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=vitaflavor.myshopify.com
SHOPIFY_STOREFRONT_ACCESS_TOKEN=xxx
SHOPIFY_ADMIN_ACCESS_TOKEN=xxx

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_SECRET_KEY=sk_test_xxx

# Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# Newsletter (z.B. Mailchimp)
MAILCHIMP_API_KEY=xxx
MAILCHIMP_AUDIENCE_ID=xxx
```

### Vercel Deployment
```bash
# In eurem Projekt-Ordner:
npm install -g vercel
vercel login
vercel

# Für Production:
vercel --prod
```

### Custom Domain Setup
1. Domain bei Namecheap/Strato kaufen (vitaflavor.de)
2. In Vercel: Settings → Domains → Add Domain
3. DNS-Einträge bei eurem Provider:
   ```
   A Record: @ → 76.76.21.21
   CNAME: www → cname.vercel-dns.com
   ```

---

## Wartung & Updates

### Wöchentlich
- Neue Bewertungen moderieren
- Analytics auswerten (Traffic, Conversion)
- Social Media beantworten

### Monatlich
- Produkt-Performance checken (Was verkauft sich gut?)
- A/B-Test auswerten
- Blog/Rezept-Post veröffentlichen

### Quarterly
- Design-Refresh prüfen
- Neue Features planen
- SEO-Audit (Rankings checken)

---

## Support & Resources

### Hilfreiche Links
- [Shopify Dev Docs](https://shopify.dev)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Stripe Docs](https://stripe.com/docs)

### Community
- [Shopify Partners Slack](https://shopifypartners.slack.com)
- [Indie Hackers](https://indiehackers.com) – für D2C-Tipps

---

**Version:** 1.0  
**Letzte Aktualisierung:** 2024  
**Erstellt für:** VITAFLAVOR GbR (Leon, Carl, Maxi)

---

## Abschlusswort

Diese Anleitung ist bewusst detailliert – aber nicht jedes Detail muss in Version 1.0 umgesetzt werden. 

**Prioritäten für MVP (Minimum Viable Product):**
1. Homepage + Shop + Produktseiten (Kern-Funktion)
2. Checkout (funktioniert einwandfrei)
3. Mobile-Optimierung (50%+ Traffic kommt mobil)
4. SEO-Basics (Google findet euch)

**Phase 2 (nach ersten Verkäufen):**
- Abo-System
- Science-Seite
- Blog/Rezepte
- Erweiterte Analytics

**Wichtigste Regel:**  
Launched lieber eine "gute" Website früh, als eine "perfekte" nie.

Viel Erfolg! 🚀
```

---

**Das ist eure vollständige `instructions.md`** – bereit, an eine KI (wie Cursor, v0.dev, oder Claude) weitergegeben zu werden.

**Was jetzt passiert:**
1. Du gibst diese Datei einer KI
2. Die KI generiert den kompletten Code (Next.js + Tailwind + Shopify)
3. Du reviewst, passt an, deployst

**Soll ich noch etwas ergänzen oder anpassen?**