import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-indigo-600 text-white shadow-md">
      <h1 className="text-2xl font-bold">VibeCart</h1>
      <div className="space-x-4">
        <Link to="/products" className="hover:text-gray-200">Products</Link>
        <Link to="/cart" className="hover:text-gray-200">Cart</Link>
        <button
          onClick={handleLogout}
          className="bg-white text-indigo-600 px-3 py-1 rounded hover:bg-gray-100"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
