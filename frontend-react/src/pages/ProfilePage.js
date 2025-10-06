import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  User, 
  Camera, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Edit3,
  Save,
  X,
  Bell,
  Shield,
  CreditCard,
  Star,
  Clock,
  Eye,
  EyeOff,
  Trash2,
  Download
} from 'lucide-react';

const ProfilePage = () => {
  const { user, isReader, isClient } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.first_name || '',
    lastName: user?.last_name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    bio: user?.bio || '',
    location: user?.location || '',
    birthDate: user?.birth_date || '',
    timezone: user?.timezone || 'America/New_York'
  });

  const [notifications, setNotifications] = useState({
    email: {
      newMessages: true,
      sessionReminders: true,
      promotions: false,
      newsletter: true
    },
    push: {
      newMessages: true,
      sessionStarting: true,
      readerOnline: false,
      promotions: false
    }
  });

  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    showOnlineStatus: true,
    allowDirectMessages: true,
    showReadingHistory: false
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'billing', label: 'Billing', icon: CreditCard }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    // Save profile data
    console.log('Saving profile data:', formData);
    setIsEditing(false);
  };

  const handleNotificationChange = (category, setting) => {
    setNotifications(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [setting]: !prev[category][setting]
      }
    }));
  };

  const handlePrivacyChange = (setting, value) => {
    setPrivacy(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const ProfileTab = () => (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="card">
        <div className="flex items-start space-x-6">
          {/* Avatar */}
          <div className="relative">
            {user?.avatar_url ? (
              <img
                src={user.avatar_url}
                alt={user.full_name || user.email}
                className="w-24 h-24 rounded-full object-cover border-4 border-mystical-pink/30"
              />
            ) : (
              <div className="w-24 h-24 bg-mystical-pink/20 rounded-full flex items-center justify-center border-4 border-mystical-pink/30">
                <User className="w-12 h-12 text-mystical-pink" />
              </div>
            )}
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-mystical-pink rounded-full flex items-center justify-center hover:bg-mystical-pink/80 transition-colors duration-200">
              <Camera className="w-4 h-4 text-white" />
            </button>
          </div>

          {/* User Info */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-alex-brush text-mystical-pink">
                  {user?.first_name} {user?.last_name}
                </h2>
                <p className="text-gray-300">{user?.email}</p>
                {isReader && (
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-mystical-gold fill-current" />
                      <span className="text-sm text-gray-300">4.9 (156 reviews)</span>
                    </div>
                    <span className="text-gray-500">•</span>
                    <span className="text-sm text-gray-300">Verified Reader</span>
                  </div>
                )}
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="btn-secondary flex items-center space-x-2"
              >
                {isEditing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
                <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
              </button>
            </div>

            {user?.bio && (
              <p className="text-gray-300 leading-relaxed">{user.bio}</p>
            )}
          </div>
        </div>
      </div>

      {/* Profile Form */}
      <div className="card">
        <h3 className="text-xl font-alex-brush text-mystical-pink mb-6">Personal Information</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="input-field w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Last Name
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="input-field w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              disabled={true}
              className="input-field w-full opacity-50"
            />
            <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="input-field w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              disabled={!isEditing}
              placeholder="City, Country"
              className="input-field w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Birth Date
            </label>
            <input
              type="date"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="input-field w-full"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Bio
            </label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              disabled={!isEditing}
              rows={4}
              placeholder="Tell us about yourself..."
              className="input-field w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Timezone
            </label>
            <select
              name="timezone"
              value={formData.timezone}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="input-field w-full"
            >
              <option value="America/New_York">Eastern Time (ET)</option>
              <option value="America/Chicago">Central Time (CT)</option>
              <option value="America/Denver">Mountain Time (MT)</option>
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
              <option value="Europe/London">London (GMT)</option>
              <option value="Europe/Paris">Paris (CET)</option>
              <option value="Asia/Tokyo">Tokyo (JST)</option>
            </select>
          </div>
        </div>

        {isEditing && (
          <div className="mt-6 flex space-x-4">
            <button onClick={handleSave} className="btn-primary flex items-center space-x-2">
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
            <button 
              onClick={() => setIsEditing(false)} 
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const NotificationsTab = () => (
    <div className="space-y-6">
      {/* Email Notifications */}
      <div className="card">
        <h3 className="text-xl font-alex-brush text-mystical-pink mb-6">Email Notifications</h3>
        
        <div className="space-y-4">
          {Object.entries(notifications.email).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-white capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </h4>
                <p className="text-sm text-gray-400">
                  {key === 'newMessages' && 'Get notified when you receive new messages'}
                  {key === 'sessionReminders' && 'Reminders about upcoming reading sessions'}
                  {key === 'promotions' && 'Special offers and promotional content'}
                  {key === 'newsletter' && 'Weekly newsletter with spiritual insights'}
                </p>
              </div>
              <button
                onClick={() => handleNotificationChange('email', key)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                  value ? 'bg-mystical-pink' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                    value ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Push Notifications */}
      <div className="card">
        <h3 className="text-xl font-alex-brush text-mystical-pink mb-6">Push Notifications</h3>
        
        <div className="space-y-4">
          {Object.entries(notifications.push).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-white capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </h4>
                <p className="text-sm text-gray-400">
                  {key === 'newMessages' && 'Instant notifications for new messages'}
                  {key === 'sessionStarting' && 'Alerts when your reading session is starting'}
                  {key === 'readerOnline' && 'Notifications when your favorite readers come online'}
                  {key === 'promotions' && 'Push notifications for special offers'}
                </p>
              </div>
              <button
                onClick={() => handleNotificationChange('push', key)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                  value ? 'bg-mystical-pink' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                    value ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const PrivacyTab = () => (
    <div className="space-y-6">
      <div className="card">
        <h3 className="text-xl font-alex-brush text-mystical-pink mb-6">Privacy Settings</h3>
        
        <div className="space-y-6">
          {/* Profile Visibility */}
          <div>
            <h4 className="font-medium text-white mb-2">Profile Visibility</h4>
            <p className="text-sm text-gray-400 mb-3">Control who can see your profile information</p>
            <div className="space-y-2">
              {['public', 'readers-only', 'private'].map((option) => (
                <label key={option} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="profileVisibility"
                    value={option}
                    checked={privacy.profileVisibility === option}
                    onChange={(e) => handlePrivacyChange('profileVisibility', e.target.value)}
                    className="text-mystical-pink focus:ring-mystical-pink"
                  />
                  <span className="text-gray-300 capitalize">{option.replace('-', ' ')}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Other Privacy Settings */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-white">Show Online Status</h4>
                <p className="text-sm text-gray-400">Let others see when you're online</p>
              </div>
              <button
                onClick={() => handlePrivacyChange('showOnlineStatus', !privacy.showOnlineStatus)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                  privacy.showOnlineStatus ? 'bg-mystical-pink' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                    privacy.showOnlineStatus ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-white">Allow Direct Messages</h4>
                <p className="text-sm text-gray-400">Let other users send you direct messages</p>
              </div>
              <button
                onClick={() => handlePrivacyChange('allowDirectMessages', !privacy.allowDirectMessages)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                  privacy.allowDirectMessages ? 'bg-mystical-pink' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                    privacy.allowDirectMessages ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-white">Show Reading History</h4>
                <p className="text-sm text-gray-400">Display your reading history on your profile</p>
              </div>
              <button
                onClick={() => handlePrivacyChange('showReadingHistory', !privacy.showReadingHistory)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                  privacy.showReadingHistory ? 'bg-mystical-pink' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                    privacy.showReadingHistory ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="card">
        <h3 className="text-xl font-alex-brush text-mystical-pink mb-6">Data Management</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-mystical-pink/20 rounded-lg">
            <div>
              <h4 className="font-medium text-white">Download Your Data</h4>
              <p className="text-sm text-gray-400">Get a copy of all your account data</p>
            </div>
            <button className="btn-secondary flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Download</span>
            </button>
          </div>

          <div className="flex items-center justify-between p-4 border border-red-500/20 rounded-lg">
            <div>
              <h4 className="font-medium text-white">Delete Account</h4>
              <p className="text-sm text-gray-400">Permanently delete your account and all data</p>
            </div>
            <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors duration-200">
              <Trash2 className="w-4 h-4" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const BillingTab = () => (
    <div className="space-y-6">
      {/* Account Balance */}
      <div className="card">
        <h3 className="text-xl font-alex-brush text-mystical-pink mb-6">Account Balance</h3>
        
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-3xl font-alex-brush text-mystical-pink">$125.50</div>
            <div className="text-sm text-gray-400">Available Balance</div>
          </div>
          <button className="btn-primary">
            Add Funds
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-lg font-semibold text-white">$456.78</div>
            <div className="text-sm text-gray-400">Total Spent</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-lg font-semibold text-white">23</div>
            <div className="text-sm text-gray-400">Total Sessions</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-lg font-semibold text-white">4.9</div>
            <div className="text-sm text-gray-400">Avg Rating Given</div>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="card">
        <h3 className="text-xl font-alex-brush text-mystical-pink mb-6">Payment Methods</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-mystical-pink/20 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-medium text-white">•••• •••• •••• 4242</div>
                <div className="text-sm text-gray-400">Expires 12/25</div>
              </div>
            </div>
            <button className="text-mystical-pink hover:text-mystical-pink/80">
              Edit
            </button>
          </div>
          
          <button className="w-full p-4 border-2 border-dashed border-mystical-pink/30 rounded-lg text-mystical-pink hover:bg-mystical-pink/10 transition-colors duration-200">
            + Add Payment Method
          </button>
        </div>
      </div>

      {/* Transaction History */}
      <div className="card">
        <h3 className="text-xl font-alex-brush text-mystical-pink mb-6">Recent Transactions</h3>
        
        <div className="space-y-3">
          {[
            { id: 1, type: 'Reading', reader: 'Luna Starweaver', amount: -25.50, date: '2024-01-15' },
            { id: 2, type: 'Funds Added', amount: 100.00, date: '2024-01-14' },
            { id: 3, type: 'Reading', reader: 'Sage Moonlight', amount: -45.75, date: '2024-01-13' }
          ].map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
              <div>
                <div className="font-medium text-white">{transaction.type}</div>
                {transaction.reader && (
                  <div className="text-sm text-gray-400">with {transaction.reader}</div>
                )}
              </div>
              <div className="text-right">
                <div className={`font-medium ${
                  transaction.amount > 0 ? 'text-green-400' : 'text-white'
                }`}>
                  {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                </div>
                <div className="text-sm text-gray-400">{transaction.date}</div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 text-center">
          <button className="btn-secondary">
            View All Transactions
          </button>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileTab />;
      case 'notifications':
        return <NotificationsTab />;
      case 'privacy':
        return <PrivacyTab />;
      case 'billing':
        return <BillingTab />;
      default:
        return <ProfileTab />;
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-alex-brush text-center mb-4 text-gradient">
            Profile Settings
          </h1>
          <p className="text-center text-gray-300">
            Manage your account settings and preferences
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

export default ProfilePage;
