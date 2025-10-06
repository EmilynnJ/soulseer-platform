import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';

const WebSocketContext = createContext();

export const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocket must be used within a WebSocketProvider');
  }
  return context;
};

export const WebSocketProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);
  const [messages, setMessages] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  const socketRef = useRef(null);

  useEffect(() => {
    if (isAuthenticated && user) {
      // Create WebSocket connection
      const newSocket = io(`ws://localhost:8000/ws/${user.id}`, {
        transports: ['websocket'],
        autoConnect: true
      });

      newSocket.on('connect', () => {
        console.log('WebSocket connected');
        setConnected(true);
      });

      newSocket.on('disconnect', () => {
        console.log('WebSocket disconnected');
        setConnected(false);
      });

      newSocket.on('message', (data) => {
        try {
          const message = JSON.parse(data);
          handleMessage(message);
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      });

      newSocket.on('error', (error) => {
        console.error('WebSocket error:', error);
      });

      setSocket(newSocket);
      socketRef.current = newSocket;

      return () => {
        newSocket.disconnect();
        setSocket(null);
        socketRef.current = null;
        setConnected(false);
      };
    }
  }, [isAuthenticated, user]);

  const handleMessage = (message) => {
    console.log('Received WebSocket message:', message);
    
    switch (message.type) {
      case 'session_created':
        setActiveSession(message.session_id);
        break;
      
      case 'session_started':
        if (message.session_id === activeSession) {
          // Handle session start
          console.log('Session started:', message);
        }
        break;
      
      case 'session_ended':
        if (message.session_id === activeSession) {
          setActiveSession(null);
          console.log('Session ended:', message);
        }
        break;
      
      case 'session_message':
        setMessages(prev => [...prev, message.message]);
        break;
      
      case 'webrtc_offer':
      case 'webrtc_answer':
      case 'ice_candidate':
        // Handle WebRTC signaling
        window.dispatchEvent(new CustomEvent('webrtc-signal', { detail: message }));
        break;
      
      case 'stream_created':
      case 'viewer_joined':
      case 'viewer_left':
        // Handle live stream events
        window.dispatchEvent(new CustomEvent('stream-event', { detail: message }));
        break;
      
      default:
        console.log('Unknown message type:', message.type);
    }
  };

  const sendMessage = (message) => {
    if (socket && connected) {
      socket.emit('message', JSON.stringify(message));
    } else {
      console.warn('WebSocket not connected');
    }
  };

  const joinSession = (sessionId) => {
    setActiveSession(sessionId);
    setMessages([]);
  };

  const leaveSession = () => {
    setActiveSession(null);
    setMessages([]);
  };

  const sendSessionMessage = (sessionId, content, type = 'text') => {
    const message = {
      type: 'session_message',
      session_id: sessionId,
      message: {
        content,
        type,
        timestamp: new Date().toISOString()
      }
    };
    sendMessage(message);
  };

  const sendWebRTCOffer = (sessionId, offer) => {
    const message = {
      type: 'webrtc_offer',
      session_id: sessionId,
      offer
    };
    sendMessage(message);
  };

  const sendWebRTCAnswer = (sessionId, answer) => {
    const message = {
      type: 'webrtc_answer',
      session_id: sessionId,
      answer
    };
    sendMessage(message);
  };

  const sendICECandidate = (sessionId, candidate) => {
    const message = {
      type: 'ice_candidate',
      session_id: sessionId,
      candidate
    };
    sendMessage(message);
  };

  const value = {
    socket,
    connected,
    messages,
    activeSession,
    sendMessage,
    joinSession,
    leaveSession,
    sendSessionMessage,
    sendWebRTCOffer,
    sendWebRTCAnswer,
    sendICECandidate
  };

  return (
    <WebSocketContext.Provider value={value}>
      {children}
    </WebSocketContext.Provider>
  );
};
