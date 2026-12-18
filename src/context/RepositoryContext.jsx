import { createContext, useContext, useEffect, useState } from "react";

const RepositoryContext = createContext();

export function RepositoryProvider({ children }) {
  const [selectedRepository, setSelectedRepository] = useState(() => {
    const savedRepository = localStorage.getItem("selectedRepository");

    return savedRepository ? JSON.parse(savedRepository) : null;
  });

  // Save selected repository in browser storage
  useEffect(() => {
    if (selectedRepository) {
      localStorage.setItem(
        "selectedRepository",
        JSON.stringify(selectedRepository),
      );
    } else {
      localStorage.removeItem("selectedRepository");
    }
  }, [selectedRepository]);

  return (
    <RepositoryContext.Provider
      value={{ selectedRepository, setSelectedRepository }}
    >
      {children}
    </RepositoryContext.Provider>
  );
}

// Custom hook to access repository context
export function useRepository() {
  return useContext(RepositoryContext);
}
