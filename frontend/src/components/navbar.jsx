import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-500 p-4 text-white flex justify-between items-center shadow-md shadow-black">
      <h1 className="text-2xl font-bold ">My Movie App</h1>

      <div className="space-x-4">
        {token ? (
          <>
            <Link
              to="/list"
              className="bg-white px-3 py-2 rounded-[12px] hover:bg-green-200 text-black transition"
            >
              Movie List
            </Link>
            <button
              onClick={logout}
              className="bg-red-300 px-3 py-2 rounded hover:bg-red-600 rounded-[12px] border transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/register" className="hover:underline">
              Register
            </Link>
            <Link to="/login" className="hover:underline">
              login
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
