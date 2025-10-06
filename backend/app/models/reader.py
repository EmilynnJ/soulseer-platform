from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text, Float, ForeignKey, JSON
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from ..core.database import Base

class ReaderProfile(Base):
    __tablename__ = "reader_profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    
    # Professional information
    title = Column(String, nullable=True)  # e.g., "Psychic Medium", "Tarot Expert"
    specialties = Column(JSON, nullable=True)  # List of specialties
    years_experience = Column(Integer, nullable=True)
    certifications = Column(JSON, nullable=True)  # List of certifications
    
    # Pricing
    chat_rate = Column(Float, nullable=True)  # Per minute rate for chat
    voice_rate = Column(Float, nullable=True)  # Per minute rate for voice
    video_rate = Column(Float, nullable=True)  # Per minute rate for video
    
    # Availability
    is_online = Column(Boolean, default=False, nullable=False)
    is_available = Column(Boolean, default=True, nullable=False)
    availability_schedule = Column(JSON, nullable=True)  # Weekly schedule
    
    # Profile content
    description = Column(Text, nullable=True)
    approach = Column(Text, nullable=True)  # Reading approach/style
    tools_used = Column(JSON, nullable=True)  # Tarot, crystals, etc.
    
    # Statistics
    total_readings = Column(Integer, default=0, nullable=False)
    total_minutes = Column(Integer, default=0, nullable=False)
    average_rating = Column(Float, default=0.0, nullable=False)
    total_reviews = Column(Integer, default=0, nullable=False)
    
    # Earnings
    total_earnings = Column(Float, default=0.0, nullable=False)
    pending_payout = Column(Float, default=0.0, nullable=False)
    
    # Verification and approval
    is_verified = Column(Boolean, default=False, nullable=False)
    is_approved = Column(Boolean, default=False, nullable=False)
    verification_documents = Column(JSON, nullable=True)
    
    # Settings
    auto_accept_sessions = Column(Boolean, default=False, nullable=False)
    max_session_duration = Column(Integer, default=120, nullable=False)  # minutes
    break_duration = Column(Integer, default=5, nullable=False)  # minutes between sessions
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    last_online = Column(DateTime(timezone=True), nullable=True)
    
    # Relationships
    user = relationship("User", back_populates="reader_profile")
    
    def __repr__(self):
        return f"<ReaderProfile(id={self.id}, user_id={self.user_id}, title='{self.title}')>"
    
    @property
    def is_active(self):
        return self.is_approved and self.is_available
    
    def get_rate_for_service(self, service_type: str) -> float:
        """Get the rate for a specific service type"""
        rates = {
            'chat': self.chat_rate,
            'voice': self.voice_rate,
            'video': self.video_rate
        }
        return rates.get(service_type, 0.0) or 0.0
