import { useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Minus, Plus, Trash2 } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHero from "../components/common/PageHero";
import { thumbOf } from "@/lib/catalog";
import {
  quoteLines,
  quoteList,
  quoteListWhatsappHref,
  useQuoteList,
  type QuoteContact,
} from "@/lib/quoteList";

const inputClass =
  "h-12 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-base text-neutral-900 transition placeholder:text-neutral-500 focus:border-black focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-200";
const labelClass = "mb-2 block text-sm font-semibold text-neutral-700";

const fields: { name: keyof QuoteContact; label: string; type: string; placeholder: string; required?: boolean; autoComplete: string }[] = [
  { name: "company", label: "Company Name", type: "text", placeholder: "ABC Pvt Ltd", autoComplete: "organization" },
  { name: "person", label: "Contact Person", type: "text", placeholder: "John Doe", required: true, autoComplete: "name" },
  { name: "mobile", label: "Mobile Number", type: "tel", placeholder: "+91 9876543210", required: true, autoComplete: "tel" },
  { name: "email", label: "Email", type: "email", placeholder: "company@email.com", autoComplete: "email" },
];

export default function QuoteList() {
  const list = useQuoteList();
  const lines = quoteLines(list);
  const totalQty = lines.reduce((sum, line) => sum + line.qty, 0);
  const [contact, setContact] = useState<QuoteContact>({ company: "", person: "", mobile: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setContact({ ...contact, [e.target.name]: e.target.value });

  const send = () => {
    window.open(quoteListWhatsappHref(list, contact), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <MainLayout>
      <PageHero
        eyebrow="QUOTATION"
        breadcrumb="Quote list"
        title="Your quote list"
        description="Add the products you need, set a quantity for each, and send the whole list to us in one message. We reply with wholesale prices and availability."
      />

      <section className="surface-cream py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {lines.length === 0 ? (
            <div className="mx-auto max-w-lg bg-white p-8 text-center ring-1 ring-neutral-200 sm:p-10">
              <p className="font-display text-3xl text-ink">Your quote list is empty</p>
              <p className="mt-3 text-neutral-500">
                Press "Add to quote" on any product, and it will wait here until you send your list.
              </p>
              <Link
                to="/products"
                className="group mt-7 inline-flex h-12 items-center gap-3 bg-ink px-8 text-[11px] font-medium uppercase tracking-[0.24em] text-paper"
              >
                Browse products
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start">
              {/* Items */}
              <div className="bg-white ring-1 ring-neutral-200">
                <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4 sm:px-6">
                  <p className="text-sm text-neutral-600">
                    {lines.length} {lines.length === 1 ? "product" : "products"}, {totalQty} pieces in all
                  </p>
                  <button
                    type="button"
                    onClick={() => quoteList.clear()}
                    className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-500 underline-offset-4 hover:text-ink hover:underline"
                  >
                    Clear list
                  </button>
                </div>

                <ul className="divide-y divide-neutral-200">
                  {lines.map(({ product, qty }) => (
                    <li key={product.id} className="flex items-center gap-4 px-5 py-4 sm:px-6">
                      <Link to={`/products/${product.id}`} className="shrink-0 bg-tile">
                        <img
                          src={thumbOf(product.image)}
                          alt=""
                          width={80}
                          height={80}
                          loading="lazy"
                          className="h-16 w-16 object-contain p-1.5 mix-blend-multiply sm:h-20 sm:w-20"
                        />
                      </Link>

                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-clay">{product.brand}</p>
                        <Link to={`/products/${product.id}`} className="mt-1 block truncate text-[15px] text-ink hover:underline">
                          {product.name}
                        </Link>
                        <p className="mt-0.5 truncate text-xs text-neutral-500">{product.category}</p>
                      </div>

                      <div className="flex items-center border border-neutral-300">
                        <button
                          type="button"
                          aria-label={`Fewer ${product.name}`}
                          onClick={() => quoteList.setQty(product.id, qty - 1)}
                          disabled={qty <= 1}
                          className="flex h-10 w-9 items-center justify-center text-ink disabled:opacity-30"
                        >
                          <Minus aria-hidden="true" className="h-3.5 w-3.5" />
                        </button>
                        <input
                          type="number"
                          inputMode="numeric"
                          min={1}
                          value={qty}
                          aria-label={`Quantity of ${product.name}`}
                          onChange={(e) => quoteList.setQty(product.id, Number(e.target.value))}
                          className="h-10 w-14 border-x border-neutral-300 bg-transparent text-center text-sm tabular-nums text-ink focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                        />
                        <button
                          type="button"
                          aria-label={`More ${product.name}`}
                          onClick={() => quoteList.setQty(product.id, qty + 1)}
                          className="flex h-10 w-9 items-center justify-center text-ink"
                        >
                          <Plus aria-hidden="true" className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        aria-label={`Remove ${product.name}`}
                        onClick={() => quoteList.remove(product.id)}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-neutral-500 transition hover:bg-tile hover:text-ink"
                      >
                        <Trash2 aria-hidden="true" className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-neutral-200 px-5 py-4 sm:px-6">
                  <Link to="/products" className="link-draw text-[11px] font-medium uppercase tracking-[0.22em] text-ink">
                    Add more products
                  </Link>
                </div>
              </div>

              {/* Contact details and send */}
              <form
                className="bg-white p-6 ring-1 ring-neutral-200 sm:p-8 lg:sticky lg:top-28"
                onSubmit={(e) => {
                  e.preventDefault();
                  send();
                }}
              >
                <h2 className="font-display text-3xl text-ink">Your details</h2>
                <div className="mt-6 space-y-5">
                  {fields.map((field) => (
                    <div key={field.name}>
                      <label htmlFor={`ql-${field.name}`} className={labelClass}>
                        {field.label}
                        {field.required && <span className="text-neutral-400"> *</span>}
                      </label>
                      <input
                        id={`ql-${field.name}`}
                        name={field.name}
                        type={field.type}
                        required={field.required}
                        autoComplete={field.autoComplete}
                        placeholder={field.placeholder}
                        value={contact[field.name]}
                        onChange={onChange}
                        className={inputClass}
                      />
                    </div>
                  ))}
                  <div>
                    <label htmlFor="ql-message" className={labelClass}>
                      Message
                    </label>
                    <textarea
                      id="ql-message"
                      name="message"
                      rows={3}
                      placeholder="Delivery area, timeline, or anything else"
                      value={contact.message}
                      onChange={onChange}
                      className={`${inputClass} h-auto py-3`}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-base font-semibold text-white transition hover:bg-[#1ebe5b]"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  Send quote list on WhatsApp
                </button>
                <p className="mt-3 text-center text-xs text-neutral-500">
                  Opens WhatsApp with your list ready to send to Goyal Brothers.
                </p>

                {sent && (
                  <div role="status" className="mt-5 border-t border-neutral-200 pt-5 text-center">
                    <p className="text-sm text-neutral-600">Sent your list on WhatsApp?</p>
                    <button
                      type="button"
                      onClick={() => {
                        quoteList.clear();
                        setSent(false);
                      }}
                      className="mt-2 text-[10px] font-medium uppercase tracking-[0.22em] text-ink underline underline-offset-4"
                    >
                      Clear the list
                    </button>
                  </div>
                )}
              </form>
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  );
}
