import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./index.css";
import App from "./App.jsx";
import MoviesPage from "./pages/MoviesPage";
import LoginForm from "./components/loginForm/LoginForm";
import MovieDetailPage from "./pages/MovieDetailPage";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.jsx";
import RecommendationsPage from "./pages/RecommendationsPage.jsx";
import RegisterForm from "./components/registerForm/RegisterForm.jsx";
import AdminPage from "./pages/AdminPage";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<MoviesPage />} />
          <Route path="movies/:id" element={<MovieDetailPage />} />
          <Route path="login" element={<LoginForm />} />
          <Route path="register" element={<RegisterForm />} />
          <Route path="recommendations" element={<ProtectedRoute> <RecommendationsPage /> </ProtectedRoute>} />
          <Route path="admin" element={<ProtectedRoute adminOnly> <AdminPage /> </ProtectedRoute>} />
          <Route path="*" element={<p> Siden findes ikke</p>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);