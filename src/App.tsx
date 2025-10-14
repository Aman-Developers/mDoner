import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './i18n/config';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import UploadDPR from './pages/UploadDPR';
import Analysis from './pages/Analysis';
import RiskAssessment from './pages/RiskAssessment';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Login from './pages/Login';
import { AuthProvider } from './contexts/AuthContext';
import { OfflineProvider } from './contexts/OfflineContext';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const { i18n } = useTranslation();
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOffline = () => setIsOffline(true);
    const handleOnline = () => setIsOffline(false);

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  return (
    <AuthProvider>
      <OfflineProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            {isOffline && (
              <div className="bg-yellow-500 text-white px-4 py-2 text-center">
                <p className="text-sm font-medium">
                  You are currently offline. Some features may be limited.
                </p>
              </div>
            )}
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Layout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="upload" element={<UploadDPR />} />
                <Route path="analysis" element={<Analysis />} />
                <Route path="analysis/:id" element={<Analysis />} />
                <Route path="risk-assessment" element={<RiskAssessment />} />
                <Route path="risk-assessment/:id" element={<RiskAssessment />} />
                <Route path="reports" element={<Reports />} />
                <Route path="settings" element={<Settings />} />
              </Route>
            </Routes>
          </div>
        </Router>
      </OfflineProvider>
    </AuthProvider>
  );
}

export default App;
