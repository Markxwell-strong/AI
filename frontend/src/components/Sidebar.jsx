import "./Sidebar.css";
import {
  LayoutDashboard,
  MessagesSquare,
  Bot,
  ListTodo,
  Brain,
  Cpu,
  Settings,
  Sparkles,
  PanelLeftClose
} from "lucide-react";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Workspace", icon: MessagesSquare },
  { name: "AI Agents", icon: Bot },
  { name: "Tasks", icon: ListTodo },
  { name: "Memory", icon: Brain },
  { name: "Models", icon: Cpu }
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar glass">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Sparkles size={22} />
        </div>
        <span>AI<span className="brand-dot">.</span></span>
      </div>

      <div className="sidebar-label">MAIN MENU</div>

      <nav className="sidebar-navigation">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`nav-item ${activePage === item.name ? "active" : ""}`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <button
          className={`nav-item ${activePage === "Settings" ? "active" : ""}`}
          onClick={() => setActivePage("Settings")}
        >
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <div className="sidebar-version">
          <span className="status-indicator" />
          AI SYSTEM ONLINE
          <small>Version 1.0.0</small>
        </div>
      </div>
    </aside>
  );
}
