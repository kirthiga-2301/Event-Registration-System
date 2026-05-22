from fastapi import APIRouter, HTTPException, Query
from app.models.participant_model import Participant

router = APIRouter()


@router.post("/participants")
async def create_participant(participant: Participant):

    await participant.insert()

    return {
        "success": True,
        "message": "Participant created successfully",
        "data": participant
    }


@router.get("/participants/{participant_id}")
async def get_participant(participant_id: str):

    participant = await Participant.get(participant_id)

    if not participant:
        raise HTTPException(
            status_code=404,
            detail="Participant not found"
        )

    return {
        "success": True,
        "message": "Participant fetched successfully",
        "data": participant
    }


@router.get("/participants")
async def get_participants(city: str = Query(None)):

    if city:

        participants = await Participant.find(
            Participant.city == city
        ).to_list()

        return {
            "success": True,
            "message": f"Participants from {city}",
            "data": participants
        }

    participants = await Participant.find_all().to_list()

    return {
        "success": True,
        "message": "All participants fetched successfully",
        "data": participants
    }


@router.patch("/participants/{participant_id}")
async def update_participant_city(
    participant_id: str,
    city: str
):

    participant = await Participant.get(participant_id)

    if not participant:
        raise HTTPException(
            status_code=404,
            detail="Participant not found"
        )

    participant.city = city

    await participant.save()

    return {
        "success": True,
        "message": "Participant city updated successfully",
        "data": participant
    }