"""
Speech-to-text using OpenAI Whisper (runs locally, no API key needed).
"""
import whisper
import tempfile
import os

_model = None

def get_model():
    global _model
    if _model is None:
        print("[Voice] Loading Whisper base model...")
        _model = whisper.load_model("base")
    return _model


def transcribe_audio(audio_bytes: bytes, filename: str = "audio.webm") -> str:
    """Transcribe audio bytes to text using local Whisper model."""
    model = get_model()
    
    with tempfile.NamedTemporaryFile(delete=False, suffix=os.path.splitext(filename)[1]) as tmp:
        tmp.write(audio_bytes)
        tmp_path = tmp.name
    
    try:
        result = model.transcribe(tmp_path, language="en")
        return result["text"].strip()
    finally:
        os.unlink(tmp_path)
