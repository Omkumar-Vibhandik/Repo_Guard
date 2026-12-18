import { Search, Bell, HelpCircle } from "lucide-react";
import "./Navbar.css";
import { useAuth } from "../../context/AuthContext.jsx";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      {/* Search Bar */}
      <div className="navbar-search">
        <Search size={17} />

        <input type="text" placeholder="Search repositories..." />

        <span className="search-shortcut">⌘ K</span>
      </div>

      {/* Right Side Actions */}
      <div className="navbar-right">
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

        {/* User Profile */}
        <div className="navbar-user">
          {user?.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt="GitHub profile"
              className="navbar-avatar"
            />
          ) : (
            <div className="navbar-avatar">
              {user?.username?.charAt(0).toUpperCase() || "U"}
            </div>
          )}

          <div className="navbar-user-info">
            <p>{user?.name || user?.username || "Developer"}</p>
            <span>@{user?.username || "GitHub Account"}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
