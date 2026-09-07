from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from pipeline import run_research_pipeline, run_research_pipeline_stream
import json
import asyncio

app = FastAPI(
    title="Multi-Agent Research System API",
    description="AI-powered multi-agent research API with live streaming",
    version="1.0.0"
)

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Schema
class ResearchRequest(BaseModel):
    topic: str

# Response Schema
class ResearchResponse(BaseModel):
    search_result: str
    reader_result: str
    report: str
    feedback: str

@app.get("/")
def root():
    return {
        "status": "online",
        "system": "Multi-Agent Research System API",
        "endpoints": {
            "POST /research": "Run research pipeline and return complete report",
            "GET /research/stream?topic=...": "Stream live agent steps via Server-Sent Events (SSE)"
        }
    }

# Standard post research endpoint
@app.post("/research", response_model=ResearchResponse)
def research(request: ResearchRequest):
    try:
        result = run_research_pipeline(request.topic)
        return ResearchResponse(
            search_result=result['search_result'],
            reader_result=result['reader_result'],
            report=result['report'],
            feedback=result['feedback']
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Streaming SSE endpoint for real-time agent visualization
@app.get("/research/stream")
async def research_stream(topic: str):
    def event_generator():
        for event in run_research_pipeline_stream(topic):
            yield f"data: {json.dumps(event)}\n\n"
    
    return StreamingResponse(event_generator(), media_type="text/event-stream")