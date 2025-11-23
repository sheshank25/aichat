import React, { useState } from 'react';
import { Send, Bot } from 'lucide-react';

const AIChat = () => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I'm your personal assistant. How can I help you organize your day?", sender: 'ai' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Simulate AI response
        setTimeout(() => {
            const aiMsg = {
                id: Date.now() + 1,
                text: "I've noted that down. Would you like me to set a reminder for that?",
                sender: 'ai'
            };
            setMessages(prev => [...prev, aiMsg]);
        }, 1000);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-140px)] animate-fade-in">
            <header className="mb-4 px-2 flex items-center gap-3">
                <div className="p-2 bg-[#a8edea] rounded-full text-[#2d3748]">
                    <Bot size={24} />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-[#2d3748]">Assistant</h1>
                    <p className="text-xs text-gray-500">Always here to help</p>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map(msg => (
                    <div
                        key={msg.id}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-[80%] p-4 rounded-2xl text-sm ${msg.sender === 'user'
                                    ? 'bg-[#2d3748] text-white rounded-br-none'
                                    : 'bg-white text-gray-700 shadow-sm rounded-bl-none'
                                }`}
                        >
                            {msg.text}
                        </div>
                    </div>
                ))}
            </div>

            <form onSubmit={handleSend} className="p-2 mt-2">
                <div className="relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type a message..."
                        className="w-full p-4 pr-12 rounded-full bg-white border border-gray-200 focus:outline-none focus:border-[#a8edea]"
                    />
                    <button
                        type="submit"
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#2d3748] text-white rounded-full hover:bg-black/80 transition-colors"
                    >
                        <Send size={18} />
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AIChat;
