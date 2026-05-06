import heroDesktop from "@/assets/hero-desktop.png";
import heroMobile from "@/assets/hero-mobile.png";
import logo from "@/assets/logo.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* ===== Desktop hero ===== */}
      <div className="relative hidden lg:block">
        <img
          src={heroDesktop}
          alt="Théo Cezar Barra - Nutricionista e Treinador"
          className="w-full h-auto block"
        />

        {/* Gradient on TOP of the image, fading down — sits behind text so it
            blends the photo into the text panel without a hard line */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.97 0.012 85) 0%, oklch(0.97 0.012 85 / 0.92) 35%, oklch(0.97 0.012 85 / 0.4) 55%, transparent 70%)",
          }}
        />

        <div className="absolute inset-0 flex items-center">
          <div className="w-[46%] pl-[7%] pr-6 max-w-[640px]">
            <div className="flex items-center gap-3 mb-7">
              <img src={logo} alt="Logo" className="h-12 w-12" />
              <div>
                <p className="font-serif text-xl font-semibold text-foreground leading-tight">
                  Théo Cezar Barra
                </p>
                <p className="text-[10px] uppercase tracking-[0.3em] text-brand">
                  Nutricionista &amp; Treinador
                </p>
              </div>
            </div>
            <h1 className="font-serif text-[2.5rem] xl:text-[3.1rem] font-medium text-foreground leading-[1.04]">
              Elimine o efeito sanfona e construa{" "}
              <span className="italic text-brand">o corpo que você quer</span> de verdade.
            </h1>
            <p className="mt-5 text-base text-muted-foreground max-w-md leading-relaxed">
              Especialista em nutrição comportamental. Um protocolo personalizado, sem
              dietas restritivas, focado em resultados duradouros.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contato"
                className="inline-flex items-center justify-center rounded-md bg-brand px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-foreground transition-all hover:bg-brand-deep hover:shadow-[var(--shadow-glow)]"
              >
                Comece agora
              </a>
              <a
                href="#servicos"
                className="inline-flex items-center justify-center rounded-md border border-foreground/20 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/90 hover:bg-secondary transition"
              >
                Conhecer método
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Mobile / Tablet hero ===== */}
      <div className="lg:hidden relative">
        <div className="relative">
          <img
            src={heroMobile}
            alt="Théo Cezar Barra - Nutricionista e Treinador"
            className="w-full h-auto block"
          />
          {/* Bottom gradient blends the photo into the section below — no hard line */}
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-px left-0 right-0 h-40"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, oklch(0.97 0.012 85 / 0.6) 55%, oklch(0.97 0.012 85) 100%)",
            }}
          />
        </div>
        <div className="px-6 pt-6 pb-2 text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <img src={logo} alt="Logo" className="h-11 w-11" />
            <div className="text-left">
              <p className="font-serif text-lg font-semibold">Théo Cezar Barra</p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-brand">
                Nutricionista &amp; Treinador
              </p>
            </div>
          </div>
          <h1 className="font-serif text-[2.1rem] sm:text-5xl font-medium leading-[1.05]">
            Elimine o efeito sanfona e construa{" "}
            <span className="italic text-brand">o corpo que você quer</span>.
          </h1>
          <p className="mt-4 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
            Especialista em nutrição comportamental. Protocolo personalizado, sem dietas restritivas.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#contato"
              className="inline-flex items-center justify-center rounded-md bg-brand px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-foreground"
            >
              Comece agora
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center rounded-md border border-foreground/20 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em]"
            >
              Conhecer método
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
