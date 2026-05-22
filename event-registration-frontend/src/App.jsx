import { useEffect, useState } from "react";
import { getEvents, getEventParticipants } from "./services/eventService";
import Sidebar from "./components/Sidebar";
import EventCard from "./components/EventCard";
import CreateEvent from "./components/CreateEvent";
import CreateParticipant from "./components/CreateParticipant";

function App() {
  const [events, setEvents] = useState([]);
  const [activeView, setActiveView] = useState("dashboard");

  // State for Check Participants simple UI
  const [searchEventName, setSearchEventName] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [searchError, setSearchError] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const data = await getEvents();
      setEvents(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEventCreated = () => {
    fetchEvents();
    setActiveView("dashboard");
  };

  const handleSearchParticipants = async (e) => {
    e.preventDefault();
    setSearchError(null);
    setSearchResult(null);

    const event = events.find(ev => ev.title.toLowerCase() === searchEventName.trim().toLowerCase());
    
    if (!event) {
      setSearchError("Event not found. Please check the exact name.");
      return;
    }

    try {
      const data = await getEventParticipants(event._id);
      setSearchResult({ eventTitle: event.title, participants: data });
    } catch (err) {
      setSearchError("Failed to fetch participants from the endpoint.");
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-50">
      {/* Sidebar */}
      <Sidebar activeView={activeView} setActiveView={setActiveView} />

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        {activeView === "dashboard" && (
          <div>
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                Events Dashboard
              </h1>
              <p className="text-gray-500 mt-2">
                Browse upcoming events and register to attend
              </p>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white/70 backdrop-blur-md rounded-xl p-5 border border-white/50 shadow-sm">
                <p className="text-sm text-gray-500 font-medium">Total Events</p>
                <p className="text-3xl font-bold text-indigo-600">{events.length}</p>
              </div>
              <div className="bg-white/70 backdrop-blur-md rounded-xl p-5 border border-white/50 shadow-sm">
                <p className="text-sm text-gray-500 font-medium">Total Seats</p>
                <p className="text-3xl font-bold text-blue-600">
                  {events.reduce((acc, e) => acc + (e.seat_limit || 0), 0)}
                </p>
              </div>
              <div className="bg-white/70 backdrop-blur-md rounded-xl p-5 border border-white/50 shadow-sm">
                <p className="text-sm text-gray-500 font-medium">Available Seats</p>
                <p className="text-3xl font-bold text-emerald-600">
                  {events.reduce((acc, e) => acc + (e.available_seats || 0), 0)}
                </p>
              </div>
            </div>

            {/* Event Cards Grid */}
            {events.length === 0 ? (
              <div className="text-center py-20 bg-white/50 backdrop-blur-md rounded-2xl border border-white/40">
                <p className="text-6xl mb-4">📭</p>
                <p className="text-xl font-semibold text-gray-700">No events yet</p>
                <p className="text-gray-500 mt-2">
                  Click "Create Event" in the sidebar to add your first event!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event, index) => (
                  <EventCard
                    key={event._id || index}
                    event={event}
                    onUpdate={fetchEvents}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeView === "createEvent" && (
          <div>
            <div className="mb-8">
              <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                Create Event
              </h1>
              <p className="text-gray-500 mt-2">
                Set up a new workshop or tech session
              </p>
            </div>
            <CreateEvent onSuccess={handleEventCreated} />
          </div>
        )}

        {activeView === "addParticipant" && (
          <div>
            <div className="mb-8">
              <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                Add Participant
              </h1>
              <p className="text-gray-500 mt-2">
                Register a new person to the system
              </p>
            </div>
            <CreateParticipant />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;