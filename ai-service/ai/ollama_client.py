"""
Ollama API client wrapper.
Sends prompts to the local Ollama instance and streams/returns responses.
"""
import json
import httpx
from typing import AsyncGenerator, Union
from config import OLLAMA_URL, OLLAMA_MODEL


async def generate(prompt: str, system: str = "", stream: bool = False) -> Union[str, AsyncGenerator[str, None]]:
    payload = {
        "model": OLLAMA_MODEL,
        "prompt": prompt,
        "system": system,
        "stream": stream,
        "options": {
            "temperature": 0.3,
            "top_p": 0.9,
            "num_predict": 512,
        }
    }
    
    if not stream:
        async with httpx.AsyncClient(timeout=300.0) as client:
            response = await client.post(f"{OLLAMA_URL}/api/generate", json=payload)
            response.raise_for_status()
            data = response.json()
            return data.get("response", "").strip()
            
    # Streaming implementation
    async def stream_generator() -> AsyncGenerator[str, None]:
        async with httpx.AsyncClient(timeout=300.0) as client:
            async with client.stream("POST", f"{OLLAMA_URL}/api/generate", json=payload) as response:
                response.raise_for_status()
                async for line in response.aiter_lines():
                    if not line:
                        continue
                    try:
                        data = json.loads(line)
                        if "response" in data:
                            yield data["response"]
                    except json.JSONDecodeError:
                        pass
                        
    return stream_generator()


async def check_health() -> bool:
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            r = await client.get(f"{OLLAMA_URL}/api/tags")
            return r.status_code == 200
    except Exception:
        return False
