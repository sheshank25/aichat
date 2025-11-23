import React from 'react';
import { Check, Clock, Calendar } from 'lucide-react';
import { format } from 'date-fns';

const TaskItem = ({ task, onToggle }) => {
    const priorityStyles = {
        High: 'bg-rose-100 text-rose-600 border-rose-200',
        Medium: 'bg-amber-100 text-amber-600 border-amber-200',
        Low: 'bg-emerald-100 text-emerald-600 border-emerald-200'
    };

    return (
        <div
            className={`glass-card p-5 mb-4 flex items-start gap-4 group ${task.completed ? 'opacity-50 grayscale-[0.5]' : ''}`}
        >
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    onToggle(task.id);
                }}
                className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${task.completed
                        ? 'bg-indigo-500 border-indigo-500 text-white scale-110'
                        : 'border-slate-300 hover:border-indigo-400'
                    }`}
            >
                {task.completed && <Check size={14} strokeWidth={3} />}
            </button>

            <div className="flex-1 min-w-0 pt-0.5">
                <h3 className={`font-semibold text-[17px] leading-tight text-slate-800 ${task.completed ? 'line-through text-slate-400' : ''}`}>
                    {task.title}
                </h3>

                <div className="flex items-center gap-3 mt-2.5">
                    {task.dueDate && (
                        <span className={`flex items-center gap-1.5 text-xs font-medium ${task.completed ? 'text-slate-400' : 'text-slate-500'}`}>
                            <Calendar size={13} />
                            {format(new Date(task.dueDate), 'MMM d')}
                        </span>
                    )}

                    {task.dueDate && task.dueDate.includes('T') && (
                        <span className={`flex items-center gap-1.5 text-xs font-medium ${task.completed ? 'text-slate-400' : 'text-slate-500'}`}>
                            <Clock size={13} />
                            {format(new Date(task.dueDate), 'h:mm a')}
                        </span>
                    )}
                </div>
            </div>

            {task.priority && (
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${priorityStyles[task.priority]}`}>
                    {task.priority}
                </span>
            )}
        </div>
    );
};

export default TaskItem;
