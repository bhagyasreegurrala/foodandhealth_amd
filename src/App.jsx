import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Chat from './pages/Chat';
import Vision from './pages/Vision';
import Auth from './pages/Auth';
import MealEngine from './pages/MealEngine';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        
        <Route path="/dashboard" element={<Dashboard />} />
        
        <Route path="/meals" element={
            <DashboardLayout>
                <MealEngine />
            </DashboardLayout>
        } />
        <Route path="/chat" element={
            <DashboardLayout>
                <Chat />
            </DashboardLayout>
        } />

        <Route path="/scan" element={
            <DashboardLayout>
                <Vision />
            </DashboardLayout>
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

// Simplified layout for internal pages if needed
const DashboardLayout = ({ children }) => {
    return (
        <div className="flex bg-[#F8FAFC]">
            {/* You could move the sidebar here for code reuse */}
            <div className="flex-1 min-h-screen">
                {children}
            </div>
        </div>
    )
}

export default App;
