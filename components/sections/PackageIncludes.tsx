import { packageIncludes } from "@/lib/site";
import { CheckIcon } from "../Icons";

/** "Package mein kya milta hai" — list lib/site.ts se */
export default function PackageIncludes({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-2xl border border-ink-100 bg-white p-5 shadow-card ${className}`}>
      <h3 className="text-lg font-extrabold">Package mein kya milta hai</h3>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {packageIncludes.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <CheckIcon className="h-5 w-5 shrink-0 text-wa" />
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-ink-600">Final package WhatsApp pe confirm kar lein.</p>
    </div>
  );
}
