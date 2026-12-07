import { useCallback, useEffect, useState } from "react";
import initialData from "../data/portfolio.json";

const STORAGE_KEY = "portfolio_db";

function isNonEmptyArray(value) {
  return Array.isArray(value) && value.length > 0;
}

function hasValidSeededArrays(candidate, seed) {
  if (!candidate || typeof candidate !== "object") return false;

  const arrayKeys = Object.keys(seed).filter((key) => isNonEmptyArray(seed[key]));
  if (arrayKeys.length === 0) return true;

  // Fall back to initialData if any core array collection is missing or empty
  return arrayKeys.every((key) => isNonEmptyArray(candidate[key]));
}

function loadInitialDatabase() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialData;

    const parsed = JSON.parse(raw);
    if (!hasValidSeededArrays(parsed, initialData)) {
      return initialData;
    }

    return {
      ...initialData,
      ...parsed,
      staffCard: { ...initialData.staffCard, ...(parsed.staffCard || {}) },
      profile: { ...initialData.profile, ...(parsed.profile || {}) },
    };
  } catch {
    return initialData;
  }
}

function matchesItem(item, index, id) {
  if (item && item.id !== undefined && item.id !== null) {
    return item.id === id;
  }
  return index === id;
}

/**
 * Persistent localStorage JSON database hook seeded from src/data/portfolio.json.
 * Supports generic array CRUD (createItem, updateItem, deleteItem), object section updates,
 * database reset, and formatted JSON download.
 */
export function useJsonDatabase() {
  const [data, setData] = useState(loadInitialDatabase);

  // Automatically persist every state change back to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
  }, [data]);

  const createItem = useCallback((collection, newItem) => {
    const created = {
      ...newItem,
      id: Date.now(),
    };

    setData((prev) => {
      const currentList = Array.isArray(prev[collection]) ? prev[collection] : [];
      return {
        ...prev,
        [collection]: [...currentList, created],
      };
    });

    return created;
  }, []);

  const updateItem = useCallback((collection, id, updatedFields) => {
    setData((prev) => {
      const currentList = Array.isArray(prev[collection]) ? prev[collection] : [];
      return {
        ...prev,
        [collection]: currentList.map((item, index) =>
          matchesItem(item, index, id) ? { ...item, ...updatedFields } : item
        ),
      };
    });
  }, []);

  const deleteItem = useCallback((collection, id) => {
    setData((prev) => {
      const currentList = Array.isArray(prev[collection]) ? prev[collection] : [];
      return {
        ...prev,
        [collection]: currentList.filter((item, index) => !matchesItem(item, index, id)),
      };
    });
  }, []);

  const updateSection = useCallback((sectionKey, updater) => {
    setData((prev) => ({
      ...prev,
      [sectionKey]:
        typeof updater === "function" ? updater(prev[sectionKey]) : updater,
    }));
  }, []);

  const replaceAllData = useCallback((nextData) => {
    if (!nextData || typeof nextData !== "object") return;
    setData({
      ...initialData,
      ...nextData,
      staffCard: { ...initialData.staffCard, ...(nextData.staffCard || {}) },
      profile: { ...initialData.profile, ...(nextData.profile || {}) },
    });
  }, []);

  const resetDatabase = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setData(initialData);
  }, []);

  const downloadUpdatedJson = useCallback(() => {
    let payload = data;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) payload = JSON.parse(saved);
    } catch {
      payload = data;
    }

    const formatted = `${JSON.stringify(payload, null, 2)}\n`;
    const blob = new Blob([formatted], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "portfolio.json";
    link.click();
    URL.revokeObjectURL(url);
  }, [data]);

  return {
    data,
    jsonString: JSON.stringify(data, null, 2),
    createItem,
    updateItem,
    deleteItem,
    updateSection,
    replaceAllData,
    resetDatabase,
    downloadUpdatedJson,
  };
}
