import "./Dashboard.css";
import {
  Bot,
  Workflow,
  Activity,
  ArrowUpRight,
  Plus,
  Sparkles,
  Clock3,
} from "lucide-react";

export default function Dashboard({ setActivePage }) {
  return (
    <div className="dashboard">
      <div className="dashboard-heading">
        <div>
          <span className="eyebrow">YOUR INTELLIGENCE HUB</span>
          <h1>Good to see you.</h1>
          <p>Coordinate intelligence. Build something extraordinary.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setActivePage("Workspace")}
        >
          <Plus size={18} />
          New collaboration
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card glass">
          <div className="stat-icon">
            <Bot size={21} />
          </div>
          <span>AI AGENTS</span>
          <h2>6</h2>
          <small>Specialised agents available</small>
        </div>

        <div className="stat-card glass">
          <div className="stat-icon">
            <Workflow size={21} />
          </div>
          <span>COLLABORATIONS</span>
          <h2>0</h2>
          <small>Tasks executed</small>
        </div>

        <div className="stat-card glass">
          <div className="stat-icon">
            <Activity size={21} />
          </div>
          <span>SYSTEM STATUS</span>
          <h2 className="online-text">Online</h2>
          <small>Workspace operational</small>
        </div>
      </div>

      <div className="dashboard-content-grid">
        <section className="main-panel glass">
          <div className="panel-heading">
            <div>
              <h2>Start collaborating</h2>
              <p>Put your AI agents to work together.</p>
            </div>
            <Sparkles size={22} />
          </div>

          <div className="collaboration-banner">
            <div className="banner-glow">
              <Workflow size={35} />
            </div>

            <h3>One task. Multiple intelligences.</h3>
            <p>
              Bring researchers, architects, developers, security analysts and
              reviewers together.
            </p>

            <button
              className="primary-button"
              onClick={() => setActivePage("Workspace")}
            >
              Open workspace <ArrowUpRight size={17} />
            </button>
          </div>
        </section>

        <section className="side-panel glass">
          <div className="panel-heading">
            <div>
              <h2>Available agents</h2>
              <p>Your specialist team</p>
            </div>
            <Bot size={21} />
          </div>

          {[
            ["Architect", "System design"],
            ["Developer", "Code generation"],
            ["Researcher", "Research and analysis"],
            ["Security", "Threat analysis"],
            ["Reviewer", "Quality review"],
            ["Tester", "Software testing"],
          ].map(([name, role]) => (
            <div className="agent-preview" key={name}>
              <div className="agent-avatar">
                <Bot size={17} />
              </div>
              <div>
                <strong>{name}</strong>
                <small>{role}</small>
              </div>
              <span className="agent-status" />
            </div>
          ))}

          <button
            className="text-button"
            onClick={() => setActivePage("AI Agents")}
          >
            View all agents <ArrowUpRight size={15} />
          </button>
        </section>
      </div>

      <section className="recent-panel glass">
        <div className="panel-heading">
          <div>
            <h2>Recent activity</h2>
            <p>Your latest workspace activity</p>
          </div>
          <Clock3 size={20} />
        </div>

        <div className="empty-activity">
          <Activity size={27} />
          <p>No activity yet.</p>
          <small>Your collaborations will appear here.</small>
        </div>
      </section>
    </div>
  );
}
