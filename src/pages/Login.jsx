import { GitBranch } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import "./Login.css";
// import logo from "../assets/logo.png";

function Login() {
  const { login, loading } = useAuth();

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          {/* <GitBranch size={30} /> */}
          <img src="./logo2.png" alt="RepoGuard Logo" />
        </div>

        <h1>
          Welcome to Repo<span className="guardGradientText">Guard</span>
        </h1>

        <p className="login-description">
          Manage, monitor, and analyze your GitHub repositories from one
          intelligent dashboard.
        </p>

        <button
          className="github-login-button"
          onClick={login}
          disabled={loading}
          type="button"
        >
          <GitBranch size={20} />
          Continue with GitHub
        </button>

        <p className="login-footer">
          Secure authentication powered by GitHub OAuth
        </p>
      </div>
    </div>
  );
}

export default Login;
