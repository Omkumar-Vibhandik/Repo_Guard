import { Activity, ShieldCheck, AlertTriangle, Clock3 } from "lucide-react";

import StatsCards from "../components/dashboard/StatsCards";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <h1>Overview</h1>
          <p>Monitor your GitHub projects from one place.</p>
        </div>

        <button className="dashboard-date-button">Last 30 Days</button>
      </div>

      <StatsCards />

      <div className="dashboard-panels">
        <section className="dashboard-panel health-panel">
          <div className="panel-heading">
            <div>
              <h3>Repository Health</h3>
              <p>Overall status of your tracked projects</p>
            </div>
            <ShieldCheck size={21} color="#B7F52A" />
          </div>

          <div className="health-score">
            <div>
              <h2>
                86<span>/100</span>
              </h2>
              <p>Overall health score</p>
            </div>
            <div className="health-indicator">Good</div>
          </div>

          <div className="health-progress">
            <div className="health-progress-fill"></div>
          </div>

          <div className="health-details">
            <div>
              <span className="health-dot good"></span>
              Healthy repositories
              <strong>18</strong>
            </div>
            <div>
              <span className="health-dot warning"></span>
              Need attention
              <strong>4</strong>
            </div>
            <div>
              <span className="health-dot danger"></span>
              Critical
              <strong>2</strong>
            </div>
          </div>
        </section>

        <section className="dashboard-panel activity-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Activity</h3>
              <p>Latest repository events</p>
            </div>
            <Activity size={21} color="#B7F52A" />
          </div>

          <div className="activity-item">
            <div className="activity-icon commit">
              <Activity size={16} />
            </div>
            <div className="activity-info">
              <strong>New commit pushed</strong>
              <p>frontend-project · main branch</p>
            </div>
            <span>2h ago</span>
          </div>

          <div className="activity-item">
            <div className="activity-icon issue">
              <AlertTriangle size={16} />
            </div>
            <div className="activity-info">
              <strong>Issue opened</strong>
              <p>backend-api · Bug report</p>
            </div>
            <span>5h ago</span>
          </div>

          <div className="activity-item">
            <div className="activity-icon workflow">
              <Clock3 size={16} />
            </div>
            <div className="activity-info">
              <strong>Workflow completed</strong>
              <p>portfolio-app · Build successful</p>
            </div>
            <span>1d ago</span>
          </div>
        </section>
      </div>
      <div className="dashboard-disclaimer">
        <span className="disclaimer-icon">ⓘ</span>
        <p>
          <strong>RepoGuard</strong> uses historical repository data and
          analytical models to predict potential risks and maintenance issues.
          Predictions are estimates and may not always be accurate. Always
          verify critical findings before taking action.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
