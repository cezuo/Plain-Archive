// src/pages/Home.tsx
import { Link } from "react-router-dom";
import ProductCard, { type Product } from "../components/products/ProductCard";
import { products } from "../data/products";

type Props = {
  onAddToCart: (p: Product) => void;
};

export default function Home({ onAddToCart }: Props) {
  // 3 rows, 2 items each (total 6)
  const row1 = products.slice(0, 2);
  const row2 = products.slice(2, 4);
  const row3 = products.slice(4, 6);

  return (
    <div className="mx-auto max-w-[1400px] px-6 md:px-10">
      {/* Row 1 — two large tiles */}
      <section className="mt-16 grid grid-cols-1 gap-y-16 md:mt-24 md:grid-cols-2 md:gap-x-28">
        {row1.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onAddToCart={onAddToCart}
            variant="large"   // first row bigger
            showAdd={false}
          />
        ))}
      </section>

      {/* Row 2 — two standard tiles */}
      <section className="mt-16 grid grid-cols-1 gap-y-16 md:grid-cols-2 md:gap-x-28">
        {row2.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onAddToCart={onAddToCart}
            showAdd={false}
          />
        ))}
      </section>

      {/* Row 3 — two standard tiles */}
      <section className="mt-16 grid grid-cols-1 gap-y-16 md:grid-cols-2 md:gap-x-28">
        {row3.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onAddToCart={onAddToCart}
            showAdd={false}
          />
        ))}
      </section>

      {/* View all */}
      <div className="mt-16 mb-24 flex justify-center">
        <Link
          to="/shop"
          className="text-[12px] font-mono tracking-wide underline underline-offset-4 hover:no-underline"
        >
          view all
        </Link>
      </div>
    </div>
  );
}
