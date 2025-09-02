// src/components/layout/Navbar.tsx
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink } from "react-router-dom";
import { HiOutlineMenuAlt3, HiOutlineSearch, HiOutlineShoppingBag } from "react-icons/hi";
import { FiUser, FiInstagram, FiX } from "react-icons/fi";
import SearchOverlay from "../search/SearchOverlay";
import { cartCount as getCartCount, subscribeCart } from "../../lib/cart";

export default function Navbar() {
  const [open, setOpen] = useState(false);           // left drawer
  const [searchOpen, setSearchOpen] = useState(false); // search overlay
  const [cartCount, setCartCount] = useState<number>(getCartCount()); // live badge

  // subscribe to cart changes
  useEffect(() => {
    const unsub = subscribeCart(setCartCount);
    return unsub;
  }, []);

  // lock scroll; close drawer on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);

    const locked = open || searchOpen;
    document.body.style.overflow = locked ? "hidden" : "";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, searchOpen]);

  return (
    <>
      {/* HEADER */}
      <header className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur">
        <div className="flex h-12 items-center justify-between px-4 md:px-6">
          {/* left: burger + logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              className="text-2xl text-gray-700 hover:text-black focus:outline-none"
              aria-label="Open menu"
            >
              <HiOutlineMenuAlt3 />
            </button>

            <Link to="/" className="flex items-center">
              <img
                src="/images/PlainLogo.png"
                alt="brand"
                className="h-14 w-auto md:h-16 select-none object-contain"
                draggable={false}
              />
            </Link>
          </div>

          {/* right: icons */}
          <div className="ml-auto flex items-center gap-6 pr-1 md:pr-3">
            <button
              onClick={() => setSearchOpen(true)}
              className="text-xl text-gray-600 hover:text-black"
              aria-label="Search"
            >
              <HiOutlineSearch />
            </button>

            <Link to="/account" className="text-xl text-gray-600 hover:text-black" aria-label="Account">
              <FiUser />
            </Link>

            <Link to="/cart" className="relative text-xl text-gray-600 hover:text-black" aria-label="Cart">
              <HiOutlineShoppingBag />
              {cartCount > 0 && (
                <span
                  className="
                    absolute -right-2 -top-2
                    min-w-[18px] h-[18px] rounded-full
                    bg-black text-white text-[10px] leading-[18px]
                    text-center px-1
                  "
                >
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* DRAWER (portal) */}
      {createPortal(
        <div
          className={`fixed inset-0 z-[70] transition ${open ? "pointer-events-auto" : "pointer-events-none"}`}
          aria-hidden={!open}
        >
          {/* backdrop */}
          <div
            className={`absolute inset-0 bg-black/55 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
            onClick={() => setOpen(false)}
          />

          {/* left drawer */}
          <aside
            className={`absolute left-0 top-0 flex h-full w-[300px] sm:w-[340px] flex-col bg-white transition-transform will-change-transform
            ${open ? "translate-x-0 shadow-2xl" : "-translate-x-[101%] shadow-none"}`}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between px-4 py-4">
              <button
                onClick={() => setOpen(false)}
                className="text-xl text-gray-700 hover:text-black"
                aria-label="Close menu"
              >
                <FiX />
              </button>
            </div>

            <nav className="mt-2 flex flex-col font-mono font-normal">
              <DrawerLink to="/" label="HOME" onClick={() => setOpen(false)} />
              <DrawerLink to="/shop" label="SHOP" onClick={() => setOpen(false)} />
              <DrawerLink to="/contact" label="CONTACT" onClick={() => setOpen(false)} />
            </nav>

            <div className="mt-auto w-full bg-gray-50 px-5 py-4">
              <a href="#" className="inline-flex items-center gap-2 text-sm text-gray-700 hover:text-black">
                <FiInstagram className="text-lg" />
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </aside>
        </div>,
        document.body
      )}

      {/* SEARCH OVERLAY (portal) */}
      {createPortal(<SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />, document.body)}
    </>
  );
}

function DrawerLink({
  to,
  label,
  onClick,
}: {
  to: string;
  label: string;
  onClick?: () => void;
}) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        [
          "block px-5 py-3 text-[11px] tracking-widest uppercase",
          "transition",
          isActive ? "bg-gray-100 font-medium" : "hover:bg-gray-50",
        ].join(" ")
      }
    >
      {label}
    </NavLink>
  );
}
