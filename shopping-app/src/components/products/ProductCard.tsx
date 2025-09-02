import { Link } from "react-router-dom";
import AddToCartButton from "./AddToCartButton";

export type Product = {
  id: string;
  title: string;
  price: number;      // cents
  imageUrl: string;
  slug: string;
  inStock?: boolean;
  description: string;
  properties: string[];
  sizes?: string[];
};

type Props = {
  product: Product;
  onAddToCart: (p: Product) => void;
  /** show a bigger image area (for Home's two hero tiles) */
  variant?: "default" | "large";
  /** Hidden Season-style lists don't show an add button */
  showAdd?: boolean;
};

export default function ProductCard({
  product,
  onAddToCart,
  variant = "default",
  showAdd = false,
}: Props) {
  const priceUSD = `$${(product.price / 100).toFixed(2)} USD`;

  // image height: larger on Home heroes, smaller elsewhere
  const h = variant === "large"
    ? "h-[520px] md:h-[620px]"  // roomy cut-out
    : "h-[340px] md:h-[380px]"; // standard list tile

  return (
    <article className="group flex flex-col">
      <Link to={`/product/${product.slug}`} className="block w-full">
        <div className={`w-full ${h}`}>
          <img
            src={product.imageUrl}
            alt={product.title}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            loading="lazy"
          />
        </div>
      </Link>

      <div className="mt-2">
        <Link
          to={`/product/${product.slug}`}
          className="block text-[10px] uppercase tracking-[0.14em] text-black"
        >
          {product.title}
        </Link>
        <p className="text-[10px] tracking-[0.14em] text-gray-500">{priceUSD}</p>
      </div>

      {showAdd && (
        <div className="mt-3">
          <AddToCartButton
            onAdd={() => onAddToCart(product)}
            disabled={product.inStock === false}
            label={product.inStock === false ? "Out of stock" : "Add to cart"}
          />
        </div>
      )}
    </article>
  );
}
