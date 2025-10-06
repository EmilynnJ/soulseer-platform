import React from 'react';
import { useParams } from 'react-router-dom';
import { MessageCircle, Phone, Video } from 'lucide-react';

const SessionPage = () => {
  const { sessionId } = useParams();

  return (
    <div className="min-h-screen pt-20 pb-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-alex-brush mb-4 text-gradient">
            Reading Session
          </h1>
          <p className="text-gray-300 mb-8">
            Session ID: {sessionId}
          </p>
          
          <div className="card max-w-md mx-auto">
            <div className="w-16 h-16 bg-mystical-pink/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-mystical-pink" />
            </div>
            <h3 className="text-2xl font-alex-brush text-mystical-pink mb-4">Session Interface</h3>
            <p className="text-gray-300">
              The reading session interface with WebRTC video/audio and real-time chat 
              will be implemented here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionPage;
