import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  User, 
  CreditCard, 
  Clock, 
  Star, 
  MessageCircle, 
  DollarSign,
  TrendingUp,
  Calendar,
  Settings,
  Eye,
  Gift,
  Users,
  Radio
} from 'lucide-react';

const DashboardPage = () => {
  const { user, isReader, isClient, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    balance: 125.50,
    totalSessions: 23,
    totalSpent: 456.78,
    totalEarnings: 1234.56,
    pendingPayout: 234.56,
    averageRating: 4.8,
    totalReviews: 156,
    hoursOnline: 45.5
  });

  // Mock data for recent sessions
  const recentSessions = [
    {
      id: 1,
      reader: "Luna Starweaver",
      client: "Sarah M.",
      type: "Tarot Reading",
      duration: 25,
      cost: 99.75,
      rating: 5,
      date: "2024-01-15",
      status: "completed"
    },
    {
      id: 2,
      reader: "Sage Moonlight",
      client: "Michael R.",
      type: "Astrology Reading",
      duration: 30,
      cost: 179.70,
      rating: 5,
      date: "2024-01-14",
      status: "completed"
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'sessions', label: 'Sessions', icon: MessageCircle },
    { id: 'earnings', label: isReader ? 'Earnings' : 'Spending', icon: DollarSign },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? 'text-mystical-gold fill-current' : 'text-gray-600'
        }`}
      />
    ));
  };

  const OverviewTab = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="card">
        <div className="flex items-center space-x-4">
          {user?.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user.full_name || user.email}
              className="w-16 h-16 rounded-full object-cover border-2 border-mystical-pink/30"
            />
          ) : (
            <div className="w-16 h-16 bg-mystical-pink/20 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-mystical-pink" />
            </div>
          )}
          <div>
            <h2 className="text-2xl font-alex-brush text-mystical-pink">
              Welcome back, {user?.first_name || user?.email?.split('@')[0]}!
            </h2>
            <p className="text-gray-300">
              {isReader ? 'Ready to guide souls today?' : 'Ready for your next spiritual journey?'}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {isClient && (
          <>
            <div className="card text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-mystical-pink/20 rounded-full mx-auto mb-3">
                <CreditCard className="w-6 h-6 text-mystical-pink" />
              </div>
              <div className="text-2xl font-alex-brush text-mystical-pink mb-1">
                ${stats.balance}
              </div>
              <div className="text-sm text-gray-300">Account Balance</div>
            </div>

            <div className="card text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-purple-500/20 rounded-full mx-auto mb-3">
                <MessageCircle className="w-6 h-6 text-purple-400" />
              </div>
              <div className="text-2xl font-alex-brush text-mystical-pink mb-1">
                {stats.totalSessions}
              </div>
              <div className="text-sm text-gray-300">Total Sessions</div>
            </div>

            <div className="card text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-green-500/20 rounded-full mx-auto mb-3">
                <DollarSign className="w-6 h-6 text-green-400" />
              </div>
              <div className="text-2xl font-alex-brush text-mystical-pink mb-1">
                ${stats.totalSpent}
              </div>
              <div className="text-sm text-gray-300">Total Spent</div>
            </div>

            <div className="card text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-yellow-500/20 rounded-full mx-auto mb-3">
                <Star className="w-6 h-6 text-yellow-400" />
              </div>
              <div className="text-2xl font-alex-brush text-mystical-pink mb-1">
                {stats.averageRating}
              </div>
              <div className="text-sm text-gray-300">Avg Rating Given</div>
            </div>
          </>
        )}

        {isReader && (
          <>
            <div className="card text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-green-500/20 rounded-full mx-auto mb-3">
                <DollarSign className="w-6 h-6 text-green-400" />
              </div>
              <div className="text-2xl font-alex-brush text-mystical-pink mb-1">
                ${stats.totalEarnings}
              </div>
              <div className="text-sm text-gray-300">Total Earnings</div>
            </div>

            <div className="card text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-mystical-pink/20 rounded-full mx-auto mb-3">
                <CreditCard className="w-6 h-6 text-mystical-pink" />
              </div>
              <div className="text-2xl font-alex-brush text-mystical-pink mb-1">
                ${stats.pendingPayout}
              </div>
              <div className="text-sm text-gray-300">Pending Payout</div>
            </div>

            <div className="card text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-yellow-500/20 rounded-full mx-auto mb-3">
                <Star className="w-6 h-6 text-yellow-400" />
              </div>
              <div className="text-2xl font-alex-brush text-mystical-pink mb-1">
                {stats.averageRating}
              </div>
              <div className="text-sm text-gray-300">Average Rating</div>
            </div>

            <div className="card text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-500/20 rounded-full mx-auto mb-3">
                <Clock className="w-6 h-6 text-blue-400" />
              </div>
              <div className="text-2xl font-alex-brush text-mystical-pink mb-1">
                {stats.hoursOnline}h
              </div>
              <div className="text-sm text-gray-300">Hours Online</div>
            </div>
          </>
        )}
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-xl font-alex-brush text-mystical-pink mb-4">Recent Sessions</h3>
        <div className="space-y-3">
          {recentSessions.map((session) => (
            <div key={session.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-mystical-pink/20 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-mystical-pink" />
                </div>
                <div>
                  <div className="font-medium text-white">
                    {isReader ? session.client : session.reader}
                  </div>
                  <div className="text-sm text-gray-400">{session.type}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-mystical-pink">${session.cost}</div>
                <div className="text-sm text-gray-400">{session.duration} min</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-xl font-alex-brush text-mystical-pink mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {isClient && (
            <>
              <button className="btn-primary py-3">
                Find a Reader
              </button>
              <button className="btn-secondary py-3">
                Add Funds
              </button>
              <button className="btn-secondary py-3">
                View History
              </button>
            </>
          )}
          {isReader && (
            <>
              <button className="btn-primary py-3">
                Go Online
              </button>
              <button className="btn-secondary py-3">
                Start Stream
              </button>
              <button className="btn-secondary py-3">
                Update Profile
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );

  const SessionsTab = () => (
    <div className="space-y-6">
      <div className="card">
        <h3 className="text-xl font-alex-brush text-mystical-pink mb-4">Session History</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-mystical-pink/20">
                <th className="text-left py-3 text-gray-300">Date</th>
                <th className="text-left py-3 text-gray-300">
                  {isReader ? 'Client' : 'Reader'}
                </th>
                <th className="text-left py-3 text-gray-300">Type</th>
                <th className="text-left py-3 text-gray-300">Duration</th>
                <th className="text-left py-3 text-gray-300">
                  {isReader ? 'Earned' : 'Cost'}
                </th>
                <th className="text-left py-3 text-gray-300">Rating</th>
              </tr>
            </thead>
            <tbody>
              {recentSessions.map((session) => (
                <tr key={session.id} className="border-b border-white/10">
                  <td className="py-3 text-gray-300">{session.date}</td>
                  <td className="py-3 text-white">
                    {isReader ? session.client : session.reader}
                  </td>
                  <td className="py-3 text-gray-300">{session.type}</td>
                  <td className="py-3 text-gray-300">{session.duration} min</td>
                  <td className="py-3 text-mystical-pink font-medium">
                    ${session.cost}
                  </td>
                  <td className="py-3">
                    <div className="flex items-center space-x-1">
                      {renderStars(session.rating)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const ProfileTab = () => (
    <div className="space-y-6">
      <div className="card">
        <h3 className="text-xl font-alex-brush text-mystical-pink mb-4">Profile Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              First Name
            </label>
            <input
              type="text"
              defaultValue={user?.first_name || ''}
              className="input-field w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Last Name
            </label>
            <input
              type="text"
              defaultValue={user?.last_name || ''}
              className="input-field w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Email
            </label>
            <input
              type="email"
              defaultValue={user?.email || ''}
              className="input-field w-full"
              disabled
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Phone
            </label>
            <input
              type="tel"
              defaultValue={user?.phone || ''}
              className="input-field w-full"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Bio
            </label>
            <textarea
              rows={4}
              defaultValue={user?.bio || ''}
              className="input-field w-full"
              placeholder="Tell us about yourself..."
            />
          </div>
        </div>
        <div className="mt-6">
          <button className="btn-primary">
            Update Profile
          </button>
        </div>
      </div>

      {isReader && (
        <div className="card">
          <h3 className="text-xl font-alex-brush text-mystical-pink mb-4">Reader Profile</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Professional Title
              </label>
              <input
                type="text"
                placeholder="e.g., Psychic Medium, Tarot Expert"
                className="input-field w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Years of Experience
              </label>
              <input
                type="number"
                placeholder="Years"
                className="input-field w-full"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Specialties
              </label>
              <input
                type="text"
                placeholder="Tarot, Astrology, Mediumship..."
                className="input-field w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Chat Rate ($/min)
              </label>
              <input
                type="number"
                step="0.01"
                placeholder="3.99"
                className="input-field w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Voice Rate ($/min)
              </label>
              <input
                type="number"
                step="0.01"
                placeholder="4.99"
                className="input-field w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Video Rate ($/min)
              </label>
              <input
                type="number"
                step="0.01"
                placeholder="5.99"
                className="input-field w-full"
              />
            </div>
          </div>
          <div className="mt-6">
            <button className="btn-primary">
              Update Reader Profile
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab />;
      case 'sessions':
        return <SessionsTab />;
      case 'profile':
        return <ProfileTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-alex-brush text-center mb-4 text-gradient">
            Dashboard
          </h1>
          <p className="text-center text-gray-300">
            Manage your spiritual journey and account settings
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="card mb-8">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'bg-mystical-pink text-white'
                      : 'text-gray-300 hover:text-mystical-pink hover:bg-mystical-pink/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        {renderTabContent()}
      </div>
    </div>
  );
};

export default DashboardPage;
