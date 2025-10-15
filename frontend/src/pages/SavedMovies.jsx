import React, { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import Navbar  from "../components/navbar";

export default function SavedMovies() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  if (!token) {
    navigate("/login");
    return null;
  }

 
  const fetchMovies = async () => {
    try {
      const res = await API.get("/movie/list", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMovies(res.data);
    } catch (error) {
      alert("Error fetching saved movies");
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  
  const handleDelete = async (imdbID) => {
    if (!window.confirm("Are you sure you want to delete this movie?")) return;
    try {
      await API.delete(`/movie/delete/${imdbID}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
       
      setMovies(movies.filter((movie) => movie.imdbID !== imdbID));
      alert("Movie deleted successfully");
    } catch (error) {
      alert("Error deleting movie");
    }
  };

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
        💾 Saved Movies
      </h1>

      {movies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <div
              key={movie.imdbID}
              className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center shadow-lg transition shadow-[0_0_10px_#3b82f6]"
            >
              <img
                src={
                  movie.poster !== "N/A"
                    ? movie.poster
                    : "https://via.placeholder.com/200x300?text=No+Image"
                }
                alt={movie.title}
                className="w-full h-80 object-cover rounded mb-3"
              />
              <h2 className="text-lg font-semibold text-gray-800 text-center">
                {movie.title}
              </h2>
              <p className="text-gray-500 mb-3">{movie.year}</p>
              <div className="flex space-x-2">
              <button
                onClick={() => handleDelete(movie.imdbID)}
                className="bg-red-500 text-white px-4 py-1 rounded-md hover:bg-red-600 transition"
              >
                Delete
              </button>
              <button
                
                className="bg-blue-500 text-white px-4 py-1 rounded-md hover:bg-blue-300 transition"
              >
                View
              </button>

              
              </div>
              
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600 mt-6">
          You have no saved movies yet.
        </p>
      )}
    </div>
    </>
  );
}
