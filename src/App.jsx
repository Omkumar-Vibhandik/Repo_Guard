import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/layout/Navbar.jsx";
import Sidebar from "./components/layout/sidebar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Repositories from "./pages/Repositories.jsx";

function App() {
  return (
    <div className="flex min-h-screen w-full bg-[#E6E6E8]">
      <Sidebar />
      {/* <Navbar /> */}

      <main className="flex-1 min-w-0 p-6">
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/repositories" element={<Repositories />} />
          <Route
            path="/commits"
            element={<h1 className="text-2xl text-black">Commit Analysis</h1>}
          />
          <Route
            path="/issues"
            element={
              <h1 className="text-2xl text-black">Issues & Pull Requests</h1>
            }
          />
          <Route
            path="/contributors"
            element={<h1 className="text-2xl text-black">Contributors</h1>}
          />
          <Route
            path="/health"
            element={<h1 className="text-2xl text-black">Repository Health</h1>}
          />
          <Route
            path="/documentation"
            element={<h1 className="text-2xl text-black">README Analyzer</h1>}
          />
          <Route
            path="/workflows"
            element={<h1 className="text-2xl text-black">CI/CD Monitoring</h1>}
          />
          <Route
            path="/security"
            element={<h1 className="text-2xl text-black">Security</h1>}
          />
          <Route
            path="/risks"
            element={<h1 className="text-2xl text-black">Risk Analysis</h1>}
          />
          <Route
            path="/reports"
            element={<h1 className="text-2xl text-black">Reports</h1>}
          />
          <Route
            path="/compare"
            element={
              <h1 className="text-2xl text-black">Compare Repositories</h1>
            }
          />
          <Route
            path="/settings"
            element={<h1 className="text-2xl text-black">Settings</h1>}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
