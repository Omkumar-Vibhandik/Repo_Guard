import { Search, Plus, RefreshCw } from "lucide-react";
import "./Repositories.css";
import RepositoryStats from "../components/repositories/RepositoryStats";
import RepositoriesTable from "../components/repositories/RepositoryTable";

function Repositories() {
  return (
    <div className="repositories-page">
      {/* Page Heading */}
      <div className="repositories-heading">
        <div>
          <h1>My Repositories</h1>
          <p>Manage and monitor all your GitHub repositories from one place.</p>
        </div>

        <button className="refresh-repositories-btn">
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <RepositoryStats />

      {/* Search and Filter section will be added here */}

      <RepositoriesTable />
    </div>
  );
}

export default Repositories;
