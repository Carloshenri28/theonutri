import aboutImg from "@/assets/about-gym.jpeg";

export function About() {
  return (
    <section
      id="sobre"
      className="relative py-24 md:py-32"
      style={{ background: "var(--gradient-warm)" }}
    >
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="relative">
          <div className="absolute -inset-4 rounded-md bg-brand/10 blur-2xl" />
          <img
            src={aboutImg}
            alt="Théo Cezar na academia"
            className="relative rounded-md shadow-[var(--shadow-soft)] object-cover w-full aspect-[4/5]"
            loading="lazy"
          />
          <div className="absolute -bottom-6 -right-6 hidden md:block rounded-md bg-card border border-border p-5 shadow-xl">
            <p className="font-serif text-3xl text-brand">+4 mil</p>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">
              vidas impactadas
            </p>
          </div>
        </div>

        <div>
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-brand mb-4">
            Sobre
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold leading-tight">
            Conheça <span className="italic text-brand">Théo Cezar Barra</span>
          </h2>
          <div className="mt-6 space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Nutricionista e treinador, especialista em nutrição comportamental.
              Já ajudei centenas de pessoas a eliminar o efeito sanfona e a reconstruir
              uma relação saudável com a comida — sem cardápios impossíveis e sem
              promessas vazias.
            </p>
            <p>
              Meu trabalho é unir ciência, treino e mudança de hábitos. Para que o
              resultado não seja só perder peso, mas manter um corpo e uma rotina
              que você ame por anos.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            {[
              { n: "8+", l: "anos de prática" },
              { n: "30kg", l: "perda média" },
              { n: "97%", l: "aderência" },
            ].map((s) => (
              <div key={s.l} className="rounded-md border border-border bg-card/60 p-4">
                <p className="font-serif text-2xl text-brand">{s.n}</p>
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground mt-1">
                  {s.l}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
