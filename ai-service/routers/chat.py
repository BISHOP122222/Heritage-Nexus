"""
Main chat router — POST /chat
Orchestrates RAG retrieval, relationship reasoning, prompt building, and Ollama generation.
"""
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from database import get_db
from models import User, Relative
from rag import indexer
from reasoning import relationship as rel_engine
from ai import ollama_client, prompt_builder, memory as mem
from config import MAX_CONTEXT_CHUNKS
from datetime import date

router = APIRouter()


class ChatRequest(BaseModel):
    user_id: str
    message: str
    session_id: str = "default"
    child_mode: bool = False
    voice_mode: bool = False


class ChatResponse(BaseModel):
    answer: str
    session_id: str
    source: str = "ai"  # 'ai' | 'system'


def _compute_relationship_block(message: str, db: Session, user_relative_id: str, graph: dict) -> str:
    """Try to detect if the user is asking about a relationship and compute it using the cached graph."""
    if not user_relative_id:
        return ""

    mentioned = []
    msg_lower = message.lower()
    
    # Use the pre-built graph to avoid DB hits. O(N) search over in-memory strings is vastly faster.
    for r_id, r_data in graph.items():
        if r_id == user_relative_id:
            continue
            
        full = r_data["name"].lower()
        first = r_data["firstName"].lower()
        
        if first in msg_lower or full in msg_lower:
            mentioned.append(r_data)

    if not mentioned:
        return ""

    results = []
    for r_data in mentioned[:3]:  # limit to 3 mentions
        rel = rel_engine.find_relationship_path(graph, user_relative_id, r_data["id"])
        results.append(f"According to our records, {r_data['name']} is {rel}.")
    return "\n".join(results)


from fastapi.responses import StreamingResponse
import json

@router.post("/chat")
async def chat(req: ChatRequest, db: Session = Depends(get_db)):
    # 1. Load user
    user = db.query(User).filter(User.id == req.user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    user_name = user.name or "User"
    user_dob = None
    user_relative_id = user.relativeId

    if user_relative_id:
        user_relative = db.query(Relative).filter(Relative.id == user_relative_id).first()
        if user_relative and user_relative.dateOfBirth:
            user_dob = user_relative.dateOfBirth.strftime("%B %d, %Y")

    # 2. RAG retrieval
    rag_results = indexer.retrieve(req.message, top_k=MAX_CONTEXT_CHUNKS)

    # 3. Relationship reasoning
    graph = rel_engine.build_graph(db)
    rel_block = _compute_relationship_block(req.message, db, user_relative_id, graph)

    # 4. Conversation history
    history_text = mem.format_history_for_prompt(req.session_id)

    # 5. Build prompts
    system_prompt = prompt_builder.build_system_prompt(
        child_mode=req.child_mode,
        voice_mode=req.voice_mode
    )
    user_prompt = prompt_builder.build_user_prompt(
        message=req.message,
        user_name=user_name,
        user_dob=user_dob,
        rag_context=rag_results,
        relationship_info=rel_block,
        history=history_text,
    )

    # 6. Generate with Ollama -> Stream
    mem.add_message(req.session_id, "user", req.message)
    
    async def sse_generator():
        full_answer = ""
        stream_gen = await ollama_client.generate(prompt=user_prompt, system=system_prompt, stream=True)
        
        async for chunk in stream_gen:
            full_answer += chunk
            # Yield SSE format
            yield f"data: {json.dumps({'chunk': chunk})}\n\n"
            
        # Update memory after full generation
        mem.add_message(req.session_id, "assistant", full_answer)
        # End stream
        yield f"data: [DONE]\n\n"

    return StreamingResponse(sse_generator(), media_type="text/event-stream")
