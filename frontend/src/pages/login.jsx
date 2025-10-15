 import React from 'react'
 import { useState } from 'react'
 import API from '../api/axios'
 import { useNavigate } from 'react-router-dom'
 
 export default function login() {
    const [form,setForm]=useState({email:"",password:""});
    const navigate=useNavigate();

    const handleChange= (e)=>setForm({...form,[e.target.name]:e.target.value});

    const handleSubmit=async (e) =>{
        e.preventDefault();
        console.log("Form data being sent:", form);
        try{
        const res =await API.post("/user/login",form)
        console.log("Login response:", res.data);
        localStorage.setItem("token",res.data.token)
        alert(res.data.message);
        navigate('/movie')
        }catch (err) {
            console.error("Login error:", err);
            console.error("Error response:", err.response?.data);
            console.error("Error status:", err.response?.status);
            const errorMessage = err.response?.data?.message || "Login failed";
            alert(errorMessage);
        }
    }


   return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl w-full max-w-md p-8 space-y-4 border border-gray-200"
      >
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Login Here
        </h2>

        <div className="space-y-3">
         

          <div>
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Password</label>
            <input
              name="password"
              type="password"
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition duration-200"
        >
         Login
        </button>

        <p className="text-sm text-center text-gray-600 mt-2">
          you not have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-blue-500 hover:underline cursor-pointer"
          >
            Register
          </span>
        </p>
      </form>
    </div>
   )
 }
 