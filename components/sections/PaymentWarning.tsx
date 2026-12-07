import { site } from "@/lib/site";
import { AlertIcon } from "../Icons";

/** Payment safety warning — website par koi bank account number NAHI */
export default function PaymentWarning() {
  return (
    <div role="note" className="flex gap-3 rounded-2xl border-2 border-brand bg-brand-50 p-4 text-ink">
      <AlertIcon className="mt-0.5 h-6 w-6 shrink-0 text-brand-700" />
      <div className="text-sm">
        <p className="font-bold">Payment safety</p>
        <p className="mt-1">
          Hamare account details sirf official WhatsApp number{" "}
          <strong className="whitespace-nowrap">{site.phoneRaw}</strong> pe share kiye jate hain. Website par koi
          account number nahi diya gaya. <strong>{site.paymentWarning}</strong>
        </p>
      </div>
    </div>
  );
}
