import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site-config";
export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${siteConfig.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      // WhatsApp's own green, a neutral shadow, and a colour step on hover.
      className="fixed bottom-6 right-6 z-40 grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-[background-color,transform] duration-150 hover:bg-[#1EBE5B] active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={20} strokeWidth={1.75} fill="currentColor" />
    </a>
  );
}
