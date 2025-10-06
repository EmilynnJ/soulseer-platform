import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { WebSocketProvider } from './contexts/WebSocketContext';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ReadersPage from './pages/ReadersPage';
import LiveStreamsPage from './pages/LiveStreamsPage';
import ShopPage from './pages/ShopPage';
import CommunityPage from './pages/CommunityPage';
import DashboardPage from './pages/DashboardPage';
import SessionPage from './pages/SessionPage';
import MessagesPage from './pages/MessagesPage';
import HelpCenterPage from './pages/HelpCenterPage';
import ProfilePage from './pages/ProfilePage';
import PoliciesPage from './pages/PoliciesPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import './index.css';

function App() {
  return (
    <AuthProvider>
      <WebSocketProvider>
        <Router>
          <div className="min-h-screen flex flex-col bg-mystical-dark text-white">
            {/* Cosmic background */}
            <div className="fixed inset-0 bg-gradient-to-br from-mystical-purple/20 via-mystical-dark to-mystical-purple/10 pointer-events-none">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(255,105,180,0.1)_0%,transparent_50%)]"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(255,215,0,0.1)_0%,transparent_50%)]"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_40%,rgba(138,43,226,0.1)_0%,transparent_50%)]"></div>
            </div>
            
            <div className="relative z-10 flex flex-col min-h-screen">
              <Navigation />
              
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/readers" element={<ReadersPage />} />
                  <Route path="/live" element={<LiveStreamsPage />} />
                  <Route path="/shop" element={<ShopPage />} />
                  <Route path="/community" element={<CommunityPage />} />
                  <Route path="/messages" element={<MessagesPage />} />
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/help" element={<HelpCenterPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/policies" element={<PoliciesPage />} />
                  <Route path="/admin" element={<AdminDashboardPage />} />
                  <Route path="/session/:sessionId" element={<SessionPage />} />
                </Routes>
              </main>
              
              <Footer />
            </div>
          </div>
        </Router>
      </WebSocketProvider>
    </AuthProvider>
  );
}

export default App;
