import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ApplicationQueue from './pages/ApplicationQueue';
import ApplicantDetail from './pages/ApplicantDetail';
import ReferralQueue from './pages/ReferralQueue';
import Layout from './components/Layout';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={!isAuthenticated ? <Login onLogin={() => setIsAuthenticated(true)} /> : <Navigate to="/" />} 
        />
        
        {/* Protected Routes */}
        <Route path="/" element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}>
          <Route index element={<Dashboard />} />
          <Route path="applications" element={<ApplicationQueue />} />
          <Route path="applications/:id" element={<ApplicantDetail />} />
          <Route path="referrals" element={<ReferralQueue />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
