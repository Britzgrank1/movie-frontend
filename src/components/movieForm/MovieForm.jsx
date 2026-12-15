import { useEffect, useState } from "react";

function MovieForm({ onSave, movieToEdit, onCancel }) {
  const [title, setTitle] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [tmdbRating, setTmdbRating] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (movieToEdit) {
      setTitle(movieToEdit.title);
      setReleaseDate(movieToEdit.releaseDate ?? "");
      setTmdbRating(movieToEdit.tmdbRating ?? "");
    } else {
      setTitle("");
      setReleaseDate("");
      setTmdbRating("");
    }
    setError("");
  }, [movieToEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (title.trim() === "") {
      setError("Titel skal udfyldes");
      return;
    }

    try {
      await onSave({
        title: title,
        releaseDate: releaseDate,
        tmdbRating: Number(tmdbRating),
      });
      setTitle("");
      setReleaseDate("");
      setTmdbRating("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{movieToEdit ? "Ret film" : "Opret film"}</h3>
      <input
        placeholder="Titel"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="date"
        value={releaseDate}
        onChange={(e) => setReleaseDate(e.target.value)}
      />
      <input
        type="number"
        step="0.1"
        min="0"
        max="10"
        placeholder="Rating (0-10)"
        value={tmdbRating}
        onChange={(e) => setTmdbRating(e.target.value)}
      />
      <button type="submit">Gem</button>
      {movieToEdit && (
        <button type="button" onClick={onCancel}>
          Annuller
        </button>
      )}
      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default MovieForm;