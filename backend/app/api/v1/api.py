from fastapi import APIRouter
from .endpoints import auth, users, readers, sessions, payments, streams, products, admin

api_router = APIRouter()

# Include all endpoint routers
api_router.include_router(auth.router, prefix="/auth", tags=["authentication"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(readers.router, prefix="/readers", tags=["readers"])
api_router.include_router(sessions.router, prefix="/sessions", tags=["reading-sessions"])
api_router.include_router(payments.router, prefix="/payments", tags=["payments"])
api_router.include_router(streams.router, prefix="/streams", tags=["live-streams"])
api_router.include_router(products.router, prefix="/products", tags=["marketplace"])
api_router.include_router(admin.router, prefix="/admin", tags=["admin"])
