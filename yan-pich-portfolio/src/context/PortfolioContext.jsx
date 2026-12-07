import { createContext, useCallback, useContext, useState } from "react";
import { useJsonDatabase } from "../hooks/useJsonDatabase";

const ADMIN_SESSION_KEY = "yan-pich-admin-auth-v1";
const ADMIN_USERNAME = import.meta.env.VITE_ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "tp@2026";

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const db = useJsonDatabase();

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
    } catch {
      return false;
    }
  });

  const loginAdmin = useCallback((username, password) => {
    const valid =
      username.trim() === ADMIN_USERNAME && password === ADMIN_PASSWORD;
    if (valid) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
      setIsAdminAuthenticated(true);
    }
    return valid;
  }, []);

  const logoutAdmin = useCallback(() => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setIsAdminAuthenticated(false);
  }, []);

  // Optional dev-only direct write to src/data/portfolio.json
  const saveToProjectJson = useCallback(async () => {
    try {
      const response = await fetch("/__cms/save-portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: db.jsonString,
      });
      if (response.ok) {
        return { ok: true, mode: "project-file" };
      }
    } catch {
      // Static build without Vite dev server middleware
    }
    return { ok: true, mode: "local-storage" };
  }, [db.jsonString]);

  return (
    <PortfolioContext.Provider
      value={{
        ...db,
        isAdminAuthenticated,
        loginAdmin,
        logoutAdmin,
        saveToProjectJson,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolioData() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolioData must be used inside PortfolioProvider");
  }
  return ctx;
}
