import React from "react";
import { useSelector } from "react-redux";
import { QRCodeCanvas } from "qrcode.react";

const Checkout = ({ setPage }) => {
  const cart = useSelector((state) => state.cart);
  const total = cart.total;

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "10px" }}>
      <h2 style={{ textAlign: "center" }}>Checkout</h2>

      {/* Cart Summary */}
      <div style={{ marginBottom: "20px" }}>
        <h3>Order Summary</h3>
        {cart.products.map((product) => (
          <div key={product.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
            <span>{product.title} x {product.qty}</span>
            <span>₹{product.price * product.qty}</span>
          </div>
        ))}
        <hr />
        <h3>Total: ₹{total}</h3>
      </div>

      {/* Payment Section */}
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h3>Scan to Pay</h3>
        <QRCodeCanvas
          value={`upi://pay?pa=ranisumnanjali10dec@okaxis&pn=UrbanNest&am=${total}&cu=INR`}
          size={200}           
          bgColor="#ffffff"    
          fgColor="#000000"    
          level="H"            
        />
        <p>Scan this QR code to pay via GPay or UPI apps.</p>
      </div>
    </div>
  );
};

export default Checkout;
