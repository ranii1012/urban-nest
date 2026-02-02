import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/userSlice";

export default function Dashboard({ setPage }) {
  const user = useSelector((state) => state.user.currentUser);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    setPage("login");
  };

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-3xl mx-auto bg-white shadow rounded p-6">
        <h2 className="text-2xl font-bold mb-4">Welcome, {user?.name || user?.email}</h2>
        <p className="mb-6">This is your dashboard where you can view your cart, wishlist, and account details.</p>

        <button
          onClick={handleLogout}
          className="bg-red-400 hover:bg-red-500 text-white py-2 px-4 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
