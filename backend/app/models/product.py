from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text, Float, ForeignKey, Enum, JSON
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
import enum
from ..core.database import Base

class ProductType(str, enum.Enum):
    DIGITAL = "digital"
    PHYSICAL = "physical"
    SERVICE = "service"

class ProductStatus(str, enum.Enum):
    DRAFT = "draft"
    ACTIVE = "active"
    INACTIVE = "inactive"
    ARCHIVED = "archived"

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    
    # Product details
    name = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    short_description = Column(String, nullable=True)
    
    # Creator
    creator_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    # Product type and category
    product_type = Column(Enum(ProductType), nullable=False)
    category = Column(String, nullable=False)  # Tarot Spreads, Meditation, Crystals, etc.
    tags = Column(JSON, nullable=True)  # List of tags
    
    # Pricing
    price = Column(Float, nullable=False)
    compare_at_price = Column(Float, nullable=True)  # Original price for discounts
    currency = Column(String, default="USD", nullable=False)
    
    # Inventory (for physical products)
    track_inventory = Column(Boolean, default=False, nullable=False)
    inventory_quantity = Column(Integer, default=0, nullable=False)
    allow_backorder = Column(Boolean, default=False, nullable=False)
    
    # Digital content (for digital products)
    file_url = Column(String, nullable=True)
    file_size = Column(Integer, nullable=True)  # bytes
    file_type = Column(String, nullable=True)  # pdf, mp3, zip, etc.
    download_limit = Column(Integer, nullable=True)  # max downloads per purchase
    
    # Media
    images = Column(JSON, nullable=True)  # List of image URLs
    preview_url = Column(String, nullable=True)  # Preview/sample
    
    # SEO and metadata
    slug = Column(String, unique=True, nullable=True)
    meta_title = Column(String, nullable=True)
    meta_description = Column(Text, nullable=True)
    
    # Status and visibility
    status = Column(Enum(ProductStatus), default=ProductStatus.DRAFT, nullable=False)
    is_featured = Column(Boolean, default=False, nullable=False)
    requires_shipping = Column(Boolean, default=False, nullable=False)
    
    # Statistics
    view_count = Column(Integer, default=0, nullable=False)
    purchase_count = Column(Integer, default=0, nullable=False)
    total_revenue = Column(Float, default=0.0, nullable=False)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    published_at = Column(DateTime(timezone=True), nullable=True)
    
    # Relationships
    creator = relationship("User")
    orders = relationship("OrderItem", back_populates="product")
    reviews = relationship("ProductReview", back_populates="product")
    
    def __repr__(self):
        return f"<Product(id={self.id}, name='{self.name}', type='{self.product_type}')>"
    
    @property
    def is_available(self):
        if self.status != ProductStatus.ACTIVE:
            return False
        if self.track_inventory and self.inventory_quantity <= 0 and not self.allow_backorder:
            return False
        return True
    
    @property
    def discount_percentage(self):
        if self.compare_at_price and self.compare_at_price > self.price:
            return int(((self.compare_at_price - self.price) / self.compare_at_price) * 100)
        return 0

class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    order_number = Column(String, unique=True, nullable=False)
    
    # Customer
    customer_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    
    # Order totals
    subtotal = Column(Float, nullable=False)
    tax_amount = Column(Float, default=0.0, nullable=False)
    shipping_amount = Column(Float, default=0.0, nullable=False)
    discount_amount = Column(Float, default=0.0, nullable=False)
    total_amount = Column(Float, nullable=False)
    
    # Currency
    currency = Column(String, default="USD", nullable=False)
    
    # Status
    status = Column(String, default="pending", nullable=False)  # pending, paid, shipped, delivered, cancelled
    
    # Payment
    payment_status = Column(String, default="pending", nullable=False)
    payment_method = Column(String, nullable=True)
    stripe_payment_intent_id = Column(String, nullable=True)
    
    # Shipping (for physical products)
    shipping_address = Column(JSON, nullable=True)
    tracking_number = Column(String, nullable=True)
    shipped_at = Column(DateTime(timezone=True), nullable=True)
    delivered_at = Column(DateTime(timezone=True), nullable=True)
    
    # Notes
    customer_notes = Column(Text, nullable=True)
    admin_notes = Column(Text, nullable=True)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    
    # Relationships
    customer = relationship("User")
    items = relationship("OrderItem", back_populates="order")
    
    def __repr__(self):
        return f"<Order(id={self.id}, order_number='{self.order_number}', total={self.total_amount})>"

class OrderItem(Base):
    __tablename__ = "order_items"

    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, ForeignKey("orders.id"), nullable=False)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    
    # Item details
    quantity = Column(Integer, nullable=False)
    unit_price = Column(Float, nullable=False)
    total_price = Column(Float, nullable=False)
    
    # Product snapshot (in case product changes)
    product_name = Column(String, nullable=False)
    product_description = Column(Text, nullable=True)
    
    # Digital delivery
    download_url = Column(String, nullable=True)
    download_count = Column(Integer, default=0, nullable=False)
    download_expires_at = Column(DateTime(timezone=True), nullable=True)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    
    # Relationships
    order = relationship("Order", back_populates="items")
    product = relationship("Product", back_populates="orders")
    
    def __repr__(self):
        return f"<OrderItem(id={self.id}, product='{self.product_name}', quantity={self.quantity})>"

class ProductReview(Base):
    __tablename__ = "product_reviews"

    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    reviewer_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    order_item_id = Column(Integer, ForeignKey("order_items.id"), nullable=True)  # Verified purchase
    
    # Review content
    rating = Column(Integer, nullable=False)  # 1-5 stars
    title = Column(String, nullable=True)
    comment = Column(Text, nullable=True)
    
    # Verification
    is_verified_purchase = Column(Boolean, default=False, nullable=False)
    
    # Moderation
    is_approved = Column(Boolean, default=True, nullable=False)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    
    # Relationships
    product = relationship("Product", back_populates="reviews")
    reviewer = relationship("User")
    order_item = relationship("OrderItem")
    
    def __repr__(self):
        return f"<ProductReview(id={self.id}, product_id={self.product_id}, rating={self.rating})>"
