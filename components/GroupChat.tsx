
import React, { useState, useRef, useEffect } from 'react';
import { Group, GroupMessage, User } from '../types';
import { SendIcon, MoreVerticalIcon, TrashIcon, ClockIcon, AlertTriangleIcon } from './Icons';
import Button from './Button';

interface GroupChatProps {
    group: Group;
    currentUser: User;
    onSendMessage: (text: string) => void;
    onDeleteMessage?: (messageId: string) => void;
}

const GroupChat: React.FC<GroupChatProps> = ({ group, currentUser, onSendMessage, onDeleteMessage }) => {
    const [inputText, setInputText] = useState('');
    const [pendingMessages, setPendingMessages] = useState<GroupMessage[]>([]);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    
    // Scroll to bottom when messages change
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [group.messages, pendingMessages]);

    const handleSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!inputText.trim()) return;

        // OPTIMISTIC UI UPDATE
        const tempId = `temp-${Date.now()}`;
        const optimisticMsg: GroupMessage = {
            id: tempId,
            groupId: group.id,
            senderId: currentUser.phoneNumber,
            senderName: currentUser.name,
            text: inputText,
            timestamp: new Date(),
            type: 'TEXT',
            status: 'sending' // Optimistic State
        };

        setPendingMessages(prev => [...prev, optimisticMsg]);
        
        // Call actual handler
        onSendMessage(inputText);
        setInputText('');

        // Simulate server ack (in real app this happens via WS prop update)
        setTimeout(() => {
            setPendingMessages(prev => prev.filter(m => m.id !== tempId));
        }, 500); // Mock network latency
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    const isOwner = group.members.find(m => m.isOwner)?.name === currentUser.name;

    // Merge confirmed messages with pending ones for display
    const allMessages = [...group.messages, ...pendingMessages];

    return (
        <div className="flex flex-col h-full bg-[#09090b]">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
                {allMessages.length === 0 && (
                    <div className="text-center py-12 text-slate-500 text-sm animate-fade-in">
                        <p>Welcome to the group chat!</p>
                        <p>Start the conversation.</p>
                    </div>
                )}
                
                {allMessages.map((msg) => {
                    if (msg.isSystem) {
                        return (
                            <div key={msg.id} className="flex justify-center my-3 animate-fade-in">
                                <span className="bg-slate-900/50 backdrop-blur-sm border border-white/5 shadow-sm px-4 py-1.5 rounded-xl text-[10px] font-medium text-slate-400 tracking-wide">
                                    {msg.text}
                                </span>
                            </div>
                        );
                    }

                    const isMe = msg.senderId === currentUser.phoneNumber || msg.senderName === currentUser.name;
                    const isSending = msg.status === 'sending';
                    const isError = msg.status === 'error';

                    return (
                        <div key={msg.id} className={`flex gap-3 ${isMe ? 'justify-end' : 'justify-start'} ${isMe ? 'animate-message-in-right' : 'animate-message-in-left'}`}>
                            {!isMe && (
                                <div className="w-8 h-8 rounded-full bg-slate-700 overflow-hidden flex-shrink-0 mt-1 ring-2 ring-slate-800">
                                    <img 
                                        src={msg.avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${msg.senderName}`} 
                                        alt={msg.senderName}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            )}
                            
                            <div className={`max-w-[75%] group relative ${isSending ? 'opacity-70' : 'opacity-100'}`}>
                                {!isMe && (
                                    <p className="text-[10px] text-slate-400 ml-1 mb-0.5 font-medium">{msg.senderName}</p>
                                )}
                                <div className={`px-4 py-2 rounded-2xl text-sm leading-relaxed relative shadow-sm transition-all ${
                                    isMe 
                                        ? 'bg-app-primary text-white rounded-tr-sm' 
                                        : 'bg-app-card border border-slate-800 text-slate-200 rounded-tl-sm'
                                }`}>
                                    {msg.text}
                                </div>
                                
                                <div className={`flex items-center gap-1 mt-1 ${isMe ? 'justify-end' : 'justify-start'}`}>
                                    <p className="text-[9px] text-slate-500">
                                        {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                    </p>
                                    {/* Optimistic State Indicators */}
                                    {isMe && isSending && <span className="text-slate-500 scale-75"><ClockIcon /></span>}
                                    {isMe && isError && <span className="text-red-500 scale-75"><AlertTriangleIcon /></span>}
                                </div>

                                {/* Moderation (Owner Only) */}
                                {isOwner && !msg.isSystem && !isSending && (
                                    <button 
                                        onClick={() => onDeleteMessage && onDeleteMessage(msg.id)}
                                        className={`absolute top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/50 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity ${isMe ? '-left-8' : '-right-8'}`}
                                        title="Delete Message"
                                    >
                                        <TrashIcon />
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 bg-app-card/50 border-t border-slate-800 backdrop-blur-sm animate-slide-up">
                <form onSubmit={handleSubmit} className="flex items-end gap-2">
                    <button type="button" className="p-3 text-slate-400 hover:text-white transition-colors rounded-xl hover:bg-slate-800 active-press">
                        <MoreVerticalIcon />
                    </button>
                    <div className="flex-1 bg-slate-800/50 border border-slate-700 rounded-xl flex items-center transition-all focus-within:border-app-primary focus-within:bg-slate-800/80">
                         <input 
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyDown={handleKeyPress}
                            placeholder="Type a message..."
                            className="w-full bg-transparent border-none focus:ring-0 text-white px-4 py-3 placeholder-slate-500"
                        />
                    </div>
                    <button 
                        type="submit" 
                        disabled={!inputText.trim()}
                        className="p-3 bg-app-primary text-white rounded-xl hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-app-primary/20 active-press flex items-center justify-center"
                    >
                        <SendIcon />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default GroupChat;
