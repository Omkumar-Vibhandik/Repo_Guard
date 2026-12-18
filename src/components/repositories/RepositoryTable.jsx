import { useState } from "react";
import { Search, FolderGit2, ExternalLink, Check } from "lucide-react";
import { useRepository } from "../../context/RepositoryContext.jsx";

import "./RepositoryTable.css";

const repositories = [
  {
    id: 1,
    name: "ecommerce-app",
    description: "Full-stack shopping application",
    visibility: "Public",
    language: "JavaScript",
    updated: "2 hours ago",
    health: "Healthy",
  },
  {
    id: 2,
    name: "backend-api",
    description: "REST API for the main application",
    visibility: "Private",
    language: "Node.js",
    updated: "1 day ago",
    health: "Good",
  },
  {
    id: 3,
    name: "portfolio",
    description: "Personal developer portfolio",
    visibility: "Public",
    language: "HTML",
    updated: "5 days ago",
    health: "Warning",
  },
  {
    id: 4,
    name: "banking-system",
    description: "Banking management system",
    visibility: "Private",
    language: "Java",
    updated: "2 weeks ago",
    health: "Critical",
  },
  {
    id: 5,
    name: "weather-app",
    description: "Weather forecasting application",
    visibility: "Public",
    language: "JavaScript",
    updated: "3 weeks ago",
    health: "Healthy",
  },
  {
    id: 5,
    name: "weather-app",
    description: "Weather forecasting application",
    visibility: "Public",
    language: "JavaScript",
    updated: "3 weeks ago",
    health: "Healthy",
    archived: true,
  },
];

function RepositoryTable() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const { selectedRepository, setSelectedRepository } = useRepository();

  const filteredRepositories = repositories.filter((repo) => {
    const matchesSearch = repo.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Public" &&
        repo.visibility === "Public" &&
        !repo.archived) ||
      (activeFilter === "Private" &&
        repo.visibility === "Private" &&
        !repo.archived) ||
      (activeFilter === "Archived" && repo.archived);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="repository-table-container">
      {/* Table Header */}
      <div className="repository-table-header">
        <div>
          <h3>All Repositories</h3>
          <p>View and manage your GitHub projects</p>
          <div className="repository-filters">
            {["All", "Public", "Private", "Archived"].map((filter) => (
              <button
                key={filter}
                className={`repository-filter-btn ${
                  activeFilter === filter ? "active" : ""
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="repository-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search repositories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="repository-table-wrapper">
        <table className="repository-table">
          <thead>
            <tr>
              <th>Repository</th>
              <th>Visibility</th>
              <th>Language</th>
              <th>Last Updated</th>
              <th>Health</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredRepositories.map((repo) => (
              <tr
                key={repo.id}
                className={
                  selectedRepository === repo.id
                    ? "selected-repository-row"
                    : ""
                }
              >
                <td>
                  <div className="repository-name-cell">
                    <div className="repository-folder-icon">
                      <FolderGit2 size={19} />
                    </div>

                    <div>
                      <strong>{repo.name}</strong>
                      <p>{repo.description}</p>
                    </div>
                  </div>
                </td>

                <td>
                  <span
                    className={`visibility-badge ${repo.visibility.toLowerCase()}`}
                  >
                    {repo.visibility}
                  </span>
                </td>

                <td>
                  <span className="repository-language">
                    <span
                      className={`language-dot ${repo.language.toLowerCase().replace(".", "")}`}
                    ></span>
                    {repo.language}
                  </span>
                </td>

                <td className="repository-updated">{repo.updated}</td>

                <td>
                  <span className={`health-badge ${repo.health.toLowerCase()}`}>
                    {repo.health}
                  </span>
                </td>

                <td>
                  <button
                    className={`select-repository-btn ${
                      selectedRepository?.id === repo.id ? "selected" : ""
                    }`}
                    onClick={() =>
                      setSelectedRepository({
                        id: repo.id,
                        owner: "demo-user",
                        name: repo.name,
                        fullName: `demo-user/${repo.name}`,
                        visibility: repo.visibility,
                      })
                    }
                  >
                    {selectedRepository?.id === repo.id ? (
                      <>
                        <Check size={14} />
                        Selected
                      </>
                    ) : (
                      "Select"
                    )}
                  </button>
                </td>
              </tr>
            ))}

            {filteredRepositories.length === 0 && (
              <tr>
                <td colSpan="6" className="repository-empty">
                  No repositories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Selected Repository Information */}
      {selectedRepository && (
        <div className="selected-repository-message">
          <Check size={16} />
          Repository selected: <strong>{selectedRepository.name}</strong>
        </div>
      )}
    </div>
  );
}

export default RepositoryTable;
