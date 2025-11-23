import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskItem from '../components/TaskItem';

const TaskList = () => {
    const { tasks, toggleTask } = useTasks();
    const [filter, setFilter] = useState('all');

    const filteredTasks = tasks.filter(task => {
        if (filter === 'active') return !task.completed;
        if (filter === 'completed') return task.completed;
        return true;
    });

    return (
        <div className="animate-fade-in h-full flex flex-col">
            <header className="mb-6 px-2">
                <h1 className="text-2xl font-bold text-[#2d3748]">My Tasks</h1>
            </header>

            {/* Filters */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2 px-2 no-scrollbar">
                {['all', 'active', 'completed'].map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${filter === f
                                ? 'bg-[#2d3748] text-white'
                                : 'bg-white/50 text-gray-600'
                            }`}
                    >
                        {f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                ))}
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto pb-20 px-2">
                {filteredTasks.length > 0 ? (
                    filteredTasks.map(task => (
                        <TaskItem key={task.id} task={task} onToggle={toggleTask} />
                    ))
                ) : (
                    <div className="text-center text-gray-400 mt-20">
                        <p>No tasks found</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TaskList;
