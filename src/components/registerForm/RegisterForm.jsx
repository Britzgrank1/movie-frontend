import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import { register } from "../../services/apiFacade";
import styles from "../loginForm/loginForm.module.css";

function RegisterForm() {
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { onLogin } = useOutletContext();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const { username, password, repeatPassword } = Object.fromEntries(formData);

    if (!username || !password) {
      setError("Udfyld både brugernavn og adgangskode");
      return;
    }
    if (password.length < 4) {
      setError("Adgangskoden skal være mindst 4 tegn");
      return;
    }
    if (password !== repeatPassword) {
      setError("Adgangskoderne er ikke ens");
      return;
    }

    try {
      await register({ username, password });
      await onLogin({ username, password });
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className={styles.loginForm} onSubmit={handleSubmit}>
      <h2>Opret bruger</h2>
      <input name="username" placeholder="Brugernavn" />
      <input name="password" type="password" placeholder="Adgangskode" />
      <input name="repeatPassword" type="password" placeholder="Gentag adgangskode" />
      <button type="submit">Opret bruger</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default RegisterForm;