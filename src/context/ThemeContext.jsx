import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('green');

  useEffect(() => {
    const savedTheme = localStorage.getItem('academy-theme');
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('academy-theme', theme);
    document.documentElement.className = `theme-${theme}`;
  }, [theme]);

  const themes = {
    green: {
      name: 'Green',
      color: '#16a34a',
      emoji: '🟢'
    },
    blue: {
      name: 'Blue',
      color: '#2563eb',
      emoji: '🔵'
    },
    purple: {
      name: 'Purple',
      color: '#9333ea',
      emoji: '🟣'
    },
    red: {
      name: 'Red',
      color: '#dc2626',
      emoji: '🔴'
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};