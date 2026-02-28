"""
Admin router — POST /admin/reindex
Triggers a rebuild of the FAISS index from the current database state.
"""
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from database import get_db
from rag import indexer

router = APIRouter()


class IndexResponse(BaseModel):
    status: str
    chunks: int


@router.post("/admin/reindex", response_model=IndexResponse)
async def reindex(db: Session = Depends(get_db)):
    indexer.build_index(db)
    return IndexResponse(status="success", chunks=len(indexer._chunks))


@router.get("/admin/health")
async def health():
    from ai.ollama_client import check_health
    ollama_ok = await check_health()
    return {
        "status": "running",
        "ollama": "connected" if ollama_ok else "disconnected",
        "index_size": len(indexer._chunks)
    }
