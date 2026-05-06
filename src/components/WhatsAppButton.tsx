const WHATSAPP_URL = "https://wa.me/5532999999999?text=Ol%C3%A1%20Th%C3%A9o%2C%20quero%20saber%20mais%20sobre%20o%20acompanhamento";

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-[0_10px_40px_-10px_rgba(37,211,102,0.6)] transition-transform hover:scale-110 active:scale-95"
    >
      <img src="/whatsapp.png" alt="WhatsApp" className="h-14 w-14" />
    </a>
  );
}
