import uuid
from sqlalchemy import Column, Integer, String, ForeignKey, Enum, DateTime, Float
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import UUID
from app.db.base import Base

class Reel(Base):
    __tablename__ = "reels"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    brand_id = Column(Integer, ForeignKey("brands.id"))
    platform = Column(String, default="instagram")
    goal = Column(String, nullable=False) # awareness, sales, etc
    tone = Column(String)
    status = Column(String, default="processing") # processing, editing, completed, failed
    progress = Column(Integer, default=0)
    
    video_url = Column(String)
    virality_score = Column(Float)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    brand = relationship("Brand", back_populates="reels")
