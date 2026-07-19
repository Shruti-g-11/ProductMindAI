"""
ProductMind AI FastAPI Application
Main entry point for the backend server
"""
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize FastAPI app
app = FastAPI(
    title="ProductMind AI API",
    description="Backend API for ProductMind AI - Product Insights Platform",
    version="1.0.0"
)

# Configure CORS
ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://localhost:5173",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5175",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check endpoint
@app.get("/")
async def health_check():
    """API health check endpoint"""
    return {
        "message": "ProductMind API Running",
        "status": "ok",
        "version": "1.0.0"
    }

# Root redirect
@app.get("/api")
async def api_root():
    """API root endpoint"""
    return {
        "message": "ProductMind API Running",
        "endpoints": {
            "health": "GET /",
            "docs": "GET /docs",
            "redoc": "GET /redoc"
        }
    }

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("BACKEND_PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
