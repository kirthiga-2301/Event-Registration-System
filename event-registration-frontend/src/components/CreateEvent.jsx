import React, { useState } from "react";
import { createEvent } from "../services/eventService";

function CreateEvent({ onSuccess }) {
    const [formData, setFormData] = useState({
        title: "",
        speaker_name: "",
        date: "",
        location: "",
        topics: "",
        seat_limit: 10,
        available_seats: 10
    });
    const [status, setStatus] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: name === "seat_limit" || name === "available_seats" ? parseInt(value) || 0 : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setStatus(null);

        try {
            const formattedData = {
                ...formData,
                topics: formData.topics.split(",").map(t => t.trim()).filter(t => t),
                available_seats: formData.seat_limit // initialize available seats to limit
            };
            
            await createEvent(formattedData);
            setStatus({ type: "success", text: "Event created successfully!" });
            setFormData({ title: "", speaker_name: "", date: "", location: "", topics: "", seat_limit: 10, available_seats: 10 });
            if (onSuccess) setTimeout(onSuccess, 1500);
        } catch (error) {
            setStatus({ type: "error", text: error.response?.data?.detail || "Failed to create event" });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/40">
            <div className="mb-8 text-center">
                <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Host a New Event</h2>
                <p className="text-gray-500 mt-2">Fill in the details to launch your next session</p>
            </div>

            {status && (
                <div className={`mb-6 p-4 rounded-lg flex items-center ${status.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                    <span className="mr-3 text-xl">{status.type === 'success' ? '✅' : '⚠️'}</span>
                    <span className="font-medium">{status.text}</span>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Event Title</label>
                        <input required type="text" name="title" value={formData.title} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none" placeholder="e.g. Next.js Masterclass" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Speaker Name</label>
                        <input required type="text" name="speaker_name" value={formData.speaker_name} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none" placeholder="e.g. John Doe" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                        <input required type="date" name="date" value={formData.date} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                        <input required type="text" name="location" value={formData.location} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none" placeholder="e.g. Virtual or Chennai" />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Topics (comma separated)</label>
                    <input required type="text" name="topics" value={formData.topics} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none" placeholder="e.g. React, Tailwind, API" />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Total Seat Limit</label>
                    <input required type="number" min="1" name="seat_limit" value={formData.seat_limit} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none" />
                </div>

                <button disabled={isLoading} type="submit" className={`w-full py-4 rounded-xl text-white font-bold text-lg transition-all shadow-lg ${isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-gradient-to-r from-indigo-600 to-blue-500 hover:from-indigo-700 hover:to-blue-600 hover:shadow-indigo-500/30 active:scale-[0.98]'}`}>
                    {isLoading ? "Creating Event..." : "Launch Event 🚀"}
                </button>
            </form>
        </div>
    );
}

export default CreateEvent;
