/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [appearance, setAppearance] = useState(() => {
    const saved = localStorage.getItem("ai-appearance");

    return saved ? JSON.parse(saved) : {
      backgroundType: "gradient",
      backgroundValue: "linear-gradient(135deg, #08090d, #17152d, #101b32)",
      glassOpacity: 0.12,
      glassBlur: 24,
      accent: "#6366f1"
    };
  });

  useEffect(() => {
    localStorage.setItem("ai-appearance", JSON.stringify(appearance));

    document.documentElement.style.setProperty(
      "--glass-opacity",
      appearance.glassOpacity
    );

    document.documentElement.style.setProperty(
      "--glass-blur",
      `${appearance.glassBlur}px`
    );

    document.documentElement.style.setProperty(
      "--accent",
      appearance.accent
    );
  }, [appearance]);

  return (
    <AppContext.Provider value={{ appearance, setAppearance }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}