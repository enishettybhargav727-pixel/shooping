import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function PaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const cart = location.state?.cart || [];
  const [paid, setPaid] = useState(false);

  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

  function handlePay() {
    setPaid(true);
  }

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", padding: 20, border: "1px solid #eee", borderRadius: 12, background: "blue", boxShadow: "0 4px 16px rgba(0,0,0,0.1)", textAlign: "center" }}>
      <h2>Payment Page</h2>

      {cart.length === 0 && !paid ? (
        <p>Your cart is empty.</p>
      ) : !paid ? (
        <>
          <h4>Order Summary</h4>
          <ul style={{ textAlign: "left" }}>
            {cart.map((p, idx) => (
              <li key={idx}>{p.title} - ${p.price}</li>
            ))}
          </ul>
          <p style={{ fontWeight: 600 }}>Total: ${totalAmount.toFixed(2)}</p>

          <button
            onClick={handlePay}
            style={{
              padding: "10px 0",
              width: "100%",
              border: "none",
              borderRadius: 6,
              background: "#22c55e",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer",
              marginTop: 16
            }}
          >
            Pay Now
          </button>
        </>
      ) : (
        <div>
          <p style={{ fontSize: 18, color: "#22c55e", fontWeight: 600 }}>✅ Payment Successful!</p>
          <p>Thank you for your purchase of ${totalAmount.toFixed(2)}</p>
          <button
            onClick={() => navigate("/products")}
            style={{
              marginTop: 16,
              padding: "8px 16px",
              border: "none",
              borderRadius: 6,
              background: "#1a1a2e",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            Back to Products
          </button>
        </div>
      )}
    </div>
  );
}