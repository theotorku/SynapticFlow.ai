from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime

class ReasoningStep(BaseModel):
    step_name: str
    thought: str
    action: Optional[str] = None
    observation: Optional[str] = None
    timestamp: datetime = datetime.now()

class RunTrace(BaseModel):
    run_id: str
    workflow_id: str
    steps: List[ReasoningStep] = []
    metadata: Dict[str, Any] = {}

class TraceCreate(BaseModel):
    run_id: str
    message: str
    metadata: Optional[Dict[str, Any]] = None
