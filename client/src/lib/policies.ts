// Text of the Terms, Privacy, Refund and Shipping pages.
// Anything written as [[...]] is a detail the owner still has to fill in.
// It shows on the page as a highlighted "To fill" note until it is replaced.
// Keep this file free of made-up facts: only what the site and checkout do.

import { site } from "./site";
import { deliveryAreas, deliveryFee, minimumOrder } from "./delivery";

export interface PolicySection {
  heading: string;
  paragraphs?: string[];
  points?: string[];
}

export interface Policy {
  path: string;
  title: string;
  eyebrow: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  sections: PolicySection[];
}

const address = site.addressLines.join(" ").replace(/,\s*$/, "");
const contactLine = `Call or WhatsApp ${site.phoneDisplay} or ${site.phone2Display}, or email ${site.email}.`;

const areaList = deliveryAreas.map((area) => area.name).join(", ");
const deliveryCost =
  deliveryFee > 0
    ? `Delivery costs ₹${deliveryFee} per order, shown at checkout before you pay.`
    : "Delivery is free on orders placed on this website.";
const minimumLine =
  minimumOrder > 0
    ? `The smallest order we take online is ₹${minimumOrder}.`
    : "There is no minimum order value for online orders.";

const lastUpdated = "Last updated: [[date these policies take effect]]";

export const policies: Policy[] = [
  {
    path: "/terms",
    title: "Terms & Conditions",
    eyebrow: "Policies",
    summary: `The rules for buying from ${site.name} on this website.`,
    seoTitle: "Terms & Conditions | Goyal Brothers",
    seoDescription:
      "Terms for buying household, kitchen and storage products online from Goyal Brothers, delivered in Delhi NCR.",
    sections: [
      {
        heading: "Who we are",
        paragraphs: [
          `This website is run by ${site.name} ([[legal name and type of business, for example partnership or proprietorship]]), GSTIN ${site.gstin}, ${address}.`,
          `When these terms say "we" or "us", they mean ${site.name}. "You" means the person placing an order or using the website.`,
        ],
      },
      {
        heading: "Using this website",
        points: [
          "You can browse products, ask for a quote, and buy products that show a price.",
          "Products marked Price on request are sold only by quote. Quotes, bulk and wholesale orders are agreed with us directly, and the terms we agree then apply to those orders.",
          "Please give correct contact and delivery details at checkout, so that we can reach you and deliver your order.",
        ],
      },
      {
        heading: "Prices and payment",
        points: [
          "Prices are in Indian rupees. [[say whether prices include GST]].",
          "You pay online through Razorpay, by UPI, card, net banking or wallet. We do not see or store your card or bank details.",
          "Your order is placed once the payment goes through and you see the order confirmation page.",
          "If a price on the website is wrong because of a clear mistake, we will contact you before we deliver. You can then pay the correct price or cancel for a full refund.",
        ],
      },
      {
        heading: "Orders and stock",
        points: [
          "Product photos are for guidance. Colours and packaging can differ slightly from the photo.",
          "If an item you paid for is out of stock, we will tell you and refund that item in full.",
          "We can refuse or cancel an order, for example if the delivery address is outside our area or the order looks fraudulent. If we cancel, we refund you in full.",
        ],
      },
      {
        heading: "Delivery, returns and refunds",
        paragraphs: [
          "Where and how we deliver is set out in our Shipping Policy. Cancellations, returns and refunds are set out in our Refund Policy. Both form part of these terms.",
        ],
      },
      {
        heading: "Liability",
        paragraphs: [
          "We are responsible for delivering the products you ordered in good condition. We are not responsible for losses that could not be foreseen when you placed the order. Nothing in these terms takes away your rights under Indian consumer law.",
        ],
      },
      {
        heading: "Law and disputes",
        paragraphs: [
          "These terms are governed by the laws of India. If we cannot settle a problem by talking to each other, it can be taken to the courts in [[city whose courts handle disputes]].",
        ],
      },
      {
        heading: "Changes and contact",
        paragraphs: [
          "We may update these terms. The version on this page on the day you order is the one that applies to your order.",
          contactLine,
          lastUpdated,
        ],
      },
    ],
  },
  {
    path: "/privacy",
    title: "Privacy Policy",
    eyebrow: "Policies",
    summary: "What we collect when you use this website, and what we do with it.",
    seoTitle: "Privacy Policy | Goyal Brothers",
    seoDescription:
      "How Goyal Brothers collects and uses your details when you order or ask for a quote on this website.",
    sections: [
      {
        heading: "What we collect",
        points: [
          "When you order: your name, mobile number, email, delivery address, landmark, city and pincode, and the items you buy.",
          "When you pay: Razorpay handles the payment. We receive the payment id and whether it went through. We never see your full card, UPI or bank details.",
          "When you ask for a quote or message us: the quote page opens WhatsApp with your message, so what you send reaches us through WhatsApp. Calls and emails reach us the usual way.",
          "Your cart is saved only in your own browser, so it is still there when you come back. We do not see it until you check out.",
        ],
      },
      {
        heading: "How we use it",
        points: [
          "To deliver your order and contact you about it.",
          "To handle refunds, returns and questions.",
          "To keep the records the law asks a business to keep, such as invoices for GST.",
          "We do not sell your details, and we do not send marketing messages unless you ask us to.",
        ],
      },
      {
        heading: "Who else sees it",
        points: [
          "Razorpay, which processes your payment and keeps your order details with it.",
          "Vercel, which hosts this website.",
          "[[any courier or delivery service you hand orders to, or write that you deliver yourself]].",
          "[[any email service you use to receive order emails, if you turn one on]].",
          "Government bodies, only where the law requires it.",
        ],
      },
      {
        heading: "Other services on the site",
        paragraphs: [
          "The website loads a font from Google Fonts, and links to Google Maps, WhatsApp and IndiaMART. These services may see your device's address when they load. Their own privacy policies apply to them.",
        ],
      },
      {
        heading: "How long we keep it",
        paragraphs: [
          "We keep order details for [[how long you keep order records, for example 8 years for tax records]], and then delete them.",
        ],
      },
      {
        heading: "Your choices",
        paragraphs: [
          "You can ask us what details we hold about you, ask us to correct them, or ask us to delete them where the law allows.",
          `To do this, or to raise a complaint, contact [[name of the person who handles privacy questions]] at ${site.email} or ${site.phoneDisplay}.`,
          lastUpdated,
        ],
      },
    ],
  },
  {
    path: "/refund-policy",
    title: "Refund & Cancellation Policy",
    eyebrow: "Policies",
    summary: "How to cancel an order, return an item or get your money back.",
    seoTitle: "Refund & Cancellation Policy | Goyal Brothers",
    seoDescription:
      "How to cancel, return or get a refund on products bought online from Goyal Brothers in Delhi NCR.",
    sections: [
      {
        heading: "Cancelling an order",
        points: [
          "You can cancel an order [[until when, for example before it leaves our warehouse]]. Call or WhatsApp us with your order reference.",
          "If you cancel in time, we refund the full amount you paid.",
        ],
      },
      {
        heading: "Damaged, wrong or missing items",
        points: [
          "Please check your order when it arrives.",
          "If an item is damaged, wrong or missing, tell us within [[time limit, for example 48 hours of delivery]], with a photo of the item and its packaging.",
          "[[what you offer then: a replacement, a refund, or the customer's choice]], at no extra cost to you.",
        ],
      },
      {
        heading: "Returning an item you don't want",
        points: [
          "You can return an unused item in its original packaging within [[return window, for example 7 days of delivery]].",
          "[[list any items that cannot be returned, or write that all items can be returned]].",
          "[[say who arranges and pays for the return pickup]].",
          "Once we receive the item and check it, we refund its price.",
        ],
      },
      {
        heading: "How refunds are paid",
        points: [
          "Refunds go back to the same account, card or UPI id you paid with, through Razorpay.",
          "We start the refund within [[number]] working days of approving it. Your bank may take a few more working days to show it.",
          "Orders paid by quote or in person are refunded the way we agree with you.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [contactLine, lastUpdated],
      },
    ],
  },
  {
    path: "/shipping-policy",
    title: "Shipping & Delivery Policy",
    eyebrow: "Policies",
    summary: "Where we deliver, what it costs and how long it takes.",
    seoTitle: "Shipping & Delivery Policy | Goyal Brothers",
    seoDescription:
      "Goyal Brothers delivers online orders in Delhi NCR: Delhi, Noida, Greater Noida, Ghaziabad, Gurugram and Faridabad.",
    sections: [
      {
        heading: "Where we deliver",
        paragraphs: [
          `We deliver online orders in Delhi NCR only: ${areaList}. The checkout page checks your pincode before you pay. We do not ship outside Delhi NCR.`,
        ],
      },
      {
        heading: "Cost",
        points: [deliveryCost, minimumLine],
      },
      {
        heading: "How long it takes",
        points: [
          "We deliver within [[delivery time, for example 2 to 4 working days of your order]].",
          "[[days and hours you deliver, for example Monday to Saturday, 10 am to 7 pm]].",
          "[[what happens if nobody is home, for example we call first and try again the next working day]].",
          "[[who delivers: your own van and staff, or a courier]].",
        ],
      },
      {
        heading: "If your order is late",
        paragraphs: [
          `If your order has not arrived in the time above, call or WhatsApp us on ${site.phoneDisplay} with your order reference and we will find out where it is.`,
        ],
      },
      {
        heading: "Bulk and wholesale orders",
        paragraphs: [
          "Delivery for quotes, bulk and wholesale orders is agreed with you at the time of the order.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [contactLine, `Our address: ${address}.`, lastUpdated],
      },
    ],
  },
];

export const policyByPath = new Map(policies.map((policy) => [policy.path, policy]));

// Every detail still to fill in, for a quick check before going live
export function placeholdersIn(policy: Policy) {
  const found: string[] = [];
  for (const section of policy.sections) {
    for (const text of [...(section.paragraphs ?? []), ...(section.points ?? [])]) {
      for (const match of text.matchAll(/\[\[(.+?)\]\]/g)) found.push(match[1]);
    }
  }
  return found;
}
