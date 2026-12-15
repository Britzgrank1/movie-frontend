import { Navigate, useOutletContext } from "react-router";

function ProtectedRoute({ children, adminOnly }) {
  const { loggedIn, isAdmin } = useOutletContext();

  if (!loggedIn) {
    return <Navigate to="/login" replace />;
  }
  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;