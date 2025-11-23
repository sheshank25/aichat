import { format, addHours, isPast, differenceInHours } from 'date-fns';

export const AIService = {
    // Generate a greeting based on time of day
    getGreeting: () => {
        const hour = new Date().getHours();
        if (hour < 12) return "Good morning";
        if (hour < 18) return "Good afternoon";
        return "Good evening";
    },

    // Suggest a priority based on due date
    suggestPriority: (dueDate) => {
        if (!dueDate) return 'Low';
        const hoursLeft = differenceInHours(new Date(dueDate), new Date());
        if (hoursLeft < 24) return 'High';
        if (hoursLeft < 72) return 'Medium';
        return 'Low';
    },

    // Generate a motivational message
    getMotivation: (completedCount) => {
        const messages = [
            "Small steps lead to big results.",
            "You're doing great! Keep the momentum.",
            "Focus on progress, not perfection.",
            "One task at a time.",
            "You've got this!"
        ];
        if (completedCount > 0) {
            return `You've crushed ${completedCount} tasks today! ${messages[Math.floor(Math.random() * messages.length)]}`;
        }
        return messages[Math.floor(Math.random() * messages.length)];
    },

    // Simulate AI analyzing tasks
    analyzeTasks: (tasks) => {
        const pending = tasks.filter(t => !t.completed);
        const overdue = pending.filter(t => t.dueDate && isPast(new Date(t.dueDate)));
        const highPriority = pending.filter(t => t.priority === 'High');

        if (overdue.length > 0) {
            return {
                type: 'warning',
                message: `You have ${overdue.length} overdue tasks. Want to reschedule them?`,
                action: 'reschedule'
            };
        }

        if (highPriority.length > 3) {
            return {
                type: 'suggestion',
                message: "You have a lot of high priority tasks. Let's focus on the top 3.",
                action: 'prioritize'
            };
        }

        if (pending.length === 0) {
            return {
                type: 'celebration',
                message: "All caught up! Time to relax or plan for tomorrow?",
                action: 'plan'
            };
        }

        return null;
    }
};
