import React from "react";
import { useNavigate } from 'react-router-dom'
import Navbar from "../components/navbar";

export default function Home() {
const navigate=useNavigate()

 const handlelogin=async (e) =>{
        navigate('/login')
    }

  return (
    
    <>
    <Navbar/>
    <div className="flex flex-col items-center justify-center text-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        Welcome to My Movie App 🎬
      </h1>
      <p className="text-gray-700 text-lg max-w-xl">
        Discover, save, and explore your favorite movies. 
        Start by searching for your favorite title!
      </p>
      <button  onClick={() => navigate("/login")} className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
        Get Started
      </button>
    </div>
    </>
  );
}
