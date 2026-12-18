import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/layout/Navbar.jsx";
import Sidebar from "./components/layout/sidebar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Repositories from "./pages/Repositories.jsx";
import { RepositoryProvider } from "./context/RepositoryContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/common/ProtectedRoute.jsx";
import { useLocation } from "react-router-dom";
import Login from "./pages/Login.jsx";

function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  return (
    <AuthProvider>
      <RepositoryProvider>
        <div
          className={`${isLoginPage ? "min-h-screen w-full bg-[#131314]" : "flex min-h-screen w-full bg-[#E6E6E8]"} `}
        >
          {/* <Navbar /> */}
          {!isLoginPage && <Sidebar />}
          <main
            className={
              isLoginPage ? "min-h-screen w-full" : "flex-1 min-w-0 p-6"
            }
          >
            {!isLoginPage && <Navbar />}

            <Routes>
              {/* Public route */}
              <Route path="/login" element={<Login />} />
              <Route path="/login" element={<h1>Login Page</h1>} />

              {/* Protected routes */}
              <Route element={<ProtectedRoute />}>
                <Route
                  path="/"
                  element={<Navigate to="/dashboard" replace />}
                />

                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/repositories" element={<Repositories />} />

                <Route path="/commits" element={<h1>Commit Analysis</h1>} />
                <Route
                  path="/issues"
                  element={<h1>Issues & Pull Requests</h1>}
                />
                <Route path="/contributors" element={<h1>Contributors</h1>} />
                <Route path="/health" element={<h1>Repository Health</h1>} />
                <Route
                  path="/documentation"
                  element={<h1>README Analyzer</h1>}
                />
                <Route path="/workflows" element={<h1>CI/CD Monitoring</h1>} />
                <Route path="/security" element={<h1>Security</h1>} />
                <Route path="/risks" element={<h1>Risk Analysis</h1>} />
                <Route path="/reports" element={<h1>Reports</h1>} />
                <Route
                  path="/compare"
                  element={<h1>Compare Repositories</h1>}
                />
                <Route path="/settings" element={<h1>Settings</h1>} />
              </Route>
            </Routes>
          </main>
        </div>
      </RepositoryProvider>
    </AuthProvider>
  );
}

export default App;
