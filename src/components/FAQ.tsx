import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "Como funciona o acompanhamento?", a: "É 100% online. Após uma avaliação detalhada, monto um protocolo individualizado de nutrição e treino, com reavaliações frequentes pelo WhatsApp e plataforma." },
  { q: "Vou precisar fazer dieta restritiva?", a: "Não. Trabalhamos com nutrição comportamental: comida de verdade, flexível, ajustada à sua rotina e sem listas de proibições." },
  { q: "Quanto tempo leva pra ver resultado?", a: "A maioria dos pacientes percebe mudanças nas primeiras 2 a 4 semanas. O foco, porém, é em transformação consistente e duradoura." },
  { q: "Atende presencialmente?", a: "O atendimento é online, com pacientes do Brasil inteiro. Se você é de Juiz de Fora, podemos combinar encontros presenciais pontuais." },
  { q: "E se eu já tentei várias dietas e falhei?", a: "É exatamente o perfil com quem mais trabalho. Aqui o foco é entender por que falhou antes — e construir algo que finalmente funcione." },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-12">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-brand mb-4">FAQ</span>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold leading-tight">
            Dúvidas <span className="italic text-brand">frequentes</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="rounded-md border border-border bg-card px-6"
            >
              <AccordionTrigger className="font-serif text-lg hover:no-underline text-left">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
