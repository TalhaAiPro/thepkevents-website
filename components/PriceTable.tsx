import { formatPKR, productMessage, whatsappLink } from "@/lib/format";
import { sizes, rent, batteryNote, site } from "@/lib/site";
import { RentPrice } from "./PriceTag";

type Props = {
  /** WhatsApp message mein product ka naam (e.g. "Black Gorilla") */
  productShortName?: string;
  caption?: string;
};

/**
 * Sizes + Sale price + Rent price table.
 * Sizes hamesha meter AUR feet dono mein.
 */
export default function PriceTable({ productShortName = "Inflatable Mascot", caption }: Props) {
  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card">
        <table className="w-full text-left">
          <caption className="sr-only">
            {caption ?? `${productShortName} sizes, sale price aur rent price`}
          </caption>
          <thead className="bg-ink text-white">
            <tr>
              <th scope="col" className="px-3 py-3 text-sm font-semibold sm:px-4">
                Size
              </th>
              <th scope="col" className="px-3 py-3 text-sm font-semibold sm:px-4">
                Sale Price
              </th>
              <th scope="col" className="hidden px-4 py-3 text-sm font-semibold sm:table-cell">
                Rent
              </th>
              <th scope="col" className="px-3 py-3 text-right text-sm font-semibold sm:px-4">
                <span className="sr-only">WhatsApp</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {sizes.map((s) => (
              <tr key={s.id} className={s.popular ? "bg-brand-50" : ""}>
                <th scope="row" className="px-3 py-4 align-top font-semibold sm:px-4">
                  <span className="block text-base">{s.meters}</span>
                  <span className="block text-sm font-normal text-ink-600">({s.feet})</span>
                  {s.popular && (
                    <span className="mt-1 inline-block whitespace-nowrap rounded-full bg-brand px-2 py-0.5 text-xs font-bold text-ink">
                      Most Popular
                    </span>
                  )}
                </th>
                <td className="px-3 py-4 align-top sm:px-4">
                  <span className={`block whitespace-nowrap font-extrabold ${s.prominent ? "text-xl sm:text-2xl" : "text-lg"}`}>
                    {formatPKR(s.salePrice)}
                  </span>
                  <span className="mt-1 block text-xs text-ink-600 sm:hidden">
                    Rent: {formatPKR(rent.price)}
                  </span>
                </td>
                <td className="hidden px-4 py-4 align-top sm:table-cell">
                  <RentPrice />
                </td>
                <td className="px-3 py-4 text-right align-top sm:px-4">
                  <a
                    href={whatsappLink(productMessage(productShortName, s.label))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-wa px-3 text-sm font-semibold text-white hover:bg-wa-700"
                  >
                    Poochein
                    <span className="sr-only"> {s.label} ki price WhatsApp pe (naye tab mein)</span>
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="mt-4 space-y-1 text-sm text-ink-600">
        <li>✔ {batteryNote}.</li>
        <li>
          ✔ Rent: <RentPrice /> — poore Pakistan mein, kisi bhi costume ka.
        </li>
        <li className="font-semibold text-ink">{site.priceConfirmNote}</li>
      </ul>
    </div>
  );
}
