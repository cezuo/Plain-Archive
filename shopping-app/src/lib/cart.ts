// src/lib/cart.ts

export type CartLine = {
  id: string;
  slug: string;
  title: string;
  imageUrl: string;
  price: number;              // cents
  size?: "S" | "M" | "L" | "XL";
  qty: number;
};

const KEY = "cart:v1";
const EVT = "cart:changed"; // custom event name for same-tab updates

// --- storage helpers ---
function read(): CartLine[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CartLine[]) : [];
  } catch {
    return [];
  }
}

function write(lines: CartLine[]) {
  localStorage.setItem(KEY, JSON.stringify(lines));

  // Notify this tab
  try {
    window.dispatchEvent(new CustomEvent(EVT, { detail: { count: getCartCount(), lines } }));
  } catch {}

  // The browser will fire a 'storage' event in *other* tabs automatically
}

// --- public API ---
export const getCart = (): CartLine[] => read();
export const setCart = (lines: CartLine[]) => write(lines);
export const clearCart = () => write([]);

// count/total helpers
export const cartCount = (): number => read().reduce((n, l) => n + l.qty, 0);
export function getCartCount(): number {         // <-- named export for Navbar.tsx
  return cartCount();
}
export const cartTotal = (): number => read().reduce((sum, l) => sum + l.price * l.qty, 0);
export const formatUSD = (cents: number): string => `$${(cents / 100).toFixed(2)}`;

/** Add a line. If same product+size already exists, increments qty instead. */
export function addToCart(line: Omit<CartLine, "qty"> & { qty?: number }) {
  const lines = read();
  const idx = lines.findIndex((l) => l.id === line.id && l.size === line.size);

  if (idx >= 0) {
    lines[idx].qty += line.qty ?? 1;
  } else {
    lines.push({ ...line, qty: line.qty ?? 1 });
  }
  write(lines);
}

/** Set quantity for a line by index (clamped to >= 1). */
export function setQty(index: number, qty: number) {
  const lines = read();
  if (!lines[index]) return;
  lines[index].qty = Math.max(1, qty);
  write(lines);
}

/** Remove a line by index. */
export function removeLine(index: number) {
  const lines = read();
  lines.splice(index, 1);
  write(lines);
}

/** Subscribe to cart changes. Calls cb with the latest count. */
export function subscribeCart(cb: (count: number) => void) {
  const handleCustom = (e: Event) => {
    // prefer detail if available, else recompute
    // @ts-expect-error - detail exists on CustomEvent
    const count = e?.detail?.count ?? getCartCount();
    cb(count);
  };
  const handleStorage = (e: StorageEvent) => {
    if (e.key === KEY) cb(getCartCount());
  };

  window.addEventListener(EVT, handleCustom as EventListener);
  window.addEventListener("storage", handleStorage);

  // fire once initially
  cb(getCartCount());

  return () => {
    window.removeEventListener(EVT, handleCustom as EventListener);
    window.removeEventListener("storage", handleStorage);
  };
}
