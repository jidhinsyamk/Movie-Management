import React, { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar"

export default function MovieSearch() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  
  const token = localStorage.getItem("token");
  if (!token) {
    navigate("/login");
    return null;
  }

  
  const handleSearch = async () => {
    if (!query) return alert("Please enter a movie name");
    try {
      const res = await API.get(`/movie/search?title=${query}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMovies(res.data);
    } catch (err) {
      alert("Error fetching movies");
    }
  };

 
  const handleSave = async (movie) => {
    try {
      const res = await API.post(
        "/movie/save",
        {
          title: movie.title,
          year: movie.year,
          poster: movie.poster,
          imdbID: movie.imdbID,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert(res.data.message);
    } catch (error) {
      alert("Error saving movie");
    }
  };

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-gray-100 p-6">
      
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
        🎬 Movie Search
      </h1>

      
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search for a movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-1/2 p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700 transition"
        >
          Search
        </button>
      </div>

       
      {movies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <div
              key={movie.imdbID}
              className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center"
            >
              <img
                src={
                  movie.poster !== "N/A"
                    ? movie.poster
                    : "https://via.placeholder.com/200x300?text=No+Image"
                }
                alt={movie.title}
                className="w-40 h-60 object-cover rounded mb-3"
              />
              <h2 className="text-lg font-semibold text-gray-800 text-center">
                {movie.title}
              </h2>
              <p className="text-gray-500 mb-3">{movie.year}</p>
              <button
                onClick={() => handleSave(movie)}
                className="bg-green-500 text-white px-4 py-1 rounded-md hover:bg-green-600 transition"
              >
                Save
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600">No results found</p>
      )}
    </div>
    </>
  );
}
