import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export const getEvents = async () => {
    const response = await axios.get(`${BASE_URL}/events`);
    return response.data.data || response.data;
};

export const getEventParticipants = async (eventId) => {
    const response = await axios.get(`${BASE_URL}/events/${eventId}/participants`);
    return response.data.data || response.data;
};

export const createEvent = async (eventData) => {
    const response = await axios.post(`${BASE_URL}/events`, eventData);
    return response.data;
};

export const createParticipant = async (participantData) => {
    const response = await axios.post(`${BASE_URL}/participants`, participantData);
    return response.data;
};

export const registerForEvent = async (eventId, participantId) => {
    const response = await axios.post(`${BASE_URL}/registrations`, {
        event_id: eventId,
        participant_id: participantId,
        status: "pending",
        checked_in: false
    });
    
    return response.data;
};