from fastapi import WebSocket
from typing import Dict, List
import json
import asyncio
from datetime import datetime

class WebSocketManager:
    def __init__(self):
        # Store active connections
        self.active_connections: Dict[str, WebSocket] = {}
        # Store reading sessions
        self.reading_sessions: Dict[str, Dict] = {}
        # Store live streams
        self.live_streams: Dict[str, Dict] = {}
        
    async def connect(self, websocket: WebSocket, client_id: str):
        """Accept a new WebSocket connection"""
        await websocket.accept()
        self.active_connections[client_id] = websocket
        print(f"Client {client_id} connected")
        
    def disconnect(self, client_id: str):
        """Remove a WebSocket connection"""
        if client_id in self.active_connections:
            del self.active_connections[client_id]
            print(f"Client {client_id} disconnected")
            
        # Clean up any active sessions
        self._cleanup_client_sessions(client_id)
        
    async def send_personal_message(self, message: str, client_id: str):
        """Send a message to a specific client"""
        if client_id in self.active_connections:
            try:
                await self.active_connections[client_id].send_text(message)
            except Exception as e:
                print(f"Error sending message to {client_id}: {e}")
                self.disconnect(client_id)
                
    async def broadcast_message(self, message: str, exclude_client: str = None):
        """Broadcast a message to all connected clients"""
        for client_id, connection in self.active_connections.items():
            if client_id != exclude_client:
                try:
                    await connection.send_text(message)
                except Exception as e:
                    print(f"Error broadcasting to {client_id}: {e}")
                    self.disconnect(client_id)
                    
    async def send_to_session(self, session_id: str, message: str, sender_id: str = None):
        """Send a message to all participants in a reading session"""
        if session_id in self.reading_sessions:
            session = self.reading_sessions[session_id]
            participants = session.get('participants', [])
            
            for participant_id in participants:
                if participant_id != sender_id and participant_id in self.active_connections:
                    try:
                        await self.active_connections[participant_id].send_text(message)
                    except Exception as e:
                        print(f"Error sending to session participant {participant_id}: {e}")
                        
    async def create_reading_session(self, session_id: str, reader_id: str, client_id: str, session_type: str):
        """Create a new reading session"""
        self.reading_sessions[session_id] = {
            'id': session_id,
            'reader_id': reader_id,
            'client_id': client_id,
            'participants': [reader_id, client_id],
            'type': session_type,  # 'chat', 'voice', 'video'
            'status': 'active',
            'start_time': datetime.utcnow().isoformat(),
            'messages': []
        }
        
        # Notify participants
        session_data = {
            'type': 'session_created',
            'session_id': session_id,
            'session_type': session_type,
            'participants': [reader_id, client_id]
        }
        
        await self.send_to_session(session_id, json.dumps(session_data))
        
    async def end_reading_session(self, session_id: str, ended_by: str):
        """End a reading session"""
        if session_id in self.reading_sessions:
            session = self.reading_sessions[session_id]
            session['status'] = 'ended'
            session['end_time'] = datetime.utcnow().isoformat()
            session['ended_by'] = ended_by
            
            # Notify participants
            end_data = {
                'type': 'session_ended',
                'session_id': session_id,
                'ended_by': ended_by,
                'end_time': session['end_time']
            }
            
            await self.send_to_session(session_id, json.dumps(end_data))
            
            # Clean up session after a delay
            await asyncio.sleep(5)
            if session_id in self.reading_sessions:
                del self.reading_sessions[session_id]
                
    async def add_session_message(self, session_id: str, sender_id: str, message: str, message_type: str = 'text'):
        """Add a message to a reading session"""
        if session_id in self.reading_sessions:
            session = self.reading_sessions[session_id]
            
            message_data = {
                'id': len(session['messages']) + 1,
                'sender_id': sender_id,
                'message': message,
                'type': message_type,
                'timestamp': datetime.utcnow().isoformat()
            }
            
            session['messages'].append(message_data)
            
            # Broadcast to session participants
            broadcast_data = {
                'type': 'session_message',
                'session_id': session_id,
                'message': message_data
            }
            
            await self.send_to_session(session_id, json.dumps(broadcast_data), sender_id)
            
    async def create_live_stream(self, stream_id: str, reader_id: str, title: str, category: str):
        """Create a new live stream"""
        self.live_streams[stream_id] = {
            'id': stream_id,
            'reader_id': reader_id,
            'title': title,
            'category': category,
            'viewers': [],
            'status': 'live',
            'start_time': datetime.utcnow().isoformat(),
            'messages': [],
            'gifts': []
        }
        
        # Broadcast stream creation
        stream_data = {
            'type': 'stream_created',
            'stream': self.live_streams[stream_id]
        }
        
        await self.broadcast_message(json.dumps(stream_data))
        
    async def join_live_stream(self, stream_id: str, viewer_id: str):
        """Add a viewer to a live stream"""
        if stream_id in self.live_streams:
            stream = self.live_streams[stream_id]
            if viewer_id not in stream['viewers']:
                stream['viewers'].append(viewer_id)
                
                # Notify stream participants
                join_data = {
                    'type': 'viewer_joined',
                    'stream_id': stream_id,
                    'viewer_id': viewer_id,
                    'viewer_count': len(stream['viewers'])
                }
                
                await self.broadcast_to_stream(stream_id, json.dumps(join_data))
                
    async def leave_live_stream(self, stream_id: str, viewer_id: str):
        """Remove a viewer from a live stream"""
        if stream_id in self.live_streams:
            stream = self.live_streams[stream_id]
            if viewer_id in stream['viewers']:
                stream['viewers'].remove(viewer_id)
                
                # Notify stream participants
                leave_data = {
                    'type': 'viewer_left',
                    'stream_id': stream_id,
                    'viewer_id': viewer_id,
                    'viewer_count': len(stream['viewers'])
                }
                
                await self.broadcast_to_stream(stream_id, json.dumps(leave_data))
                
    async def broadcast_to_stream(self, stream_id: str, message: str):
        """Broadcast a message to all viewers of a live stream"""
        if stream_id in self.live_streams:
            stream = self.live_streams[stream_id]
            viewers = stream['viewers'] + [stream['reader_id']]
            
            for viewer_id in viewers:
                if viewer_id in self.active_connections:
                    try:
                        await self.active_connections[viewer_id].send_text(message)
                    except Exception as e:
                        print(f"Error broadcasting to stream viewer {viewer_id}: {e}")
                        
    def _cleanup_client_sessions(self, client_id: str):
        """Clean up any sessions involving the disconnected client"""
        # Clean up reading sessions
        sessions_to_remove = []
        for session_id, session in self.reading_sessions.items():
            if client_id in session.get('participants', []):
                sessions_to_remove.append(session_id)
                
        for session_id in sessions_to_remove:
            del self.reading_sessions[session_id]
            
        # Clean up live streams
        for stream_id, stream in self.live_streams.items():
            if client_id in stream.get('viewers', []):
                stream['viewers'].remove(client_id)
            elif client_id == stream.get('reader_id'):
                # End the stream if the reader disconnects
                stream['status'] = 'ended'
                stream['end_time'] = datetime.utcnow().isoformat()
                
    def get_active_sessions(self) -> List[Dict]:
        """Get all active reading sessions"""
        return [session for session in self.reading_sessions.values() if session['status'] == 'active']
        
    def get_live_streams(self) -> List[Dict]:
        """Get all active live streams"""
        return [stream for stream in self.live_streams.values() if stream['status'] == 'live']
