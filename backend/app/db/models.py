from sqlalchemy import Column, Integer, String, Text

from app.db.database import Base


class Workflow(Base):
    __tablename__ = "workflows"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    definition_json = Column(Text, nullable=False)
