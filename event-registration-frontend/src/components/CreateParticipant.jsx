import React, { useState } from "react";
import { createParticipant } from "../services/eventService";

function CreateParticipant({ onSuccess }) {
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        email: "",
        city: "",
        interests: ""
    });
    const [status, setStatus] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [generatedId, setGeneratedId] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: name === "age" ? parseInt(value) || "" : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setStatus(null);
        setGeneratedId(null);

        try {
            const formattedData = {
                ...formData,
                interests: formData.interests.split(",").map(i => i.trim()).filter(i => i)
            };
            
            const response = await createParticipant(formattedData);
            
            // Extract ID handling both API formats (data nested or flat)
            const newId = response.data?._id || response._id || response.data?.id;
            setGeneratedId(newId);
            
            setStatus({ type: "success", text: "Participant registered successfully!" });
            setFormData({ name: "", age: "", email: "", city: "", interests: "" });
        } catch (error) {
            setStatus({ type: "error", text: error.response?.data?.detail || "Failed to register participant" });
        } finally {
            setIsLoading(false);
        }
    };

    const copyToClipboard = () => {
        if (generatedId) {
            navigator.clipboard.writeText(generatedId);
            alert("Copied to clipboard!");
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/40">
            <div className="mb-8 text-center">
                <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Join the Community</h2>
                <p className="text-gray-500 mt-2">Create a profile to start registering for events</p>
            </div>

            {status && (
                <div className={`mb-6 p-4 rounded-lg flex items-center ${status.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                    <span className="mr-3 text-xl">{status.type === 'success' ? '✅' : '⚠️'}</span>
                    <span className="font-medium">{status.text}</span>
                </div>
            )}

            {generatedId && (
                <div className="mb-8 p-6 bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 rounded-xl text-center">
                    <p className="text-sm font-medium text-indigo-800 mb-2">Your unique Participant ID is ready!</p>
                    <div className="flex items-center justify-center space-x-3">
                        <code className="px-4 py-2 bg-white rounded-lg text-lg font-mono font-bold text-indigo-600 shadow-sm border border-indigo-100">
                            {generatedId}
                        </code>
                        <button onClick={copyToClipboard} className="p-2 hover:bg-indigo-100 rounded-lg transition-colors text-indigo-600" title="Copy ID">
                            📋
                        </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-3">Save this ID to register for events on the dashboard.</p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                        <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none" placeholder="e.g. Alex Morgan" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                        <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none" placeholder="alex@example.com" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Age</label>
                        <input required type="number" min="1" name="age" value={formData.age} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                        <input required type="text" name="city" value={formData.city} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none" placeholder="e.g. Bangalore" />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Interests (comma separated)</label>
                    <input required type="text" name="interests" value={formData.interests} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none" placeholder="e.g. AI, Web Development, Design" />
                </div>

                <button disabled={isLoading} type="submit" className={`w-full py-4 rounded-xl text-white font-bold text-lg transition-all shadow-lg ${isLoading ? 'bg-green-400 cursor-not-allowed' : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 hover:shadow-emerald-500/30 active:scale-[0.98]'}`}>
                    {isLoading ? "Creating Profile..." : "Create Profile 👤"}
                </button>
            </form>
        </div>
    );
}

export default CreateParticipant;
