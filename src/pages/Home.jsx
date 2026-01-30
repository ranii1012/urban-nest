import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home({
  addToCart,
  setPage,
  setSelectedProduct,
  wishlist,
  setWishlist,
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchCategory =
      category === "All" || product.category === category;

    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div className="body {
  @apply bg-gradient-to-b from-pink-50 to-white;
}
min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-50">

      <div className="text-center py-16 px-6 bg-gradient-to-r from-pink-200 to-gray-500 text-white">
        <h1 className="text-4xl text-pink-600 md:text-5xl font-bold mb-4 tracking-wide">
          Elevate Your Home
        </h1>
        <p className="text-white max-w-xl mx-auto">
          Discover premium furniture, decor & lighting crafted to make your
          space beautiful and modern.
        </p>
      </div>

      <div className="px-8 py-12 max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row gap-4 mb-10 bg-white p-5 rounded-xl shadow">
          <input
            type="text"
            placeholder="Search products..."
            className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-black"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>All</option>
            <option>Furniture</option>
            <option>Decor</option>
            <option>Lighting</option>
          </select>
        </div>

        <h2 className="text-3xl font-bold mb-8 text-gray-800">
          Trending Products 🔥
        </h2>

        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500">
            No products found 😔
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                addToCart={addToCart}
                setPage={setPage}
                setSelectedProduct={setSelectedProduct}
                wishlist={wishlist}
                setWishlist={setWishlist}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
