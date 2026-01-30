import { useState } from "react";
import {
  AiFillHome,
  AiOutlineInfoCircle,
  AiOutlineHeart,
  AiOutlineShoppingCart,
  AiOutlineUser,
} from "react-icons/ai";

export default function Navbar({ setPage, cartCount, wishlistCount }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md px-6 py-4 sticky top-0 z-50 transition-all duration-500">
      <div className="flex justify-between items-center">

        <h1
          onClick={() => {
            setPage("home");
            setOpen(false);
          }}
          className="text-2xl font-extrabold tracking-wide cursor-pointer hover:scale-105 transition"
        >
          Urban<span className="text-pink-500">Nest</span>
        </h1>

        <ul className="hidden md:flex gap-8 items-center font-medium">
          {["home", "about", "wishlist", "cart", "login"].map((item) => (
            <li
              key={item}
              onClick={() => setPage(item)}
              className="cursor-pointer relative hover:text-pink-500 transition duration-300 hover:-translate-y-1 flex items-center gap-1"
            >
              {item === "home" && <><AiFillHome /> Home</>}
              {item === "about" && <><AiOutlineInfoCircle /> About</>}
              {item === "wishlist" && <><AiOutlineHeart /> Wishlist</>}
              {item === "cart" && <><AiOutlineShoppingCart /> Cart</>}
              {item === "login" && <><AiOutlineUser /> Login</>}

              {item === "wishlist" && wishlistCount > 0 && (
                <span className="absolute -top-2 -right-4 bg-pink-500 text-white text-xs px-2 rounded-full">
                  {wishlistCount}
                </span>
              )}

              {item === "cart" && cartCount > 0 && (
                <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs px-2 rounded-full">
                  {cartCount}
                </span>
              )}
            </li>
          ))}
        </ul>

        <button
          className="md:hidden text-3xl transition hover:scale-110"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          open ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-4 bg-gray-50 p-4 rounded-xl shadow">
          <li onClick={() => setPage("home")} className="cursor-pointer flex items-center gap-1">
            <AiFillHome /> Home
          </li>
          <li onClick={() => setPage("about")} className="cursor-pointer flex items-center gap-1">
            <AiOutlineInfoCircle /> About
          </li>
          <li onClick={() => setPage("wishlist")} className="cursor-pointer flex items-center gap-1">
            <AiOutlineHeart /> Wishlist ({wishlistCount})
          </li>
          <li onClick={() => setPage("cart")} className="cursor-pointer flex items-center gap-1">
            <AiOutlineShoppingCart /> Cart ({cartCount})
          </li>
          <li onClick={() => setPage("login")} className="cursor-pointer flex items-center gap-1">
            <AiOutlineUser /> Login
          </li>
        </ul>
      </div>
    </nav>
  );
}
