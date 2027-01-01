// The shopping cart, saved in the visitor's browser (localStorage) so it is
// still there after a refresh or on a later visit. Works in every open tab.
import { useSyncExternalStore } from "react";
import type { Product } from "@/types/product";
import { MAX_QTY_PER_ITEM, priceOf, productById } from "@/lib/pricing";
import { SAMPLE_PRICES } from "@/lib/env";

export interface CartItem {
  id: number;
  qty: number;
}

export interface CartLine {
  product: Product;
  qty: number;
  price: number;
  total: number;
}

const STORAGE_KEY = "gb-cart-v1";
const EMPTY: CartItem[] = [];
const listeners = new Set<() => void>();
let items: CartItem[] | null = null;

function clampQty(qty: number) {
  return Math.max(0, Math.min(MAX_QTY_PER_ITEM, Math.floor(qty)));
}

function read(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is CartItem =>
          typeof item?.id === "number" && typeof item?.qty === "number"
      )
      .map((item) => ({ id: item.id, qty: clampQty(item.qty) }))
      .filter((item) => item.qty > 0 && productById.has(item.id));
  } catch {
    return [];
  }
}

function current(): CartItem[] {
  if (items === null) items = read();
  return items;
}

function save(next: CartItem[]) {
  items = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Private browsing or storage full: the cart still works until refresh
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      items = read();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export const cart = {
  add(id: number, qty = 1) {
    const product = productById.get(id);
    if (!product || priceOf(product, SAMPLE_PRICES) === null) return;
    const list = current();
    const existing = list.find((item) => item.id === id);
    save(
      existing
        ? list.map((item) => (item.id === id ? { id, qty: clampQty(item.qty + qty) } : item))
        : [...list, { id, qty: clampQty(qty) }]
    );
    announce(product.name);
  },
  setQty(id: number, qty: number) {
    const next = clampQty(qty);
    save(
      next === 0
        ? current().filter((item) => item.id !== id)
        : current().map((item) => (item.id === id ? { id, qty: next } : item))
    );
  },
  remove(id: number) {
    save(current().filter((item) => item.id !== id));
  },
  clear() {
    save([]);
  },
};

export function useCartItems(): CartItem[] {
  return useSyncExternalStore(subscribe, current, () => EMPTY);
}

// Cart lines with product details and prices. Items whose price was removed
// since they were added are left out.
export function toLines(list: CartItem[]): CartLine[] {
  return list.flatMap((item) => {
    const product = productById.get(item.id);
    const price = product ? priceOf(product, SAMPLE_PRICES) : null;
    if (!product || price === null) return [];
    return [{ product, qty: item.qty, price, total: price * item.qty }];
  });
}

export function useCart() {
  const list = useCartItems();
  const lines = toLines(list);
  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.total, 0);
  return { lines, count, subtotal };
}

// ---------- "Added to cart" note ----------

let lastAdded: { name: string; at: number } | null = null;
const addedListeners = new Set<() => void>();

function announce(name: string) {
  lastAdded = { name, at: Date.now() };
  addedListeners.forEach((listener) => listener());
}

export function dismissAdded() {
  lastAdded = null;
  addedListeners.forEach((listener) => listener());
}

export function useLastAdded() {
  return useSyncExternalStore(
    (listener) => {
      addedListeners.add(listener);
      return () => addedListeners.delete(listener);
    },
    () => lastAdded,
    () => null
  );
}
