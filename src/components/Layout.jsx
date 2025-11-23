import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Home, ListTodo, Plus, MessageSquare, Settings } from 'lucide-react';

const Layout = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    const NavItem = ({ icon: Icon, path, label }) => (
        <button
            onClick={() => navigate(path)}
            className={`relative flex flex-col items-center justify-center w-14 h-14 rounded-2xl transition-all duration-300 ${isActive(path)
                    ? 'text-indigo-600 bg-indigo-50 -translate-y-2 shadow-lg shadow-indigo-100'
                    : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                }`}
        >
            <Icon size={24} strokeWidth={isActive(path) ? 2.5 : 2} />
            {isActive(path) && (
                <span className="absolute -bottom-6 text-[10px] font-bold text-indigo-600 animate-fade-in">
                    {label}
                </span>
            )}
        </button>
    );

    return (
        <div className="container">
            <main className="animate-fade-in">
                <Outlet />
            </main>

            {/* Floating Bottom Navigation */}
            <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-[400px] bg-white/90 backdrop-blur-xl border border-white/50 shadow-2xl shadow-indigo-900/10 rounded-[32px] p-2 flex justify-between items-center z-50 px-6">
                <NavItem icon={Home} path="/" label="Home" />
                <NavItem icon={ListTodo} path="/tasks" label="Tasks" />

                {/* Floating Action Button */}
                <button
                    onClick={() => navigate('/add')}
                    className="bg-gradient-to-tr from-indigo-600 to-violet-600 text-white w-14 h-14 rounded-full shadow-xl shadow-indigo-300 flex items-center justify-center -mt-8 border-[6px] border-[#f0f4f8] active:scale-90 transition-transform duration-200"
                >
                    <Plus size={28} strokeWidth={2.5} />
                </button>

                <NavItem icon={MessageSquare} path="/chat" label="AI" />
                <NavItem icon={Settings} path="/settings" label="Settings" />
            </nav>
        </div>
    );
};

export default Layout;
