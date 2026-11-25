import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site-config";
export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${siteConfig.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-500/30 transition hover:-translate-y-1"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={25} fill="currentColor" />
    </a>
  );
}
