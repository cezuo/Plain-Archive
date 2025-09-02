// src/App.tsx
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ContactPage from "./pages/Contact";
import ProductPage from "./pages/Product";
import Shop from "./pages/Shop";
import Home from "./pages/Home";
import AccountPage from "./pages/Account";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import CartPage from "./pages/Cart";
import CheckoutPage from "./pages/Checkout";
import SuccessPage from "./pages/Success";
export default function App() {
  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-6 md:px-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:slug" element={<ProductPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/success" element={<SuccessPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
}
