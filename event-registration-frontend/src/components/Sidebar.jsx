import React from "react";

function Sidebar({ activeView, setActiveView }) {
    const navItems = [
        { id: "dashboard", label: "Events Dashboard", icon: "📊" },
        { id: "createEvent", label: "Create Event", icon: "✨" },
        { id: "addParticipant", label: "Add Participant", icon: "👤" },
    ];

    return (
        <aside className="w-64 bg-gray-900 text-white flex flex-col h-screen fixed top-0 left-0 shadow-2xl">
            <div className="p-6 text-center border-b border-gray-800">
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
                    EventSync
                </h2>
                <p className="text-gray-400 text-xs mt-1 tracking-widest uppercase">Admin Portal</p>
            </div>
            
            <nav className="flex-1 px-4 py-6 space-y-2">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveView(item.id)}
                        className={`w-full flex items-center px-4 py-3 rounded-lg transition-all duration-200 text-sm font-medium ${
                            activeView === item.id
                                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                                : "text-gray-400 hover:bg-gray-800 hover:text-white"
                        }`}
                    >
                        <span className="mr-3 text-lg">{item.icon}</span>
                        {item.label}
                    </button>
                ))}
            </nav>
            
            <div className="p-4 border-t border-gray-800">
                <div className="flex items-center px-4 py-2 bg-gray-800 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-sm font-bold shadow-inner">
                        A
                    </div>
                    <div className="ml-3">
                        <p className="text-sm font-medium">Admin User</p>
                        <p className="text-xs text-green-400">Online</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;
