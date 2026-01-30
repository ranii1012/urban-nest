export default function ProductCard({
  product,
  addToCart,
  setPage,
  setSelectedProduct,
  wishlist,
  setWishlist,
}) {
  const isWishlisted = wishlist.some((item) => item.id === product.id);

  const toggleWishlist = () => {
    if (isWishlisted) {
      setWishlist(wishlist.filter((item) => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 transform transition duration-500 hover:-translate-y-2 hover:shadow-xl hover:scale-[1.02]">

      <div className="relative overflow-hidden rounded-xl">
        <img
          src={product.image}
          alt={product.name}
          onClick={() => {
            setSelectedProduct(product);
            setPage("detail");
          }}
          className="h-48 w-full object-cover cursor-pointer transition duration-500 hover:scale-110"
        />

        <button
          onClick={toggleWishlist}
          className={`absolute top-3 right-3 text-2xl transition transform hover:scale-125 ${
            isWishlisted ? "text-pink-500 animate-pulse" : "text-gray-300"
          }`}
        >
          ♥
        </button>
      </div>

      <h2 className="mt-3 font-semibold text-lg">{product.name}</h2>

      <div className="text-yellow-500">
        {"★".repeat(product.rating)}{"☆".repeat(5 - product.rating)}
      </div>

      <div className="mt-1">
        {product.oldPrice && (
          <span className="line-through text-gray-400 mr-2">
            ₹{product.oldPrice}
          </span>
        )}
        <span className="font-bold text-black">₹{product.price}</span>
      </div>

      <button
        onClick={() => addToCart(product)}
        className="mt-4 w-full bg-black text-white py-2 rounded-lg transition duration-300 hover:bg-pink-500 hover:scale-105"
      >
        Add to Cart
      </button>
    </div>
  );
}
