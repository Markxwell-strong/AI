import { useState } from "react";
import {
  Play,
  Loader2,
  Bot,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  FileText,
  Copy,
  Check,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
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

function CodeBlock({ children, ...props }) {
  const [copied, setCopied] = useState(false);

  const code = String(children?.props?.children ?? "");

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error("Unable to copy code.");
    }
  };

  return (
    <div className="markdown-code-block">
      <button
        type="button"
        className="code-copy-button"
        onClick={copyCode}
        aria-label="Copy code"
      >
        {copied ? <Check size={15} /> : <Copy size={15} />}
        {copied ? "Copied" : "Copy code"}
      </button>

      <pre {...props}>{children}</pre>
    </div>
  );
}

function MarkdownOutput({ content }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        pre: CodeBlock,
      }}
    >
      {String(content ?? "")}
    </ReactMarkdown>
  );
}

export default function Workspace({ readingMode, onReadingModeChange }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [provider, setProvider] = useState("openrouter");
  const [model, setModel] = useState("openai/gpt-4o-mini");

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
      onReadingModeChange(true);
    } catch (err) {
      setError(
        err.response?.data?.detail || err.message || "Task execution failed.",
      );
    } finally {
      setLoading(false);
    }
  };

  const agentResults = result?.result?.results;
  const finalOutput = result?.result?.final_output;

  if (readingMode && result) {
    return (
      <main className="workspace-reading-mode">
        <div className="reading-toolbar">
          <button
            className="reading-back-button"
            onClick={() => onReadingModeChange(false)}
          >
            <ArrowLeft size={18} />
            Back to Workspace
          </button>

          <div className="reading-document-label">
            <FileText size={17} />
            Collaboration Document
          </div>
        </div>

        <article className="reading-document">
          <header className="reading-document-header">
            <span>AI COLLABORATION REPORT</span>
            <h1>{title}</h1>
            <p>{description}</p>
          </header>

          <div className="reading-divider" />

          <section className="reading-agent-results">
            <h2>Agent Contributions</h2>

            {agentResults &&
              Object.entries(agentResults).map(([name, output]) => (
                <section className="reading-agent-section" key={name}>
                  <h3>
                    <CheckCircle2 size={19} />
                    {name}
                  </h3>

                  <div className="reading-output">
                    <MarkdownOutput content={output} />
                  </div>
                </section>
              ))}
          </section>

          {finalOutput && (
            <>
              <div className="reading-divider" />

              <section className="reading-final-output">
                <span>FINAL DELIVERABLE</span>
                <h2>Final Output</h2>

                <div className="reading-output">
                  <MarkdownOutput content={finalOutput} />
                </div>
              </section>
            </>
          )}
        </article>
      </main>
    );
  }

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
        </section>
      </div>
    </div>
  );
}
