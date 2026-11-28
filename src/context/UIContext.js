import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const UIContext = createContext();

export const useUI = () => {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return ctx;
};

export const UIProvider = ({ darkTheme, toggleTheme, children }) => {
  const [commandOpen, setCommandOpen] = useState(false);
  const [architectureProject, setArchitectureProject] = useState(null);
  const [previewProject, setPreviewProject] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const copyToClipboard = useCallback(
    async (text, label) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(label || text);
      } catch {
        showToast(label || text);
      }
    },
    [showToast]
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
        setArchitectureProject(null);
        setPreviewProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const value = {
    darkTheme,
    toggleTheme,
    commandOpen,
    setCommandOpen,
    openCommandPalette: () => setCommandOpen(true),
    architectureProject,
    openArchitecture: (project) => {
      setPreviewProject(null);
      setCommandOpen(false);
      setArchitectureProject(project);
    },
    closeArchitecture: () => setArchitectureProject(null),
    previewProject,
    openPreview: (project) => {
      setArchitectureProject(null);
      setCommandOpen(false);
      setPreviewProject(project);
    },
    closePreview: () => setPreviewProject(null),
    toast,
    showToast,
    copyToClipboard,
  };

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
};
