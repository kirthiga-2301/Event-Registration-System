import pymongo
from bson import ObjectId
import os

client = pymongo.MongoClient("mongodb+srv://kirthiga:mypassword123@cluster0.2vr0uja.mongodb.net/?appName=Cluster0")
db = client["event_registration_db"]

# Get the second event
events = list(db.Event.find())
if len(events) >= 2:
    event_id = events[1]["_id"]
    db.Event.update_one({"_id": event_id}, {"$set": {"title": "React Masterclass", "speaker_name": "Kirthiga", "topics": ["React", "TailwindCSS"]}})
    print("Updated event successfully!")
else:
    print("No second event found.")
