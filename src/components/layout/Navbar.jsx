import { Search, Bell, HelpCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();

  // Store page names according to their URL paths
  const pageTitles = {
    "/dashboard": "Dashboard",
    "/repositories": "Repositories",
    "/commits": "Commit Analysis",
    "/issues": "Issues & Pull Requests",
    "/contributors": "Contributors",
    "/health": "Repository Health",
    "/documentation": "README Analyzer",
    "/workflows": "CI/CD Monitoring",
    "/security": "Security",
    "/risks": "Risk Analysis",
    "/reports": "Reports",
    "/compare": "Compare Repositories",
    "/settings": "Settings",
  };

  const currentPageTitle = pageTitles[location.pathname] || "Dashboard";

  return (
    <header className="navbar">
      {/* Left Section */}
      <div className="navbar-left">
        <div>
          <h2 className="navbar-title">{currentPageTitle}</h2>
          <p className="navbar-subtitle">
            Monitor and manage your GitHub repositories
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="navbar-right">
        <div className="navbar-search">
          <Search size={17} />
          <input type="text" placeholder="Search repositories..." />
          <span className="search-shortcut">⌘ K</span>
        </div>

        <button className="navbar-icon-button" type="button" aria-label="Help">
          <HelpCircle size={19} />
        </button>

        <button
          className="navbar-icon-button notification-button"
          type="button"
          aria-label="Notifications"
        >
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <div className="navbar-user">
          <div className="navbar-avatar">D</div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
