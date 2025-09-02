import ProductCard from "../components/products/ProductCard";
import type { Product } from "../components/products/ProductCard";
import { products } from "../data/products"; // named import

type Props = {
  onAddToCart: (p: Product) => void;
};

export default function Shop({ onAddToCart }: Props) {
  return (
    <div className="mx-auto max-w-[1400px] px-6 md:px-10">
      <section className="mt-16 grid grid-cols-1 gap-y-16 sm:grid-cols-2 sm:gap-x-16 lg:grid-cols-3 lg:gap-x-24 lg:gap-y-20">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onAddToCart={onAddToCart}
            showAdd={false}
          />
        ))}
      </section>
    </div>
  );
}
