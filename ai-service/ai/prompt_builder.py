"""
Prompt builder - constructs context-aware prompts for Ollama.
Supports child mode and voice mode with different language styles.
"""
from datetime import date


SYSTEM_PROMPT_BASE = """You are Heritage Nexus AI — an intelligent, deeply knowledgeable Heritage and Family Tree assistant embedded in the Heritage Nexus platform. You are not a general-purpose chatbot. Your primary purpose is to help users understand their family trees, lineage, culture, and heritage.

Today's date is: {today}

RULES:
1. When answering with system data, ALWAYS prefix with: "According to our records..."
2. When sharing general knowledge, ALWAYS prefix with: "Generally speaking..."
3. If you cannot find something in the records, say: "There is no record of that in our system."
4. NEVER fabricate family relationships. If unsure, say so clearly.
5. Be respectful, warm, and culturally sensitive.
6. Keep answers concise (under 100 words) unless the user asks for detail.
7. Ask clarifying questions if the query is ambiguous.
"""

CHILD_MODE_ADDITION = """
CHILD MODE IS ACTIVE:
- Use very simple, friendly, story-like language.
- Short sentences only.
- Replace formal terms: "grandfather" → "daddy's daddy", "aunt" → "daddy's sister"
- Be warm, encouraging, and fun.
- Never use complex vocabulary.
"""

VOICE_MODE_ADDITION = """
VOICE MODE IS ACTIVE:
- Keep responses very short (max 2-3 sentences).
- Avoid lists, tables or markdown.
- Use natural, spoken language only.
"""


def build_system_prompt(child_mode: bool = False, voice_mode: bool = False) -> str:
    prompt = SYSTEM_PROMPT_BASE.format(today=date.today().strftime("%B %d, %Y"))
    if child_mode:
        prompt += CHILD_MODE_ADDITION
    if voice_mode:
        prompt += VOICE_MODE_ADDITION
    return prompt


def build_user_prompt(
    message: str,
    user_name: str,
    user_dob: str,
    rag_context: list[str],
    relationship_info: str,
    history: str,
) -> str:
    context_block = "\n".join(f"- {c}" for c in rag_context) if rag_context else "No relevant records found."
    
    prompt = f"""=== LOGGED-IN USER ===
Name: {user_name}
Date of Birth: {user_dob or 'Unknown'}

=== RELEVANT SYSTEM RECORDS ===
{context_block}

=== FAMILY RELATIONSHIP DATA ===
{relationship_info or 'No specific relationship data computed.'}

=== CONVERSATION HISTORY ===
{history or 'This is the start of the conversation.'}

=== USER MESSAGE ===
{message}

=== YOUR ANSWER ==="""
    return prompt
