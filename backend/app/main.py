from fastapi import FastAPI, Depends, HTTPException, Security
from fastapi.middleware.cors import CORSMiddleware
from pydantic_settings import BaseSettings
from typing import List, Optional, Dict, Any
import os
from dotenv import load_dotenv
from app.core.auth import get_current_user

load_dotenv()

class Settings(BaseSettings):
    app_name: str = "SynapticFlow API"
    supabase_url: str = os.getenv("SUPABASE_URL", "")
    supabase_key: str = os.getenv("SUPABASE_KEY", "")
    openai_api_key: str = os.getenv("OPENAI_API_KEY", "")

    class Config:
        env_file = ".env"

settings = Settings()

app = FastAPI(title=settings.app_name)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with specific frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to SynapticFlow API", "status": "online"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

# Workflow routes (Skeletons)
@app.get("/api/v1/workflows")
async def list_workflows(user: Dict[str, Any] = Depends(get_current_user)):
    # TODO: Implement Supabase fetch for specific user
    return []

@app.post("/api/v1/workflows")
async def create_workflow(workflow: dict, user: Dict[str, Any] = Depends(get_current_user)):
    # TODO: Implement Natural Language parsing with LangChain
    # Use user context for multi-tenancy
    return {"message": "Workflow creation initialized", "user_id": user.get("sub")}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
