import os, time, httpx
from fastapi import FastAPI
from pydantic import BaseModel, Field
from pipeline import CameraPipeline

app = FastAPI(title='Behaviour-only CV Engine')
pipelines = {}
class Observation(BaseModel):
    cameraId: str; zoneId: str; locationLabel: str; signal: str
    confidence: float = Field(ge=0, le=1)
@app.get('/health')
def health(): return {'status':'ok','automaticSos':False}
@app.post('/observe')
async def observe(item: Observation):
    pipeline = pipelines.setdefault(item.cameraId, CameraPipeline(item.cameraId))
    result = pipeline.observe(item.signal, item.confidence, time.time())
    # Only the gateway makes a triage record; neither service can create an SOS.
    payload = {'cameraId':item.cameraId,'zoneId':item.zoneId,'locationLabel':item.locationLabel,'signals':result['signals'],'confidence':item.confidence,'durationSeconds':result['durationSeconds']}
    async with httpx.AsyncClient(timeout=3) as client:
        response = await client.post(f"{os.getenv('GATEWAY_URL','http://localhost:5000')}/api/risk-events", json=payload)
    return {'gatewayStatus':response.status_code,'automaticSosCreated':False,'correlation':result}
