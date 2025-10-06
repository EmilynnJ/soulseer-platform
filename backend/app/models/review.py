from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text, Float, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from ..core.database import Base

class Review(Base):
    __tablename__ = "reviews"

    id = Column(Integer, primary_key=True, index=True)
    
    # Participants
    reviewer_id = Column(Integer, ForeignKey("users.id"), nullable=False)  # Client who left review
    reader_id = Column(Integer, ForeignKey("users.id"), nullable=False)    # Reader being reviewed
    session_id = Column(Integer, ForeignKey("reading_sessions.id"), unique=True, nullable=False)
    
    # Review content
    rating = Column(Integer, nullable=False)  # 1-5 stars
    title = Column(String, nullable=True)
    comment = Column(Text, nullable=True)
    
    # Review categories (optional detailed ratings)
    accuracy_rating = Column(Integer, nullable=True)
    communication_rating = Column(Integer, nullable=True)
    professionalism_rating = Column(Integer, nullable=True)
    
    # Moderation
    is_approved = Column(Boolean, default=True, nullable=False)
    is_featured = Column(Boolean, default=False, nullable=False)
    moderation_notes = Column(Text, nullable=True)
    
    # Reader response
    reader_response = Column(Text, nullable=True)
    reader_response_at = Column(DateTime(timezone=True), nullable=True)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    
    # Relationships
    reviewer = relationship("User", foreign_keys=[reviewer_id], back_populates="reviews_given")
    reader = relationship("User", foreign_keys=[reader_id], back_populates="reviews_received")
    session = relationship("ReadingSession", back_populates="review")
    
    def __repr__(self):
        return f"<Review(id={self.id}, rating={self.rating}, reader_id={self.reader_id})>"
    
    @property
    def overall_rating(self):
        """Calculate overall rating from individual category ratings"""
        ratings = [r for r in [self.accuracy_rating, self.communication_rating, self.professionalism_rating] if r is not None]
        if ratings:
            return sum(ratings) / len(ratings)
        return self.rating
