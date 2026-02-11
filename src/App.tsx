import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import RoomsPage from './pages/RoomsPage';
import DiningPage from './pages/DiningPage';
import SpaPage from './pages/SpaPage';
import ExperiencesPage from './pages/ExperiencesPage';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/layout/ScrollToTop'; // IMPORT

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      {/* ScrollToTop steht hier, damit es auf JEDEN Routenwechsel reagiert */}
      <ScrollToTop /> 
      
      <Routes>
        {/* Public Route: Login */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Routes */}
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          {/* Index Route = Homepage */}
          <Route path="/" element={<HomePage />} />
          
          {/* Content Pages */}
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/dining" element={<DiningPage />} />
          <Route path="/spa" element={<SpaPage />} />
          <Route path="/experiences" element={<ExperiencesPage />} />
          
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;