import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import Login from "./pages/Login";
import ProductDetail from "./pages/ProductDetail";
import Wishlist from "./pages/Wishlist";
import Footer from "./components/Footer";
import About from "./About"; // ✅ About page import

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // LOAD CART
  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) setCart(JSON.parse(storedCart));
  }, []);

  // LOAD WISHLIST
  useEffect(() => {
    const storedWishlist = localStorage.getItem("wishlist");
    if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
  }, []);

  // SAVE CART
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // SAVE WISHLIST
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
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
      <Navbar
        setPage={setPage}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
      />

      {page === "home" && (
        <Home
          addToCart={addToCart}
          setPage={setPage}
          setSelectedProduct={setSelectedProduct}
          wishlist={wishlist}
          setWishlist={setWishlist}
        />
      )}

      {page === "about" && <About />}

      {page === "detail" && (
        <ProductDetail
          product={selectedProduct}
          addToCart={addToCart}
          setPage={setPage}
        />
      )}

      {page === "wishlist" && (
        <Wishlist
          wishlist={wishlist}
          setWishlist={setWishlist}
          addToCart={addToCart}
          setPage={setPage}
        />
      )}

      {page === "cart" && (
        <Cart
          cart={cart}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
          setPage={setPage}
        />
      )}

      {page === "checkout" && <Checkout setPage={setPage} />}
      {page === "success" && <Success setPage={setPage} />}
      {page === "login" && <Login setPage={setPage} />}

      <Footer />
    </>
  );
}

export default App;
