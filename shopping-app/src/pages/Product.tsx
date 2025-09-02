"use client";

import { useMemo, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import AddToCartButton from "../components/products/AddToCartButton";
import type { Product } from "../components/products/ProductCard";
import { products } from "../data/products";
import { addToCart } from "../lib/cart";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const [active, setActive] = useState(0);
  const [size, setSize] = useState<"S" | "M" | "L" | "XL" | null>(null);

  // find product by slug
  const index = useMemo(() => products.findIndex((p) => p.slug === slug), [slug]);
  const product: Product | undefined = index >= 0 ? products[index] : undefined;

  // related
  const getRelated = (current: Product, count = 4) =>
    products
      .filter((p) => p.id !== current.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, count);

  const related = useMemo(() => (product ? getRelated(product, 4) : []), [product]);

  // prev/next
  const prevSlug = index > 0 ? products[index - 1].slug : undefined;
  const nextSlug = index < products.length - 1 ? products[index + 1].slug : undefined;

  if (!product) return <Navigate to="/shop" replace />;

  const price = (product.price / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });

  // gallery (fallback to main image)
  const gallery: string[] =
    // @ts-expect-error optional images field allowed in data
    product.images && product.images.length ? product.images : [product.imageUrl];

  return (
    <div className="mx-auto max-w-[1400px] py-10 lg:py-14 font-mono">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        {/* LEFT: image + thumbs */}
        <div className="lg:col-span-7">
          <div className="aspect-square w-full overflow-hidden bg-white">
            <img
              src={gallery[active] || "/placeholder.svg"}
              alt={product.title}
              className="h-full w-full object-contain"
            />
          </div>

          {gallery.length > 1 && (
            <div className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-8 md:grid-cols-10">
              {gallery.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Show image ${i + 1}`}
                  className={`aspect-square overflow-hidden ${
                    i === active ? "ring-2 ring-black" : ""
                  }`}
                >
                  <img src={src || "/placeholder.svg"} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: info */}
        <div className="lg:col-span-5">
          <h1 className="mb-2 text-[14px] font-normal">{product.title}</h1>
          <div className="mb-6 text-[12px]">{price}</div>

          <p className="mb-6 max-w-prose text-[12px] leading-5 text-gray-700">
            {product.description ||
              "All cotton construction with a comfortable fit. Subtle details and a clean finish. Ships worldwide. Limited stock."}
          </p>

          {product.properties && (
            <div className="mb-6">
              <h3 className="mb-2 text-[11px] font-medium text-gray-900">Details:</h3>
              <ul className="space-y-1">
                {product.properties.map((prop, i) => (
                  <li key={i} className="text-[11px] text-gray-600">
                    • {prop}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Size picker */}
          <div className="mb-6">
            <div className="mb-2 text-[11px] text-gray-900">size:</div>
            <div className="flex flex-wrap gap-2">
              {(["S", "M", "L", "XL"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  aria-pressed={size === s}
                  className={[
                    "h-8 w-10 border text-[12px]",
                    size === s ? "border-black" : "border-black/40 hover:border-black",
                  ].join(" ")}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8 flex flex-wrap items-center gap-3">
            <AddToCartButton
              onAdd={() => {
                if (!size) {
                  alert("please select a size");
                  return;
                }
                addToCart({
                  id: product.id,
                  slug: product.slug,
                  title: product.title,
                  imageUrl: product.imageUrl,
                  price: product.price,
                  size, // "S" | "M" | "L" | "XL"
                  qty: 1,
                });
              }}
            />
            <Link to="/shop" className="btn-outline text-[12px]">
              keep shopping
            </Link>
            {nextSlug && (
              <Link to={`/product/${nextSlug}`} className="text-[12px] underline underline-offset-4">
                next →
              </Link>
            )}
          </div>

          <div className="text-[11px] leading-5 text-gray-600">
            <p>
              <span className="font-medium">Shipping &amp; returns:</span> Free shipping on select orders; some
              exceptions apply. Returns accepted within 14 days if unworn and with tags attached.
            </p>
          </div>
        </div>
      </div>

      {/* related */}
      <div className="mt-20">
        <h2 className="mb-8 text-center text-[14px] font-normal">You may also like</h2>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {related.map((rp) => (
            <Link key={rp.id} to={`/product/${rp.slug}`} className="group">
              <div className="mb-3 aspect-square overflow-hidden bg-white">
                <img
                  src={rp.imageUrl || "/placeholder.svg"}
                  alt={rp.title}
                  className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </div>
              <h3 className="mb-1 text-[12px] font-normal">{rp.title}</h3>
              <p className="text-[11px] text-gray-600">
                {(rp.price / 100).toLocaleString("en-US", { style: "currency", currency: "USD" })}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* bottom mini-nav */}
      <div className="mt-16 flex items-center justify-between text-[11px] text-gray-600">
        <Link to="/shop" className="underline underline-offset-4">
          shop
        </Link>

        <div className="flex items-center gap-6">
          {prevSlug && (
            <Link to={`/product/${prevSlug}`} className="underline underline-offset-4">
              ← previous
            </Link>
          )}
          {nextSlug && (
            <Link to={`/product/${nextSlug}`} className="underline underline-offset-4">
              next →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
