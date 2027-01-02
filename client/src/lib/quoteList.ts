import { useSyncExternalStore } from "react";
import { products } from "@/data/products";
import type { Product } from "@/types/product";
import { site } from "./site";

// The buyer's quote list: products and quantities, kept in this browser so it
// is still there on the next visit. Nothing is sent anywhere until the buyer
// presses Send, which opens WhatsApp with the whole list.

export interface QuoteItem {
  id: number;
  qty: number;
}

const KEY = "gb-quote-list";
const EMPTY: QuoteItem[] = [];

let items: QuoteItem[] = EMPTY;
let loaded = false;
let lastAdded: { id: number; at: number } | null = null;
const listeners = new Set<() => void>();
const addListeners = new Set<(id: number) => void>();

// Lets the "added" note show only when something is added, not on every change
export function onQuoteAdd(listener: (id: number) => void) {
  addListeners.add(listener);
  return () => {
    addListeners.delete(listener);
  };
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = JSON.parse(window.localStorage.getItem(KEY) || "[]");
    if (Array.isArray(raw)) {
      items = raw
        .filter((row) => products.some((product) => product.id === row?.id))
        .map((row) => ({ id: Number(row.id), qty: Math.max(1, Math.floor(Number(row.qty)) || 1) }));
    }
  } catch {
    items = EMPTY;
  }
}

function save(next: QuoteItem[]) {
  items = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private browsing can block storage; the list still works for this visit
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    loaded = false;
    load();
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const snapshot = () => {
  load();
  return items;
};

export const quoteList = {
  add(id: number, qty = 1) {
    load();
    const found = items.find((item) => item.id === id);
    const next = found
      ? items.map((item) => (item.id === id ? { ...item, qty: item.qty + qty } : item))
      : [...items, { id, qty }];
    lastAdded = { id, at: Date.now() };
    save(next);
    addListeners.forEach((listener) => listener(id));
  },
  setQty(id: number, qty: number) {
    load();
    const safe = Math.max(1, Math.min(99999, Math.floor(qty) || 1));
    save(items.map((item) => (item.id === id ? { ...item, qty: safe } : item)));
  },
  remove(id: number) {
    load();
    save(items.filter((item) => item.id !== id));
  },
  clear() {
    save(EMPTY);
  },
  lastAdded: () => lastAdded,
};

export function useQuoteList() {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY);
}

export function useQuoteCount() {
  return useQuoteList().length;
}

export function quoteLines(list: QuoteItem[]): { product: Product; qty: number }[] {
  return list
    .map((item) => ({ product: products.find((product) => product.id === item.id), qty: item.qty }))
    .filter((line): line is { product: Product; qty: number } => Boolean(line.product));
}

export interface QuoteContact {
  company: string;
  person: string;
  mobile: string;
  email: string;
  message: string;
}

// The same WhatsApp chat the Request a Quote form uses, with every item listed
export function quoteListWhatsappHref(list: QuoteItem[], contact: QuoteContact) {
  const lines = quoteLines(list)
    .map(({ product, qty }, i) => `${i + 1}. ${product.name} (${product.brand}), Qty: ${qty}`)
    .join("\n");
  const text = `Hello Goyal Brothers,

*New Quote Request (quote list)*

🏢 Company: ${contact.company}

👤 Contact Person: ${contact.person}

📞 Mobile: ${contact.mobile}

📧 Email: ${contact.email}

📦 Products:
${lines}

📝 Message:
${contact.message}`;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
