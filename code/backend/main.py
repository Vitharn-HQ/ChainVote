from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="ChainVote API", version="1.0.0")

@app.middleware("http")
async def mark_demo(request, call_next):
    response = await call_next(request)
    response.headers["X-Vitharn-Demo"] = "synthetic"
    return response


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173", "http://127.0.0.1:4173", "http://localhost:4173"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Proposal(BaseModel):
    id: int
    title: str
    description: str
    votes: int
    status: str
    end_date: str
    created_at: str

class Vote(BaseModel):
    proposal_id: int
    voter_id: str
    vote_hash: str
    timestamp: str

class BlockchainRecord(BaseModel):
    block_hash: str
    proposal_id: int
    vote_count: int
    timestamp: str

@app.get("/")
async def root():
    return {"message": "ChainVote API - Transparent Governance Voting (synthetic demo)", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/proposals", response_model=List[Proposal])
async def get_proposals():
    proposals = [
        {"id": 1, "title": "Community Park Renovation", "description": "Allocate funds for park upgrades", "votes": 452, "status": "active", "end_date": "2024-02-01", "created_at": "2024-01-15T10:00:00"},
        {"id": 2, "title": "Solar Panel Initiative", "description": "Install solar panels on public buildings", "votes": 678, "status": "active", "end_date": "2024-02-15", "created_at": "2024-01-15T10:00:00"},
        {"id": 3, "title": "Traffic Safety Measures", "description": "Implement new traffic calming measures", "votes": 234, "status": "completed", "end_date": "2024-01-20", "created_at": "2024-01-10T10:00:00"},
        {"id": 4, "title": "Library Expansion", "description": "Expand local library facilities", "votes": 567, "status": "active", "end_date": "2024-02-28", "created_at": "2024-01-15T10:00:00"},
    ]
    return proposals

@app.get("/api/proposals/{proposal_id}", response_model=Proposal)
async def get_proposal(proposal_id: int):
    proposals = await get_proposals()
    for proposal in proposals:
        if proposal["id"] == proposal_id:
            return proposal
    raise HTTPException(status_code=404, detail="Proposal not found")

@app.post("/api/proposals", response_model=Proposal)
async def create_proposal(proposal: dict):
    return Proposal(
        id=random.randint(1000, 9999),
        title=proposal.get("title", ""),
        description=proposal.get("description", ""),
        votes=0,
        status="active",
        end_date=proposal.get("end_date", ""),
        created_at=datetime.now().isoformat()
    )

@app.post("/api/vote")
async def cast_vote(vote: Vote):
    proposal = await get_proposal(vote.proposal_id)
    if proposal["status"] != "active":
        raise HTTPException(status_code=409, detail="Sample proposal is closed")
    return {
        "message": "Demo vote only; no real ballot",
        "vote_hash": vote.vote_hash,
        "block_height": random.randint(10000, 20000),
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/blockchain/records", response_model=List[BlockchainRecord])
async def get_blockchain_records():
    records = []
    for i in range(10):
        records.append(BlockchainRecord(
            block_hash=f"0x{random.getrandbits(256):064x}",
            proposal_id=random.randint(1, 4),
            vote_count=random.randint(100, 1000),
            timestamp=datetime.now().isoformat()
        ))
    return records

@app.get("/api/analytics")
async def get_analytics():
    return {
        "total_proposals": 4,
        "total_votes": 1931,
        "active_proposals": 3,
        "participation_rate": 0.67,
        "blocks_mined": 15234
    }

@app.get("/api/proposals/{proposal_id}/verify")
async def verify_proposal(proposal_id: int):
    await get_proposal(proposal_id)
    return {
        "proposal_id": proposal_id,
        "verified": False,
        "simulation": True,
        "blockchain_hash": f"0x{random.getrandbits(256):064x}",
        "verification_timestamp": datetime.now().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
