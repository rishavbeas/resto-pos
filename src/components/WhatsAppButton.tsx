import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const whatsappUrl = "https://wa.me/917063821662?text=Hi! I am interested in a demo for the Restaurant POS system.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 flex items-center gap-2 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all hover:shadow-green-500/20 group"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 fill-white" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-semibold whitespace-nowrap">
        Chat with us
      </span>
    </a>
  );
}
