import { useState } from "react";
import { registerForEvent } from "../services/eventService";

function EventCard({ event, onUpdate }) {
    const [participantId, setParticipantId] = useState("");
    const [isRegistering, setIsRegistering] = useState(false);
    const [statusMessage, setStatusMessage] = useState(null);
    const [showInput, setShowInput] = useState(false);

    const seatsFull = event.available_seats === 0;

    const handleRegister = async () => {
        if (!showInput) {
            setShowInput(true);
            return;
        }

        if (!participantId.trim()) {
            setStatusMessage({ type: "error", text: "Please enter your Participant ID" });
            return;
        }

        setIsRegistering(true);
        setStatusMessage(null);

        try {
            const response = await registerForEvent(event._id, participantId.trim());

            if (response.data?.status === "waitlisted") {
                setStatusMessage({ type: "warning", text: "⏳ Waitlisted — Seats are full" });
            } else {
                setStatusMessage({ type: "success", text: "✅ Registered Successfully!" });
            }

            if (onUpdate) onUpdate();
            setShowInput(false);
            setParticipantId("");
        } catch (error) {
            const errorMsg = error.response?.data?.detail || "Registration failed. Already registered?";
            setStatusMessage({ type: "error", text: errorMsg });
        } finally {
            setIsRegistering(false);
        }
    };

    const handleCancel = () => {
        setShowInput(false);
        setParticipantId("");
        setStatusMessage(null);
    };

    return (
        <div className="group bg-white/70 backdrop-blur-md rounded-2xl shadow-md border border-white/50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full">
            {/* Color strip at top */}
            <div className={`h-1.5 w-full ${seatsFull ? "bg-gradient-to-r from-red-400 to-pink-500" : "bg-gradient-to-r from-indigo-500 to-blue-500"}`}></div>

            <div className="p-6 flex flex-col flex-grow">
                {/* Title & Speaker */}
                <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-indigo-700 transition-colors">
                    {event.title}
                </h3>
                
                <p className="text-sm text-gray-500 mb-4">
                    🎤 <span className="font-medium text-gray-700">{event.speaker_name}</span>
                </p>

                {/* Topic Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {event.topics?.map((topic, i) => (
                        <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100">
                            {topic}
                        </span>
                    ))}
                </div>

                {/* Details */}
                <div className="space-y-1.5 text-sm text-gray-600 mb-4">
                    <p>📍 {event.location}</p>
                    <p>📅 {event.date}</p>
                </div>

                {/* Seat Badge */}
                <div className="mb-4">
                    <span className={`inline-flex items-center text-xs font-bold px-3 py-1.5 rounded-full ${
                        seatsFull
                            ? "bg-red-50 text-red-600 border border-red-100"
                            : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                    }`}>
                        {seatsFull ? "🔴" : "🟢"} {event.available_seats} / {event.seat_limit} Seats
                    </span>
                </div>

                {/* Status Message */}
                {statusMessage && (
                    <div className={`mb-4 p-3 rounded-xl text-sm font-medium ${
                        statusMessage.type === "success" ? "bg-green-50 text-green-700 border border-green-200" :
                        statusMessage.type === "warning" ? "bg-amber-50 text-amber-700 border border-amber-200" :
                        "bg-red-50 text-red-700 border border-red-200"
                    }`}>
                        {statusMessage.text}
                    </div>
                )}

                {/* Registration Input */}
                {showInput && (
                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Paste your Participant ID here"
                            value={participantId}
                            onChange={(e) => setParticipantId(e.target.value)}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all"
                        />
                    </div>
                )}

                <div className="mt-auto"></div>

                {/* Action Buttons */}
                <div className="flex gap-2 mt-4">
                    {showInput ? (
                        <>
                            <button
                                onClick={handleCancel}
                                className="flex-1 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleRegister}
                                disabled={isRegistering}
                                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-all shadow-md ${
                                    isRegistering
                                        ? "bg-indigo-400 cursor-not-allowed"
                                        : "bg-gradient-to-r from-indigo-600 to-blue-500 hover:from-indigo-700 hover:to-blue-600 hover:shadow-lg active:scale-[0.97]"
                                }`}
                            >
                                {isRegistering ? "Registering..." : "Confirm"}
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={handleRegister}
                            className="w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all shadow-md bg-gradient-to-r from-indigo-600 to-blue-500 hover:from-indigo-700 hover:to-blue-600 hover:shadow-lg active:scale-[0.97]"
                        >
                            Register Now
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default EventCard;