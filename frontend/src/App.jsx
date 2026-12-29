import { useState } from "react";
import { useApp } from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Agents from "./pages/Agents";
import Workspace from "./pages/Workspace";
import BackgroundCustomizer from "./components/BackgroundCustomizer";
import { Settings, Bell, Search, Menu, X } from "lucide-react";
import "./App.css";

function App() {
  const { appearance } = useApp();
  const [activePage, setActivePage] = useState("Overview");
  const [showCustomizer, setShowCustomizer] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [readingMode, setReadingMode] = useState(false);

  const backgroundStyle =
    appearance.backgroundType === "image"
      ? {
          backgroundImage: `url("${appearance.backgroundValue}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }
      : {
          background: appearance.backgroundValue,
        };

  return (
    <main className="app-background" style={backgroundStyle}>
      <div
        className={`app-overlay workspace-layout ${
          readingMode ? "reading-mode-layout" : ""
        }`}
      >
        {!readingMode && (
          <>
            {showSidebar && (
              <button
                className="sidebar-backdrop"
                onClick={() => setShowSidebar(false)}
                aria-label="Close navigation"
              />
            )}

            <div
              className={`sidebar-container ${
                showSidebar ? "sidebar-open" : ""
              }`}
            >
              <Sidebar
                activePage={activePage}
                setActivePage={(page) => {
                  setActivePage(page);
                  setShowSidebar(false);
                  setReadingMode(false);
                }}
              />
            </div>
          </>
        )}

        <div className="workspace-main">
          {!readingMode && (
            <header className="workspace-topbar glass">
              <div className="topbar-left">
                <button
                  className="icon-button mobile-menu"
                  onClick={() => setShowSidebar(!showSidebar)}
                >
                  {showSidebar ? <X size={20} /> : <Menu size={20} />}
                </button>

                <div className="breadcrumb">
                  <span>AI Workspace</span>
                  <span>/</span>
                  <strong>{activePage}</strong>
                </div>
              </div>

              <div className="topbar-actions">
                <button className="icon-button" aria-label="Search">
                  <Search size={18} />
                </button>

                <button className="icon-button" aria-label="Notifications">
                  <Bell size={18} />
                </button>

                <button
                  className="icon-button"
                  onClick={() => setShowCustomizer(!showCustomizer)}
                  aria-label="Appearance settings"
                >
                  <Settings size={19} />
                </button>
              </div>
            </header>
          )}

          <div className="page-content">
            {activePage === "Overview" ? (
              <Dashboard setActivePage={setActivePage} />
            ) : activePage === "AI Agents" ? (
              <Agents />
            ) : activePage === "Workspace" ? (
              <Workspace
                readingMode={readingMode}
                onReadingModeChange={setReadingMode}
              />
            ) : (
              <section className="placeholder-page glass">
                <h1>{activePage}</h1>
                <p>This workspace section is coming next.</p>
              </section>
            )}
          </div>
        </div>

        {!readingMode && showCustomizer && (
          <div className="customizer-panel">
            <BackgroundCustomizer />
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
