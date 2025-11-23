import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
import { AIService } from '../services/ai';
import Button from '../components/ui/Button';
import { ArrowLeft, Sparkles } from 'lucide-react';

const AddTask = () => {
    const navigate = useNavigate();
    const { addTask } = useTasks();
    const [title, setTitle] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [priority, setPriority] = useState('Low');

    const handleAISuggest = () => {
        // Simulate AI suggestion
        const suggestedPriority = AIService.suggestPriority(date ? new Date(date) : new Date());
        setPriority(suggestedPriority);
        // Could also suggest time based on routine
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title) return;

        addTask({
            title,
            dueDate: date && time ? `${date}T${time}` : null,
            priority,
            category: 'Personal' // Default for MVP
        });
        navigate(-1);
    };

    return (
        <div className="animate-fade-in">
            <header className="flex items-center gap-4 mb-8">
                <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="text-xl font-bold">New Task</h1>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">What needs to be done?</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g., Read 10 pages"
                        className="w-full p-4 rounded-2xl bg-white/50 border border-white/60 focus:outline-none focus:ring-2 focus:ring-[#a8edea]"
                        autoFocus
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-600">Date</label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full p-4 rounded-2xl bg-white/50 border border-white/60 focus:outline-none"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-600">Time</label>
                        <input
                            type="time"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            className="w-full p-4 rounded-2xl bg-white/50 border border-white/60 focus:outline-none"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <label className="text-sm font-medium text-gray-600">Priority</label>
                        <button
                            type="button"
                            onClick={handleAISuggest}
                            className="text-xs text-purple-600 flex items-center gap-1 font-medium"
                        >
                            <Sparkles size={12} /> AI Suggest
                        </button>
                    </div>
                    <div className="flex gap-2">
                        {['Low', 'Medium', 'High'].map(p => (
                            <button
                                key={p}
                                type="button"
                                onClick={() => setPriority(p)}
                                className={`flex-1 py-3 rounded-xl text-sm font-medium transition-colors ${priority === p
                                        ? 'bg-[#2d3748] text-white'
                                        : 'bg-white/50 text-gray-600 hover:bg-white/80'
                                    }`}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>

                <Button type="submit" className="w-full mt-8">
                    Create Task
                </Button>
            </form>
        </div>
    );
};

export default AddTask;
