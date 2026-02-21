import React, { useState, useEffect } from "react";
import CreateTicketModal from "./components/CreateTicketModal";

// Helper function to calculate relative time
const getRelativeTime = (timestamp) => {
  if (!timestamp) return "";
  const now = Date.now();
  const diffInSeconds = Math.floor((now - timestamp) / 1000);
  
  if (diffInSeconds < 60) return "Just now";
  
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes} min ago`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
};

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [toastMessage, setToastMessage] = useState("");
  const [activities, setActivities] = useState([
    {
      id: 1,
      title: "Server Latency in US-East",
      reportedBy: "Sarah Miller",
      createdAt: Date.now() - 2 * 60 * 60 * 1000, // 2 hours ago
      priority: "critical"
    },
    {
      id: 2,
      title: "Update API Documentation",
      reportedBy: "Documentation Team",
      createdAt: Date.now() - 5 * 60 * 60 * 1000, // 5 hours ago
      priority: "medium"
    }
  ]);

  // Effect to re-render component and update relative times every 10 seconds
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(Date.now()), 10000);
    return () => clearInterval(timer);
  }, []);

  const handleCreateTicket = (newTicket) => {
    const newActivity = {
      id: Date.now(),
      title: newTicket.ticketName,
      reportedBy: "Alex Johnson",
      createdAt: Date.now(),
      priority: newTicket.priority
    };
    setActivities([newActivity, ...activities]);
    setToastMessage("Ticket successfully created!");
    setTimeout(() => setToastMessage(""), 4000);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Mobile sidebar overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/60 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 flex-shrink-0 bg-slate-900 dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="p-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-white">
              <span className="material-symbols-outlined">
                confirmation_number
              </span>
            </div>
            <div>
              <h1 className="text-white text-lg font-bold leading-none">
                TicketPro
              </h1>
              <p className="text-slate-400 text-xs mt-1">Enterprise Edition</p>
            </div>
          </div>
          <button 
            className="md:hidden text-slate-400 hover:text-white transition-colors"
            onClick={() => setIsSidebarOpen(false)}
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4 hover:overflow-y-auto overflow-hidden">
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary text-white font-medium group transition-all"
          >
            <span className="material-symbols-outlined">dashboard</span>
            <span>Dashboard</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <span className="material-symbols-outlined">receipt_long</span>
            <span>Tickets</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <span className="material-symbols-outlined">bar_chart</span>
            <span>Reports</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <span className="material-symbols-outlined">group</span>
            <span>Users</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <span className="material-symbols-outlined">settings</span>
            <span>Settings</span>
          </a>
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-1">
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-white transition-all"
          >
            <span className="material-symbols-outlined">help</span>
            <span className="text-sm">Help Center</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:text-red-400 transition-all"
          >
            <span className="material-symbols-outlined">logout</span>
            <span className="text-sm">Sign Out</span>
          </a>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Utility Bar */}
        <header className="h-16 flex items-center justify-between px-4 md:px-8 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 z-10 gap-4">
          <div className="flex-1 max-w-xl flex items-center gap-2 md:gap-4">
            <button 
              className="md:hidden flex items-center justify-center p-2 -ml-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
              onClick={() => setIsSidebarOpen(true)}
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div className="relative group flex-1">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
                search
              </span>
              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-lg pl-10 pr-4 py-2 px-2 focus:ring-2 focus:ring-primary text-sm placeholder:text-slate-500 dark:text-white"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4 shrink-0">
            <button className="size-10 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>

            <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2"></div>

            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-none">
                  Alex Johnson
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  System Admin
                </p>
              </div>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAb23dX2ZzQNcP0r5AlmOoFOnr2t9b1mwTLZgPdVk2cnSTesJm1eyzwsvXoFE6YLFlRT9A3pngYwWCzdQsfgBIjDyAL-qs2V82V-qgGOAch34eE7vBv4_465ginQ034rGj3AUytknUPfveMVVQK4rXJ5b8t3BTF-8XKljr0xbw5OiQCr6sQ2n6LeSiHzdT87cTU5_29nyInlGMy7nTNnt8tk82IVhHHXkH6WlZIpba5qqTU0HU3GFWODCOnZzBRFkWoTLCOFpmDGxo"
                alt="User profile picture of Alex Johnson"
                className="size-10 rounded-full object-cover border-2 border-slate-200 dark:border-slate-700"
              />
            </div>
          </div>
        </header>

        {/* Workspace Content */}
        <main className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-4 md:p-8">
          {/* Breadcrumbs & Greeting */}
          <div className="mb-8">
            <nav className="flex items-center gap-2 text-sm text-slate-500 mb-2">
              <a href="#" className="hover:text-primary transition-colors">
                Home
              </a>
              <span className="material-symbols-outlined text-xs">
                chevron_right
              </span>
              <span className="text-slate-900 dark:text-slate-300 font-medium">
                Dashboard
              </span>
            </nav>
            <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              Welcome back, Alex
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Manage your enterprise tickets and system reports from one place.
            </p>
          </div>

          {/* Stats Summary Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-slate-500 text-sm font-medium">
                  Total Tickets
                </span>
                <span className="material-symbols-outlined text-primary">
                  confirmation_number
                </span>
              </div>
              <p className="text-2xl font-bold dark:text-white">1,284</p>
              <p className="text-xs text-green-500 mt-2 flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">
                  trending_up
                </span>{" "}
                +12% from last week
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-slate-500 text-sm font-medium">
                  Open Tickets
                </span>
                <span className="material-symbols-outlined text-amber-500">
                  pending_actions
                </span>
              </div>
              <p className="text-2xl font-bold dark:text-white">42</p>
              <p className="text-xs text-slate-400 mt-2">Active now</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-slate-500 text-sm font-medium">
                  Resolution Rate
                </span>
                <span className="material-symbols-outlined text-green-500">
                  task_alt
                </span>
              </div>
              <p className="text-2xl font-bold dark:text-white">94.2%</p>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-3">
                <div className="bg-green-500 h-1.5 rounded-full w-[94%]"></div>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="text-slate-500 text-sm font-medium">
                  Avg. Response
                </span>
                <span className="material-symbols-outlined text-indigo-500">
                  schedule
                </span>
              </div>
              <p className="text-2xl font-bold dark:text-white">12m</p>
              <p className="text-xs text-green-500 mt-2 flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">
                  expand_more
                </span>{" "}
                2m improvement
              </p>
            </div>
          </div>

          {/* Primary Action Card (Hero) */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden relative">
              <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 pointer-events-none"></div>
              <div className="flex flex-col md:flex-row items-center">
                <div className="w-full md:w-1/2 p-10 md:p-14 relative z-10">
                  <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                    Ready to assist?
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-lg mb-8 leading-relaxed">
                    Need to log an issue or request help? Create a new support
                    ticket to track progress and resolution details instantly.
                  </p>
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="group flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <span className="material-symbols-outlined group-hover:rotate-90 transition-transform">
                      add_circle
                    </span>
                    <span>Create New Ticket</span>
                  </button>
                </div>

                <div className="w-full md:w-1/2 h-64 md:h-auto min-h-[300px] relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent z-10"></div>
                  <div className="w-full h-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                    <div className="relative">
                      {/* Abstract UI Illustration */}
                      <div className="w-48 h-64 bg-white dark:bg-slate-950 rounded-lg shadow-2xl border border-slate-200 dark:border-slate-800 p-4 transform -rotate-6">
                        <div className="flex items-center gap-2 mb-4">
                          <div className="size-2 rounded-full bg-red-400"></div>
                          <div className="size-2 rounded-full bg-yellow-400"></div>
                          <div className="size-2 rounded-full bg-green-400"></div>
                        </div>
                        <div className="h-2 w-3/4 bg-slate-200 dark:bg-slate-800 rounded mb-2"></div>
                        <div className="h-2 w-1/2 bg-slate-100 dark:bg-slate-800 rounded mb-6"></div>
                        <div className="space-y-2">
                          <div className="h-8 w-full bg-primary/20 rounded"></div>
                          <div className="h-8 w-full bg-slate-50 dark:bg-slate-900 rounded border border-slate-100 dark:border-slate-800"></div>
                        </div>
                      </div>

                      <div className="absolute -right-12 top-10 w-48 h-64 bg-white dark:bg-slate-950 rounded-lg shadow-2xl border border-slate-200 dark:border-slate-800 p-4 transform rotate-6 scale-95">
                        <div className="h-4 w-4 rounded bg-primary mb-4"></div>
                        <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded mb-2"></div>
                        <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded mb-2"></div>
                        <div className="h-2 w-3/4 bg-slate-200 dark:bg-slate-800 rounded mb-4"></div>
                        <div className="h-20 w-full bg-slate-100 dark:bg-slate-800 rounded-md"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mt-12 max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-xl font-bold dark:text-white">
                Recent Activity
              </h4>
              <button className="text-primary text-sm font-semibold hover:underline">
                View All Tickets
              </button>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
              {activities.map((activity) => {
                let badgeClass = "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400";
                let iconBg = "bg-slate-100 dark:bg-slate-800";
                let iconText = "text-slate-600 dark:text-slate-400";
                let iconName = "info";

                if (activity.priority === 'critical') {
                  badgeClass = "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300";
                  iconBg = "bg-red-100 dark:bg-red-900/30";
                  iconText = "text-red-600";
                  iconName = "warning";
                } else if (activity.priority === 'high') {
                  badgeClass = "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300";
                  iconBg = "bg-amber-100 dark:bg-amber-900/30";
                  iconText = "text-amber-600";
                  iconName = "priority_high";
                } else if (activity.priority === 'medium') {
                  badgeClass = "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300";
                  iconBg = "bg-blue-100 dark:bg-blue-900/30";
                  iconText = "text-blue-600";
                  iconName = "browser_updated";
                } else {
                  badgeClass = "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400";
                  iconBg = "bg-slate-100 dark:bg-slate-900/30";
                  iconText = "text-slate-600";
                  iconName = "info";
                }

                return (
                  <div key={activity.id} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className={`size-10 rounded-full ${iconBg} flex items-center justify-center ${iconText}`}>
                        <span className="material-symbols-outlined text-xl">
                          {iconName}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-slate-100">
                          {activity.title}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Reported by {activity.reportedBy} • {getRelativeTime(activity.createdAt)}
                        </p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 ${badgeClass} text-[10px] font-bold uppercase rounded-full tracking-wider`}>
                      {activity.priority}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>

      {/* Modal Component */}
      <CreateTicketModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleCreateTicket}
      />

      {/* Success Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-5 duration-300 z-50">
          <span className="material-symbols-outlined text-green-100">check_circle</span>
          <span className="font-semibold text-sm">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
