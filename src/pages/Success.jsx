export default function Success({ setPage }) {
  return (
    <div className="h-[70vh] flex flex-col justify-center items-center text-center px-6">
      <h1 className="text-4xl font-bold mb-4 text-green-600">
        🎉Order Placed Successfully!
      </h1>

      <p className="text-gray-600 mb-6">
        Thank you for shopping with UrbanNest.
      </p>

      <button
        onClick={() => setPage("home")}
        className="bg-black text-white px-6 py-3 rounded"
      >
        Continue Shopping
      </button>
    </div>
  );
}
