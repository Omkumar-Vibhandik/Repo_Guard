import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

function ProtectedRoute() {
  const { user, loading } = useAuth();

  // Wait until the backend authentication check finishes
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#131314] text-white">
        Checking authentication...
      </div>
    );
  }

  // Redirect unauthenticated users to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Allow authenticated users to access the requested page
  return <Outlet />;
}

export default ProtectedRoute;
