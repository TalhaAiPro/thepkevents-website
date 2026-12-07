import { telLink } from "@/lib/format";
import { site } from "@/lib/site";
import { PhoneIcon } from "./Icons";

type Props = {
  label?: string;
  showNumber?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "dark" | "outline" | "light";
  className?: string;
  fullWidth?: boolean;
};

const sizeClasses = {
  sm: "min-h-[44px] px-4 text-sm",
  md: "min-h-[48px] px-5 text-base",
  lg: "min-h-[56px] px-6 text-lg",
};

const variantClasses = {
  dark: "bg-ink text-white hover:bg-ink-700",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
  light: "bg-white text-ink hover:bg-brand-100",
};

/** Call button — tel: link */
export default function CallButton({
  label = "Call karein",
  showNumber = false,
  size = "md",
  variant = "dark",
  className = "",
  fullWidth = false,
}: Props) {
  return (
    <a
      href={telLink}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold shadow-sm transition active:scale-[0.98] ${sizeClasses[size]} ${variantClasses[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <PhoneIcon className="h-5 w-5 shrink-0" />
      <span>
        {label}
        {showNumber && <span className="whitespace-nowrap">: {site.phoneDisplay}</span>}
      </span>
    </a>
  );
}
