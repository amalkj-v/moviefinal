import { useEffect, useState } from "react";
import { getMovies, deleteMovie } from "../services/api";

function MovieList({ refreshTrigger }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    getMovies().then(res => setMovies(res.data));
  }, [refreshTrigger]);

  const handleDelete = async (id) => {
    await deleteMovie(id);
    getMovies().then(res => setMovies(res.data));
  };

  return (
    <div className="row">
      {movies.map(movie => (
        <div className="col-md-4" key={movie._id}>
          <div className="card mb-3">
            <img src={movie.poster} className="card-img-top" alt="" />
            <div className="card-body">
              <h5>{movie.title}</h5>
              <p>{movie.genre} | {movie.year}</p>
              <button className="btn btn-danger" onClick={() => handleDelete(movie._id)}>
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MovieList;
