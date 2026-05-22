from fastapi import APIRouter, HTTPException
from app.models.feedback_model import Feedback
from app.models.participant_model import Participant
from app.models.event_model import Event

router = APIRouter(
    prefix="/feedback",
    tags=["Feedback"]
)

@router.post("/")
async def add_feedback(feedback_data: Feedback):
    
    # Validate if participant exists
    participant = await Participant.get(feedback_data.participant_id)
    if not participant:
        raise HTTPException(status_code=404, detail="Participant not found")
        
    # Validate if event exists
    event = await Event.get(feedback_data.event_id)
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    feedback = Feedback(**feedback_data.dict())
    await feedback.insert()

    return {
        "success": True,
        "message": "Feedback added successfully",
        "data": feedback
    }

@router.get("/")
async def get_feedbacks():
    feedbacks = await Feedback.find_all().to_list()
    return {
        "success": True,
        "message": "Feedback list fetched successfully",
        "data": feedbacks
    }

@router.get("/{feedback_id}")
async def get_feedback(feedback_id: str):
    feedback = await Feedback.get(feedback_id)
    if not feedback:
        raise HTTPException(status_code=404, detail="Feedback not found")
        
    return {
        "success": True,
        "message": "Feedback found",
        "data": feedback
    }

@router.delete("/{feedback_id}")
async def delete_feedback(feedback_id: str):
    feedback = await Feedback.get(feedback_id)
    if not feedback:
        raise HTTPException(status_code=404, detail="Feedback not found")
        
    await feedback.delete()
    return {
        "success": True,
        "message": "Feedback deleted successfully"
    }
