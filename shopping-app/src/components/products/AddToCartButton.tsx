type Props = {
  onAdd: () => void;
  disabled?: boolean;
  label?: string;
};

export default function AddToCartButton({ onAdd, disabled, label = "Add to cart" }: Props) {
  return (
    <button
      onClick={onAdd}
      disabled={disabled}
      className="w-full rounded-md bg-black px-4 py-3 text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {label}
    </button>
  );
}
