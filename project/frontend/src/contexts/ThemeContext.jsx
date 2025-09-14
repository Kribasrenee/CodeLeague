import React, { createContext, useContext } from 'react';
import { useAuth } from './AuthContext';

const ThemeContext = createContext(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
};

export const ThemeProvider = ({ children }) => {
  const { user, loading } = useAuth();

  // Wait until auth is loaded
  if (loading) return null;

  // Check if the logged-in user is a student
  const isStudent = user?.role === 'student';
  const theme = isStudent ? 'student' : 'admin';
  const isDark = isStudent; // optional, for styling

  return (
    <ThemeContext.Provider value={{ isDark, isStudent, theme }}>
      <div className={isDark ? 'dark' : ''}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
