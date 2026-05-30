from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from .db.session import engine
from .db.base import Base
from .db.models import models # Import models here
import os

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Fake Internship & Scam Detector API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Internship Scam Detector API is running"}

# Include routers
from .api.v1.endpoints import auth, scan, reports, stats, chat
app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(scan.router, prefix="/api/v1/scan", tags=["scan"])
app.include_router(reports.router, prefix="/api/v1/reports", tags=["reports"])
app.include_router(stats.router, prefix="/api/v1/stats", tags=["stats"])
app.include_router(chat.router, prefix="/api/v1/chat", tags=["chat"])
