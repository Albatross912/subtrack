import React, { useState, useRef, useEffect } from 'react';
import { Enquiry, User } from '../types';
import { SendIcon, MoreVerticalIcon } from './Icons';

interface EnquiryChatProps {
    enquiry: Enquiry;
    currentUser: User;
    onSendMessage: (text: string) => void;
}

const QUICK_QUESTIONS = [
    "What is included in this subscription?",
    "Is this safe and secure?",
    "When will I receive access?",
    "How do I pay my share?"
];

const EnquiryChat: React.FC<EnquiryChatProps> = ({ enquiry, currentUser, onSendMessage }) => {
    const [inputText, setInputText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);
    
    // Scroll to bottom when messages change
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [enquiry.messages]);

    const handleSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!inputText.trim()) return;
        onSendMessage(inputText);
        setInputText('');
    };

    const handleQuickQuestion = (q: string) => {
        onSendMessage(q);
    };

    const isMe = (senderId: string) => senderId === currentUser.phoneNumber || senderId === currentUser.name;

    return (
        <div className="flex flex-col h-full bg-[#09090b]">
            {/* Header Note */}
            <div className="bg-slate-900/50 p-2 text-center border-b border-slate-800">
                <p className="text-[10px] text-slate-400">
                    Private chat with {enquiry.ownerId === currentUser.phoneNumber ? enquiry.userName : 'Group Owner'}.
                    Messages are secure.
                </p>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
                {enquiry.messages.length === 0 && (
                    <div className="text-center py-8 text-slate-500 text-sm">
                        <p>Start your enquiry.</p>
                        <p className="text-xs">Ask about price, validity, or safety.</p>
                    </div>
                )}
                
                {enquiry.messages.map((msg) => {
                    const me = isMe(msg.senderId);

                    return (
                        <div key={msg.id} className={`flex gap-3 ${me ? 'justify-end' : 'justify-start'}`}>
                            {!me && (
                                <div className="w-8 h-8 rounded-full bg-indigo-900/50 overflow-hidden flex-shrink-0 mt-1 flex items-center justify-center text-indigo-200 text-xs font-bold border border-indigo-500/30">
                                    {msg.senderName[0]}
                                </div>
                            )}
                            
                            <div className={`max-w-[75%]`}>
                                <div className={`px-4 py-2 rounded-2xl text-sm leading-relaxed ${
                                    me 
                                        ? 'bg-indigo-600 text-white rounded-tr-sm shadow-lg shadow-indigo-900/20' 
                                        : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-sm'
                                }`}>
                                    {msg.text}
                                </div>
                                <p className={`text-[9px] text-slate-500 mt-1 ${me ? 'text-right' : 'text-left'}`}>
                                    {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                </p>
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions (Only for User) */}
            {enquiry.userId === currentUser.phoneNumber && enquiry.messages.length < 2 && (
                <div className="px-4 pb-2 flex gap-2 overflow-x-auto no-scrollbar">
                    {QUICK_QUESTIONS.map((q, i) => (
                        <button 
                            key={i}
                            onClick={() => handleQuickQuestion(q)}
                            className="whitespace-nowrap px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs hover:bg-slate-700 transition-colors"
                        >
                            {q}
                        </button>
                    ))}
                </div>
            )}

            {/* Input Area */}
            <div className="p-3 bg-app-card/50 border-t border-slate-800 backdrop-blur-sm">
                <form onSubmit={handleSubmit} className="flex items-end gap-2">
                    <div className="flex-1 bg-slate-800/50 border border-slate-700 rounded-xl flex items-center">
                         <input 
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder="Type your question..."
                            className="w-full bg-transparent border-none focus:ring-0 text-white px-4 py-3 placeholder-slate-500 text-sm"
                        />
                    </div>
                    <button 
                        type="submit" 
                        disabled={!inputText.trim()}
                        className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 shadow-lg shadow-indigo-900/20"
                    >
                        <SendIcon />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EnquiryChat;