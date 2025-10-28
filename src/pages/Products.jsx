import React, { useEffect, useState } from "react";
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  const addToCart = async (productId) => {
    await axios.post(
      "http://localhost:5000/api/cart",
      { productId, qty: 1 },
      { withCredentials: true }
    );

    alert("Added to cart!");
  };

  return (
    <div className="p-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => (
        <div
          key={p._id}
          className="border rounded-xl shadow-lg p-4 text-center bg-white"
        >
          <h3 className="font-bold text-lg mb-2">{p.name}</h3>
          <p className="text-gray-500 mb-3">${p.price}</p>
          <button
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            onClick={() => addToCart(p._id)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default Products;
