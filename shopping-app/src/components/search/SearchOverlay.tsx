import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiX } from "react-icons/fi";
import { products } from "../../data/products";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function SearchOverlay({ open, onClose }: Props) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // focus + ESC + body scroll lock
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) {
      document.body.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 0);
      window.addEventListener("keydown", onKey);
    } else {
      document.body.style.overflow = "";
      setQ("");
      window.removeEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    return products
      .filter((p) => {
        const hay = (
          p.title +
          " " +
          (p.description ?? "") +
          " " +
          (p.properties ?? []).join(" ")
        ).toLowerCase();
        return hay.includes(s);
      })
      .slice(0, 12); // cap results
  }, [q]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] bg-white/75 backdrop-blur">
      {/* click outside to close */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative mx-auto mt-24 w-full max-w-[900px] bg-white ring-1 ring-black/10 shadow-xl">
        {/* search input bar */}
        <div className="flex items-center gap-3 border-b px-4 py-3">
          <FiSearch className="text-gray-500" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="search products…"
            className="w-full bg-transparent font-mono text-[14px] outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 text-xl text-gray-600 hover:text-black"
            aria-label="Close search"
          >
            <FiX />
          </button>
        </div>

        {/* results */}
        <div className="max-h-[60vh] overflow-auto px-4 py-4">
          {!q && (
            <p className="px-1 py-8 font-mono text-[12px] text-gray-500">
              type to search…
            </p>
          )}

          {q && results.length === 0 && (
            <p className="px-1 py-8 font-mono text-[12px] text-gray-500">
              no results for “{q}”.
            </p>
          )}

          {results.length > 0 && (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/product/${p.slug}`}
                    onClick={onClose}
                    className="group block"
                  >
                    <div className="aspect-square overflow-hidden border">
                      <img
                        src={p.imageUrl}
                        alt={p.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-2">
                      <div className="font-mono text-[12px]">{p.title}</div>
                      <div className="font-mono text-[11px] text-gray-600">
                        ${(p.price / 100).toFixed(2)}
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
