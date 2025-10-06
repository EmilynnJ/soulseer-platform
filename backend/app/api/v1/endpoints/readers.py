from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import and_, or_
from typing import List, Dict, Any, Optional
from datetime import datetime

from ....core.database import get_db
from ....core.auth import get_current_user, require_admin, require_reader
from ....models import User, ReaderProfile, UserRole, Review
from ....schemas.reader import ReaderProfileResponse, ReaderProfileCreate, ReaderProfileUpdate, ReaderSearchResponse

router = APIRouter()

@router.get("/", response_model=List[ReaderSearchResponse])
async def get_readers(
    skip: int = 0,
    limit: int = 20,
    online_only: bool = False,
    available_only: bool = True,
    specialties: Optional[str] = Query(None, description="Comma-separated list of specialties"),
    min_rating: Optional[float] = Query(None, ge=1, le=5),
    max_rate: Optional[float] = Query(None, gt=0),
    service_type: Optional[str] = Query(None, description="chat, voice, or video"),
    db: Session = Depends(get_db)
):
    """Get list of readers with filtering options"""
    query = db.query(ReaderProfile).join(User).filter(
        User.role == UserRole.READER,
        ReaderProfile.is_approved == True
    )
    
    if online_only:
        query = query.filter(ReaderProfile.is_online == True)
    
    if available_only:
        query = query.filter(ReaderProfile.is_available == True)
    
    if min_rating:
        query = query.filter(ReaderProfile.average_rating >= min_rating)
    
    if specialties:
        specialty_list = [s.strip() for s in specialties.split(",")]
        # Filter by specialties (assuming specialties is stored as JSON array)
        for specialty in specialty_list:
            query = query.filter(ReaderProfile.specialties.contains([specialty]))
    
    if max_rate and service_type:
        if service_type == "chat":
            query = query.filter(ReaderProfile.chat_rate <= max_rate)
        elif service_type == "voice":
            query = query.filter(ReaderProfile.voice_rate <= max_rate)
        elif service_type == "video":
            query = query.filter(ReaderProfile.video_rate <= max_rate)
    
    readers = query.offset(skip).limit(limit).all()
    
    # Convert to response format with user data
    result = []
    for reader in readers:
        reader_data = ReaderSearchResponse(
            id=reader.id,
            user_id=reader.user_id,
            name=reader.user.full_name,
            title=reader.title,
            avatar_url=reader.user.avatar_url,
            specialties=reader.specialties or [],
            description=reader.description,
            years_experience=reader.years_experience,
            chat_rate=reader.chat_rate,
            voice_rate=reader.voice_rate,
            video_rate=reader.video_rate,
            is_online=reader.is_online,
            is_available=reader.is_available,
            average_rating=reader.average_rating,
            total_reviews=reader.total_reviews,
            total_readings=reader.total_readings
        )
        result.append(reader_data)
    
    return result

@router.get("/{reader_id}", response_model=ReaderProfileResponse)
async def get_reader(
    reader_id: int,
    db: Session = Depends(get_db)
):
    """Get reader profile by ID"""
    reader = db.query(ReaderProfile).filter(ReaderProfile.id == reader_id).first()
    
    if not reader:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Reader not found"
        )
    
    if not reader.is_approved:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Reader profile not available"
        )
    
    return reader

@router.post("/", response_model=ReaderProfileResponse)
async def create_reader_profile(
    profile_data: ReaderProfileCreate,
    current_user: Dict = Depends(require_admin),
    db: Session = Depends(get_db)
):
    """Create a new reader profile (admin only)"""
    # Check if user exists and is not already a reader
    user = db.query(User).filter(User.id == profile_data.user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    existing_profile = db.query(ReaderProfile).filter(ReaderProfile.user_id == profile_data.user_id).first()
    if existing_profile:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User already has a reader profile"
        )
    
    # Update user role to reader
    user.role = UserRole.READER
    
    # Create reader profile
    profile = ReaderProfile(**profile_data.dict())
    db.add(profile)
    db.commit()
    db.refresh(profile)
    
    return profile

@router.put("/me", response_model=ReaderProfileResponse)
async def update_my_reader_profile(
    profile_update: ReaderProfileUpdate,
    current_user: Dict = Depends(require_reader),
    db: Session = Depends(get_db)
):
    """Update current reader's profile"""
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
    
    profile = db.query(ReaderProfile).filter(ReaderProfile.user_id == user.id).first()
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Reader profile not found"
        )
    
    # Update profile fields
    update_data = profile_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(profile, field, value)
    
    db.commit()
    db.refresh(profile)
    
    return profile

@router.get("/me/profile", response_model=ReaderProfileResponse)
async def get_my_reader_profile(
    current_user: Dict = Depends(require_reader),
    db: Session = Depends(get_db)
):
    """Get current reader's profile"""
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
    
    profile = db.query(ReaderProfile).filter(ReaderProfile.user_id == user.id).first()
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Reader profile not found"
        )
    
    return profile

@router.post("/me/online")
async def set_online_status(
    is_online: bool,
    current_user: Dict = Depends(require_reader),
    db: Session = Depends(get_db)
):
    """Set reader online/offline status"""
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
    
    profile = db.query(ReaderProfile).filter(ReaderProfile.user_id == user.id).first()
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Reader profile not found"
        )
    
    profile.is_online = is_online
    if is_online:
        profile.last_online = datetime.utcnow()
    
    db.commit()
    
    return {"status": "online" if is_online else "offline"}

@router.get("/{reader_id}/reviews")
async def get_reader_reviews(
    reader_id: int,
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db)
):
    """Get reviews for a specific reader"""
    reader = db.query(ReaderProfile).filter(ReaderProfile.id == reader_id).first()
    if not reader:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Reader not found"
        )
    
    reviews = db.query(Review).filter(
        Review.reader_id == reader.user_id,
        Review.is_approved == True
    ).offset(skip).limit(limit).all()
    
    return reviews

@router.get("/me/earnings")
async def get_reader_earnings(
    current_user: Dict = Depends(require_reader),
    db: Session = Depends(get_db)
):
    """Get current reader's earnings summary"""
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
    
    profile = db.query(ReaderProfile).filter(ReaderProfile.user_id == user.id).first()
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Reader profile not found"
        )
    
    return {
        "total_earnings": profile.total_earnings,
        "pending_payout": profile.pending_payout,
        "total_readings": profile.total_readings,
        "total_minutes": profile.total_minutes,
        "average_rating": profile.average_rating,
        "total_reviews": profile.total_reviews
    }

@router.put("/{reader_id}/approve")
async def approve_reader(
    reader_id: int,
    current_user: Dict = Depends(require_admin),
    db: Session = Depends(get_db)
):
    """Approve a reader profile (admin only)"""
    reader = db.query(ReaderProfile).filter(ReaderProfile.id == reader_id).first()
    if not reader:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Reader not found"
        )
    
    reader.is_approved = True
    db.commit()
    
    return {"message": "Reader approved successfully"}
