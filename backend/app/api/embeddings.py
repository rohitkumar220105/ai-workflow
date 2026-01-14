from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(tags=["embeddings"])


class EmbeddingRequest(BaseModel):
    text: str


@router.post("/embeddings")
def embeddings(payload: EmbeddingRequest):
    # Placeholder: replace with real embeddings provider.
    return {"vector": [0.0, 0.0, 0.0], "text": payload.text}
