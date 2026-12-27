
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import agents, models, tasks, conversations, health


app = FastAPI(
    title="AI",
    description="Multi-Agent AI Collaboration Platform",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


app.include_router(agents.router, prefix="/api/v1")
app.include_router(models.router, prefix="/api/v1")
app.include_router(tasks.router, prefix="/api/v1")
app.include_router(conversations.router, prefix="/api/v1")
app.include_router(health.router, prefix="/api/v1")


@app.get("/")
async def root():
    return {
        "name": "AI",
        "status": "online",
        "message": "AI Collaboration Platform is running"
    }


@app.get("/health")
async def health_check():
    return {
        "status": "healthy"
    }
