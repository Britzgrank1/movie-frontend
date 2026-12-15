import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import MovieList from "../components/movieList/MovieList";
import SearchBar from "../components/searchBar/SearchBar";

function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const handleSearchChange = (value) => {
    if (value === ""){
      setSearchParams({}, {replace: true});
    } else {
      setSearchParams({ search: value }, { replace: true });
    }
  };



  useEffect(() => {
    fetch("http://localhost:7070/api/movies")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => setMovies(data))
      .catch(() => setError("Kunne ikke hente film."))
      .finally(() => setLoading(false));
  }, []);

  
  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );


  let content;

  if (loading) {
    content = <p>Henter film...</p>;
  } else if (error) {
    content = <p className="error">{error}</p>;
  } else {
    content = <MovieList movies={filteredMovies} />;
  }



  return (
    <>
      <SearchBar search={search} onSearchChange={handleSearchChange} />
      {content}
    </>
  );
}

export default MoviesPage;