import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const [form, setForm] = useState({ name: "", email: "" });
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCheckout = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/checkout",
        form, // backend handles cart internally if not provided
        { withCredentials: true }
      );

      console.log("Checkout response:", data);
      setReceipt(data.receipt);
    } catch (error) {
      console.error("Checkout error:", error.response?.data || error.message);
      alert("Error during checkout. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (receipt) {
    // ✅ Show order confirmation receipt
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md text-center">
          <h2 className="text-2xl font-bold text-green-600 mb-4">
            ✅ Order Confirmed!
          </h2>
          <p className="text-gray-600 mb-2">
            <strong>Order ID:</strong> {receipt.orderId}
          </p>
          <p className="text-gray-600 mb-4">
            <strong>Date:</strong> {new Date(receipt.timestamp).toLocaleString()}
          </p>

          <div className="border-t pt-3 text-left">
            <h3 className="font-semibold mb-2">Items:</h3>
            {receipt.items.map((item, i) => (
              <div key={i} className="flex justify-between mb-1">
                <span>{item.name}</span>
                <span>
                  {item.qty} × ${item.price}
                </span>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-bold mt-4">
            Total: ${receipt.total.toFixed(2)}
          </h3>

          <button
            onClick={() => navigate("/products")}
            className="mt-6 bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  // 🧾 Checkout form
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
        onSubmit={handleCheckout}
      >
        <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
          Checkout
        </h2>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full border p-2 mb-4 rounded"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          className="w-full border p-2 mb-5 rounded"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-70"
        >
          {loading ? "Processing..." : "Place Order"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/cart")}
          className="w-full mt-3 border border-gray-300 text-gray-700 py-2 rounded hover:bg-gray-50"
        >
          Back to Cart
        </button>
      </form>
    </div>
  );
};

export default Checkout;
