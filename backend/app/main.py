from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddlwware

app = FastAPI(
    title="AI",
    description="Multi-Agent AI Collaboration Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddlwware,
    allow_origns=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=[""],
    allow_headers=[""]
)

@app.get("/")
async def root():
    return {
        "name": "AI",
        "status": "online",
        "message": "AI Collaboration Platform is running"
    }
    
@app.get("/health")
async def health():
    return {
        "status": "healthy"
    }