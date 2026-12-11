import {
  FolderGit2,
  GitCommitHorizontal,
  CircleDot,
  Users,
  GitPullRequest,
  Workflow,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

import "./StatsCards.css";

const stats = [
  {
    title: "Total Repositories",
    value: "24",
    change: "+12%",
    description: "Repositories tracked",
    icon: FolderGit2,
    color: "purple",
    trend: "up",
  },
  {
    title: "Total Commits",
    value: "1,284",
    change: "+8.5%",
    description: "Commits this month",
    icon: GitCommitHorizontal,
    color: "lime",
    trend: "up",
  },
  {
    title: "Open Issues",
    value: "38",
    change: "-5.2%",
    description: "Issues awaiting resolution",
    icon: CircleDot,
    color: "orange",
    trend: "down",
  },
  {
    title: "Contributors",
    value: "16",
    change: "+4.3%",
    description: "Active contributors",
    icon: Users,
    color: "blue",
    trend: "up",
  },
  {
    title: "Open Pull Requests",
    value: "12",
    change: "+2",
    description: "Waiting for review",
    icon: GitPullRequest,
    color: "pink",
    trend: "up",
  },
  {
    title: "Workflow Success",
    value: "96.4%",
    change: "+3.1%",
    description: "Successful CI/CD runs",
    icon: Workflow,
    color: "teal",
    trend: "up",
  },
];

function StatsCards() {
  return (
    <div className="stats-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown;

        return (
          <div className="stat-card" key={stat.title}>
            <div className="stat-card-top">
              <div className={`stat-icon ${stat.color}`}>
                <Icon size={20} />
              </div>

              <span className={`stat-change ${stat.trend}`}>
                <TrendIcon size={13} />
                {stat.change}
              </span>
            </div>

            <div className="stat-card-info">
              <p className="stat-title">{stat.title}</p>
              <h2 className="stat-value">{stat.value}</h2>
              <p className="stat-description">{stat.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StatsCards;
