import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Théo Cezar Barra | Nutricionista e Treinador" },
      {
        name: "description",
        content:
          "Especialista em nutrição comportamental. Elimine o efeito sanfona e construa um corpo saudável de verdade — acompanhamento online com Théo Cezar Barra.",
      },
      { property: "og:title", content: "Théo Cezar Barra | Nutricionista e Treinador" },
      { property: "og:description", content: "Especialista em nutrição comportamental e treino integrado." },
    ],
    links: [{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" }],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <FAQ />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
