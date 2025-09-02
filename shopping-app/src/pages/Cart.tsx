// src/pages/Cart.tsx
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  clearCart,
  getCart,
  // removeLine,
  type CartLine,
  // If formatUSD lives in lib/cart:
  // If formatUSD lives in lib/cart:
  // formatUSD,
  // If you keep formatUSD in data/products instead:
  // } from "../lib/cart";
  // import { formatUSD } from "../data/products";
} from "../lib/cart";
import { formatUSD } from "../data/products";

export default function CartPage() {
  const [lines, setLines] = useState<CartLine[]>(() => getCart());

  // keep in sync across tabs / other pages
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === "cart:v1") setLines(getCart());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.price * l.qty, 0),
    [lines]
  );

  const refresh = () => setLines(getCart());

  const handleQty = (index: number, nextQty: number) => {
    if (nextQty < 1) {
      // removeLine(index);
      // TODO: Replace with correct removal logic, e.g. setLines(prev => prev.filter((_, i) => i !== index));
      setLines(prev => prev.filter((_, i) => i !== index));
    } else {
      setQty(index, nextQty);
    }
    refresh();
  };

  const handleRemove = (index: number) => {
    // removeLine(index);
    // TODO: Replace with correct removal logic, e.g. setLines(prev => prev.filter((_, i) => i !== index));
    setLines(prev => prev.filter((_, i) => i !== index));
    refresh();
  };

  const handleClear = () => {
    clearCart();
    setLines([]);
  };

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-[900px] px-6 py-24 font-mono">
        <h1 className="mb-6 text-[14px] font-normal">Cart</h1>
        <p className="text-[12px] text-gray-600">Your cart is empty.</p>
        <Link to="/shop" className="mt-6 inline-block text-[12px] underline underline-offset-4">
          keep shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1100px] px-6 py-20 font-mono">
      <h1 className="mb-8 text-[14px] font-normal">Cart</h1>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Items */}
        <ul className="space-y-6 lg:col-span-8">
          {lines.map((l, i) => (
            <li key={`${l.id}-${l.size ?? "nosize"}`} className="flex gap-4 border-b pb-6">
              <Link to={`/product/${l.slug}`} className="block h-24 w-24 flex-shrink-0 overflow-hidden bg-white">
                <img src={l.imageUrl} alt={l.title} className="h-full w-full object-contain" />
              </Link>

              <div className="flex-1">
                <Link
                  to={`/product/${l.slug}`}
                  className="block leading-5 text-[12px] font-normal hover:underline"
                >
                  {l.title}
                </Link>

                <div className="mt-1 text-[11px] text-gray-600">
                  {l.size ? <>size: {l.size}</> : <>size: —</>}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <div className="inline-flex items-center rounded border">
                    <button
                      className="px-2 py-1 text-[12px] disabled:opacity-40"
                      onClick={() => handleQty(i, l.qty - 1)}
                      aria-label="Decrease quantity"
                      disabled={l.qty === 1}
                    >
                      −
                    </button>
                    <span className="px-3 text-[12px]">{l.qty}</span>
                    <button
                      className="px-2 py-1 text-[12px]"
                      onClick={() => handleQty(i, l.qty + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => handleRemove(i)}
                    className="text-[12px] underline underline-offset-4"
                  >
                    remove
                  </button>
                </div>
              </div>

              <div className="text-right">
                <div className="text-[12px]">{formatUSD(l.price)}</div>
                <div className="mt-1 text-[11px] text-gray-600">
                  total: {formatUSD(l.price * l.qty)}
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <aside className="lg:col-span-4">
          <div className="rounded border p-5">
            <div className="mb-2 flex items-center justify-between text-[12px]">
              <span>items</span>
              <span>{lines.reduce((n, l) => n + l.qty, 0)}</span>
            </div>
            <div className="mb-4 flex items-center justify-between text-[12px]">
              <span>subtotal</span>
              <span>{formatUSD(subtotal)}</span>
            </div>

            <Link to="/checkout" className="btn-red w-full">checkout now</Link>


            <Link
              to="/shop"
              className="mt-3 block w-full text-center text-[12px] underline underline-offset-4"
            >
              keep shopping
            </Link>

            <button
              onClick={handleClear}
              className="mt-3 block w-full text-center text-[12px] text-gray-600 underline underline-offset-4"
            >
              clear cart
            </button>

            <p className="mt-4 text-[11px] leading-5 text-gray-600">
              * Shipping & taxes calculated at checkout. Some exceptions may apply.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
