import styles from "./searchBar.module.css";

function SearchBar({ search, onSearchChange }) {
  return (
    <input
      className={styles.searchBar}
      placeholder="Søg efter film..."
      value={search}
      onChange={(e) => onSearchChange(e.target.value)}
    />
  );
}

export default SearchBar;