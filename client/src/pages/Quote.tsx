import { useState, type ChangeEvent } from "react";
import { useSearchParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { Button } from "@/components/ui/button";
import PageHero from "../components/common/PageHero";
import { MessageCircle } from "lucide-react";

const inputClass =
  "h-12 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-base text-neutral-900 transition placeholder:text-neutral-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100";
const labelClass = "mb-2 block text-sm font-semibold text-neutral-700";

export default function Quote() {
  const [searchParams] = useSearchParams();

  const productName = searchParams.get("product") || "";

 const [form, setForm] = useState({
  company: "",
  person: "",
  mobile: "",
  email: "",
  product: productName,
  quantity: "",
  requestPhotos: false,
  message: "",
});

  const handleChange = (
  e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
  const { name, value } = e.target;

  setForm({
    ...form,
    [name]:
      e.target instanceof HTMLInputElement && e.target.type === "checkbox"
        ? e.target.checked
        : value,
  });
};

  const handleSubmit = () => {
    const whatsappMessage = encodeURIComponent(
`Hello GB Goyal Brothers,

*New Quote Request*

🏢 Company: ${form.company}

👤 Contact Person: ${form.person}

📞 Mobile: ${form.mobile}

📧 Email: ${form.email}

📦 Product Required: ${form.product}

🔢 Quantity: ${form.quantity}

📸 More Product Photos Required: ${form.requestPhotos ? "Yes" : "No"}

📝 Message:
${form.message}`
    );

    window.open(
      `https://wa.me/919311226400?text=${whatsappMessage}`,
      "_blank"
    );
  };

  return (
    <MainLayout>
      {/* Hero */}
      <PageHero
        eyebrow="QUOTATION"
        breadcrumb="Request a Quote"
        title="Request a Quote"
        description="Looking for bulk products? Fill out the form below and we'll get back to you with our best quotation."
      />

      {/* Quote Form */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-10">
            <form
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
            >
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="quote-company" className={labelClass}>
                    Company Name
                  </label>
                  <input
                    id="quote-company"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    type="text"
                    placeholder="ABC Pvt Ltd"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="quote-person" className={labelClass}>
                    Contact Person
                  </label>
                  <input
                    id="quote-person"
                    name="person"
                    value={form.person}
                    onChange={handleChange}
                    type="text"
                    placeholder="John Doe"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="quote-mobile" className={labelClass}>
                    Mobile Number
                  </label>
                  <input
                    id="quote-mobile"
                    name="mobile"
                    value={form.mobile}
                    onChange={handleChange}
                    type="tel"
                    placeholder="+91 9876543210"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="quote-email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="quote-email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    type="email"
                    placeholder="company@email.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
                <div>
                  <label htmlFor="quote-product" className={labelClass}>
                    Product Required
                  </label>
                  <input
                    id="quote-product"
                    name="product"
                    value={form.product}
                    onChange={handleChange}
                    type="text"
                    placeholder="Select Product"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="quote-quantity" className={labelClass}>
                    Quantity Required
                  </label>
                  <input
                    id="quote-quantity"
                    name="quantity"
                    value={form.quantity}
                    onChange={handleChange}
                    type="text"
                    placeholder="100 Pieces"
                    className={inputClass}
                  />
                </div>
              </div>

              <label className="flex cursor-pointer items-start gap-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-5 transition hover:border-brand-300 hover:bg-brand-50/50">
                <input
                  type="checkbox"
                  name="requestPhotos"
                  checked={form.requestPhotos}
                  onChange={handleChange}
                  className="mt-1 h-5 w-5 cursor-pointer accent-brand-700"
                />

                <div>
                  <p className="font-semibold text-neutral-900">Request More Product Photos</p>

                  <p className="mt-1 text-sm leading-6 text-neutral-500">
                    Select this option if you would like additional images of the
                    product before placing your order.
                  </p>
                </div>
              </label>

              <div>
                <label htmlFor="quote-message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="quote-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Please share your best quotation..."
                  className={`${inputClass} h-auto py-3`}
                />
              </div>

              <Button
                type="submit"
                className="h-13 w-full rounded-full bg-neutral-950 text-lg font-semibold text-white shadow-lg shadow-neutral-950/15 hover:bg-neutral-800"
              >
                <MessageCircle aria-hidden="true" className="h-5 w-5" />
                Submit Quote Request
              </Button>

              <p className="text-center text-sm text-neutral-500">
                Your request opens in WhatsApp, ready to send to our team.
              </p>
            </form>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
