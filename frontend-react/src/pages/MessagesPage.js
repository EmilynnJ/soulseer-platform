import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  MessageCircle, 
  Search, 
  Send, 
  Phone, 
  Video, 
  Star,
  Clock,
  Check,
  CheckCheck,
  MoreVertical,
  Archive,
  Trash2,
  Flag
} from 'lucide-react';

const MessagesPage = () => {
  const { user, isReader, isClient } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock conversations data
  const mockConversations = [
    {
      id: 1,
      participant: {
        id: 2,
        name: "Luna Starweaver",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
        isOnline: true,
        role: "reader"
      },
      lastMessage: {
        content: "Thank you for the wonderful reading! Your insights about my career path were spot on.",
        timestamp: "2024-01-15T14:30:00Z",
        senderId: 1,
        isRead: true
      },
      unreadCount: 0,
      isPinned: true,
      type: "direct"
    },
    {
      id: 2,
      participant: {
        id: 3,
        name: "Sage Moonlight",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
        isOnline: false,
        role: "reader"
      },
      lastMessage: {
        content: "I'd love to do a follow-up reading next week. Are you available Tuesday evening?",
        timestamp: "2024-01-14T16:45:00Z",
        senderId: 3,
        isRead: false
      },
      unreadCount: 2,
      isPinned: false,
      type: "direct"
    },
    {
      id: 3,
      participant: {
        id: 4,
        name: "Sarah M.",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
        isOnline: true,
        role: "client"
      },
      lastMessage: {
        content: "Hi! I'm interested in booking a tarot reading. What's your availability this week?",
        timestamp: "2024-01-13T10:20:00Z",
        senderId: 4,
        isRead: false
      },
      unreadCount: 1,
      isPinned: false,
      type: "direct"
    }
  ];

  // Mock messages for active conversation
  const mockMessages = [
    {
      id: 1,
      senderId: 2,
      content: "Hello! I'm excited to connect with you for a reading. What would you like to focus on today?",
      timestamp: "2024-01-15T14:00:00Z",
      type: "text",
      isRead: true
    },
    {
      id: 2,
      senderId: 1,
      content: "Hi Luna! I've been feeling uncertain about my career direction lately. I'd love some guidance on whether I should pursue the new job opportunity I've been offered.",
      timestamp: "2024-01-15T14:02:00Z",
      type: "text",
      isRead: true
    },
    {
      id: 3,
      senderId: 2,
      content: "I can definitely help with that. Let me pull some cards for you. I'm sensing there's more to this opportunity than meets the eye...",
      timestamp: "2024-01-15T14:05:00Z",
      type: "text",
      isRead: true
    },
    {
      id: 4,
      senderId: 1,
      content: "Thank you for the wonderful reading! Your insights about my career path were spot on.",
      timestamp: "2024-01-15T14:30:00Z",
      type: "text",
      isRead: true
    }
  ];

  useEffect(() => {
    setConversations(mockConversations);
    if (mockConversations.length > 0) {
      setActiveConversation(mockConversations[0]);
      setMessages(mockMessages);
    }
  }, []);

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffInHours < 168) { // 7 days
      return date.toLocaleDateString([], { weekday: 'short' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !activeConversation) return;

    const message = {
      id: messages.length + 1,
      senderId: user.id,
      content: newMessage,
      timestamp: new Date().toISOString(),
      type: 'text',
      isRead: false
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.participant.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-16 bg-mystical-dark">
      <div className="max-w-7xl mx-auto h-screen flex">
        {/* Conversations Sidebar */}
        <div className="w-1/3 border-r border-mystical-pink/20 bg-mystical-purple/20">
          {/* Header */}
          <div className="p-4 border-b border-mystical-pink/20">
            <h1 className="text-2xl font-alex-brush text-mystical-pink mb-4">Messages</h1>
            
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field w-full pl-10 py-2"
              />
            </div>
          </div>

          {/* Conversations List */}
          <div className="overflow-y-auto h-full">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => {
                  setActiveConversation(conversation);
                  setMessages(mockMessages);
                }}
                className={`p-4 border-b border-mystical-pink/10 cursor-pointer hover:bg-mystical-purple/30 transition-colors duration-200 ${
                  activeConversation?.id === conversation.id ? 'bg-mystical-purple/40' : ''
                }`}
              >
                <div className="flex items-start space-x-3">
                  {/* Avatar */}
                  <div className="relative">
                    <img
                      src={conversation.participant.avatar}
                      alt={conversation.participant.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-mystical-pink/30"
                    />
                    {conversation.participant.isOnline && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-mystical-dark"></div>
                    )}
                  </div>

                  {/* Conversation Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-white truncate">
                        {conversation.participant.name}
                      </h3>
                      <div className="flex items-center space-x-1">
                        {conversation.isPinned && (
                          <div className="w-2 h-2 bg-mystical-gold rounded-full"></div>
                        )}
                        <span className="text-xs text-gray-400">
                          {formatTime(conversation.lastMessage.timestamp)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-300 truncate flex-1">
                        {conversation.lastMessage.senderId === user.id && (
                          <span className="mr-1">
                            {conversation.lastMessage.isRead ? (
                              <CheckCheck className="w-3 h-3 inline text-mystical-pink" />
                            ) : (
                              <Check className="w-3 h-3 inline text-gray-400" />
                            )}
                          </span>
                        )}
                        {conversation.lastMessage.content}
                      </p>
                      
                      {conversation.unreadCount > 0 && (
                        <div className="ml-2 bg-mystical-pink text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {conversation.unreadCount}
                        </div>
                      )}
                    </div>

                    {/* Role Badge */}
                    <div className="mt-1">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        conversation.participant.role === 'reader' 
                          ? 'bg-mystical-pink/20 text-mystical-pink' 
                          : 'bg-blue-500/20 text-blue-400'
                      }`}>
                        {conversation.participant.role === 'reader' ? 'Reader' : 'Client'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {activeConversation ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-mystical-pink/20 bg-mystical-purple/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img
                        src={activeConversation.participant.avatar}
                        alt={activeConversation.participant.name}
                        className="w-10 h-10 rounded-full object-cover border-2 border-mystical-pink/30"
                      />
                      {activeConversation.participant.isOnline && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-mystical-dark"></div>
                      )}
                    </div>
                    <div>
                      <h2 className="font-semibold text-white">{activeConversation.participant.name}</h2>
                      <p className="text-sm text-gray-400">
                        {activeConversation.participant.isOnline ? 'Online now' : 'Last seen recently'}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center space-x-2">
                    {activeConversation.participant.role === 'reader' && isClient && (
                      <>
                        <button className="btn-secondary p-2">
                          <Phone className="w-4 h-4" />
                        </button>
                        <button className="btn-secondary p-2">
                          <Video className="w-4 h-4" />
                        </button>
                        <button className="btn-primary py-2 px-4 text-sm">
                          Start Reading
                        </button>
                      </>
                    )}
                    <button className="btn-secondary p-2">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.senderId === user.id ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.senderId === user.id
                        ? 'bg-mystical-pink text-white'
                        : 'bg-white/10 text-white'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                      <div className="flex items-center justify-end mt-1 space-x-1">
                        <span className="text-xs opacity-70">
                          {formatTime(message.timestamp)}
                        </span>
                        {message.senderId === user.id && (
                          <span>
                            {message.isRead ? (
                              <CheckCheck className="w-3 h-3" />
                            ) : (
                              <Check className="w-3 h-3" />
                            )}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-mystical-pink/20 bg-mystical-purple/20">
                <div className="flex items-end space-x-2">
                  <div className="flex-1">
                    <textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type your message..."
                      className="input-field w-full resize-none"
                      rows="2"
                    />
                  </div>
                  <button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="btn-primary p-3 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                
                {/* Message Options */}
                <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
                  <div className="flex items-center space-x-4">
                    <span>Press Enter to send, Shift+Enter for new line</span>
                  </div>
                  {activeConversation.participant.role === 'reader' && isClient && (
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>Free messaging • Paid responses available</span>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            /* No Conversation Selected */
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-mystical-pink/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-mystical-pink" />
                </div>
                <h3 className="text-xl font-alex-brush text-mystical-pink mb-2">Select a Conversation</h3>
                <p className="text-gray-300">Choose a conversation from the sidebar to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
