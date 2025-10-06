from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text, Float, ForeignKey, Enum, JSON
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
import enum
from ..core.database import Base

class StreamStatus(str, enum.Enum):
    SCHEDULED = "scheduled"
    LIVE = "live"
    ENDED = "ended"
    CANCELLED = "cancelled"

class StreamType(str, enum.Enum):
    PUBLIC = "public"
    PREMIUM = "premium"
    PRIVATE = "private"

class LiveStream(Base):
    __tablename__ = "live_streams"

    id = Column(Integer, primary_key=True, index=True)
    stream_id = Column(String, unique=True, index=True, nullable=False)  # UUID for WebRTC
    
    # Stream details
    reader_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    category = Column(String, nullable=False)  # Tarot, Astrology, etc.
    
    # Stream settings
    stream_type = Column(Enum(StreamType), default=StreamType.PUBLIC, nullable=False)
    status = Column(Enum(StreamStatus), default=StreamStatus.SCHEDULED, nullable=False)
    max_viewers = Column(Integer, default=1000, nullable=False)
    
    # Pricing (for premium streams)
    entry_fee = Column(Float, default=0.0, nullable=False)
    
    # Timing
    scheduled_at = Column(DateTime(timezone=True), nullable=True)
    started_at = Column(DateTime(timezone=True), nullable=True)
    ended_at = Column(DateTime(timezone=True), nullable=True)
    duration_minutes = Column(Integer, default=0, nullable=False)
    
    # Statistics
    total_viewers = Column(Integer, default=0, nullable=False)
    peak_viewers = Column(Integer, default=0, nullable=False)
    total_gifts = Column(Float, default=0.0, nullable=False)
    total_messages = Column(Integer, default=0, nullable=False)
    
    # Content
    thumbnail_url = Column(String, nullable=True)
    recording_url = Column(String, nullable=True)
    
    # Settings
    chat_enabled = Column(Boolean, default=True, nullable=False)
    gifts_enabled = Column(Boolean, default=True, nullable=False)
    recording_enabled = Column(Boolean, default=False, nullable=False)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    
    # Relationships
    reader = relationship("User")
    viewers = relationship("StreamViewer", back_populates="stream")
    messages = relationship("StreamMessage", back_populates="stream")
    gifts = relationship("StreamGift", back_populates="stream")
    
    def __repr__(self):
        return f"<LiveStream(id={self.id}, title='{self.title}', status='{self.status}')>"
    
    @property
    def is_live(self):
        return self.status == StreamStatus.LIVE
    
    @property
    def current_viewers(self):
        if self.is_live:
            return len([v for v in self.viewers if v.is_active])
        return 0

class StreamViewer(Base):
    __tablename__ = "stream_viewers"

    id = Column(Integer, primary_key=True, index=True)
    stream_id = Column(Integer, ForeignKey("live_streams.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    # Viewer details
    joined_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    left_at = Column(DateTime(timezone=True), nullable=True)
    watch_duration = Column(Integer, default=0, nullable=False)  # seconds
    
    # Status
    is_active = Column(Boolean, default=True, nullable=False)
    
    # Relationships
    stream = relationship("LiveStream", back_populates="viewers")
    user = relationship("User")
    
    def __repr__(self):
        return f"<StreamViewer(id={self.id}, stream_id={self.stream_id}, user_id={self.user_id})>"

class StreamMessage(Base):
    __tablename__ = "stream_messages"

    id = Column(Integer, primary_key=True, index=True)
    stream_id = Column(Integer, ForeignKey("live_streams.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    # Message content
    message = Column(Text, nullable=False)
    message_type = Column(String, default="text", nullable=False)  # text, emoji, system
    
    # Moderation
    is_deleted = Column(Boolean, default=False, nullable=False)
    deleted_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    
    # Relationships
    stream = relationship("LiveStream", back_populates="messages")
    user = relationship("User", foreign_keys=[user_id])
    moderator = relationship("User", foreign_keys=[deleted_by])
    
    def __repr__(self):
        return f"<StreamMessage(id={self.id}, stream_id={self.stream_id}, user_id={self.user_id})>"

class StreamGift(Base):
    __tablename__ = "stream_gifts"

    id = Column(Integer, primary_key=True, index=True)
    stream_id = Column(Integer, ForeignKey("live_streams.id"), nullable=False)
    sender_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    # Gift details
    gift_type = Column(String, nullable=False)  # crystal, star, heart, etc.
    gift_value = Column(Float, nullable=False)  # USD value
    quantity = Column(Integer, default=1, nullable=False)
    
    # Message
    message = Column(Text, nullable=True)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    
    # Relationships
    stream = relationship("LiveStream", back_populates="gifts")
    sender = relationship("User")
    
    def __repr__(self):
        return f"<StreamGift(id={self.id}, gift_type='{self.gift_type}', value={self.gift_value})>"
    
    @property
    def total_value(self):
        return self.gift_value * self.quantity
