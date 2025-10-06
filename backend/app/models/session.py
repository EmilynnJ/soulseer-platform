from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text, Float, ForeignKey, Enum
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
import enum
from ..core.database import Base

class SessionType(str, enum.Enum):
    CHAT = "chat"
    VOICE = "voice"
    VIDEO = "video"

class SessionStatus(str, enum.Enum):
    PENDING = "pending"
    ACTIVE = "active"
    COMPLETED = "completed"
    CANCELLED = "cancelled"
    DISPUTED = "disputed"

class ReadingSession(Base):
    __tablename__ = "reading_sessions"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String, unique=True, index=True, nullable=False)  # UUID for WebRTC
    
    # Participants
    client_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    reader_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    # Session details
    session_type = Column(Enum(SessionType), nullable=False)
    status = Column(Enum(SessionStatus), default=SessionStatus.PENDING, nullable=False)
    
    # Timing
    scheduled_at = Column(DateTime(timezone=True), nullable=True)
    started_at = Column(DateTime(timezone=True), nullable=True)
    ended_at = Column(DateTime(timezone=True), nullable=True)
    duration_minutes = Column(Integer, default=0, nullable=False)
    
    # Pricing
    rate_per_minute = Column(Float, nullable=False)
    total_cost = Column(Float, default=0.0, nullable=False)
    
    # Session content
    summary = Column(Text, nullable=True)
    notes = Column(Text, nullable=True)  # Reader's private notes
    transcript = Column(Text, nullable=True)  # Chat transcript
    
    # Technical details
    connection_quality = Column(String, nullable=True)
    disconnection_count = Column(Integer, default=0, nullable=False)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    
    # Relationships
    client = relationship("User", foreign_keys=[client_id], back_populates="client_sessions")
    reader = relationship("User", foreign_keys=[reader_id], back_populates="reader_sessions")
    messages = relationship("SessionMessage", back_populates="session")
    review = relationship("Review", back_populates="session", uselist=False)
    
    def __repr__(self):
        return f"<ReadingSession(id={self.id}, session_id='{self.session_id}', status='{self.status}')>"
    
    @property
    def is_active(self):
        return self.status == SessionStatus.ACTIVE
    
    @property
    def is_completed(self):
        return self.status == SessionStatus.COMPLETED
    
    def calculate_cost(self):
        """Calculate the total cost based on duration and rate"""
        if self.duration_minutes and self.rate_per_minute:
            self.total_cost = self.duration_minutes * self.rate_per_minute
        return self.total_cost

class SessionMessage(Base):
    __tablename__ = "session_messages"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(Integer, ForeignKey("reading_sessions.id"), nullable=False)
    sender_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    # Message content
    message_type = Column(String, default="text", nullable=False)  # text, image, file
    content = Column(Text, nullable=False)
    file_url = Column(String, nullable=True)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    
    # Relationships
    session = relationship("ReadingSession", back_populates="messages")
    sender = relationship("User")
    
    def __repr__(self):
        return f"<SessionMessage(id={self.id}, session_id={self.session_id}, type='{self.message_type}')>"
