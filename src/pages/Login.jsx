import React, { useState } from "react";
import { AiOutlineMail, AiOutlineLock, AiOutlineLogin } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { login } from "../redux/userSlice";

export default function Login({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const handleLogin = () => {
    if (email === "Ranisingh@gmail.com" && password === "12345678") {
      dispatch(login({ email }));
      setPage("home");
    } else {
      setError("Invalid email or password!");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-b from-pink-50 to-white px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6 sm:p-8">
        <div className="flex justify-center mb-6">
          <h2 className="text-3xl font-bold text-black">
            Urban<span className="text-pink-500">Nest</span>
          </h2>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-gray-800">
          Login
        </h1>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <div className="relative mb-4">
          <span className="absolute left-3 top-3 text-gray-400 text-lg">
            <AiOutlineMail />
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full border border-gray-300 pl-10 p-3 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base"
          />
        </div>

        <div className="relative mb-6">
          <span className="absolute left-3 top-3 text-gray-400 text-lg">
            <AiOutlineLock />
          </span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full border border-gray-300 pl-10 p-3 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base"
          />
        </div>

        <button
          onClick={handleLogin}
          className="w-full flex justify-center items-center gap-2 bg-pink-300 hover:bg-pink-400 transition-colors text-white py-3 rounded font-semibold text-sm sm:text-base"
        >
          <AiOutlineLogin /> Login
        </button>

        <p className="mt-4 text-center text-gray-500 text-xs sm:text-sm">
          Forgot your password?{" "}
          <span className="text-indigo-600 hover:underline cursor-pointer">
            Reset
          </span>
        </p>
      </div>
    </div>
  );
}
