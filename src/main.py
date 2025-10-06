#!/usr/bin/env python3
"""
SoulSeer Psychic Readings Platform
Complete Flask application serving React frontend and API backend
"""

from flask import Flask, send_from_directory, jsonify, request
from flask_cors import CORS
import os
import json
from datetime import datetime

# Initialize Flask app
static_folder = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'frontend-react', 'build')
app = Flask(__name__, static_folder=static_folder, static_url_path='/')
CORS(app, origins=['*'])

# Mock data for demonstration
MOCK_READERS = [
    {
        "id": 1,
        "name": "Luna Starweaver",
        "avatar": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        "specialties": ["Tarot", "Love & Relationships", "Career Guidance"],
        "rating": 4.9,
        "reviews": 156,
        "price_chat": 4.99,
        "price_voice": 6.99,
        "price_video": 9.99,
        "is_online": True,
        "bio": "Gifted psychic with over 10 years of experience helping souls find their path through tarot and intuitive guidance.",
        "experience": "10+ years"
    },
    {
        "id": 2,
        "name": "Sage Moonlight",
        "avatar": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        "specialties": ["Astrology", "Crystal Healing", "Spiritual Counseling"],
        "rating": 4.8,
        "reviews": 203,
        "price_chat": 5.99,
        "price_voice": 7.99,
        "price_video": 11.99,
        "is_online": False,
        "bio": "Certified astrologer and crystal healer dedicated to helping you understand your cosmic blueprint.",
        "experience": "8+ years"
    },
    {
        "id": 3,
        "name": "River Phoenix",
        "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        "specialties": ["Mediumship", "Past Life Readings", "Energy Healing"],
        "rating": 4.7,
        "reviews": 89,
        "price_chat": 6.99,
        "price_voice": 8.99,
        "price_video": 12.99,
        "is_online": True,
        "bio": "Intuitive medium connecting you with loved ones and exploring your soul's journey across lifetimes.",
        "experience": "12+ years"
    }
]

MOCK_LIVE_STREAMS = [
    {
        "id": 1,
        "reader_id": 1,
        "reader_name": "Luna Starweaver",
        "reader_avatar": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        "title": "Daily Tarot Guidance & Q&A",
        "viewers": 234,
        "duration": "45:23",
        "category": "Tarot",
        "thumbnail": "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=200&fit=crop"
    },
    {
        "id": 2,
        "reader_id": 3,
        "reader_name": "River Phoenix",
        "reader_avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        "title": "Connecting with Spirit - Live Mediumship",
        "viewers": 156,
        "duration": "32:15",
        "category": "Mediumship",
        "thumbnail": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop"
    }
]

# API Routes
@app.route('/api/readers')
def get_readers():
    """Get all readers with optional filtering"""
    specialty = request.args.get('specialty')
    online_only = request.args.get('online_only', 'false').lower() == 'true'
    
    readers = MOCK_READERS.copy()
    
    if specialty:
        readers = [r for r in readers if specialty.lower() in [s.lower() for s in r['specialties']]]
    
    if online_only:
        readers = [r for r in readers if r['is_online']]
    
    return jsonify(readers)

@app.route('/api/readers/<int:reader_id>')
def get_reader(reader_id):
    """Get specific reader details"""
    reader = next((r for r in MOCK_READERS if r['id'] == reader_id), None)
    if not reader:
        return jsonify({'error': 'Reader not found'}), 404
    return jsonify(reader)

@app.route('/api/live-streams')
def get_live_streams():
    """Get active live streams"""
    return jsonify(MOCK_LIVE_STREAMS)

@app.route('/api/auth/user')
def get_current_user():
    """Get current user info (mock)"""
    return jsonify({
        'id': 1,
        'email': 'demo@soulseer.com',
        'first_name': 'Demo',
        'last_name': 'User',
        'role': 'client',
        'avatar_url': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        'balance': 125.50,
        'is_authenticated': True
    })

@app.route('/api/sessions', methods=['POST'])
def create_session():
    """Create a new reading session"""
    data = request.get_json()
    session_id = f"session_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
    
    return jsonify({
        'session_id': session_id,
        'reader_id': data.get('reader_id'),
        'session_type': data.get('session_type', 'chat'),
        'status': 'pending',
        'created_at': datetime.now().isoformat()
    })

@app.route('/api/health')
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'version': '1.0.0'
    })

# Serve React App
@app.route('/')
def serve_react_app():
    """Serve the React application"""
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/<path:path>')
def serve_react_routes(path):
    """Serve React routes and static files"""
    # Check if it's a static file
    if '.' in path:
        try:
            return send_from_directory(app.static_folder, path)
        except:
            pass
    
    # For all other routes, serve the React app
    return send_from_directory(app.static_folder, 'index.html')

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 8000))
    app.run(host='0.0.0.0', port=port, debug=False)

# For production WSGI deployment
application = app
