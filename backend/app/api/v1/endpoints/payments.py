from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.orm import Session
from typing import Dict, Any, Optional
import stripe
import uuid
from datetime import datetime

from ....core.database import get_db
from ....core.auth import get_current_user, require_reader
from ....core.config import settings
from ....models import User, Transaction, StripeAccount, ReadingSession, TransactionType, TransactionStatus, PaymentMethod
from ....schemas.payment import PaymentIntentCreate, PaymentIntentResponse, BalanceResponse, TransactionResponse

# Initialize Stripe
stripe.api_key = settings.STRIPE_SECRET_KEY

router = APIRouter()

@router.post("/create-payment-intent", response_model=PaymentIntentResponse)
async def create_payment_intent(
    payment_data: PaymentIntentCreate,
    current_user: Dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a Stripe payment intent for adding funds to user balance"""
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
    
    try:
        # Create payment intent with Stripe
        intent = stripe.PaymentIntent.create(
            amount=int(payment_data.amount * 100),  # Convert to cents
            currency=payment_data.currency.lower(),
            customer=user.stripe_customer_id if hasattr(user, 'stripe_customer_id') else None,
            metadata={
                "user_id": str(user.id),
                "type": "balance_deposit"
            }
        )
        
        # Create transaction record
        transaction = Transaction(
            transaction_id=intent.id,
            user_id=user.id,
            transaction_type=TransactionType.DEPOSIT,
            status=TransactionStatus.PENDING,
            payment_method=PaymentMethod.STRIPE,
            amount=payment_data.amount,
            net_amount=payment_data.amount,
            currency=payment_data.currency,
            description=f"Add ${payment_data.amount} to account balance",
            stripe_payment_intent_id=intent.id
        )
        
        db.add(transaction)
        db.commit()
        
        return PaymentIntentResponse(
            client_secret=intent.client_secret,
            payment_intent_id=intent.id,
            amount=payment_data.amount,
            currency=payment_data.currency
        )
        
    except stripe.error.StripeError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Stripe error: {str(e)}"
        )

@router.post("/confirm-payment")
async def confirm_payment(
    payment_intent_id: str,
    current_user: Dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Confirm payment and update user balance"""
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
    
    # Find transaction
    transaction = db.query(Transaction).filter(
        Transaction.stripe_payment_intent_id == payment_intent_id,
        Transaction.user_id == user.id
    ).first()
    
    if not transaction:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Transaction not found"
        )
    
    try:
        # Retrieve payment intent from Stripe
        intent = stripe.PaymentIntent.retrieve(payment_intent_id)
        
        if intent.status == "succeeded":
            # Update transaction status
            transaction.status = TransactionStatus.COMPLETED
            transaction.processed_at = datetime.utcnow()
            
            # Update user balance
            user.balance += transaction.amount
            
            db.commit()
            
            return {"status": "success", "new_balance": user.balance}
        else:
            return {"status": "pending", "payment_status": intent.status}
            
    except stripe.error.StripeError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Stripe error: {str(e)}"
        )

@router.post("/create-connect-account")
async def create_connect_account(
    current_user: Dict = Depends(require_reader),
    db: Session = Depends(get_db)
):
    """Create a Stripe Connect account for a reader"""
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
    
    # Check if user already has a Stripe account
    existing_account = db.query(StripeAccount).filter(StripeAccount.user_id == user.id).first()
    if existing_account:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User already has a Stripe Connect account"
        )
    
    try:
        # Create Stripe Connect account
        account = stripe.Account.create(
            type="express",
            country="US",  # Default to US, can be made configurable
            email=user.email,
            capabilities={
                "card_payments": {"requested": True},
                "transfers": {"requested": True},
            },
            business_type="individual",
            metadata={
                "user_id": str(user.id),
                "platform": "soulseer"
            }
        )
        
        # Save account to database
        stripe_account = StripeAccount(
            user_id=user.id,
            stripe_account_id=account.id,
            account_type="express",
            charges_enabled=account.charges_enabled,
            payouts_enabled=account.payouts_enabled,
            details_submitted=account.details_submitted
        )
        
        db.add(stripe_account)
        db.commit()
        
        # Create account link for onboarding
        account_link = stripe.AccountLink.create(
            account=account.id,
            refresh_url=f"{settings.FRONTEND_URL}/reader/stripe/refresh",
            return_url=f"{settings.FRONTEND_URL}/reader/stripe/return",
            type="account_onboarding",
        )
        
        return {
            "account_id": account.id,
            "onboarding_url": account_link.url
        }
        
    except stripe.error.StripeError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Stripe error: {str(e)}"
        )

@router.get("/connect-account-status")
async def get_connect_account_status(
    current_user: Dict = Depends(require_reader),
    db: Session = Depends(get_db)
):
    """Get Stripe Connect account status for current reader"""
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
    
    stripe_account = db.query(StripeAccount).filter(StripeAccount.user_id == user.id).first()
    if not stripe_account:
        return {"has_account": False}
    
    try:
        # Get latest account status from Stripe
        account = stripe.Account.retrieve(stripe_account.stripe_account_id)
        
        # Update local record
        stripe_account.charges_enabled = account.charges_enabled
        stripe_account.payouts_enabled = account.payouts_enabled
        stripe_account.details_submitted = account.details_submitted
        
        if hasattr(account, 'requirements'):
            stripe_account.requirements_pending = str(account.requirements.pending_verification)
            stripe_account.requirements_past_due = str(account.requirements.past_due)
        
        db.commit()
        
        return {
            "has_account": True,
            "account_id": stripe_account.stripe_account_id,
            "charges_enabled": stripe_account.charges_enabled,
            "payouts_enabled": stripe_account.payouts_enabled,
            "details_submitted": stripe_account.details_submitted,
            "fully_onboarded": stripe_account.is_fully_onboarded,
            "requirements_pending": stripe_account.requirements_pending,
            "requirements_past_due": stripe_account.requirements_past_due
        }
        
    except stripe.error.StripeError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Stripe error: {str(e)}"
        )

@router.post("/process-session-payment")
async def process_session_payment(
    session_id: str,
    current_user: Dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Process payment for a completed reading session"""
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
    
    # Get session
    session = db.query(ReadingSession).filter(ReadingSession.session_id == session_id).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Session not found"
        )
    
    # Verify user is the client
    if session.client_id != user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized for this session"
        )
    
    # Check if payment already processed
    existing_payment = db.query(Transaction).filter(
        Transaction.session_id == session.id,
        Transaction.transaction_type == TransactionType.PAYMENT,
        Transaction.status == TransactionStatus.COMPLETED
    ).first()
    
    if existing_payment:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Session already paid"
        )
    
    # Calculate total cost
    total_cost = session.calculate_cost()
    
    # Check user balance
    if user.balance < total_cost:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Insufficient balance"
        )
    
    # Get reader's Stripe account
    reader_stripe_account = db.query(StripeAccount).filter(StripeAccount.user_id == session.reader_id).first()
    if not reader_stripe_account or not reader_stripe_account.is_fully_onboarded:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Reader payment account not configured"
        )
    
    try:
        # Calculate platform fee (30%)
        platform_fee = total_cost * 0.30
        reader_amount = total_cost * 0.70
        
        # Create transfer to reader
        transfer = stripe.Transfer.create(
            amount=int(reader_amount * 100),  # Convert to cents
            currency="usd",
            destination=reader_stripe_account.stripe_account_id,
            metadata={
                "session_id": session.session_id,
                "client_id": str(session.client_id),
                "reader_id": str(session.reader_id)
            }
        )
        
        # Deduct from client balance
        user.balance -= total_cost
        
        # Create payment transaction
        payment_transaction = Transaction(
            transaction_id=str(uuid.uuid4()),
            user_id=user.id,
            session_id=session.id,
            transaction_type=TransactionType.PAYMENT,
            status=TransactionStatus.COMPLETED,
            payment_method=PaymentMethod.BALANCE,
            amount=total_cost,
            net_amount=total_cost,
            currency="USD",
            description=f"Payment for reading session {session.session_id}",
            stripe_transfer_id=transfer.id,
            processed_at=datetime.utcnow()
        )
        
        # Create commission transaction
        commission_transaction = Transaction(
            transaction_id=str(uuid.uuid4()),
            user_id=session.reader_id,
            session_id=session.id,
            transaction_type=TransactionType.COMMISSION,
            status=TransactionStatus.COMPLETED,
            payment_method=PaymentMethod.STRIPE,
            amount=reader_amount,
            fee=platform_fee,
            net_amount=reader_amount,
            currency="USD",
            description=f"Earnings from reading session {session.session_id}",
            stripe_transfer_id=transfer.id,
            processed_at=datetime.utcnow()
        )
        
        db.add(payment_transaction)
        db.add(commission_transaction)
        
        # Update reader earnings
        reader = db.query(User).filter(User.id == session.reader_id).first()
        if reader and reader.reader_profile:
            reader.reader_profile.total_earnings += reader_amount
            reader.reader_profile.pending_payout += reader_amount
        
        db.commit()
        
        return {
            "status": "success",
            "amount_paid": total_cost,
            "reader_amount": reader_amount,
            "platform_fee": platform_fee,
            "new_balance": user.balance
        }
        
    except stripe.error.StripeError as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Payment processing failed: {str(e)}"
        )

@router.get("/balance", response_model=BalanceResponse)
async def get_user_balance(
    current_user: Dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get current user's account balance"""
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
    
    return BalanceResponse(
        balance=user.balance,
        currency="USD"
    )

@router.get("/transactions", response_model=List[TransactionResponse])
async def get_user_transactions(
    skip: int = 0,
    limit: int = 50,
    current_user: Dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get user's transaction history"""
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
    
    transactions = db.query(Transaction).filter(
        Transaction.user_id == user.id
    ).order_by(Transaction.created_at.desc()).offset(skip).limit(limit).all()
    
    return transactions

@router.post("/webhook")
async def stripe_webhook(request: Request, db: Session = Depends(get_db)):
    """Handle Stripe webhooks"""
    payload = await request.body()
    sig_header = request.headers.get('stripe-signature')
    
    try:
        event = stripe.Webhook.construct_event(
            payload, sig_header, settings.STRIPE_WEBHOOK_SECRET
        )
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid payload")
    except stripe.error.SignatureVerificationError:
        raise HTTPException(status_code=400, detail="Invalid signature")
    
    # Handle the event
    if event['type'] == 'payment_intent.succeeded':
        payment_intent = event['data']['object']
        
        # Update transaction status
        transaction = db.query(Transaction).filter(
            Transaction.stripe_payment_intent_id == payment_intent['id']
        ).first()
        
        if transaction:
            transaction.status = TransactionStatus.COMPLETED
            transaction.processed_at = datetime.utcnow()
            
            # Update user balance for deposits
            if transaction.transaction_type == TransactionType.DEPOSIT:
                user = db.query(User).filter(User.id == transaction.user_id).first()
                if user:
                    user.balance += transaction.amount
            
            db.commit()
    
    elif event['type'] == 'account.updated':
        account = event['data']['object']
        
        # Update Stripe account status
        stripe_account = db.query(StripeAccount).filter(
            StripeAccount.stripe_account_id == account['id']
        ).first()
        
        if stripe_account:
            stripe_account.charges_enabled = account['charges_enabled']
            stripe_account.payouts_enabled = account['payouts_enabled']
            stripe_account.details_submitted = account['details_submitted']
            db.commit()
    
    return {"status": "success"}
