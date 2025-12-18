from sqlalchemy import Column, Integer, String, ForeignKey, JSON, DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.db.base import Base

class Brand(Base):
    __tablename__ = "brands"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    owner_id = Column(Integer, ForeignKey("users.id"))
    logo_url = Column(String)
    brand_kit = Column(JSON) # e.g. {"colors": ["#000000"], "fonts": "Inter"}
    default_tone = Column(String, default="professional")
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    owner = relationship("User", back_populates="brands")
    reels = relationship("Reel", back_populates="brand")
