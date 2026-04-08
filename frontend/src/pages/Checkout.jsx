import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);
  const [form, setForm] = useState({
    address: "",
    city: "",
    cardHolder: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [errors, setErrors] = useState({});

  const upd = (k, v) => {
    setForm({ ...form, [k]: v });
    setErrors({ ...errors, [k]: "" });
    setError("");
  };

  const validateStep1 = () => {
    const e = {};
    if (!form.address.trim()) e.address = "Required";
    if (!form.city.trim()) e.city = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e = {};
    if (!form.cardHolder.trim()) e.cardHolder = "Required";
    if (form.cardNumber.replace(/\s/g, "").length < 12)
      e.cardNumber = "Enter valid card number";
    if (!form.expiry.trim()) e.expiry = "Required";
    if (form.cvv.length < 3) e.cvv = "3 digits required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePlaceOrder = async () => {
    if (!validateStep2()) return;
    setLoading(true);
    setError("");
    try {
      // 1. Call payment API
      const payRes = await api.post("/payment/checkout", {
        amount: (total * 1.05).toFixed(2),
        cardNumber: form.cardNumber.replace(/\s/g, ""),
        cardHolder: form.cardHolder,
      });
      // 2. Save order to DB
      const orderRes = await api.post("/orders", {
        items: cart.map((i) => ({
          name: i.name,
          price: i.price,
          qty: i.qty,
          image: i.image,
        })),
        total: parseFloat((total * 1.05).toFixed(2)),
        address: form.address,
        city: form.city,
        transactionId: payRes.data.transactionId,
      });
      clearCart();
      setOrder(orderRes.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Payment failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const inp = (k, label, ph, type = "text") => (
    <div style={{ marginBottom: 14 }}>
      <label
        style={{
          fontSize: 12,
          color: "#666",
          display: "block",
          marginBottom: 4,
        }}
      >
        {label}{" "}
        {errors[k] && <span style={{ color: "#e53e3e" }}>— {errors[k]}</span>}
      </label>
      <input
        type={type}
        placeholder={ph}
        value={form[k]}
        onChange={(e) => upd(k, e.target.value)}
        style={{
          width: "100%",
          padding: "9px 12px",
          border: `1px solid ${errors[k] ? "#fc8181" : "#ddd"}`,
          borderRadius: 8,
          fontSize: 14,
        }}
      />
    </div>
  );

  // Success screen
  if (order)
    return (
      <div
        style={{
          textAlign: "center",
          padding: 60,
          maxWidth: 500,
          margin: "0 auto",
        }}
      >
        <div style={{ fontSize: 60, marginBottom: 16 }}>✅</div>
        <h2 style={{ fontSize: 24, marginBottom: 8 }}>Order Placed!</h2>
        <p style={{ color: "#555", marginBottom: 4 }}>
          Transaction ID: <strong>{order.transactionId}</strong>
        </p>
        <p style={{ color: "#555", marginBottom: 24 }}>
          Total Paid: <strong>₹{order.total}</strong>
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button
            onClick={() => navigate("/orders")}
            style={{
              padding: "10px 20px",
              background: "#000",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            View My Orders
          </button>
          <button
            onClick={() => navigate("/")}
            style={{
              padding: "10px 20px",
              background: "#fff",
              color: "#000",
              border: "1px solid #ddd",
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );

  if (cart.length === 0)
    return (
      <div style={{ textAlign: "center", padding: 60 }}>
        <p style={{ color: "#888", marginBottom: 16 }}>Nothing to checkout.</p>
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "10px 20px",
            background: "#000",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          Shop Now
        </button>
      </div>
    );

  return (
    <div style={{ padding: 24, maxWidth: 860, margin: "0 auto" }}>
      <h2 style={{ marginBottom: 24, fontSize: 22 }}>Checkout</h2>

      {/* Step indicator */}
      <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
        {["Shipping", "Payment", "Review"].map((s, i) => (
          <div
            key={s}
            style={{ display: "flex", alignItems: "center", gap: 8 }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 99,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 13,
                fontWeight: 600,
                background:
                  step > i + 1 ? "#38a169" : step === i + 1 ? "#000" : "#eee",
                color: step >= i + 1 ? "#fff" : "#999",
              }}
            >
              {step > i + 1 ? "✓" : i + 1}
            </div>
            <span
              style={{
                fontSize: 13,
                color: step === i + 1 ? "#000" : "#999",
                fontWeight: step === i + 1 ? 600 : 400,
              }}
            >
              {s}
            </span>
            {i < 2 && (
              <div style={{ width: 40, height: 1, background: "#ddd" }} />
            )}
          </div>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 340px",
          gap: 24,
          alignItems: "start",
        }}
      >
        {/* Left panel */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            border: "1px solid #eee",
            padding: 24,
          }}
        >
          {step === 1 && (
            <>
              <h3 style={{ marginBottom: 18, fontSize: 16 }}>
                Shipping Address
              </h3>
              {inp("address", "Street Address", "123 MG Road")}
              {inp("city", "City", "Mumbai")}
              <button
                onClick={() => {
                  if (validateStep1()) setStep(2);
                }}
                style={{
                  width: "100%",
                  padding: 11,
                  background: "#000",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  fontSize: 15,
                  cursor: "pointer",
                  marginTop: 4,
                }}
              >
                Continue to Payment →
              </button>
            </>
          )}
          {step === 2 && (
            <>
              <h3 style={{ marginBottom: 18, fontSize: 16 }}>
                Payment Details
              </h3>
              <p style={{ fontSize: 12, color: "#888", marginBottom: 14 }}>
                Use card <strong>0000000000000000</strong> to test a failed
                payment.
              </p>
              {inp("cardHolder", "Card Holder Name", "")}
              {inp("cardNumber", "Card Number", "1234 5678 9012 3456")}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                }}
              >
                {inp("expiry", "Expiry", "MM/YY")}
                {inp("cvv", "CVV", "123")}
              </div>
              {error && (
                <div
                  style={{
                    background: "#fff5f5",
                    border: "1px solid #fed7d7",
                    borderRadius: 8,
                    padding: "10px 14px",
                    color: "#c53030",
                    fontSize: 13,
                    marginBottom: 14,
                  }}
                >
                  {error}
                </div>
              )}
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                <button
                  onClick={() => setStep(1)}
                  style={{
                    flex: 1,
                    padding: 11,
                    background: "#fff",
                    color: "#000",
                    border: "1px solid #ddd",
                    borderRadius: 8,
                    fontSize: 15,
                    cursor: "pointer",
                  }}
                >
                  ← Back
                </button>
                <button
                  onClick={() => {
                    if (validateStep2()) setStep(3);
                  }}
                  style={{
                    flex: 2,
                    padding: 11,
                    background: "#000",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    fontSize: 15,
                    cursor: "pointer",
                  }}
                >
                  Review Order →
                </button>
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <h3 style={{ marginBottom: 18, fontSize: 16 }}>
                Review & Place Order
              </h3>
              <div
                style={{
                  background: "#f9f9f9",
                  borderRadius: 8,
                  padding: 14,
                  marginBottom: 14,
                }}
              >
                <p style={{ fontSize: 13, color: "#555", marginBottom: 4 }}>
                  📍 {form.address}, {form.city}
                </p>
                <p style={{ fontSize: 13, color: "#555" }}>
                  💳 **** **** **** {form.cardNumber.slice(-4)}
                </p>
              </div>
              {error && (
                <div
                  style={{
                    background: "#fff5f5",
                    border: "1px solid #fed7d7",
                    borderRadius: 8,
                    padding: "10px 14px",
                    color: "#c53030",
                    fontSize: 13,
                    marginBottom: 14,
                  }}
                >
                  {error}
                </div>
              )}
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  onClick={() => setStep(2)}
                  style={{
                    flex: 1,
                    padding: 11,
                    background: "#fff",
                    color: "#000",
                    border: "1px solid #ddd",
                    borderRadius: 8,
                    fontSize: 15,
                    cursor: "pointer",
                  }}
                >
                  ← Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  style={{
                    flex: 2,
                    padding: 11,
                    background: loading ? "#555" : "#000",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    fontSize: 15,
                    cursor: "pointer",
                  }}
                >
                  {loading ? "Processing..." : "Place Order ✓"}
                </button>
              </div>
            </>
          )}
        </div>

        {/* Order summary */}
        <div
          style={{
            background: "#fff",
            borderRadius: 12,
            border: "1px solid #eee",
            padding: 20,
          }}
        >
          <h3 style={{ fontSize: 15, marginBottom: 14 }}>Order Summary</h3>
          {cart.map((i) => (
            <div
              key={i._id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 13,
                marginBottom: 8,
              }}
            >
              <span style={{ color: "#555" }}>
                {i.name} × {i.qty}
              </span>
              <span>₹{(i.price * i.qty).toFixed(2)}</span>
            </div>
          ))}
          <div
            style={{
              borderTop: "1px solid #eee",
              marginTop: 12,
              paddingTop: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 13,
                color: "#888",
                marginBottom: 6,
              }}
            >
              <span>Subtotal</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 13,
                color: "#888",
                marginBottom: 6,
              }}
            >
              <span>Tax 5%</span>
              <span>₹{(total * 0.05).toFixed(2)}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 17,
                fontWeight: 700,
                marginTop: 8,
              }}
            >
              <span>Total</span>
              <span>₹{(total * 1.05).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
