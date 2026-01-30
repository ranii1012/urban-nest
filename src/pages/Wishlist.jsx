export default function Wishlist({
  wishlist,
  setWishlist,
  addToCart,
  setPage,
}) {
  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  return (
    <div className="px-8 py-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">❤️ My Wishlist</h1>

      {wishlist.length === 0 ? (
        <p className="text-gray-500">Your wishlist is empty.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {wishlist.map((product) => (
            <div
              key={product.id}
              className="bg-white p-4 rounded-xl shadow animate-fadeIn"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-40 w-full object-cover rounded"
              />

              <h2 className="mt-3 font-semibold">{product.name}</h2>

              <p className="font-bold mt-1">₹{product.price}</p>

              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => {
                    addToCart(product);
                    removeFromWishlist(product.id);
                  }}
                  className="flex-1 bg-black text-white py-2 rounded"
                >
                  Move to Cart
                </button>

                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="px-3 text-red-500 text-xl"
                >
                  ❌
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={() => setPage("home")}
        className="mt-8 underline text-gray-600"
      >
        ← Back to Home
      </button>
    </div>
  );
}
