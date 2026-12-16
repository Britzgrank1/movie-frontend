import { Link } from "react-router";
import styles from "./header.module.css";

function Header({ loggedIn, username, isAdmin, onLogout }) {
  return (
    <header className={styles.header}>
      <h2> Movie App</h2>
      <nav>
      <Link to="/">Film</Link>
      {loggedIn ? (
        <>
          <Link to="/recommendations">Anbefalinger</Link>
          {isAdmin && <Link to="/admin">Admin</Link>}
          <span>Velkommen {username}</span>
          <button onClick={onLogout}>Log ud</button>
        </>
      ) : (
        <Link to="/login">Login</Link>
      )}
      </nav>

    </header>
  );
}

export default Header;