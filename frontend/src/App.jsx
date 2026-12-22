import { useState } from "react";
import { useApp } from "./context/AppContext";
import BackgroundCustomizer from "./components/BackgroundCustomizer";
import { Settings, X, Sparkles } from "lucide-react";
import "./App.css";

function App() {
  const { appearance } = useApp();
  const [showCustomizer, setShowCustomizer] = useState(false);

  const backgroundStyle = appearance.backgroundType === "image"
    ? {
        backgroundImage: `url("${appearance.backgroundValue}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }
    : appearance.backgroundType === "solid"
      ? { background: appearance.backgroundValue }
      : { background: appearance.backgroundValue };

  return (
    <main className="app-background" style={backgroundStyle}>
      <div className="app-overlay">
        <header className="topbar glass">
          <div className="brand">
            <Sparkles size={23} />
            <span>AI</span>
          </div>

          <button
            className="settings-button"
            onClick={() => setShowCustomizer(!showCustomizer)}
          >
            {showCustomizer ? <X size={20} /> : <Settings size={20} />}
            Appearance
          </button>
        </header>

        <section className="welcome-section">
          <span className="welcome-tag">INTELLIGENT COLLABORATION</span>
          <h1>Welcome to AI.</h1>
          <p>
            One workspace. Multiple intelligent agents.
            Endless possibilities.
          </p>

          <div className="welcome-card glass">
            <Sparkles size={32} />
            <h2>Your AI workspace is taking shape.</h2>
            <p>
              Your agents, conversations and collaborative
              intelligence will live here.
            </p>
          </div>
        </section>

        {showCustomizer && (
          <div className="customizer-panel">
            <BackgroundCustomizer />
          </div>
        )}
      </div>
    </main>
  );
}

export default App;