import { useEffect, useState } from "react";
import { fetchFromServer } from "../services/apiFacade";
import MovieForm from "../components/movieForm/MovieForm";
import SearchBar from "../components/searchBar/SearchBar";
import styles from "./AdminPage.module.css";

function AdminPage() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [editingMovie, setEditingMovie] = useState(null);
  const [search, setSearch] = useState("");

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

const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
);

  return (
    <div className={styles.page}>
      <h2 className={styles.title}>Admin</h2>
      <SearchBar search={search} onSearchChange={setSearch} />
      {error && <p className="error">{error}</p>}

      <div className={styles.layout}>
        <div className={styles.panel}>
          <MovieForm
            onSave={handleSave}
            movieToEdit={editingMovie}
            onCancel={() => setEditingMovie(null)}
          />
        </div>

        <div className={styles.panel}>
          <ul className={styles.movieList}>
            {filteredMovies.map((movie) => (
              <li key={movie.id} className={styles.movieItem}>
                <span>{movie.title}</span>
                <div>
                  <button onClick={() => setEditingMovie(movie)}>Ret</button>
                  <button onClick={() => handleDelete(movie.id)}>Slet</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default AdminPage;