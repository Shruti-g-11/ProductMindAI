"""
Pydantic schemas for request/response validation
This module will contain Pydantic models for API schemas
"""
from pydantic import BaseModel

class HealthCheck(BaseModel):
    """Health check response schema"""
    message: str
    status: str
    version: str
