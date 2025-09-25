import React, { useState } from "react";

const Login = () => {
  // simple state to hold input values
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // simple function for now
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Email: ${email}\nPassword: ${password}`);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-yellow-50">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-yellow-800">
          Temple Login
        </h1>
        <p className="text-gray-600 text-center mt-2">
          Sign in to manage your temple dashboard
        </p>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Email */}
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-yellow-600 text-white py-2 rounded-lg font-medium hover:bg-yellow-700 transition"
          >
            Login
          </button>
        </form>

        {/* Extra Links */}
        <div className="text-center mt-4">
          <a href="#" className="text-yellow-700 hover:underline text-sm">
            Forgot Password?
          </a>
          <p className="mt-2 text-sm text-gray-600">
            Don’t have an account?{" "}
            <a href="#" className="text-yellow-700 hover:underline">
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
