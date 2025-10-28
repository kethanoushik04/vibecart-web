import React, { useState } from "react";
import axios from "axios";

const Checkout = () => {
  const [form, setForm] = useState({ name: "", email: "" });
  const [receipt, setReceipt] = useState(null);

  const handleCheckout = async (e) => {
    e.preventDefault();
    const { data } = await axios.post("http://localhost:5000/api/checkout", { cartItems: [], ...form });
    setReceipt(data);
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      {!receipt ? (
        <form onSubmit={handleCheckout} className="bg-white p-8 rounded-xl shadow-lg w-96">
          <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
            Checkout
          </h2>
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-2 mb-3 rounded"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border p-2 mb-5 rounded"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
            Complete Checkout
          </button>
        </form>
      ) : (
        <div className="bg-white p-8 rounded-xl shadow-lg w-96 text-center">
          <h3 className="text-2xl font-bold text-green-600 mb-3">Success!</h3>
          <p>Total: ${receipt.total}</p>
          <p className="text-gray-500">Timestamp: {receipt.timestamp}</p>
        </div>
      )}
    </div>
  );
};

export default Checkout;
