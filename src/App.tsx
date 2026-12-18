import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import MobileBottomNav from "./components/layout/MobileBottomNav";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import About from "./pages/About";
import Categories from "./pages/Categories";

// Handle navigation to page sections using URL hashes
function HashScrollHandler() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;

    const sectionId = location.hash.substring(1);

    const timer = window.setTimeout(() => {
      const section = document.getElementById(sectionId);

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else {
        console.warn(`Section with ID "${sectionId}" was not found.`);
      }
    }, 150);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <HashScrollHandler />

      {/* Global Navbar */}
      <Navbar />

      {/* Application Pages and Global Footer */}
      <div className="pb-[calc(76px+env(safe-area-inset-bottom))] md:pb-0">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/products" element={<Products />} />

          <Route path="/products/:productId" element={<ProductDetails />} />

          <Route path="/cart" element={<Cart />} />

          <Route path="/checkout" element={<Checkout />} />

          <Route path="/wishlist" element={<Wishlist />} />

          <Route path="/order-confirmation" element={<OrderConfirmation />} />

          <Route path="/about" element={<About />} />

          <Route path="/categories" element={<Categories />} />
        </Routes>

        {/* Footer appears on every route */}
        <Footer />
      </div>

      {/* Global Mobile Bottom Navigation */}
      <MobileBottomNav />
    </BrowserRouter>
  );
}

export default App;
