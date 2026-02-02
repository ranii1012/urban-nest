import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProductDetail from "./pages/ProductDetail";
import Wishlist from "./pages/Wishlist";
import Footer from "./components/Footer";
import About from "./pages/About";
import { Provider, useSelector } from "react-redux";
import { store } from "./redux/store";

function AppContent() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [page, setPage] = useState("login"); // start with login
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Redux user
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);

  // Load cart & wishlist from localStorage
  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) setCart(JSON.parse(storedCart));

    const storedWishlist = localStorage.getItem("wishlist");
    if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
  }, []);

  // Save cart & wishlist to localStorage
  useEffect(() => localStorage.setItem("cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("wishlist", JSON.stringify(wishlist)), [wishlist]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      {/* Show Navbar/Footer only if logged in */}
      {isLoggedIn && (
        <Navbar
          setPage={setPage}
          cartCount={cartCount}
          wishlistCount={wishlist.length}
        />
      )}

      {/* Pages */}
      {!isLoggedIn && page === "login" && <Login setPage={setPage} />}
      {isLoggedIn && page === "dashboard" && <Dashboard setPage={setPage} />}
      {isLoggedIn && page === "home" && (
        <Home
          addToCart={addToCart}
          setPage={setPage}
          setSelectedProduct={setSelectedProduct}
          wishlist={wishlist}
          setWishlist={setWishlist}
        />
      )}
      {isLoggedIn && page === "about" && <About />}
      {isLoggedIn && page === "detail" && (
        <ProductDetail
          product={selectedProduct}
          addToCart={addToCart}
          setPage={setPage}
        />
      )}
      {isLoggedIn && page === "wishlist" && (
        <Wishlist
          wishlist={wishlist}
          setWishlist={setWishlist}
          addToCart={addToCart}
          setPage={setPage}
        />
      )}
      {isLoggedIn && page === "cart" && (
        <Cart
          cart={cart}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
          setPage={setPage}
        />
      )}
      {isLoggedIn && page === "checkout" && <Checkout setPage={setPage} />}
      {isLoggedIn && page === "success" && <Success setPage={setPage} />}

      {isLoggedIn && <Footer />}
    </>
  );
}

// Wrap AppContent with Redux Provider
export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
