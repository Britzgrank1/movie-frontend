import { Link } from "react-router";
import styles from "./header.module.css";

function Header({ loggedIn, username, isAdmin, onLogout }) {
  return (
    <header className={styles.header}>
      <h2> Movie App</h2>

      <nav>
        <Link to="/">Film</Link>
        {loggedIn && <Link to="/recommendations">Anbefalinger</Link>}
        {isAdmin && <Link to="/admin">Admin</Link>}
      </nav>

      <div className={styles.user}>
        {loggedIn ? (
          <>
            <span>Velkommen {username}</span>
            <button onClick={onLogout}>Log ud</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>

    </header>
  );
}

export default Header;