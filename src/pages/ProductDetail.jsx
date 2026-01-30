export default function ProductDetail({ product, addToCart, setPage }) {
  if (!product) return null;

  return (
    <div className="px-8 py-10 max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-96 object-cover rounded"
      />

      <div>
        <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

        <div className="text-yellow-500 mb-2">
          {"★".repeat(product.rating)}{"☆".repeat(5 - product.rating)}
        </div>

        <p className="text-xl font-semibold mb-4">₹{product.price}</p>

        <p className="text-gray-600 mb-6">
          High quality product with modern design, perfect for home interiors.
        </p>

        <button
          onClick={() => addToCart(product)}
          className="bg-black text-white px-6 py-3 rounded mr-4"
        >
          Add to Cart
        </button>

        <button
          onClick={() => setPage("home")}
          className="underline text-gray-600"
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
}
