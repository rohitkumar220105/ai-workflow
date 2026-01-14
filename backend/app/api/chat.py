from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(tags=["chat"])


class ChatRequest(BaseModel):
    message: str
    context: dict | None = None


@router.post("/chat")
def chat(payload: ChatRequest):
    # Placeholder: connect to your LLM implementation in app/core/llm.py
    return {
        "reply": f"Echo: {payload.message}",
        "context": payload.context,
    }
