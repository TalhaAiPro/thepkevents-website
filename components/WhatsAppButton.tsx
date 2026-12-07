import { whatsappLink } from "@/lib/format";
import { WhatsAppIcon } from "./Icons";

type Props = {
  /** Prefilled WhatsApp message */
  message?: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  fullWidth?: boolean;
};

const sizeClasses = {
  sm: "min-h-[44px] px-4 text-sm",
  md: "min-h-[48px] px-5 text-base",
  lg: "min-h-[56px] px-6 text-lg",
};

/** Green WhatsApp button — wa.me link with prefilled message (new tab) */
export default function WhatsAppButton({
  message,
  label = "WhatsApp karein",
  size = "md",
  className = "",
  fullWidth = false,
}: Props) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-wa font-semibold text-white shadow-sm transition hover:bg-wa-700 active:scale-[0.98] ${sizeClasses[size]} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span>{label}</span>
      <span className="sr-only">(WhatsApp naye tab mein khulega)</span>
    </a>
  );
}
