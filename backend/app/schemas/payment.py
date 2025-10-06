from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from ..models.transaction import TransactionType, TransactionStatus, PaymentMethod

class PaymentIntentCreate(BaseModel):
    amount: float
    currency: str = "USD"

class PaymentIntentResponse(BaseModel):
    client_secret: str
    payment_intent_id: str
    amount: float
    currency: str

class BalanceResponse(BaseModel):
    balance: float
    currency: str

class TransactionResponse(BaseModel):
    id: int
    transaction_id: str
    transaction_type: TransactionType
    status: TransactionStatus
    payment_method: PaymentMethod
    amount: float
    fee: float
    net_amount: float
    currency: str
    description: Optional[str] = None
    created_at: datetime
    processed_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True

class StripeAccountResponse(BaseModel):
    has_account: bool
    account_id: Optional[str] = None
    charges_enabled: bool = False
    payouts_enabled: bool = False
    details_submitted: bool = False
    fully_onboarded: bool = False
    requirements_pending: Optional[str] = None
    requirements_past_due: Optional[str] = None

class SessionPaymentRequest(BaseModel):
    session_id: str

class SessionPaymentResponse(BaseModel):
    status: str
    amount_paid: float
    reader_amount: float
    platform_fee: float
    new_balance: float
