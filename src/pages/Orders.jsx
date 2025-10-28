import React, { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = Cookies.get("token");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/orders", {
          withCredentials: true,
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(data.orders);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [token]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold">
        Loading your orders...
      </div>
    );

  if (orders.length === 0)
    return (
      <div className="flex justify-center items-center h-screen text-gray-500 text-xl">
        No orders found 😔
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-indigo-600">
        Your Orders
      </h1>

      <div className="grid gap-6 max-w-5xl mx-auto">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white shadow-lg rounded-2xl p-6 border border-gray-200 hover:shadow-2xl transition-all"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-800">
                Order ID:{" "}
                <span className="text-indigo-600 font-mono">
                  #{order._id.slice(-6).toUpperCase()}
                </span>
              </h2>
              <span className="text-sm text-gray-500">
                {new Date(order.createdAt).toLocaleString()}
              </span>
            </div>

            <div className="divide-y divide-gray-200">
              {order.items.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between py-3"
                >
                  <div className="flex items-center space-x-4">
                    {item.product?.image ? (
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 rounded-lg object-cover border"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400">
                        📦
                      </div>
                    )}
                    <div>
                      <p className="font-medium text-gray-800">
                        {item.product?.name || "Product"}
                      </p>
                      <p className="text-sm text-gray-500">
                        Qty: {item.qty} × ₹{item.priceAtPurchase}
                      </p>
                    </div>
                  </div>
                  <p className="font-semibold text-indigo-600">
                    ₹{item.qty * item.priceAtPurchase}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mt-4 pt-4 border-t">
              <div>
                <p className="text-sm text-gray-600">
                  Ordered by: <span className="font-medium">{order.name}</span>
                </p>
                <p className="text-sm text-gray-500">{order.email}</p>
              </div>
              <p className="text-xl font-bold text-indigo-700">
                Total: ₹{order.total}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
