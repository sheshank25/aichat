import React from 'react';
import { useTasks } from '../context/TaskContext';
import { AIService } from '../services/ai';
import Card from '../components/ui/Card';
import TaskItem from '../components/TaskItem';
import { Sparkles, TrendingUp, Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';

const Home = () => {
    const { tasks, toggleTask } = useTasks();
    const greeting = AIService.getGreeting();
    const completedToday = tasks.filter(t => t.completed).length;
    const motivation = AIService.getMotivation(completedToday);
    const aiInsight = AIService.analyzeTasks(tasks);

    const upcomingTasks = tasks
        .filter(t => !t.completed)
        .sort((a, b) => new Date(a.dueDate || '9999') - new Date(b.dueDate || '9999'))
        .slice(0, 4);

    return (
        <div className="space-y-8 animate-slide-up">
            {/* Header */}
            <header className="pt-4">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">
                            {greeting}
                        </h1>
                        <p className="text-lg text-slate-500 mt-2 font-medium leading-relaxed max-w-[80%]">
                            {motivation}
                        </p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 p-[2px]">
                        <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                            <span className="text-xl">✨</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* AI Insight Pill */}
            {aiInsight && (
                <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-3xl p-6 text-white shadow-lg shadow-indigo-200">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
                            <Sparkles size={24} className="text-yellow-300" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg opacity-90">AI Assistant</h3>
                            <p className="text-indigo-100 mt-1 leading-relaxed">{aiInsight.message}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Stats Row */}
            <div className="grid grid-cols-2 gap-5">
                <div className="glass-card p-5 flex flex-col items-start gap-2">
                    <div className="p-2 bg-emerald-100 text-emerald-600 rounded-xl">
                        <TrendingUp size={20} />
                    </div>
                    <span className="text-3xl font-bold text-slate-800 mt-1">{completedToday}</span>
                    <span className="text-sm font-semibold text-slate-400">Completed</span>
                </div>
                <div className="glass-card p-5 flex flex-col items-start gap-2">
                    <div className="p-2 bg-blue-100 text-blue-600 rounded-xl">
                        <CalendarIcon size={20} />
                    </div>
                    <span className="text-3xl font-bold text-slate-800 mt-1">{tasks.filter(t => !t.completed).length}</span>
                    <span className="text-sm font-semibold text-slate-400">Pending</span>
                </div>
            </div>

            {/* Tasks Section */}
            <section>
                <div className="flex justify-between items-end mb-6">
                    <h2 className="text-2xl font-bold text-slate-800">Today's Focus</h2>
                    <span className="text-sm font-bold text-indigo-500 bg-indigo-50 px-3 py-1 rounded-full">
                        {format(new Date(), 'MMM d')}
                    </span>
                </div>

                <div className="space-y-1">
                    {upcomingTasks.length > 0 ? (
                        upcomingTasks.map(task => (
                            <TaskItem key={task.id} task={task} onToggle={toggleTask} />
                        ))
                    ) : (
                        <div className="glass-card p-8 text-center">
                            <p className="text-slate-400 font-medium">No tasks for today.</p>
                            <p className="text-slate-300 text-sm mt-1">Time to relax!</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Home;
