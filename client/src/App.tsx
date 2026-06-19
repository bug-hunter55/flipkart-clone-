import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Login from "./pages/Login";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import ProductDetails from "./pages/ProductDetails";

import api from "./services/api";

const user = JSON.parse(
  localStorage.getItem("user") || "{}"
);

const userId = user?.id || "";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  const fetchCounts = async () => {
    try {

      if (!userId) return;

      const cartRes = await api.get(`/cart/${userId}`);
      const wishlistRes = await api.get(`/wishlist/${userId}`);

      setCartCount(
        cartRes.data.cart
          ? cartRes.data.cart.length
          : 0
      );

      setWishlistCount(
        wishlistRes.data.wishlist
          ? wishlistRes.data.wishlist.length
          : 0
      );
    } catch (error) {
      console.log("Count Error:", error);
    }
  };

  useEffect(() => {
    let mounted = true;

    const loadCounts = async () => {

      if (!userId) return;

      try {
        const cartRes = await api.get(`/cart/${userId}`);
        const wishlistRes = await api.get(`/wishlist/${userId}`);

        if (!mounted) return;

        setCartCount(
          cartRes.data.cart
            ? cartRes.data.cart.length
            : 0
        );

        setWishlistCount(
          wishlistRes.data.wishlist
            ? wishlistRes.data.wishlist.length
            : 0
        );
      } catch (error) {
        console.log("Count Error:", error);
      }
    };

    loadCounts();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/home"
        element={
          <Home
            cartCount={cartCount}
            wishlistCount={wishlistCount}
            refreshCounts={fetchCounts}
          />
        }
      />

      <Route
        path="/cart"
        element={
          <Cart
            cartCount={cartCount}
            wishlistCount={wishlistCount}
            refreshCounts={fetchCounts}
          />
        }
      />

      <Route
        path="/wishlist"
        element={
          <Wishlist
            cartCount={cartCount}
            wishlistCount={wishlistCount}
            refreshCounts={fetchCounts}
          />
        }
      />

      <Route
        path="/product/:id"
        element={
          <ProductDetails
            refreshCounts={fetchCounts}
          />
        }
      />
    </Routes>
  );
}

export default App;