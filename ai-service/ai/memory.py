"""
Conversation memory — keeps short-term chat history per session.
"""
from collections import defaultdict, deque

# session_id -> deque of {role, content}
_memory: dict[str, deque] = defaultdict(lambda: deque(maxlen=10))


def add_message(session_id: str, role: str, content: str):
    _memory[session_id].append({"role": role, "content": content})


def get_history(session_id: str) -> list[dict]:
    return list(_memory[session_id])


def clear_session(session_id: str):
    _memory[session_id].clear()


def format_history_for_prompt(session_id: str) -> str:
    history = get_history(session_id)
    if not history:
        return ""
    lines = []
    for msg in history:
        role = "User" if msg["role"] == "user" else "Assistant"
        lines.append(f"{role}: {msg['content']}")
    return "\n".join(lines)
