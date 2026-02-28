"""
Voice router — POST /voice/transcribe
Accepts audio file upload and returns transcribed text.
"""
from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
from voice.stt import transcribe_audio

router = APIRouter()


class TranscriptionResponse(BaseModel):
    text: str


@router.post("/voice/transcribe", response_model=TranscriptionResponse)
async def transcribe(audio: UploadFile = File(...)):
    if not audio.filename:
        raise HTTPException(status_code=400, detail="No audio file provided")
    
    content = await audio.read()
    if len(content) == 0:
        raise HTTPException(status_code=400, detail="Audio file is empty")
    
    try:
        text = transcribe_audio(content, filename=audio.filename)
        return TranscriptionResponse(text=text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Transcription failed: {str(e)}")
