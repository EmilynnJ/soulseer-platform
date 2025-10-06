from fastapi import APIRouter, Depends, HTTPException, status, WebSocket, WebSocketDisconnect
from sqlalchemy.orm import Session
from typing import List, Dict, Any, Optional
import uuid
import json
from datetime import datetime, timedelta

from ....core.database import get_db
from ....core.auth import get_current_user, require_reader
from ....core.websocket_manager import WebSocketManager
from ....models import ReadingSession, SessionMessage, User, ReaderProfile, SessionType, SessionStatus
from ....schemas.session import SessionCreate, SessionResponse, SessionMessageResponse, WebRTCOffer, WebRTCAnswer

router = APIRouter()
websocket_manager = WebSocketManager()

@router.post("/", response_model=SessionResponse)
async def create_session(
    session_data: SessionCreate,
    current_user: Dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new reading session"""
    if "clerk_id" in current_user:
        user = db.query(User).filter(User.clerk_id == current_user["clerk_id"]).first()
    else:
        user_id = current_user.get("sub")
        user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Get reader
    reader = db.query(User).filter(User.id == session_data.reader_id).first()
    if not reader or reader.role != "reader":
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Reader not found"
        )
    
    # Get reader profile
    reader_profile = db.query(ReaderProfile).filter(ReaderProfile.user_id == reader.id).first()
    if not reader_profile or not reader_profile.is_approved:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Reader not available"
        )
    
    # Check if reader is available
    if not reader_profile.is_available or not reader_profile.is_online:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Reader is currently unavailable"
        )
    
    # Get rate for session type
    rate = reader_profile.get_rate_for_service(session_data.session_type.value)
    if not rate:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Reader does not offer {session_data.session_type.value} sessions"
        )
    
    # Check client balance
    estimated_cost = rate * 5  # Minimum 5 minutes
    if user.balance < estimated_cost:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Insufficient balance for session"
        )
    
    # Generate unique session ID
    session_id = str(uuid.uuid4())
    
    # Create session
    session = ReadingSession(
        session_id=session_id,
        client_id=user.id,
        reader_id=reader.id,
        session_type=session_data.session_type,
        rate_per_minute=rate,
        scheduled_at=session_data.scheduled_at
    )
    
    db.add(session)
    db.commit()
    db.refresh(session)
    
    # Create WebSocket session
    await websocket_manager.create_reading_session(
        session_id, str(reader.id), str(user.id), session_data.session_type.value
    )
    
    return session

@router.get("/", response_model=List[SessionResponse])
async def get_user_sessions(
    skip: int = 0,
    limit: int = 20,
    status: Optional[SessionStatus] = None,
    current_user: Dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get user's reading sessions"""
    if "clerk_id" in current_user:
        user = db.query(User).filter(User.clerk_id == current_user["clerk_id"]).first()
    else:
        user_id = current_user.get("sub")
        user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Build query based on user role
    if user.role == "reader":
        query = db.query(ReadingSession).filter(ReadingSession.reader_id == user.id)
    else:
        query = db.query(ReadingSession).filter(ReadingSession.client_id == user.id)
    
    if status:
        query = query.filter(ReadingSession.status == status)
    
    sessions = query.order_by(ReadingSession.created_at.desc()).offset(skip).limit(limit).all()
    return sessions

@router.get("/{session_id}", response_model=SessionResponse)
async def get_session(
    session_id: str,
    current_user: Dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get session details"""
    if "clerk_id" in current_user:
        user = db.query(User).filter(User.clerk_id == current_user["clerk_id"]).first()
    else:
        user_id = current_user.get("sub")
        user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    session = db.query(ReadingSession).filter(ReadingSession.session_id == session_id).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Session not found"
        )
    
    # Check if user is participant
    if session.client_id != user.id and session.reader_id != user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view this session"
        )
    
    return session

@router.post("/{session_id}/start")
async def start_session(
    session_id: str,
    current_user: Dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Start a reading session"""
    if "clerk_id" in current_user:
        user = db.query(User).filter(User.clerk_id == current_user["clerk_id"]).first()
    else:
        user_id = current_user.get("sub")
        user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    session = db.query(ReadingSession).filter(ReadingSession.session_id == session_id).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Session not found"
        )
    
    # Check if user is participant
    if session.client_id != user.id and session.reader_id != user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to start this session"
        )
    
    # Check session status
    if session.status != SessionStatus.PENDING:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Session cannot be started"
        )
    
    # Start session
    session.status = SessionStatus.ACTIVE
    session.started_at = datetime.utcnow()
    
    db.commit()
    
    # Notify WebSocket manager
    await websocket_manager.send_to_session(
        session_id,
        json.dumps({
            "type": "session_started",
            "session_id": session_id,
            "started_at": session.started_at.isoformat(),
            "started_by": str(user.id)
        })
    )
    
    return {"status": "started", "started_at": session.started_at}

@router.post("/{session_id}/end")
async def end_session(
    session_id: str,
    current_user: Dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """End a reading session"""
    if "clerk_id" in current_user:
        user = db.query(User).filter(User.clerk_id == current_user["clerk_id"]).first()
    else:
        user_id = current_user.get("sub")
        user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    session = db.query(ReadingSession).filter(ReadingSession.session_id == session_id).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Session not found"
        )
    
    # Check if user is participant
    if session.client_id != user.id and session.reader_id != user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to end this session"
        )
    
    # Check session status
    if session.status != SessionStatus.ACTIVE:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Session is not active"
        )
    
    # End session
    session.status = SessionStatus.COMPLETED
    session.ended_at = datetime.utcnow()
    
    # Calculate duration and cost
    if session.started_at:
        duration = session.ended_at - session.started_at
        session.duration_minutes = int(duration.total_seconds() / 60)
        session.total_cost = session.calculate_cost()
    
    db.commit()
    
    # Notify WebSocket manager
    await websocket_manager.end_reading_session(session_id, str(user.id))
    
    return {
        "status": "completed",
        "ended_at": session.ended_at,
        "duration_minutes": session.duration_minutes,
        "total_cost": session.total_cost
    }

@router.post("/{session_id}/messages")
async def send_message(
    session_id: str,
    message_content: str,
    message_type: str = "text",
    current_user: Dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Send a message in a reading session"""
    if "clerk_id" in current_user:
        user = db.query(User).filter(User.clerk_id == current_user["clerk_id"]).first()
    else:
        user_id = current_user.get("sub")
        user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    session = db.query(ReadingSession).filter(ReadingSession.session_id == session_id).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Session not found"
        )
    
    # Check if user is participant
    if session.client_id != user.id and session.reader_id != user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to send messages in this session"
        )
    
    # Create message
    message = SessionMessage(
        session_id=session.id,
        sender_id=user.id,
        content=message_content,
        message_type=message_type
    )
    
    db.add(message)
    db.commit()
    db.refresh(message)
    
    # Send via WebSocket
    await websocket_manager.add_session_message(
        session_id, str(user.id), message_content, message_type
    )
    
    return {"status": "sent", "message_id": message.id}

@router.get("/{session_id}/messages", response_model=List[SessionMessageResponse])
async def get_session_messages(
    session_id: str,
    skip: int = 0,
    limit: int = 100,
    current_user: Dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get messages from a reading session"""
    if "clerk_id" in current_user:
        user = db.query(User).filter(User.clerk_id == current_user["clerk_id"]).first()
    else:
        user_id = current_user.get("sub")
        user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    session = db.query(ReadingSession).filter(ReadingSession.session_id == session_id).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Session not found"
        )
    
    # Check if user is participant
    if session.client_id != user.id and session.reader_id != user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to view messages in this session"
        )
    
    messages = db.query(SessionMessage).filter(
        SessionMessage.session_id == session.id
    ).order_by(SessionMessage.created_at.asc()).offset(skip).limit(limit).all()
    
    return messages

@router.post("/{session_id}/webrtc/offer")
async def create_webrtc_offer(
    session_id: str,
    offer_data: WebRTCOffer,
    current_user: Dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create WebRTC offer for video/audio session"""
    if "clerk_id" in current_user:
        user = db.query(User).filter(User.clerk_id == current_user["clerk_id"]).first()
    else:
        user_id = current_user.get("sub")
        user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    session = db.query(ReadingSession).filter(ReadingSession.session_id == session_id).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Session not found"
        )
    
    # Check if user is participant
    if session.client_id != user.id and session.reader_id != user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized for this session"
        )
    
    # Send WebRTC offer via WebSocket
    await websocket_manager.send_to_session(
        session_id,
        json.dumps({
            "type": "webrtc_offer",
            "session_id": session_id,
            "offer": offer_data.offer,
            "sender_id": str(user.id)
        }),
        str(user.id)
    )
    
    return {"status": "offer_sent"}

@router.post("/{session_id}/webrtc/answer")
async def create_webrtc_answer(
    session_id: str,
    answer_data: WebRTCAnswer,
    current_user: Dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create WebRTC answer for video/audio session"""
    if "clerk_id" in current_user:
        user = db.query(User).filter(User.clerk_id == current_user["clerk_id"]).first()
    else:
        user_id = current_user.get("sub")
        user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    session = db.query(ReadingSession).filter(ReadingSession.session_id == session_id).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Session not found"
        )
    
    # Check if user is participant
    if session.client_id != user.id and session.reader_id != user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized for this session"
        )
    
    # Send WebRTC answer via WebSocket
    await websocket_manager.send_to_session(
        session_id,
        json.dumps({
            "type": "webrtc_answer",
            "session_id": session_id,
            "answer": answer_data.answer,
            "sender_id": str(user.id)
        }),
        str(user.id)
    )
    
    return {"status": "answer_sent"}

@router.post("/{session_id}/webrtc/ice-candidate")
async def send_ice_candidate(
    session_id: str,
    candidate_data: dict,
    current_user: Dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Send ICE candidate for WebRTC connection"""
    if "clerk_id" in current_user:
        user = db.query(User).filter(User.clerk_id == current_user["clerk_id"]).first()
    else:
        user_id = current_user.get("sub")
        user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    session = db.query(ReadingSession).filter(ReadingSession.session_id == session_id).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Session not found"
        )
    
    # Check if user is participant
    if session.client_id != user.id and session.reader_id != user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized for this session"
        )
    
    # Send ICE candidate via WebSocket
    await websocket_manager.send_to_session(
        session_id,
        json.dumps({
            "type": "ice_candidate",
            "session_id": session_id,
            "candidate": candidate_data,
            "sender_id": str(user.id)
        }),
        str(user.id)
    )
    
    return {"status": "candidate_sent"}
