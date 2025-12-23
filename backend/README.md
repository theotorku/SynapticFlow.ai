# SynapticFlow Backend ⚙️

The high-performance reasoning engine powering SynapticFlow agents.

## Features
- **FastAPI**: Modern, fast (high-performance) web framework.
- **uv**: Next-generation Python package manager.
- **Security**: JWT token validation for every request.
- **Reasoning Traces**: Structured logging of AI agent thought processes.
- **LangChain Integration**: Built for multi-agent orchestration.

## Setup
```bash
uv sync
uv run uvicorn app.main:app --reload
```

## Testing
```bash
$env:PYTHONPATH="."
uv run pytest
```
