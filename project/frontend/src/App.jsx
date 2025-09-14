// src/App.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';

import { LoginForm } from './components/auth/LoginForm';
import { RoleSelection } from './components/auth/RoleSelection';
import { StudentRegisterForm } from './components/auth/StudentRegisterForm';
import { AdminRegisterForm } from './components/auth/AdminRegisterForm';

import { StudentLayout } from './components/layout/StudentLayout';
import { AdminLayout } from './components/layout/AdminLayout';

import Dashboard from './components/student/Dashboard';
import PracticeProblems from './components/student/PracticeProblems';
import Leaderboards from './components/student/Leaderboards';

import AdminDashboard from './components/admin/AdminDashboard';
import AdminProblems from './components/admin/AdminProblems';
import AdminStudents from './components/admin/AdminStudents';
import AdminCompetitions from './components/admin/AdminCompetitions'; // ✅ import competitions page

// Custom hook to track URL hash
function useHash() {
  const getHash = useCallback(() => window.location.hash.substring(1), []);
  const [hash, setHash] = useState(getHash);

  useEffect(() => {
    const onHashChange = () => setHash(getHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [getHash]);

  return hash;
}

function AppContent() {
  const { user, loading } = useAuth();
  const { isStudent } = useTheme();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [authView, setAuthView] = useState('login');
  const hash = useHash();

  // Departments list for admin students component
  const departments = [
    { _id: 'ct-ug', name: 'Computer Technology UG', code: 'CT' },
    { _id: 'csd', name: 'Computer Science Dept', code: 'CSD' },
    { _id: 'is', name: 'IS', code: 'IS' },
    { _id: 'ss', name: 'Social Science', code: 'SS' }
  ];

  useEffect(() => {
    if (hash === 'register') setAuthView('roleSelect');
    else if (hash === 'login') setAuthView('login');
  }, [hash]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );

  if (!user) {
    switch (authView) {
      case 'roleSelect':
        return (
          <RoleSelection
            onRoleSelect={(role) =>
              role === 'student'
                ? setAuthView('studentRegister')
                : setAuthView('adminRegister')
            }
          />
        );
      case 'studentRegister':
        return <StudentRegisterForm onBack={() => setAuthView('roleSelect')} />;
      case 'adminRegister':
        return <AdminRegisterForm onBack={() => setAuthView('roleSelect')} />;
      default:
        return (
          <LoginForm onNavigateToRegister={() => setAuthView('roleSelect')} />
        );
    }
  }

  // Render student pages
  const renderStudentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'practice':
        return <PracticeProblems />;
      case 'leaderboards':
        return <Leaderboards />;
      case 'competitions':
        return (
          <div className="text-center py-12 text-gray-400">
            Competitions module coming soon!
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  // Render admin pages (removed analytics & reports)
  const renderAdminPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'problems':
        return <AdminProblems />;
      case 'students':
        return <AdminStudents departments={departments} />;
      case 'competitions':
        return <AdminCompetitions departments={departments} />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <>
      {isStudent ? (
        <StudentLayout currentPage={currentPage} onPageChange={setCurrentPage}>
          {renderStudentPage()}
        </StudentLayout>
      ) : (
        <AdminLayout currentPage={currentPage} onPageChange={setCurrentPage}>
          {renderAdminPage()}
        </AdminLayout>
      )}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </AuthProvider>
    </Router>
  );
}
