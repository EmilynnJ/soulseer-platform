import React, { useState, useEffect } from 'react';
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  AlertTriangle,
  UserPlus,
  UserCheck,
  UserX,
  MessageSquare,
  Star,
  Eye,
  Edit,
  Trash2,
  Download,
  Filter,
  Search,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Shield,
  Settings,
  Bell
} from 'lucide-react';

const AdminDashboardPage = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    totalUsers: 12847,
    totalReaders: 156,
    activeReaders: 89,
    totalRevenue: 245678.90,
    monthlyRevenue: 34567.80,
    totalSessions: 8934,
    avgSessionRating: 4.8,
    pendingReaderApplications: 23,
    reportedIssues: 7,
    platformCommission: 73703.67
  });

  const [readerApplications, setReaderApplications] = useState([
    {
      id: 1,
      name: 'Crystal Moonbeam',
      email: 'crystal@email.com',
      specialties: ['Tarot', 'Crystal Healing'],
      experience: '8 years',
      applicationDate: '2024-01-15',
      status: 'pending',
      documents: ['ID Verified', 'Background Check Complete']
    },
    {
      id: 2,
      name: 'Marcus Starlight',
      email: 'marcus@email.com',
      specialties: ['Astrology', 'Numerology'],
      experience: '12 years',
      applicationDate: '2024-01-14',
      status: 'pending',
      documents: ['ID Verified', 'Background Check Pending']
    }
  ]);

  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah@email.com',
      role: 'client',
      joinDate: '2024-01-10',
      totalSpent: 245.50,
      sessionsCount: 12,
      status: 'active'
    },
    {
      id: 2,
      name: 'Luna Starweaver',
      email: 'luna@email.com',
      role: 'reader',
      joinDate: '2023-12-15',
      totalEarnings: 3456.78,
      sessionsCount: 89,
      rating: 4.9,
      status: 'active'
    }
  ]);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'readers', label: 'Readers', icon: UserCheck },
    { id: 'applications', label: 'Applications', icon: UserPlus },
    { id: 'reports', label: 'Reports', icon: AlertTriangle },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const OverviewTab = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-blue-500/20 rounded-full mx-auto mb-3">
            <Users className="w-6 h-6 text-blue-400" />
          </div>
          <div className="text-2xl font-alex-brush text-mystical-pink mb-1">
            {stats.totalUsers.toLocaleString()}
          </div>
          <div className="text-sm text-gray-300">Total Users</div>
          <div className="text-xs text-green-400 mt-1">+12% this month</div>
        </div>

        <div className="card text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-mystical-pink/20 rounded-full mx-auto mb-3">
            <UserCheck className="w-6 h-6 text-mystical-pink" />
          </div>
          <div className="text-2xl font-alex-brush text-mystical-pink mb-1">
            {stats.activeReaders}/{stats.totalReaders}
          </div>
          <div className="text-sm text-gray-300">Active Readers</div>
          <div className="text-xs text-green-400 mt-1">57% online rate</div>
        </div>

        <div className="card text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-green-500/20 rounded-full mx-auto mb-3">
            <DollarSign className="w-6 h-6 text-green-400" />
          </div>
          <div className="text-2xl font-alex-brush text-mystical-pink mb-1">
            ${stats.monthlyRevenue.toLocaleString()}
          </div>
          <div className="text-sm text-gray-300">Monthly Revenue</div>
          <div className="text-xs text-green-400 mt-1">+8% vs last month</div>
        </div>

        <div className="card text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-yellow-500/20 rounded-full mx-auto mb-3">
            <Star className="w-6 h-6 text-yellow-400" />
          </div>
          <div className="text-2xl font-alex-brush text-mystical-pink mb-1">
            {stats.avgSessionRating}
          </div>
          <div className="text-sm text-gray-300">Avg Rating</div>
          <div className="text-xs text-green-400 mt-1">+0.1 this month</div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-xl font-alex-brush text-mystical-pink mb-4">Recent Sessions</h3>
          <div className="space-y-3">
            {[
              { client: 'Sarah M.', reader: 'Luna Starweaver', duration: '25 min', amount: '$99.75' },
              { client: 'Michael R.', reader: 'Sage Moonlight', duration: '30 min', amount: '$179.70' },
              { client: 'Emma K.', reader: 'River Phoenix', duration: '20 min', amount: '$89.80' }
            ].map((session, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div>
                  <div className="font-medium text-white">{session.client} → {session.reader}</div>
                  <div className="text-sm text-gray-400">{session.duration}</div>
                </div>
                <div className="text-mystical-pink font-medium">{session.amount}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-alex-brush text-mystical-pink mb-4">Pending Actions</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <div className="flex items-center space-x-3">
                <UserPlus className="w-5 h-5 text-yellow-400" />
                <div>
                  <div className="font-medium text-white">Reader Applications</div>
                  <div className="text-sm text-gray-400">{stats.pendingReaderApplications} pending review</div>
                </div>
              </div>
              <button className="btn-primary text-sm">Review</button>
            </div>

            <div className="flex items-center justify-between p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <div>
                  <div className="font-medium text-white">Reported Issues</div>
                  <div className="text-sm text-gray-400">{stats.reportedIssues} require attention</div>
                </div>
              </div>
              <button className="btn-primary text-sm">Review</button>
            </div>

            <div className="flex items-center justify-between p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <div className="flex items-center space-x-3">
                <MessageSquare className="w-5 h-5 text-blue-400" />
                <div>
                  <div className="font-medium text-white">Support Tickets</div>
                  <div className="text-sm text-gray-400">12 open tickets</div>
                </div>
              </div>
              <button className="btn-primary text-sm">Review</button>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Chart Placeholder */}
      <div className="card">
        <h3 className="text-xl font-alex-brush text-mystical-pink mb-4">Revenue Overview</h3>
        <div className="h-64 bg-white/5 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="w-12 h-12 text-mystical-pink mx-auto mb-2" />
            <p className="text-gray-300">Revenue chart would be displayed here</p>
          </div>
        </div>
      </div>
    </div>
  );

  const UsersTab = () => (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="card">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search users..."
              className="input-field w-full pl-10"
            />
          </div>
          <div className="flex gap-2">
            <select className="input-field">
              <option>All Roles</option>
              <option>Clients</option>
              <option>Readers</option>
            </select>
            <select className="input-field">
              <option>All Status</option>
              <option>Active</option>
              <option>Suspended</option>
              <option>Banned</option>
            </select>
            <button className="btn-secondary flex items-center space-x-2">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-mystical-pink/20">
                <th className="text-left py-3 text-gray-300">User</th>
                <th className="text-left py-3 text-gray-300">Role</th>
                <th className="text-left py-3 text-gray-300">Join Date</th>
                <th className="text-left py-3 text-gray-300">Activity</th>
                <th className="text-left py-3 text-gray-300">Status</th>
                <th className="text-left py-3 text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-white/10">
                  <td className="py-3">
                    <div>
                      <div className="font-medium text-white">{user.name}</div>
                      <div className="text-sm text-gray-400">{user.email}</div>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      user.role === 'reader' 
                        ? 'bg-mystical-pink/20 text-mystical-pink' 
                        : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 text-gray-300">{user.joinDate}</td>
                  <td className="py-3">
                    <div className="text-sm text-gray-300">
                      {user.role === 'reader' ? (
                        <>
                          <div>${user.totalEarnings?.toLocaleString()} earned</div>
                          <div>{user.sessionsCount} sessions • ⭐ {user.rating}</div>
                        </>
                      ) : (
                        <>
                          <div>${user.totalSpent?.toLocaleString()} spent</div>
                          <div>{user.sessionsCount} sessions</div>
                        </>
                      )}
                    </div>
                  </td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      user.status === 'active' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex space-x-2">
                      <button className="text-mystical-pink hover:text-mystical-pink/80">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="text-blue-400 hover:text-blue-300">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="text-red-400 hover:text-red-300">
                        <UserX className="w-4 h-4" />
                      </button>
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

  const ApplicationsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-alex-brush text-mystical-pink">Reader Applications</h2>
        <div className="flex space-x-2">
          <button className="btn-secondary flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {readerApplications.map((application) => (
          <div key={application.id} className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 bg-mystical-pink/20 rounded-full flex items-center justify-center">
                    <UserPlus className="w-6 h-6 text-mystical-pink" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{application.name}</h3>
                    <p className="text-gray-400">{application.email}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <div className="text-sm text-gray-400">Specialties</div>
                    <div className="text-white">{application.specialties.join(', ')}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Experience</div>
                    <div className="text-white">{application.experience}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Applied</div>
                    <div className="text-white">{application.applicationDate}</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {application.documents.map((doc, index) => (
                    <span key={index} className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                      ✓ {doc}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="btn-secondary">
                  View Details
                </button>
                <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg">
                  Approve
                </button>
                <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg">
                  Reject
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab />;
      case 'users':
        return <UsersTab />;
      case 'applications':
        return <ApplicationsTab />;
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
            Admin Dashboard
          </h1>
          <p className="text-center text-gray-300">
            Platform management and oversight tools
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

export default AdminDashboardPage;
