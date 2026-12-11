import { FolderGit2, Globe, LockKeyhole, Archive } from "lucide-react";

import "./RepositoryStats.css";

const repositoryStats = [
  {
    title: "Total Repositories",
    value: "24",
    description: "Repositories on GitHub",
    icon: FolderGit2,
    color: "purple",
  },
  {
    title: "Public Repositories",
    value: "15",
    description: "Visible to everyone",
    icon: Globe,
    color: "lime",
  },
  {
    title: "Private Repositories",
    value: "7",
    description: "Only accessible to you",
    icon: LockKeyhole,
    color: "blue",
  },
  {
    title: "Archived Repositories",
    value: "2",
    description: "Inactive or archived projects",
    icon: Archive,
    color: "orange",
  },
];

function RepositoryStats() {
  return (
    <div className="repository-stats-grid">
      {repositoryStats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div className="repository-stat-card" key={stat.title}>
            <div className="repository-stat-icon">
              <div className={`repo-icon ${stat.color}`}>
                <Icon size={21} />
              </div>
            </div>

            <div className="repository-stat-info">
              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
              <span>{stat.description}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default RepositoryStats;
