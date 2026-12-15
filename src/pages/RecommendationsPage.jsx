import { useEffect, useState } from "react";
import { fetchFromServer } from "../services/apiFacade";
import MovieList from "../components/movieList/MovieList";

function RecommendationsPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchFromServer("/recommendations")
      .then((result) => setData(result))
      .catch(() => setError("Kunne ikke hente anbefalinger."));
  }, []);

  if (error) {
    return <p className="error">{error}</p>;
  }
  if (!data) {
    return <p>Henter anbefalinger...</p>;
  }
  if (data.recommendations.length === 0) {
    return <p>Du har ingen anbefalinger endnu. Giv nogle film en rating på 7 eller mere.</p>;
  }

  return (
    <>
      <h2>Fordi du kunne lide: {data.becauseYouLiked.join(", ")}</h2>
      <MovieList movies={data.recommendations} />
    </>
  );
}

export default RecommendationsPage;