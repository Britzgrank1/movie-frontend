import { useState } from "react";
import { fetchFromServer } from "../../services/apiFacade";
import styles from "./ratingForm.module.css";

function RatingForm({ movieId }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const { rating, comment } = Object.fromEntries(formData);

    if (rating < 1 || rating > 10) {
      setError("Rating skal være mellem 1 og 10");
      setMessage("");
      return;
    }

    try {
      await fetchFromServer(`/movies/${movieId}/rating`, {
        method: "POST",
        body: { rating: Number(rating), comment },
      });
      setError("");
      setMessage("Tak for din rating!");
    } catch (err) {
      setMessage("");
      setError(err.message);
    }
  };

  return (
    <form className={styles.ratingForm} onSubmit={handleSubmit}>
      <h3>Giv eller opdater filmens rating</h3>
      <input type="number" name="rating" min="1" max="10" placeholder="1-10" />
      <input type="text" name="comment" placeholder="Kommentar (valgfri)" />
      <button type="submit">Send rating</button>
      <div className={styles.feedback}>
        {message && <p className={styles.success}>{message}</p>}
        {error && <p className="error">{error}</p>}
      </div>
    </form>
  );
}

export default RatingForm;