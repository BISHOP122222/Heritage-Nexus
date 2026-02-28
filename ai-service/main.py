"""
Heritage Nexus AI Service — Main FastAPI Application
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from database import SessionLocal
from rag.indexer import build_index
from routers import chat, voice, admin
from config import FRONTEND_URL

# Build RAG index on startup
@asynccontextmanager
async def lifespan(app: FastAPI):
    print("[AI Service] Starting up — building knowledge index...")
    db = SessionLocal()
    try:
        build_index(db)
    finally:
        db.close()
    print("[AI Service] Ready to serve.")
    yield
    print("[AI Service] Shutting down.")


app = FastAPI(
    title="Heritage Nexus AI Service",
    description="Production-level AI-powered Heritage & Family Tree Intelligent Assistant",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL, "http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat.router, tags=["Chat"])
app.include_router(voice.router, tags=["Voice"])
app.include_router(admin.router, tags=["Admin"])


@app.get("/")
async def root():
    return {"service": "Heritage Nexus AI", "status": "running", "version": "1.0.0"}
