import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signupSubmit = async (e) => {
    e.preventDefault();

    const data = {
      name,
      email,
      password,
    };

    try {
      const result = await fetch("http://localhost:8000/api/user/a", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const response = await result.json();

      if (result.ok) {
        alert(response.message || "Signup Successful!");

        setName("");
        setEmail("");
        setPassword("");

        // Redirect to Home
        navigate("/");
      } else {
        alert(response.message || "Signup Failed");
      }
    } catch (error) {
      console.log(error);
      alert("Server Error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4">

      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-8">

        {/* Logo */}
        <div className="text-center mb-6">
          <Link
            to="/"
            className="text-4xl font-bold text-purple-600 hover:text-purple-700"
          >
            zepto
          </Link>

          <h2 className="text-2xl font-semibold mt-3">
            Create Your Account
          </h2>

          <p className="text-gray-500 mt-1">
            Signup to continue shopping
          </p>
        </div>

        <form onSubmit={signupSubmit} className="space-y-5">

          <div>
            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition duration-300 cursor-pointer"
          >
            Sign Up
          </button>

        </form>

        <div className="mt-6 text-center">

          <Link
            to="/"
            className="text-purple-600 hover:text-purple-800 font-medium"
          >
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Signup;