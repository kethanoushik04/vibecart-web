import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/userSlice"; 
import axios from "axios";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state.user);

  const handleLogout = async() => {
    await axios.post("http://localhost:5000/api/auth/logout",{},{withCredentials:true})
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-indigo-600 text-white shadow-md">
      <h1 className="text-2xl font-bold">VibeCart</h1>

      <div className="space-x-4">
        {isLoggedIn && (
          <>
            <Link to="/products" className="hover:text-gray-200">
              Products
            </Link>
            <Link to="/cart" className="hover:text-gray-200">
              Cart
            </Link>
            <Link to="/orders" className="hover:text-gray-200">
              orders
            </Link>
          </>
        )}

        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="bg-white text-indigo-600 px-3 py-1 rounded hover:bg-gray-100"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="bg-white text-indigo-600 px-3 py-1 rounded hover:bg-gray-100"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
