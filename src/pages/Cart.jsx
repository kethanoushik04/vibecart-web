import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/cart", {
        withCredentials: true, 
      });

      const data = response.data;
      console.log("Cart data:", data);

      // If you’re using state to store cart items:
      setCart({ items: data.items, total: data.total });
    } catch (error) {
      console.error(
        "Error fetching cart:",
        error.response?.data || error.message
      );
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const removeItem = async (id) => {
    await axios.delete(`http://localhost:5000/api/cart/${id}`, {
      withCredentials: true,
    });
    fetchCart();
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {cart.items.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <div>
          {cart.items.map((item) => (
            <div
              key={item._id}
              className="flex justify-between items-center mb-3 border-b pb-2"
            >
              <p>{item.product.name}</p>
              <p>
                ${item.product.price} × {item.qty}
              </p>
              <button
                onClick={() => removeItem(item._id)}
                className="text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
          <h3 className="text-lg font-bold mt-4">Total: ${cart.total}</h3>
          <button
            className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
