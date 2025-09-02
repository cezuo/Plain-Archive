// src/pages/Checkout.tsx
"use client";

import { useMemo, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { getCart, type CartLine, formatUSD } from "../lib/cart";
import {
  Elements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

/** IMPORTANT: set VITE_STRIPE_PK in your .env and restart the dev server */
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PK || "");

type Form = {
  email: string;
  country: string;
  first: string;
  last: string;
  address1: string;
  address2: string;
  city: string;
  stateProv: string;
  postal: string;
  phone: string;
  saveForNext: boolean;
  code: string;
};

const STATES_US = [
  "alabama","alaska","arizona","arkansas","california","colorado","connecticut","delaware",
  "florida","georgia","hawaii","idaho","illinois","indiana","iowa","kansas","kentucky",
  "louisiana","maine","maryland","massachusetts","michigan","minnesota","mississippi",
  "missouri","montana","nebraska","nevada","new hampshire","new jersey","new mexico",
  "new york","north carolina","north dakota","ohio","oklahoma","oregon","pennsylvania",
  "rhode island","south carolina","south dakota","tennessee","texas","utah","vermont",
  "virginia","washington","west virginia","wisconsin","wyoming",
];

export default function CheckoutPage() {
  const lines: CartLine[] = getCart();
  if (lines.length === 0) return <Navigate to="/cart" replace />;

  const [form, setForm] = useState<Form>({
    email: "",
    country: "united states",
    first: "",
    last: "",
    address1: "",
    address2: "",
    city: "",
    stateProv: "florida",
    postal: "",
    phone: "",
    saveForNext: false,
    code: "",
  });

  const onChange: React.ChangeEventHandler<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  > = (e) => {
    const { name, type } = e.target as HTMLInputElement;
    setForm((p) => ({
      ...p,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value,
    }));
  };

  const subtotal = useMemo(() => lines.reduce((sum, l) => sum + l.price * l.qty, 0), [lines]);

  const hasAddress =
    !!form.email &&
    !!form.first &&
    !!form.last &&
    !!form.address1 &&
    !!form.city &&
    !!form.stateProv &&
    !!form.postal;

  // free shipping >= $250, otherwise $10 once address exists
  const shipping = hasAddress ? (subtotal >= 25000 ? 0 : 1000) : null;
  const total = subtotal + (shipping ?? 0);

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12 font-mono">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* LEFT: form */}
        <div className="lg:col-span-7">
          {/* express */}
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-wide text-gray-700">express checkout</p>
            <button
              type="button"
              className="w-[260px] rounded bg-[#f6c657] px-5 py-3 text-[12px] font-semibold tracking-wide"
              title="PayPal (demo)"
            >
              Pay<span className="text-[#1f3563]">Pal</span>
            </button>
          </div>

          <hr className="my-5 border-gray-200" />

          {/* contact */}
          <section className="space-y-2">
            <h2 className="text-[11px] uppercase tracking-wide text-gray-700">contact</h2>
            <input
              className="field"
              placeholder="email"
              name="email"
              value={form.email}
              onChange={onChange}
              type="email"
              autoComplete="email"
              required
            />
          </section>

          {/* delivery */}
          <section className="mt-6 space-y-3">
            <h2 className="text-[11px] uppercase tracking-wide text-gray-700">delivery</h2>
            <p className="text-[10px] text-gray-500">
              must be the same as your credit card address
            </p>

            <div className="grid grid-cols-1 gap-3">
              <select className="select" name="country" value={form.country} onChange={onChange} required>
                <option value="united states">united states</option>
                <option value="canada">canada</option>
                <option value="mexico">mexico</option>
              </select>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <input className="field" placeholder="first name" name="first" value={form.first} onChange={onChange} required />
                <input className="field" placeholder="last name" name="last" value={form.last} onChange={onChange} required />
              </div>

              <input className="field" placeholder="address" name="address1" value={form.address1} onChange={onChange} required />
              <input className="field" placeholder="apt, unit, etc. (optional)" name="address2" value={form.address2} onChange={onChange} />

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <input className="field" placeholder="city" name="city" value={form.city} onChange={onChange} required />
                <select className="select" name="stateProv" value={form.stateProv} onChange={onChange} required>
                  {STATES_US.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <input className="field" placeholder="postal code" name="postal" value={form.postal} onChange={onChange} required />
              </div>

              <div className="relative">
                <input className="field pr-8" placeholder="phone" name="phone" value={form.phone} onChange={onChange} />
                <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                  ⓘ
                </span>
              </div>

              <label className="mt-1 inline-flex select-none items-center gap-2 text-[12px]">
                <input
                  type="checkbox"
                  className="h-3.5 w-3.5 rounded border-gray-300"
                  name="saveForNext"
                  checked={form.saveForNext}
                  onChange={onChange}
                />
                save this information for next time
              </label>
            </div>
          </section>

          {/* shipping method */}
          <section className="mt-6">
            <h2 className="mb-2 text-[11px] uppercase tracking-wide text-gray-700">shipping method</h2>
            <div className="rounded border bg-gray-50 p-4 text-[12px] text-gray-600">
              {hasAddress
                ? "enter your contact information and shipping address to view available shipping methods."
                : "enter your contact information and shipping address to view available shipping methods."}
            </div>
          </section>

          {/* credit card information — styled like ref screenshots */}
          <section className="mt-6">
            <h2 className="mb-2 text-[11px] uppercase tracking-wide text-gray-700">credit card information</h2>

            {!import.meta.env.VITE_STRIPE_PK ? (
              <div className="rounded border p-4 text-[12px] text-red-600">
                Missing <code>VITE_STRIPE_PK</code> (publishable key). Add it to <code>.env</code> and restart the dev server.
              </div>
            ) : (
              <Elements stripe={stripePromise} options={{ appearance: { theme: "stripe" } }}>
                <CardBlock disabledSubmit={!hasAddress} amount={total} />
              </Elements>
            )}
          </section>
        </div>

        {/* RIGHT: summary */}
        <aside className="lg:col-span-5">
          <div className="rounded border p-4">
            <ul className="space-y-3">
              {lines.map((l, i) => (
                <li key={`${l.id}-${l.size ?? "nosize"}-${i}`} className="flex items-center gap-3">
                  <div className="relative h-14 w-14 overflow-hidden rounded bg-white">
                    <img src={l.imageUrl} alt={l.title} className="h-full w-full object-contain" />
                    <span className="absolute -right-1 -top-1 rounded-full bg-black px-1.5 text-[10px] leading-4 text-white">
                      {l.qty}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="text-[11px] leading-4">{l.title}</div>
                    <div className="text-[10px] text-gray-600">{l.size ? <>size: {l.size}</> : "size: —"}</div>
                  </div>
                  <div className="text-[11px]">{formatUSD(l.price * l.qty)}</div>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center gap-2">
              <input
                className="field flex-1"
                placeholder="discount code or store credit"
                name="code"
                value={form.code}
                onChange={onChange}
              />
              <button type="button" className="rounded border px-3 py-2 text-[12px]">apply</button>
            </div>

            <hr className="my-4 border-gray-200" />

            <div className="space-y-2">
              <Row label="cart total" value={formatUSD(subtotal)} />
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-gray-600">shipping</span>
                <span className="text-gray-800">
                  {shipping === null ? "enter shipping address" : shipping === 0 ? "FREE" : formatUSD(shipping)}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t pt-3 text-[11px] font-medium">
                <span>order total</span>
                <span>{formatUSD(total)}</span>
              </div>
            </div>

            <p className="mt-3 text-[10px] text-red-600">
              free shipping on all orders over $250, some exceptions may apply
            </p>
          </div>

          <div className="mt-4 text-right">
            <Link to="/cart" className="text-[12px] underline underline-offset-4">
              back to cart
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-[11px]">
      <span className="text-gray-600">{label}</span>
      <span className="text-gray-800">{value}</span>
    </div>
  );
}

/* ------------------------- Stripe card block ------------------------- */

function CardBlock({ disabledSubmit, amount }: { disabledSubmit: boolean; amount: number }) {
  const stripe = useStripe();
  const elements = useElements();
  const [nameOnCard, setNameOnCard] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Tailwind wrapper used to make Stripe elements look like inputs
  const elWrap = "rounded border px-3 py-2 text-[12px] w-full bg-white";
  const mono = { base: { fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace", fontSize: "12px" as const } };

  async function handlePay(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!stripe || !elements) return;

    // Wire this to your server's PaymentIntent creation/confirmation.
    setBusy(true);
    await new Promise((r) => setTimeout(r, 600));
    setBusy(false);
    alert("Demo only: the card UI matches the screenshot. Hook this up to your server to process the payment.");
  }

  return (
    <form onSubmit={handlePay} className="rounded border">
      {/* top bar: radio + 'credit card' + logos */}
      <div className="flex items-center justify-between border-b px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full border border-black">
            <span className="ml-[2px] mt-[2px] block h-[7px] w-[7px] rounded-full bg-black" />
          </span>
          <span className="text-[12px]">credit card</span>
        </div>

        {/* tiny brand badges — lightweight SVGs */}
        <div className="flex items-center gap-1">
          <Badge bg="#1a1f71" text="VISA" />
          <Badge bg="#eb001b" text="MC" />
          <Badge bg="#2e77bc" text="AMEX" />
          <Badge bg="#ff6000" text="DISC" />
          <span className="ml-1 rounded border px-1 text-[10px]">+1</span>
        </div>
      </div>

      {/* inputs */}
      <div className="space-y-3 p-4">
        <div className={elWrap}>
          <CardNumberElement options={{ placeholder: "card number", style: mono }} />
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className={elWrap}>
            <CardExpiryElement options={{ placeholder: "expiration date (mm/yy)", style: mono }} />
          </div>
          <div className={elWrap}>
            <CardCvcElement options={{ placeholder: "security code", style: mono }} />
          </div>
        </div>

        <input
          className={elWrap}
          placeholder="name on card"
          value={nameOnCard}
          onChange={(e) => setNameOnCard(e.target.value)}
        />
      </div>

      {/* paypal radio row (visual only) */}
      <div className="flex items-center gap-2 border-t px-4 py-3">
        <span className="inline-block h-3 w-3 rounded-full border border-gray-400" />
        <span className="text-[12px]">paypal</span>
        <span className="ml-2 rounded bg-[#003087] px-1.5 py-[2px] text-[10px] font-semibold text-white">PayPal</span>
      </div>

      {/* footer buttons */}
      <div className="flex flex-col gap-2 border-t p-4">
        {error && <p className="text-[12px] text-red-600">{error}</p>}

        <button
          type="button"
          className="w-full rounded bg-black px-4 py-2 text-[12px] text-white"
          onClick={() => window.history.back()}
        >
          cancel
        </button>

        <button
          type="submit"
          className="w-full rounded bg-[#d64234] px-4 py-2 text-[12px] text-white hover:brightness-95 disabled:opacity-50"
          disabled={!stripe || !elements || disabledSubmit || busy}
          title={!disabledSubmit ? "" : "Enter your address before payment"}
        >
          {busy ? "processing…" : `process payment (${formatUSD(amount)})`}
        </button>
      </div>
    </form>
  );
}

/* tiny brand badges (no external assets) */
function Badge({ bg, text }: { bg: string; text: string }) {
  return (
    <span
      className="inline-flex h-[16px] items-center justify-center rounded text-[9px] font-semibold leading-none text-white"
      style={{ backgroundColor: bg, width: 34 }}
    >
      {text}
    </span>
  );
}
