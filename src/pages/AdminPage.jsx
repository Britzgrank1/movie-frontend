import { useEffect, useState } from "react";
import { fetchFromServer } from "../services/apiFacade";
import MovieForm from "../components/movieForm/MovieForm";

function AdminPage() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [editingMovie, setEditingMovie] = useState(null);

  useEffect(() => {
    fetchFromServer("/movies", { includeAuth: false })
      .then((data) => setMovies(data))
      .catch(() => setError("Kunne ikke hente film."));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Er du sikker på, at du vil slette filmen?")) {
      return;
    }

    try {
      await fetchFromServer(`/movies/${id}`, { method: "DELETE" });
      setMovies(movies.filter((movie) => movie.id !== id));
      setError("");
    } catch {
      setError("Filmen kunne ikke slettes. Den har måske ratings.");
    }
  };

  const handleSave = async (movieData) => {
    if (editingMovie) {
      const updated = await fetchFromServer(`/movies/${editingMovie.id}`, {
        method: "PUT",
        body: movieData,
      });
      setMovies(
        movies.map((movie) => {
          if (movie.id === updated.id) {
            return updated;
          }
          return movie;
        })
      );
      setEditingMovie(null);
    } else {
      const created = await fetchFromServer("/movies", {
        method: "POST",
        body: movieData,
      });
      setMovies([...movies, created]);
    }
  };

  return (
    <div>
      <h2>Admin</h2>
      <MovieForm
        onSave={handleSave}
        movieToEdit={editingMovie}
        onCancel={() => setEditingMovie(null)}
      />

      {error && <p className="error">{error}</p>}
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            {movie.title}
            <button onClick={() => setEditingMovie(movie)}>Ret</button>
            <button onClick={() => handleDelete(movie.id)}>Slet</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminPage;