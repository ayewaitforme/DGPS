import Image from "next/image";

export default function AboutPage() {
  const team = [
    { name: "Leon Schroth", role: "CEO", quote: "Ich glaube an Produkte, die ein echtes Problem lösen.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400" },
    { name: "Carl Paeslack", role: "CFO", quote: "Zahlen lügen nicht – und unser Geschäftsmodell ist wasserdicht.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400" },
    { name: "Maximilian Grzam", role: "COO", quote: "Gute Produkte brauchen keine Marketing-Tricks.", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400" }
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="py-24 px-6 text-center max-w-4xl mx-auto">
        <h1 className="font-serif text-4xl md:text-6xl mb-8">Wir sind drei Schüler, die ein Problem lösen wollten.</h1>
        <div className="aspect-[21/9] bg-gray-100 rounded-3xl overflow-hidden mb-12 shadow-xl border border-primary/5">
          <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200')] bg-cover bg-center" />
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto space-y-12">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl md:text-4xl">Es begann mit einer simplen Frage</h2>
            <p className="text-2xl font-serif text-primary italic leading-relaxed">
              "Warum vergessen 73% der Veganer ihre Vitamine?"
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Carl stellte sich diese Frage, nachdem seine Schwester trotz veganer Ernährung mit B12-Mangel diagnostiziert wurde. 
              Die Tabletten, die ihr der Arzt verschrieb? Sie vergaß sie ständig.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Also machten wir uns auf die Suche nach einer Lösung, die keine Verhaltensänderung erfordert. Eine Lösung, 
              die einfach funktioniert – ohne dass man daran denken muss.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              18 Monate Entwicklung später: VITAFLAVOR.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl text-center mb-16 text-primary">Das Team hinter VITAFLAVOR</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-primary/5 text-center group">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-6 border-4 border-background transition-transform duration-500 group-hover:scale-110">
                  <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${member.img})` }} />
                </div>
                <h3 className="font-serif text-2xl mb-1">{member.name}</h3>
                <p className="text-secondary font-bold text-sm uppercase tracking-widest mb-4">{member.role}</p>
                <p className="text-foreground/60 italic leading-relaxed">"{member.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-primary text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl text-center mb-16">Unsere Werte</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Transparenz", desc: "Alle Inhaltsstoffe, alle Quellen, alle Testergebnisse – öffentlich zugänglich für jeden." },
              { title: "Qualität", desc: "Keine Kompromisse bei Rohstoffen, auch wenn's mehr kostet. Wir nutzen nur das Beste." },
              { title: "Nachhaltigkeit", desc: "Algenöl statt Fischöl. Glas statt Plastik. Lokal statt global – wo immer es geht." }
            ].map((value, i) => (
              <div key={i} className="space-y-4 text-center md:text-left">
                <h3 className="text-3xl font-serif text-secondary">{value.title}</h3>
                <p className="text-white/70 text-lg leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
