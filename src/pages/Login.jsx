import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../features/userSlice"; 

const LoginSignup = () => {
  const [mode, setMode] = useState("login"); 
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

 
  const handleLogin = async () => {
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password },
        { withCredentials: true }
      );
      console.log("Login success:", data);
      dispatch(login(data.user));
      navigate("/products");
    } catch (err) {
      console.error("Login error:", err);
      setError("Invalid credentials");
    }
  };


  const handleSignup = async () => {
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/register",
        { name, email, password },
        { withCredentials: true }
      );
      console.log("Signup success:", data);
      dispatch(login(data.user));
      navigate("/products");
    } catch (err) {
      console.error("Signup error:", err);
      setError("Signup failed. Try again.");
    }
  };

  // --- Common Submit Handler ---
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (mode === "login") {
      handleLogin();
    } else {
      handleSignup();
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        className="bg-white p-8 rounded-2xl shadow-lg w-96"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
          {mode === "login" ? "Login" : "Sign Up"}
        </h2>

        {/* Signup Name Field */}
        {mode === "signup" && (
          <input
            type="text"
            placeholder="Name"
            className="w-full border p-2 mb-3 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-3 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-5 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="text-red-500 text-center mb-3">{error}</p>}

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
        >
          {mode === "login" ? "Login" : "Sign Up"}
        </button>

        <p className="text-center mt-4 text-sm text-gray-600">
          {mode === "login" ? (
            <>
              Don’t have an account?{" "}
              <button
                type="button"
                onClick={() => setMode("signup")}
                className="text-indigo-600 hover:underline"
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already signed in?{" "}
              <button
                type="button"
                onClick={() => setMode("login")}
                className="text-indigo-600 hover:underline"
              >
                Login
              </button>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default LoginSignup;
