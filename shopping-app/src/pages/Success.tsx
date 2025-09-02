import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { clearCart } from "../lib/cart";

export default function SuccessPage() {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id");

  useEffect(() => {
    // clear the cart once we land on success
    clearCart();
  }, []);

  return (
    <div className="mx-auto max-w-[700px] px-6 py-24 font-mono">
      <h1 className="mb-6 text-[14px] font-normal">Order complete</h1>
      <p className="text-[12px] text-gray-700">
        Thanks! Your payment was successful.
      </p>
      {sessionId && (
        <p className="mt-2 text-[11px] text-gray-500">
          Stripe session: {sessionId}
        </p>
      )}
      <Link to="/shop" className="mt-6 inline-block text-[12px] underline underline-offset-4">
        keep shopping
      </Link>
    </div>
  );
}
