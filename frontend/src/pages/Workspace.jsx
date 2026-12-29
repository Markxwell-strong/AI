import { useState } from "react";
import { Play, Loader2, Bot, CheckCircle2, AlertCircle } from "lucide-react";
import api from "../services/api";
import "./Workspace.css";

const agents = [
  { id: "architect", name: "Architect" },
  { id: "researcher", name: "Researcher" },
  { id: "developer", name: "Developer" },
  { id: "security", name: "Security" },
  { id: "reviewer", name: "Reviewer" },
  { id: "tester", name: "Tester" },
];

export default function Workspace() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [provider, setProvider] = useState("gemini");
  const [model, setModel] = useState("gemini-3.5-flash-lite");
  const [selectedAgents, setSelectedAgents] = useState(
    agents.map((agent) => agent.id),
  );
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const toggleAgent = (id) => {
    setSelectedAgents((previous) =>
      previous.includes(id)
        ? previous.filter((agent) => agent !== id)
        : [...previous, id],
    );
  };

  const executeTask = async () => {
    if (!title.trim() || !description.trim()) {
      setError("Enter a task title and description.");
      return;
    }

    if (!selectedAgents.length) {
      setError("Select at least one agent.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await api.post("/tasks/execute", {
        title,
        description,
        provider,
        model,
        agents: selectedAgents,
      });

      setResult(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail || err.message || "Task execution failed.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="workspace-page">
      <div className="workspace-heading">
        <div>
          <h1>AI Collaboration Workspace</h1>
          <p>Bring multiple AI agents together to solve complex tasks.</p>
        </div>
      </div>

      <div className="workspace-grid">
        <section className="workspace-panel glass">
          <h2>Define your task</h2>

          <label>Task title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter your task title"
          />

          <label>Task description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe what you want the agents to accomplish..."
            rows={6}
          />

          <label>AI Provider</label>
          <select
            value={provider}
            onChange={(e) => {
              const selected = e.target.value;
              setProvider(selected);
              setModel(
                selected === "gemini"
                  ? "gemini-3.5-flash-lite"
                  : "openai/gpt-4o-mini",
              );
            }}
          >
            <option value="gemini">Google Gemini</option>
            <option value="openrouter">OpenRouter</option>
          </select>

          <label>Model</label>
          <input
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder="Enter model ID"
          />

          <h3>Select collaborating agents</h3>

          <div className="workspace-agent-list">
            {agents.map((agent) => (
              <label className="workspace-agent" key={agent.id}>
                <input
                  type="checkbox"
                  checked={selectedAgents.includes(agent.id)}
                  onChange={() => toggleAgent(agent.id)}
                />
                <Bot size={18} />
                <span>{agent.name}</span>
              </label>
            ))}
          </div>

          <button
            className="execute-task-button"
            onClick={executeTask}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="workspace-spinner" size={18} />
                Executing...
              </>
            ) : (
              <>
                <Play size={18} />
                Execute Collaboration
              </>
            )}
          </button>

          {error && (
            <div className="workspace-error">
              <AlertCircle size={18} />
              {error}
            </div>
          )}
        </section>

        <section className="workspace-panel glass workspace-results">
          <h2>Collaboration Results</h2>

          {!result && !loading && (
            <div className="workspace-empty">
              <Bot size={42} />
              <h3>Waiting for a task</h3>
              <p>Your agents' contributions will appear here.</p>
            </div>
          )}

          {loading && (
            <div className="workspace-empty">
              <Loader2 className="workspace-spinner" size={38} />
              <h3>Agents are collaborating</h3>
              <p>This may take a little time.</p>
            </div>
          )}

          {result?.result?.results && (
            <div className="agent-results">
              {Object.entries(result.result.results).map(([name, output]) => (
                <article className="agent-result" key={name}>
                  <h3>
                    <CheckCircle2 size={18} />
                    {name}
                  </h3>
                  <p>{output}</p>
                </article>
              ))}

              <div className="final-output">
                <h2>Final Output</h2>
                <p>{result.result.final_output}</p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
