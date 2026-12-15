import { useState } from "react";
import { Outlet } from "react-router";
import Header from "./components/header/Header";
import { login, logout, isLoggedIn, unpackToken } from "./services/apiFacade";

function App() {
  const [loggedIn, setLoggedIn] = useState(isLoggedIn());

  let username = null;
  let isAdmin = false;
  if (loggedIn) {
    const tokenData = unpackToken();
    username = tokenData.username;
    isAdmin = tokenData.roles.includes("admin");
  }

  const handleLogin = async (credentials) => {
    await login(credentials);
    setLoggedIn(true);
  };

  const handleLogout = () => {
    logout();
    setLoggedIn(false);
  };

  return (
    <>
     <Header loggedIn={loggedIn} username={username} isAdmin={isAdmin} onLogout={handleLogout} />
      <Outlet context={{ onLogin: handleLogin, loggedIn, isAdmin }} />
    </>
  );
}

export default App;