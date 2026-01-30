import React from "react";

export default function Checkout() {

  const handlePayment = async () => {
    // 1. Create order
    const res = await fetch("http://localhost:5000/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 1499 }),
    });

    const order = await res.json();

    // 2. Razorpay options
    const options = {
      key: "rzp_test_xxxxx", // <-- apna KEY_ID
      amount: order.amount,
      currency: "INR",
      name: "UrbanNest",
      description: "Furniture Order Payment",
      order_id: order.id,
      handler: async function (response) {
        const verifyRes = await fetch("http://localhost:5000/verify-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(response),
        });

        const data = await verifyRes.json();

        if (data.status === "success") {
          alert("Payment Successful 🎉");
        } else {
          alert("Payment Failed ❌");
        }
      },
      theme: {
        color: "#4f46e5",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg p-6 md:p-10 grid md:grid-cols-2 gap-8">
        
        {/* LEFT - Order Summary */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

          <div className="flex justify-between mb-4">
            <span>Sofa Chair</span>
            <span>₹999</span>
          </div>

          <div className="flex justify-between mb-4">
            <span>Wooden Table</span>
            <span>₹500</span>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>₹1499</span>
          </div>
        </div>

        {/* RIGHT - Payment */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Payment Details</h2>

          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border p-3 rounded mb-4"
          />

          <input
            type="text"
            placeholder="Address"
            className="w-full border p-3 rounded mb-6"
          />

          <button
            onClick={handlePayment}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded font-semibold"
          >
            Pay ₹1499
          </button>
        </div>

      </div>
    </div>
  );
}
