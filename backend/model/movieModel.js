
import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  year: { type: String },
  poster: { type: String },
  imdbID: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
});

const Movie = mongoose.model("Movie", movieSchema);
export default Movie;
