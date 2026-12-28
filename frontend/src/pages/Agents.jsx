import { useEffect, useState } from "react";
import {
  Bot,
  Plus,
  Search,
  MoreVertical,
  Code2,
  Brain,
  ShieldCheck,
  FlaskConical,
  DraftingCompass,
  ClipboardCheck,
  X,
  Send,
  Loader2,
} from "lucide-react";
import api from "../services/api";
import "./Agents.css";

const agentStyles = {
  architect: {
    label: "Architect Agent",
    description: "Designs system architecture and technical solutions.",
    icon: DraftingCompass,
    color: "#8b5cf6",
  },
  developer: {
    label: "Code Agent",
    description: "Writes, reviews and improves code across projects.",
    icon: Code2,
    color: "#3b82f6",
  },
  researcher: {
    label: "Research Agent",
    description:
      "Collects information, researches topics and summarizes findings.",
    icon: Brain,
    color: "#8b5cf6",
  },
  security: {
    label: "Security Agent",
    description: "Analyzes vulnerabilities and evaluates security risks.",
    icon: ShieldCheck,
    color: "#10b981",
  },
  reviewer: {
    label: "Review Agent",
    description: "Reviews solutions and identifies improvements.",
    icon: ClipboardCheck,
    color: "#f59e0b",
  },
  tester: {
    label: "Testing Agent",
    description: "Tests solutions and identifies potential problems.",
    icon: FlaskConical,
    color: "#f59e0b",
  },
};

export default function Agents() {
  const [agents, setAgents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedAgent, setSelectedAgent] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [running, setRunning] = useState(false);
  const [runError, setRunError] = useState("");

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const result = await api.get("/agents/");

        setAgents(
          result.data.map((agent, index) => {
            const key =
              agent.name.toLowerCase() === "architech"
                ? "architect"
                : agent.name.toLowerCase();

            const style = agentStyles[key] || {};

            return {
              id: index + 1,
              name: style.label || agent.name,
              role: agent.role,
              description:
                style.description || "AI agent ready to collaborate on tasks.",
              icon: style.icon || Bot,
              color: style.color || "#8b5cf6",
              status: "Active",
              provider: agent.provider,
              model: agent.model,
              agentName: key,
            };
          }),
        );
      } catch (err) {
        setError(
          err.response?.data?.detail || "Could not connect to the backend.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAgents();
  }, []);

  const openAgent = (agent) => {
    setSelectedAgent(agent);
    setPrompt("");
    setResponse("");
    setRunError("");
  };

  const closeAgent = () => {
    if (running) return;
    setSelectedAgent(null);
  };

  const runAgent = async (e) => {
    e.preventDefault();

    if (!prompt.trim() || !selectedAgent) return;

    try {
      setRunning(true);
      setResponse("");
      setRunError("");

      const result = await api.post(`/agents/${selectedAgent.agentName}/run`, {
        provider: selectedAgent.provider,
        model: selectedAgent.model,
        prompt: prompt.trim(),
      });

      setResponse(result.data.response);
    } catch (err) {
      setRunError(
        err.response?.data?.detail ||
          "The agent could not process your request.",
      );
    } finally {
      setRunning(false);
    }
  };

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

      {loading && (
        <div className="agents-empty">
          <p>Loading agents...</p>
        </div>
      )}

      {error && (
        <div className="agents-empty">
          <Bot size={35} />
          <h3>Unable to load agents</h3>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && (
        <>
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
                    <span className="agent-status active">
                      <i />
                      {agent.status}
                    </span>

                    <button
                      className="agent-manage"
                      onClick={() => openAgent(agent)}
                    >
                      Manage Agent
                    </button>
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
        </>
      )}

      {selectedAgent && (
        <div className="agent-modal-overlay" onClick={closeAgent}>
          <div
            className="agent-modal glass"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="agent-modal-header">
              <div>
                <span className="page-eyebrow">AGENT INTERFACE</span>
                <h2>{selectedAgent.name}</h2>
                <p>{selectedAgent.role}</p>
              </div>

              <button
                className="agent-modal-close"
                onClick={closeAgent}
                disabled={running}
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={runAgent}>
              <label htmlFor="agent-prompt">Your instructions</label>

              <textarea
                id="agent-prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={`Give ${selectedAgent.name} a task...`}
                rows={5}
                disabled={running}
                required
              />

              <button
                type="submit"
                className="agent-send-btn"
                disabled={running || !prompt.trim()}
              >
                {running ? (
                  <>
                    <Loader2 size={17} className="agent-spinner" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Send size={17} />
                    Run Agent
                  </>
                )}
              </button>
            </form>

            {runError && <div className="agent-run-error">{runError}</div>}

            {response && (
              <div className="agent-response">
                <div className="agent-response-heading">
                  <Bot size={19} />
                  <h3>Agent Response</h3>
                </div>
                <div className="agent-response-content">{response}</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
