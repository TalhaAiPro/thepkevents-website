import { formatPKR, telLink, whatsappLink } from "@/lib/format";
import { rent, sizes } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

/** Mobile-only sticky bottom bar: WhatsApp (green) + Call. Desktop par chhupa rehta hai. */
export default function StickyContactBar() {
  const fromPrice = Math.min(...sizes.map((s) => s.salePrice));
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-ink-100 bg-white/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 shadow-[0_-4px_16px_rgba(11,31,58,0.1)] backdrop-blur md:hidden"
      role="region"
      aria-label="Quick contact"
    >
      <p className="pb-1.5 text-center text-xs font-semibold text-ink">
        Rent sirf {formatPKR(rent.price)} · Sale {formatPKR(fromPrice)} se · Poora Pakistan
      </p>
      <div className="grid grid-cols-2 gap-2">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-wa text-base font-bold text-white active:bg-wa-700"
        >
          <WhatsAppIcon className="h-6 w-6" />
          WhatsApp
        </a>
        <a
          href={telLink}
          className="flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-ink text-base font-bold text-white active:bg-ink-700"
        >
          <PhoneIcon className="h-5 w-5" />
          Call
        </a>
      </div>
    </div>
  );
}
