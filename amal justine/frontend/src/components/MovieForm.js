import { useState } from "react";
import { addMovie } from "../services/api";

function MovieForm({ refresh }) {
  const [movie, setMovie] = useState({
    title: "",
    genre: "",
    year: "",
    poster: ""
  });

  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addMovie(movie);
    refresh();
    setMovie({ title: "", genre: "", year: "", poster: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input className="form-control mb-2" name="title" placeholder="Title" onChange={handleChange} />
      <input className="form-control mb-2" name="genre" placeholder="Genre" onChange={handleChange} />
      <input className="form-control mb-2" name="year" placeholder="Year" onChange={handleChange} />
      <input className="form-control mb-2" name="poster" placeholder="Poster URL" onChange={handleChange} />
      <button className="btn btn-primary">Add Movie</button>
    </form>
  );
}

export default MovieForm;
