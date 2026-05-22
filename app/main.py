from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.routes.event_routes import router as event_router
from app.routes.participant_routes import router as participant_router
from app.routes.registration_routes import router as registration_router
from app.routes.feedback_routes import router as feedback_router
from app.database import init_db

@asynccontextmanager
async def lifespan(app: FastAPI):
    print("Connecting to MongoDB... ⏳")
    await init_db()
    print("MongoDB Connected Successfully! 🎉")
    yield

app = FastAPI(title="Event Registration System", lifespan=lifespan)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(event_router)
app.include_router(participant_router)
app.include_router(registration_router)
app.include_router(feedback_router)


@app.get("/")
def home():
    return {"message": "Event Registration System Running"}