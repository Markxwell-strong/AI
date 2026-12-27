import { useState } from "react";
import {
  Bot,
  Plus,
  Search,
  MoreVertical,
  Code2,
  Brain,
  ShieldCheck,
  FlaskConical,
} from "lucide-react";
import "./Agents.css";

const initialAgents = [
  {
    id: 1,
    name: "Research Agent",
    role: "Researcher",
    description:
      "Collects information, researches topics and summarizes findings.",
    icon: Brain,
    color: "#8b5cf6",
    status: "Active",
  },
  {
    id: 2,
    name: "Code Agent",
    role: "Developer",
    description: "Writes, reviews and improves code across projects.",
    icon: Code2,
    color: "#3b82f6",
    status: "Active",
  },
  {
    id: 3,
    name: "Security Agent",
    role: "Security Analyst",
    description: "Analyzes vulnerabilities and evaluates security risks.",
    icon: ShieldCheck,
    color: "#10b981",
    status: "Idle",
  },
  {
    id: 4,
    name: "Testing Agent",
    role: "Quality Assurance",
    description: "Tests solutions and identifies potential problems.",
    icon: FlaskConical,
    color: "#f59e0b",
    status: "Idle",
  },
];

export default function Agents() {
  const [agents, setAgents] = useState(initialAgents);
  const [search, setSearch] = useState("");

  const filteredAgents = agents.filter((agent) =>
    `${agent.name} ${agent.role}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="agents-page">
      <div className="agents-heading">
        <div>
          <span className="page-eyebrow">INTELLIGENCE NETWORK</span>
          <h1>AI Agents</h1>
          <p>Build, manage and coordinate your AI workforce.</p>
        </div>

        <button className="create-agent-btn">
          <Plus size={18} />
          Create Agent
        </button>
      </div>

      <div className="agent-stats">
        <div className="agent-stat glass">
          <span>Total Agents</span>
          <strong>{agents.length}</strong>
        </div>

        <div className="agent-stat glass">
          <span>Active Agents</span>
          <strong>{agents.filter((a) => a.status === "Active").length}</strong>
        </div>

        <div className="agent-stat glass">
          <span>Idle Agents</span>
          <strong>{agents.filter((a) => a.status === "Idle").length}</strong>
        </div>
      </div>

      <div className="agents-toolbar">
        <div className="agents-search">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search agents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <span>{filteredAgents.length} agents found</span>
      </div>

      <div className="agents-grid">
        {filteredAgents.map((agent) => {
          const Icon = agent.icon;

          return (
            <div className="agent-card glass" key={agent.id}>
              <div className="agent-card-top">
                <div
                  className="agent-icon"
                  style={{
                    background: `${agent.color}20`,
                    color: agent.color,
                  }}
                >
                  <Icon size={23} />
                </div>

                <button className="agent-more">
                  <MoreVertical size={19} />
                </button>
              </div>

              <div className="agent-info">
                <h3>{agent.name}</h3>
                <span>{agent.role}</span>
                <p>{agent.description}</p>
              </div>

              <div className="agent-card-footer">
                <span className={`agent-status ${agent.status.toLowerCase()}`}>
                  <i />
                  {agent.status}
                </span>

                <button className="agent-manage">Manage Agent</button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredAgents.length === 0 && (
        <div className="agents-empty">
          <Bot size={35} />
          <h3>No agents found</h3>
          <p>Try another search.</p>
        </div>
      )}
    </div>
  );
}
