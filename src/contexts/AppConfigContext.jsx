import React, { createContext, useContext, useState, useMemo, useEffect } from "react";
import { ThemeFactory } from "../patterns/factory/ThemeFactory";

const AppConfigContext = createContext();

export const AppConfigProvider = ({ children }) => {
  const [config, setConfig] = useState({
    language: "ar",
    defaultFont: "Poppins",
    baseColor: "#d846e5ff",
    currentTheme: "modern", // <-- أضفنا currentTheme
  });

  // update helper
  const update = (newConfig) => setConfig(prev => ({ ...prev, ...newConfig }));

  // Generate CSS from theme and inject to document head
  useEffect(() => {
    try {
      const theme = ThemeFactory.createTheme(config.currentTheme);
      const cssText = theme.generateCSS();
      let styleTag = document.getElementById("app-theme-style");
      if (!styleTag) {
        styleTag = document.createElement("style");
        styleTag.id = "app-theme-style";
        document.head.appendChild(styleTag);
      }
      styleTag.innerHTML = cssText;
    } catch (err) {
      console.warn("ThemeFactory error:", err);
    }
  }, [config.currentTheme, config.defaultFont, config.baseColor]);

  const configSlice = useMemo(() => ({
    value: config,
    set: setConfig,
    update
  }), [config]);

  return (
    <AppConfigContext.Provider value={{ config, updateConfig: update, configSlice }}>
      {children}
    </AppConfigContext.Provider>
  );
};

export const useAppConfig = () => useContext(AppConfigContext);
