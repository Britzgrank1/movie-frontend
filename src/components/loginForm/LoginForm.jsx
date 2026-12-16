import { useState } from "react";
import styles from "./loginForm.module.css";
import { useNavigate, useOutletContext } from "react-router";


function LoginForm() {
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { onLogin } = useOutletContext();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const { username, password } = Object.fromEntries(formData.entries());

        if (!username || !password) {
            setError("Udfyld både brugernavn og adgangskode");
            return;
        }
        if (password.length < 4) {
            setError("Adgangskoden skal være mindst 4 tegn");
            return;
        }

        try {
            await onLogin({ username, password });
            setError("");
            navigate("/");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <form className={styles.loginForm} onSubmit={handleSubmit}>
            <h2>Log ind</h2>
            <input name="username" placeholder="Brugernavn" />
            <input name="password" type="password" placeholder="Adgangskode" />
            {error && <p className="error">{error}</p>}
            <button type="submit">Log ind</button>
            <button type="button" onClick={() => navigate("/register")}>
             Opret bruger
            </button>
          
        </form>
    );
}

export default LoginForm;