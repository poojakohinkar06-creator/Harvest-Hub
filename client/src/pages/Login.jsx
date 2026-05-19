import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from "framer-motion";
import { User, Sprout, ShoppingBag } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loginType, setLoginType] = useState('customer'); // visually distinguish, even if backend is the same
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
  e.preventDefault();

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const foundUser = users.find(
    (user) =>
      user.email === email &&
      user.password === password &&
      user.role === loginType
  );

  if (!foundUser) {
    setError("Invalid Credentials");
    return;
  }

  // fake token
  const token = "123456";

  login(token, foundUser);

  setError("");

  if (foundUser.role === "farmer") {
    navigate("/farmer-dashboard");
  } else {
    navigate("/");
  }
};
 return (
  <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
    
    <motion.div
      className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >

      <h2 className="text-3xl font-bold text-center mb-2">
        Welcome to E-Mandi
      </h2>

      <p className="text-center text-gray-500 mb-6">
        Login to your account to continue
      </p>

      <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
        
        <button
          type="button"
          onClick={() => setLoginType('customer')}
          className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 font-semibold transition ${
            loginType === 'customer'
              ? 'bg-white shadow text-green-600'
              : 'text-gray-500'
          }`}
        >
          <ShoppingBag size={18} />
          Customer
        </button>

        <button
          type="button"
          onClick={() => setLoginType('farmer')}
          className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 font-semibold transition ${
            loginType === 'farmer'
              ? 'bg-white shadow text-green-600'
              : 'text-gray-500'
          }`}
        >
          <Sprout size={18} />
          Farmer
        </button>

      </div>

      {error && (
        <div className="bg-red-100 text-red-600 p-3 rounded-lg text-sm mb-4 text-center">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block mb-1 font-medium">
            Email Address
          </label>

          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            Password
          </label>

          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition"
        >
          Login as {loginType.charAt(0).toUpperCase() + loginType.slice(1)}
        </button>

      </form>

      <p className="text-center text-gray-500 mt-6">
        New to E-Mandi?{" "}
        <Link
          to="/register"
          className="text-green-600 font-semibold"
        >
          Create an account
        </Link>
      </p>

    </motion.div>

  </div>
);
};

export default Login;
