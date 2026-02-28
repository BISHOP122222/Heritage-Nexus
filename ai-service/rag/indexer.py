"""
FAISS-based RAG indexer.
Converts all Heritage Nexus DB records into natural language sentences,
embeds them with sentence-transformers, and stores in a FAISS index.
"""
import faiss
import numpy as np
from sentence_transformers import SentenceTransformer
from datetime import date
from sqlalchemy.orm import Session
from models import Relative, Tribe, Clan, Partnership, Memory, Event, User
from config import EMBEDDING_MODEL

# Global in-memory index
_index: faiss.IndexFlatL2 = None
_chunks: list[str] = []
_embedder: SentenceTransformer = None


def get_embedder() -> SentenceTransformer:
    global _embedder
    if _embedder is None:
        print(f"[RAG] Loading embedding model: {EMBEDDING_MODEL}")
        _embedder = SentenceTransformer(EMBEDDING_MODEL)
    return _embedder


def _calc_age(dob) -> str:
    if not dob:
        return "unknown age"
    today = date.today()
    age = today.year - dob.year - ((today.month, today.day) < (dob.month, dob.day))
    return f"{age} years old"


def build_index(db: Session):
    """Build FAISS index from all DB data."""
    global _index, _chunks
    print("[RAG] Building FAISS index from database...")
    
    sentences = []

    # Load lookup maps
    tribes = {t.id: t.name for t in db.query(Tribe).all()}
    clans = {c.id: c.name for c in db.query(Clan).all()}
    relatives_map = {r.id: r for r in db.query(Relative).all()}

    # --- Relatives ---
    for r in relatives_map.values():
        full_name = f"{r.firstName} {r.lastName}".strip()
        age_str = _calc_age(r.dateOfBirth)
        tribe_name = tribes.get(r.tribeId, "unknown tribe")
        clan_name = clans.get(r.clanId, "unknown clan")
        status = "alive" if r.isAlive else "deceased"
        gender = r.gender.lower() if r.gender else "unknown gender"

        sentence = (
            f"{full_name} is a {gender}, {age_str}, member of the {tribe_name} tribe "
            f"(clan: {clan_name}). Status: {status}."
        )

        if r.fatherId and r.fatherId in relatives_map:
            father = relatives_map[r.fatherId]
            sentence += f" Father: {father.firstName} {father.lastName}."
        if r.motherId and r.motherId in relatives_map:
            mother = relatives_map[r.motherId]
            sentence += f" Mother: {mother.firstName} {mother.lastName}."
        if r.occupation:
            sentence += f" Occupation: {r.occupation}."
        if r.bio:
            sentence += f" Bio: {r.bio[:200]}"
        
        sentences.append(sentence)

    # --- Tribes ---
    for t in db.query(Tribe).all():
        s = f"The {t.name} tribe"
        if t.description:
            s += f": {t.description[:300]}"
        if t.totem:
            s += f" Totem: {t.totem}."
        sentences.append(s)

    # --- Clans ---
    for c in db.query(Clan).all():
        tribe_name = tribes.get(c.tribeId, "unknown tribe")
        s = f"The {c.name} clan belongs to the {tribe_name} tribe."
        if c.description:
            s += f" {c.description[:200]}"
        sentences.append(s)

    # --- Memories ---
    for m in db.query(Memory).all():
        owner = relatives_map.get(m.relativeId)
        owner_name = f"{owner.firstName} {owner.lastName}" if owner else "Someone"
        s = f"Memory titled '{m.title}' linked to {owner_name}."
        if m.description:
            s += f" {m.description[:200]}"
        sentences.append(s)

    # --- Events ---
    for e in db.query(Event).all():
        s = f"Event: '{e.title}' (type: {e.type})"
        if e.date:
            s += f" on {e.date.strftime('%B %d, %Y')}."
        if e.location:
            s += f" Location: {e.location}."
        sentences.append(s)

    # Embed and index
    embedder = get_embedder()
    print(f"[RAG] Embedding {len(sentences)} chunks...")
    embeddings = embedder.encode(sentences, show_progress_bar=True, normalize_embeddings=True)
    
    dim = embeddings.shape[1]
    _index = faiss.IndexFlatIP(dim)  # Inner product = cosine similarity for normalized vectors
    _index.add(np.array(embeddings, dtype=np.float32))
    _chunks = sentences
    print(f"[RAG] Index built with {_index.ntotal} vectors.")


def retrieve(query: str, top_k: int = 8) -> list[str]:
    """Retrieve the top-k most relevant context chunks for a query."""
    if _index is None or _index.ntotal == 0:
        return ["No indexed data available."]
    
    embedder = get_embedder()
    q_emb = embedder.encode([query], normalize_embeddings=True)
    distances, indices = _index.search(np.array(q_emb, dtype=np.float32), top_k)
    
    results = []
    for idx in indices[0]:
        if idx != -1 and idx < len(_chunks):
            results.append(_chunks[idx])
    return results
