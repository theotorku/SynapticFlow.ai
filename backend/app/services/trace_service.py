from app.schemas.trace import TraceCreate
from typing import Dict, Any

class TraceService:
    @staticmethod
    async def log_step(trace: TraceCreate):
        """
        Log a reasoning step to the logs table.
        In production, this would use the Supabase client.
        """
        print(f"[REASONING TRACE] Run {trace.run_id}: {trace.message}")
        if trace.metadata:
            print(f"Metadata: {trace.metadata}")
        # TODO: supabase.table("logs").insert(...)
        return True

trace_service = TraceService()
