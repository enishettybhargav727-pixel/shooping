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
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #eef2ff, #f8fafc)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 460,
          background: "#fff",
          borderRadius: 18,
          padding: 28,
          boxShadow: "0 12px 28px rgba(0,0,0,0.08)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: 20,
            color: "#111827",
          }}
        >
          Secure Payment
        </h2>

        {cart.length === 0 && !paid ? (
          <div style={{ textAlign: "center" }}>
            <p style={{ marginBottom: 16, color: "#6b7280" }}>
              Your cart is empty.
            </p>

            <button
              onClick={() => navigate("/products")}
              style={{
                padding: "10px 18px",
                border: "none",
                borderRadius: 8,
                background: "#111827",
                color: "#fff",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Back to Products
            </button>
          </div>
        ) : !paid ? (
          <>
            <div
              style={{
                background: "#f9fafb",
                borderRadius: 12,
                padding: 16,
                marginBottom: 18,
              }}
            >
              <h4 style={{ marginBottom: 12, color: "#111827" }}>
                Order Summary
              </h4>

              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  maxHeight: 220,
                  overflowY: "auto",
                }}
              >
                {cart.map((p, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "10px 0",
                      borderBottom: "1px solid #e5e7eb",
                      fontSize: 14,
                    }}
                  >
                    <span
                      style={{
                        width: "70%",
                        color: "#374151",
                      }}
                    >
                      {p.title}
                    </span>

                    <span
                      style={{
                        fontWeight: 700,
                        color: "#16a34a",
                      }}
                    >
                      ₹ {p.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 18,
                fontSize: 18,
                fontWeight: 700,
                color: "#111827",
              }}
            >
              <span>Total</span>
              <span>₹ {totalAmount.toFixed(2)}</span>
            </div>

            <button
              onClick={handlePay}
              style={{
                width: "100%",
                padding: "12px 0",
                border: "none",
                borderRadius: 10,
                background: "#22c55e",
                color: "#fff",
                fontWeight: 700,
                fontSize: 16,
                cursor: "pointer",
              }}
            >
              Pay Now
            </button>
          </>
        ) : (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 52, marginBottom: 12 }}>✅</div>

            <p
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: "#16a34a",
                marginBottom: 10,
              }}
            >
              Payment Successful!
            </p>

            <p
              style={{
                color: "#4b5563",
                marginBottom: 18,
              }}
            >
              Thank you for your purchase of ₹ {totalAmount.toFixed(2)}
            </p>

            <button
              onClick={() => navigate("/products")}
              style={{
                padding: "10px 18px",
                border: "none",
                borderRadius: 8,
                background: "#111827",
                color: "#fff",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
