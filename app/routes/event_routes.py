from fastapi import APIRouter, HTTPException, Query
from typing import Optional
from app.models.event_model import Event
from app.models.registration_model import Registration
from app.models.feedback_model import Feedback
from app.models.participant_model import Participant

router = APIRouter()


# CREATE EVENT
@router.post("/events")
async def create_event(event_data: Event):

    event = Event(**event_data.dict())

    await event.insert()

    return {
        "success": True,
        "message": "Event created successfully",
        "data": event
    }


# GET ALL EVENTS
@router.get("/events")
async def get_events():

    events = await Event.find_all().to_list()

    return {
        "success": True,
        "message": "Events fetched successfully",
        "data": events
    }


# GET SINGLE EVENT
@router.get("/events/{event_id}")
async def get_event(event_id: str):

    event = await Event.get(event_id)

    if not event:

        raise HTTPException(
            status_code=404,
            detail="Event not found"
        )

    return {
        "success": True,
        "message": "Event fetched successfully",
        "data": event
    }

# UPDATE EVENT
@router.put("/events/{event_id}")
async def update_event(event_id: str, event_data: dict):
    event = await Event.get(event_id)
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
        
    for key, value in event_data.items():
        setattr(event, key, value)
        
    await event.save()
    return {"success": True, "data": event}


# GET EVENT SUMMARY
@router.get("/events/{event_id}/summary")
async def get_event_summary(event_id: str):
    
    event = await Event.get(event_id)
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
        
    # Get registrations
    registrations = await Registration.find(Registration.event_id == event_id).to_list()
    
    total_registrations = len(registrations)
    waitlist_count = sum(1 for reg in registrations if reg.status == "waitlisted")
    checked_in_participants = sum(1 for reg in registrations if reg.checked_in)
    
    # Get feedback
    feedbacks = await Feedback.find(Feedback.event_id == event_id).to_list()
    
    average_feedback_rating = 0
    if feedbacks:
        average_feedback_rating = sum(fb.rating for fb in feedbacks) / len(feedbacks)
        
    return {
        "success": True,
        "message": "Event summary fetched successfully",
        "data": {
            "event_title": event.title,
            "total_registrations": total_registrations,
            "checked_in_participants": checked_in_participants,
            "waitlist_count": waitlist_count,
            "available_seats": event.available_seats,
            "average_feedback_rating": round(average_feedback_rating, 2)
        }
    }


# GET EVENT PARTICIPANTS
@router.get("/events/{event_id}/participants")
async def get_event_participants(
    event_id: str, 
    city: Optional[str] = Query(None, description="Filter participants by city")
):
    event = await Event.get(event_id)
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
        
    # Get all registrations for this event
    registrations = await Registration.find(Registration.event_id == event_id).to_list()
    
    participants_data = []
    for reg in registrations:
        participant = await Participant.get(reg.participant_id)
        if participant:
            # Apply city filter if provided
            if city and participant.city.lower() != city.lower():
                continue
                
            participants_data.append({
                "participant_id": participant.id,
                "name": participant.name,
                "email": participant.email,
                "city": participant.city,
                "status": reg.status,
                "checked_in": reg.checked_in
            })
            
    return {
        "success": True,
        "message": "Event participants fetched successfully",
        "data": participants_data
    }