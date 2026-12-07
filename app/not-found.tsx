import Link from "next/link";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function NotFound() {
  return (
    <section className="container-page py-20 text-center">
      <p className="text-sm font-bold uppercase tracking-wider text-brand-700">404</p>
      <h1 className="mt-2 text-3xl font-extrabold">Ye page nahi mila</h1>
      <p className="mt-3 text-ink-600">Link ghalat ho sakta hai. Home page par jayein ya WhatsApp pe poochein.</p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex min-h-[48px] items-center rounded-xl border-2 border-ink px-5 font-semibold hover:bg-ink hover:text-white"
        >
          Home page
        </Link>
        <WhatsAppButton />
      </div>
    </section>
  );
}
