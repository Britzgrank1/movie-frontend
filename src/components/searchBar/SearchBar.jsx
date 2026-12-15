import "./searchBar.css";

function SearchBar({ search, onSearchChange }) {
  return (
    <input
      className="search-bar"
      placeholder="Søg efter film..."
      value={search}
      onChange={(e) => onSearchChange(e.target.value)}
    />
  );
}

export default SearchBar;