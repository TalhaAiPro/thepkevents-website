import type { ReactNode } from "react";

type Props = {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: ReactNode;
  children: ReactNode;
  tone?: "white" | "cream" | "dark";
  /** Heading level — page par sirf ek h1 hota hai, sections h2 use karte hain */
  as?: "h1" | "h2";
  className?: string;
  center?: boolean;
};

const tones = {
  white: "bg-white text-ink",
  cream: "bg-cream text-ink",
  dark: "bg-ink text-white",
};

/** Reusable page section with consistent spacing + heading */
export default function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = "white",
  as = "h2",
  className = "",
  center = false,
}: Props) {
  const Heading = as;
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={`scroll-mt-20 py-12 sm:py-16 ${tones[tone]} ${className}`}
    >
      <div className="container-page">
        {(eyebrow || title || intro) && (
          <header className={`mb-8 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
            {eyebrow && (
              <p
                className={`mb-2 text-sm font-bold uppercase tracking-wider ${tone === "dark" ? "text-brand" : "text-brand-700"}`}
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <Heading id={headingId} className="text-2xl font-extrabold leading-tight sm:text-3xl">
                {title}
              </Heading>
            )}
            {intro && (
              <div className={`mt-3 text-base sm:text-lg ${tone === "dark" ? "text-ink-100" : "text-ink-600"}`}>
                {intro}
              </div>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
