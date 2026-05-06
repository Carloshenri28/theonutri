import { Apple, Dumbbell, HeartPulse, LineChart, Salad, Brain } from "lucide-react";

const services = [
  { icon: Apple, title: "Nutrição comportamental", desc: "Protocolo individual baseado na sua rotina, preferências e histórico." },
  { icon: Dumbbell, title: "Treino integrado", desc: "Plano de treino alinhado ao objetivo e à dieta para resultados reais." },
  { icon: Brain, title: "Mudança de hábitos", desc: "Estratégias para sair da compulsão, do efeito sanfona e da culpa." },
  { icon: LineChart, title: "Acompanhamento próximo", desc: "Reavaliações frequentes e ajustes finos para você não estagnar." },
  { icon: Salad, title: "Cardápios flexíveis", desc: "Comida de verdade, sem extremismos. Liberdade com estratégia." },
  { icon: HeartPulse, title: "Saúde de longo prazo", desc: "Foco em performance, longevidade e qualidade de vida." },
];

export function Services() {
  return (
    <section id="servicos" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-brand mb-4">Serviços</span>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold leading-tight">
            Como eu posso <span className="italic text-brand">te ajudar</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Um método completo que une nutrição, treino e psicologia comportamental
            para transformar seu corpo de forma sustentável.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group relative rounded-md border border-border bg-card p-7 shadow-[var(--shadow-soft)] transition hover:border-brand/50 hover:-translate-y-1"
            >
              <div className="mb-5 inline-flex">
                <Icon className="h-8 w-8 text-brand" strokeWidth={1.4} />
              </div>
              <h3 className="font-serif text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
