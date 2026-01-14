from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import upload, embeddings, workflow, chat

app = FastAPI(title="AI Workflow Builder")

# ✅ CORS CONFIG (IMPORTANT)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload.router)
app.include_router(embeddings.router)
app.include_router(workflow.router)
app.include_router(chat.router)

@app.get("/")
def root():
    return {"status": "Backend running"}
