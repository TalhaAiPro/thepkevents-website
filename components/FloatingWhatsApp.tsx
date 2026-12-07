import { whatsappLink } from "@/lib/format";
import { WhatsAppIcon } from "./Icons";

/** Desktop-only floating WhatsApp button (mobile par sticky bar hai) */
export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 hidden items-center gap-2 rounded-full bg-wa px-5 py-4 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-wa-700 md:inline-flex"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span>WhatsApp pe poochein</span>
      <span className="sr-only">(naye tab mein khulega)</span>
    </a>
  );
}
