import { useEffect, useState } from "react";
import { Link, useOutletContext, useParams } from "react-router";
import { fetchFromServer } from "../services/apiFacade";
import RatingForm from "../components/ratingForm/RatingForm";
import styles from "./MovieDetailPage.module.css";


function MovieDetailPage() {
  const { id } = useParams();
  const { loggedIn} = useOutletContext();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchFromServer(`/movies/${id}`, { includeAuth: false })
      .then((data) => setMovie(data))
      .catch(() => setError("Filmen kunne ikke findes."));
  }, [id]);

  if (error) {
    return <p className="error">{error}</p>;
  }
  if (!movie) {
    return <p>Henter film...</p>;
  }

  return (
    <div className={styles.panel}>
      <h2>{movie.title}</h2>
      <p>Udgivet: {movie.releaseDate}</p>
      <p>⭐ {movie.tmdbRating}</p>
      <p>{movie.genres.join(", ")}</p>
      <hr className={styles.divider} />

      {loggedIn ? (
        <RatingForm movieId={movie.id} />
      ) : (
        <p> <Link to="/login">Log ind</Link> for at give filmen en rating.</p>
      )}
    </div>
  );
}

export default MovieDetailPage;