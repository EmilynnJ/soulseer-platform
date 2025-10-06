from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text, Float, ForeignKey, Enum
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
import enum
from ..core.database import Base

class TransactionType(str, enum.Enum):
    DEPOSIT = "deposit"
    PAYMENT = "payment"
    REFUND = "refund"
    PAYOUT = "payout"
    GIFT = "gift"
    COMMISSION = "commission"

class TransactionStatus(str, enum.Enum):
    PENDING = "pending"
    COMPLETED = "completed"
    FAILED = "failed"
    CANCELLED = "cancelled"
    DISPUTED = "disputed"

class PaymentMethod(str, enum.Enum):
    STRIPE = "stripe"
    PAYPAL = "paypal"
    BANK_TRANSFER = "bank_transfer"
    CREDIT_CARD = "credit_card"
    BALANCE = "balance"

class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    transaction_id = Column(String, unique=True, index=True, nullable=False)  # External ID
    
    # User and session
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    session_id = Column(Integer, ForeignKey("reading_sessions.id"), nullable=True)
    
    # Transaction details
    transaction_type = Column(Enum(TransactionType), nullable=False)
    status = Column(Enum(TransactionStatus), default=TransactionStatus.PENDING, nullable=False)
    payment_method = Column(Enum(PaymentMethod), nullable=False)
    
    # Amounts
    amount = Column(Float, nullable=False)
    fee = Column(Float, default=0.0, nullable=False)
    net_amount = Column(Float, nullable=False)
    
    # Currency
    currency = Column(String, default="USD", nullable=False)
    
    # External references
    stripe_payment_intent_id = Column(String, nullable=True)
    stripe_charge_id = Column(String, nullable=True)
    stripe_transfer_id = Column(String, nullable=True)
    
    # Description and metadata
    description = Column(Text, nullable=True)
    metadata = Column(Text, nullable=True)  # JSON string
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    processed_at = Column(DateTime(timezone=True), nullable=True)
    
    # Relationships
    user = relationship("User", back_populates="transactions")
    session = relationship("ReadingSession")
    
    def __repr__(self):
        return f"<Transaction(id={self.id}, type='{self.transaction_type}', amount={self.amount}, status='{self.status}')>"
    
    @property
    def is_completed(self):
        return self.status == TransactionStatus.COMPLETED
    
    @property
    def is_pending(self):
        return self.status == TransactionStatus.PENDING

class StripeAccount(Base):
    __tablename__ = "stripe_accounts"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    
    # Stripe Connect account details
    stripe_account_id = Column(String, unique=True, nullable=False)
    account_type = Column(String, nullable=False)  # express, standard, custom
    
    # Account status
    charges_enabled = Column(Boolean, default=False, nullable=False)
    payouts_enabled = Column(Boolean, default=False, nullable=False)
    details_submitted = Column(Boolean, default=False, nullable=False)
    
    # Requirements
    requirements_pending = Column(Text, nullable=True)  # JSON array
    requirements_past_due = Column(Text, nullable=True)  # JSON array
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    
    # Relationships
    user = relationship("User")
    
    def __repr__(self):
        return f"<StripeAccount(id={self.id}, user_id={self.user_id}, stripe_account_id='{self.stripe_account_id}')>"
    
    @property
    def is_fully_onboarded(self):
        return self.charges_enabled and self.payouts_enabled and self.details_submitted
