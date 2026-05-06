import { Quote } from "lucide-react";

const items = [
  {
    name: "Rafael M.",
    role: "Eliminou 22kg em 9 meses",
    text: "Já tinha tentado de tudo. Com o Théo entendi que o problema não era força de vontade, era estratégia. Hoje como bem e mantenho o peso sem sofrer.",
  },
  {
    name: "Juliana P.",
    role: "Recuperou energia e disposição",
    text: "Acompanhamento humano e técnico ao mesmo tempo. Em três meses minha energia mudou, durmo melhor e estou mais forte que aos 25.",
  },
  {
    name: "Carlos A.",
    role: "Ganho de massa magra",
    text: "Casei nutrição com treino e os resultados apareceram rápido. O Théo realmente acompanha de perto e ajusta tudo na medida certa.",
  },
];

export function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="py-24 md:py-32"
      style={{ background: "var(--gradient-warm)" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-brand mb-4">
            Depoimentos
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold leading-tight">
            Histórias de quem <span className="italic text-brand">transformou a vida</span>
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {items.map((t) => (
            <figure
              key={t.name}
              className="rounded-md border border-border bg-card p-8 shadow-[var(--shadow-soft)]"
            >
              <Quote className="h-7 w-7 text-brand mb-5" strokeWidth={1.4} />
              <blockquote className="text-foreground/90 leading-relaxed">
                "{t.text}"
              </blockquote>
              <figcaption className="mt-6 pt-6 border-t border-border">
                <p className="font-serif text-lg">{t.name}</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                  {t.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
