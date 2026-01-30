export default function About() {
  return (
    <div className="px-6 py-12 md:px-16 md:py-20 bg-gradient-to-b from-pink-50 to-white min-h-screen flex flex-col items-center text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold text-pink-600 mb-6">
        About UrbanNest
      </h1>

      <p className="text-gray-700 text-lg md:text-xl max-w-3xl mb-6">
        Welcome to UrbanNest! We bring you a curated collection of modern furniture,
        lighting, and decor to make your home stylish and comfortable. Our mission is
        to provide high-quality products that blend aesthetics with functionality.
      </p>

      <p className="text-gray-700 text-lg md:text-xl max-w-3xl mb-10">
        At UrbanNest, we value customer satisfaction and strive to deliver an
        effortless shopping experience. Browse our trending products, add your favorites
        to the wishlist, and enjoy a seamless checkout process.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        <div className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transition">
          <h2 className="text-xl font-semibold mb-2">Quality Products</h2>
          <p className="text-gray-600">We ensure every item meets high quality standards.</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transition">
          <h2 className="text-xl font-semibold mb-2">Fast Delivery</h2>
          <p className="text-gray-600">Quick and reliable delivery so your orders arrive on time.</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transition">
          <h2 className="text-xl font-semibold mb-2">Customer Support</h2>
          <p className="text-gray-600">Friendly support team to help you with any questions or concerns.</p>
        </div>
      </div>
    </div>
  );
}
