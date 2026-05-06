import logo from "@/assets/logo.png";
import { Instagram, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer id="contato" className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-6 py-16 grid md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <img src={logo} alt="Logo" className="h-10 w-10" />
            <div>
              <p className="font-serif text-lg font-semibold">Théo Cezar Barra</p>
              <p className="text-[10px] uppercase tracking-[0.25em] text-brand">
                Nutricionista &amp; Treinador
              </p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Especialista em nutrição comportamental. Ajudando você a eliminar o
            efeito sanfona e construir um corpo saudável de verdade.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="https://instagram.com/theocezarb"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border hover:border-brand hover:text-brand transition"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="mailto:contato@theocezar.com.br"
              aria-label="E-mail"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border hover:border-brand hover:text-brand transition"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-brand mb-5">Navegação</p>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><a href="#sobre" className="hover:text-foreground transition">Sobre</a></li>
            <li><a href="#servicos" className="hover:text-foreground transition">Serviços</a></li>
            <li><a href="#depoimentos" className="hover:text-foreground transition">Depoimentos</a></li>
            <li><a href="#faq" className="hover:text-foreground transition">FAQ</a></li>
          </ul>
          <div className="mt-6 flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-brand mt-0.5 shrink-0" />
            <span>Juiz de Fora, MG — Brasil</span>
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-brand mb-5">Localização</p>
          <div className="overflow-hidden rounded-md border border-border">
            <iframe
              title="Mapa de Juiz de Fora"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-43.4500%2C-21.8200%2C-43.2800%2C-21.7000&amp;layer=mapnik&amp;marker=-21.7642%2C-43.3496"
              className="w-full h-48 grayscale-[0.4]"
              loading="lazy"
            />
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-6 flex flex-col sm:flex-row gap-2 justify-between text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Théo Cezar Barra. Todos os direitos reservados.</p>
          <p>CRN — Nutricionista &amp; Treinador</p>
        </div>
      </div>
    </footer>
  );
}
