import type { Product } from "../products/ProductCard";

type CartLine = {
  product: Product;
  qty: number;
};

type Props = {
  line: CartLine;
  onInc: () => void;
  onDec: () => void;
  onRemove: () => void;
};

export default function CartItem({ line, onInc, onDec, onRemove }: Props) {
  const { product, qty } = line;
  const price = (product.price / 100).toFixed(2);
  const total = ((product.price * qty) / 100).toFixed(2);

  return (
    <div className="flex gap-4 border-b py-4">
      <img
        src={product.imageUrl}
        alt={product.title}
        className="h-24 w-24 rounded-md object-cover"
      />

      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-sm font-medium">{product.title}</h3>
            <p className="text-sm text-gray-600">${price} each</p>
          </div>
          <button className="text-sm text-gray-500 hover:text-black" onClick={onRemove}>
            Remove
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="inline-flex items-center gap-2">
            <button
              className="h-8 w-8 rounded border text-lg leading-none hover:bg-gray-50"
              onClick={onDec}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-8 text-center text-sm">{qty}</span>
            <button
              className="h-8 w-8 rounded border text-lg leading-none hover:bg-gray-50"
              onClick={onInc}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <p className="text-sm font-semibold">${total}</p>
        </div>
      </div>
    </div>
  );
}
