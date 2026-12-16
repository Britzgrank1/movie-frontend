import styles from "./movieCard.module.css";
import { Link } from "react-router";

function MovieCard({ id, title, releaseDate, tmdbRating, genres }) {
  return (
    <div className={styles.movieCard}>
      <h3>
        <Link to={`/movies/${id}`}>{title}</Link>
      </h3>
      
      <p>Udgivet: {releaseDate}</p>
      <p>⭐ {tmdbRating}</p>
      <p>{genres.join(", ")}</p>
    </div>
  );
}

export default MovieCard;