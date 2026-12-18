import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";

import {
  LayoutDashboard,
  FolderGit2,
  GitCommitHorizontal,
  CircleDot,
  Users,
  HeartPulse,
  FileText,
  Workflow,
  ShieldAlert,
  AlertTriangle,
  FileDown,
  GitCompareArrows,
  Settings,
  LogOut,
  ShieldCheck,
} from "lucide-react";

// Sidebar menu items
const menuGroups = [
  {
    title: "MAIN MENU",
    items: [
      { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
      { name: "Repositories", path: "/repositories", icon: FolderGit2 },
      { name: "Commit Analysis", path: "/commits", icon: GitCommitHorizontal },
      { name: "Issues & Pull Requests", path: "/issues", icon: CircleDot },
      { name: "Contributors", path: "/contributors", icon: Users },
    ],
  },
  {
    title: "ANALYSIS",
    items: [
      { name: "Repository Health", path: "/health", icon: HeartPulse },
      { name: "README Analyzer", path: "/documentation", icon: FileText },
      { name: "CI/CD Monitoring", path: "/workflows", icon: Workflow },
      { name: "Security", path: "/security", icon: ShieldAlert },
      { name: "Risk Analysis", path: "/risks", icon: AlertTriangle },
    ],
  },
  {
    title: "OTHER",
    items: [
      { name: "Reports", path: "/reports", icon: FileDown },
      {
        name: "Compare Repositories",
        path: "/compare",
        icon: GitCompareArrows,
      },
      { name: "Settings", path: "/settings", icon: Settings },
    ],
  },
];

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      {/* Logo Section */}
      <div className="h-20 flex items-center px-6 gap-3 border-b border-[#333438]">
        <div className=" w-14 h-full flex items-center justify-center">
          <img
            className="w-15 h-full object-contain "
            src="/src/assets/logo2.png"
            alt="Logo"
          />
          {/* <ShieldCheck size={23} color="#191A1E" /> */}
        </div>

        <div>
          <h1 className="text-[20px] font-bold tracking-tight text-white">
            Repo<span className={styles.guardGradientText}>Guard</span>
          </h1>

          <p className="text-[9px] tracking-[1.5px] text-gray-400">
            MONITOR • ANALYZE • IMPROVE
          </p>
        </div>
      </div>

      {/* Navigation Section */}
      <nav
        className={`flex-1 px-4 py-7 space-y-8 overflow-y-auto ${styles.sidebarNav}`}
      >
        {menuGroups.map((group) => (
          <div key={group.title}>
            <p
              className={` ${styles.GradientTextSidebar} ml-5 text-[12px] font-bold tracking-[1.5px] mb-4 px-3 `}
            >
              {group.title}
            </p>

            <div className="space-y-1.5">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `${styles.sidebarLink} ${isActive ? styles.active : ""}`
                    }
                  >
                    <Icon size={18} strokeWidth={2} />

                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Profile Section */}
      <div className={` ${styles.profileSection}`}>
        {/* <div
          className={`${styles.profileCard} flex items-center gap-3 p-2 rounded-xl cursor-pointer`}
        > */}
        {/* <div className="w-8 h-8 bg-[#44464B] rounded-full flex items-center justify-center ml-5">
            <span className="text-white font-semibold">D</span>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white">Developer</p>

            <p className="text-xs text-gray-400">GitHub Account</p>
          </div> */}

        {/* <button
            type="button"
            aria-label="Log out"
            className={`${styles.interactiveButton} mr-2 p-2 rounded-lg hover:bg-[#3A3C42]`}
          >
            <LogOut size={17} className="text-gray-400" />
          </button> */}
        {/* </div> */}
      </div>
    </aside>
  );
}

export default Sidebar;
