import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
import os
from dotenv import load_dotenv
from app.models.event_model import Event
from app.models.participant_model import Participant

async def main():
    load_dotenv(dotenv_path="app/.env")
    MONGO_URL = os.getenv("MONGO_URL")
    client = AsyncIOMotorClient(MONGO_URL)
    db = client["event_registration_db"]
    await init_beanie(database=db, document_models=[Event, Participant])

    # 1. Fix the duplicate event
    events = await Event.find_all().to_list()
    if len(events) >= 2:
        event_to_change = events[1]
        event_to_change.title = "React Masterclass"
        event_to_change.speaker_name = "Kirthiga"
        event_to_change.topics = ["React", "TailwindCSS"]
        await event_to_change.save()
        print("Successfully updated the second event.")

    # 2. Create a dummy participant for the user to copy-paste
    # Check if we already have one
    participants = await Participant.find_all().to_list()
    if not participants:
        dummy_p = Participant(
            name="Test User",
            age=25,
            email="test@example.com",
            city="Chennai",
            interests=["Technology", "Coding"]
        )
        await dummy_p.insert()
        print(f"Created new participant. ID: {dummy_p.id}")
    else:
        print(f"Found existing participant. ID: {participants[0].id}")

if __name__ == "__main__":
    asyncio.run(main())
