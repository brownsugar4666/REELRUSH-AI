from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.ext.asyncio import AsyncSession
from pydantic import BaseModel
from typing import Optional
from app.db.session import get_db
from app.models.reel import Reel
from app.models.brand import Brand
from app.tasks.reel_tasks import simulate_reel_processing
import uuid

router = APIRouter()

class ReelCreate(BaseModel):
    brand_name: str
    topic: str
    goal: str
    platform: str = "instagram"
    tone: Optional[str] = "viral"

@router.post("/", status_code=201)
async def create_reel(
    reel_in: ReelCreate, 
    background_tasks: BackgroundTasks,
    db: AsyncSession = Depends(get_db)
):
    # 1. Create or Get Brand
    new_brand = Brand(name=reel_in.brand_name, owner_id=None) 
    db.add(new_brand)
    await db.flush() 
    
    # 2. Create Reel
    new_reel = Reel(
        brand_id=new_brand.id,
        platform=reel_in.platform,
        goal=reel_in.goal,
        tone=reel_in.tone,
        status="processing",
        progress=10
    )
    db.add(new_reel)
    await db.commit()
    await db.refresh(new_reel)
    
    # 3. Trigger Background Task
    background_tasks.add_task(simulate_reel_processing, new_reel.id)
    
    return {"reel_id": str(new_reel.id), "status": new_reel.status}

@router.get("/{id}")
async def get_reel(id: str, db: AsyncSession = Depends(get_db)):
    # Parse UUID
    try:
        reel_uuid = uuid.UUID(id)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid UUID")
        
    reel = await db.get(Reel, reel_uuid)
    if not reel:
        raise HTTPException(status_code=404, detail="Reel not found")
    return {
        "id": str(reel.id), 
        "status": reel.status, 
        "progress": reel.progress, 
        "result": reel.video_url,
        "virality_score": reel.virality_score
    }
