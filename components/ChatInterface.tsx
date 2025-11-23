import React, { useState, useEffect, useRef } from 'react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage, Group, Enquiry, User } from '../types';
import { ChatIcon, SearchIcon, SparklesIcon, ChevronRightIcon, ArrowLeftIcon, MessageCircleIcon } from './Icons';

// --- SUB-COMPONENT: AI CHAT ---
interface AIChatViewProps {
    onBack: () => void;
}

const AIChatView: React.FC<AIChatViewProps> = ({ onBack }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            id: '1',
            role: 'model',
            text: 'Hi there! I\'m SubTrack AI. I can help you analyze your subscriptions, suggest savings, or explain how group splitting works. What\'s on your mind?',
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            text: input,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        try {
            const responseText = await sendMessageToGemini(input);
            const modelMsg: ChatMessage = {
                id: (Date.now() + 1).toString(),
                role: 'model',
                text: responseText,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, modelMsg]);
        } catch (e) {
            // Error handled in service
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-160px)] animate-slide-up">
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-800">
                <button onClick={onBack} className="text-slate-400 hover:text-white">
                    <ArrowLeftIcon />
                </button>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white">
                    <SparklesIcon />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-white">SubTrack AI</h2>
                    <p className="text-slate-400 text-[10px]">Financial Assistant</p>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto mb-4 pr-2 space-y-4 no-scrollbar">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div
                            className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
                                    ? 'bg-app-primary text-white rounded-tr-sm'
                                    : 'bg-app-card border border-slate-800 text-slate-200 rounded-tl-sm'
                                }`}
                        >
                            {msg.text}
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-app-card border border-slate-800 p-3 rounded-2xl rounded-tl-sm flex gap-1 items-center">
                            <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></span>
                            <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-75"></span>
                            <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-150"></span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="mt-auto">
                <div className="relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask anything..."
                        className="w-full bg-app-card border border-slate-800 text-white rounded-xl pl-4 pr-12 py-3 focus:outline-none focus:border-app-primary transition-colors placeholder-slate-500"
                    />
                    <button
                        onClick={handleSend}
                        disabled={isLoading || !input.trim()}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-app-primary rounded-lg flex items-center justify-center text-white disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <ChevronRightIcon />
                    </button>
                </div>
            </div>
        </div>
    );
};


// --- MAIN COMPONENT: CHAT LIST INTERFACE ---
interface ChatInterfaceProps {
    groups: Group[];
    enquiries: Enquiry[];
    currentUser: User;
    onOpenGroup: (group: Group) => void;
    onOpenEnquiry: (enquiry: Enquiry) => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ groups, enquiries, currentUser, onOpenGroup, onOpenEnquiry }) => {
    const [view, setView] = useState<'LIST' | 'AI'>('LIST');
    const [searchText, setSearchText] = useState('');

    // Filter Logic
    const myGroups = groups.filter(g => {
        // User is a member
        const isMember = g.members.some(m => m.id === currentUser.phoneNumber || m.name === currentUser.name);
        const matchesSearch = g.productName.toLowerCase().includes(searchText.toLowerCase());
        return isMember && matchesSearch;
    });

    const myEnquiries = enquiries.filter(e => {
        // User is either the requester or the owner (admin)
        const isParticipant = e.userId === currentUser.phoneNumber || e.ownerId === currentUser.phoneNumber || (currentUser.role === 'ADMIN' && e.ownerId === 'admin');
        const matchesSearch = e.userName.toLowerCase().includes(searchText.toLowerCase()) || "Enquiry".toLowerCase().includes(searchText.toLowerCase());
        return isParticipant && matchesSearch;
    });

    // Determine if we show sections
    const hasGroups = myGroups.length > 0;
    const hasEnquiries = myEnquiries.length > 0;

    if (view === 'AI') {
        return <AIChatView onBack={() => setView('LIST')} />;
    }

    return (
        <div className="flex flex-col h-full pb-24 animate-fade-in">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-4">Chats</h2>
                
                <div className="relative mb-6">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                        <SearchIcon />
                    </div>
                    <input 
                        type="text" 
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        placeholder="Search conversations..."
                        className="w-full bg-app-card border border-slate-800 rounded-2xl py-3 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-app-primary focus:ring-1 focus:ring-app-primary transition-all shadow-lg"
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar space-y-6">
                
                {/* AI Assistant Entry */}
                {!searchText && (
                    <div 
                        onClick={() => setView('AI')}
                        className="bg-gradient-to-r from-indigo-900/40 to-purple-900/40 border border-indigo-500/30 rounded-2xl p-4 flex items-center gap-4 cursor-pointer active:scale-98 transition-transform hover:border-indigo-500/50"
                    >
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                            <SparklesIcon />
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-center">
                                <h3 className="text-white font-bold">SubTrack AI</h3>
                                <span className="text-[10px] text-indigo-300 bg-indigo-500/20 px-2 py-0.5 rounded-full">Assistant</span>
                            </div>
                            <p className="text-slate-400 text-xs mt-0.5">Ask about savings, plans, or help.</p>
                        </div>
                    </div>
                )}

                {/* Enquiries Section */}
                {hasEnquiries && (
                    <div>
                        <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-3 ml-1">Enquiries</h3>
                        <div className="space-y-2">
                            {myEnquiries.map(enq => {
                                const lastMsg = enq.messages[enq.messages.length - 1];
                                const isOwnerView = currentUser.role === 'ADMIN' || enq.ownerId === currentUser.phoneNumber;
                                const displayName = isOwnerView ? enq.userName : 'Group Owner';
                                
                                return (
                                    <div 
                                        key={enq.id}
                                        onClick={() => onOpenEnquiry(enq)}
                                        className="bg-app-card border border-slate-800 rounded-2xl p-3 flex items-center gap-3 cursor-pointer hover:bg-slate-800/50 active:scale-98 transition-all"
                                    >
                                        <div className="w-10 h-10 rounded-full bg-orange-900/20 text-orange-500 flex items-center justify-center border border-orange-500/20">
                                            <MessageCircleIcon />
                                        </div>
                                        <div className="flex-1 overflow-hidden">
                                            <div className="flex justify-between items-center">
                                                <h4 className="text-white font-bold text-sm">{displayName}</h4>
                                                <span className="text-[10px] text-slate-500">
                                                    {lastMsg ? lastMsg.timestamp.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) : 'New'}
                                                </span>
                                            </div>
                                            <p className="text-slate-400 text-xs truncate mt-0.5">
                                                {lastMsg ? lastMsg.text : 'No messages yet'}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Groups Section */}
                {hasGroups && (
                    <div>
                        <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-3 ml-1">Group Chats</h3>
                        <div className="space-y-2">
                            {myGroups.map(group => {
                                const lastMsg = group.messages[group.messages.length - 1];
                                return (
                                    <div 
                                        key={group.id}
                                        onClick={() => onOpenGroup(group)}
                                        className="bg-app-card border border-slate-800 rounded-2xl p-3 flex items-center gap-3 cursor-pointer hover:bg-slate-800/50 active:scale-98 transition-all"
                                    >
                                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold" style={{ backgroundColor: group.color }}>
                                            {group.productName[0]}
                                        </div>
                                        <div className="flex-1 overflow-hidden">
                                            <div className="flex justify-between items-center">
                                                <h4 className="text-white font-bold text-sm">{group.productName} Group</h4>
                                                <span className="text-[10px] text-slate-500">
                                                    {lastMsg ? lastMsg.timestamp.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) : ''}
                                                </span>
                                            </div>
                                            <p className="text-slate-400 text-xs truncate mt-0.5">
                                                {lastMsg ? (
                                                    <span>
                                                        <span className="text-slate-300">{lastMsg.senderName === currentUser.name ? 'You' : lastMsg.senderName}: </span>
                                                        {lastMsg.text}
                                                    </span>
                                                ) : (
                                                    <span className="italic text-slate-600">No messages yet</span>
                                                )}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {!hasGroups && !hasEnquiries && !searchText && (
                    <div className="text-center py-8 text-slate-500">
                        <p className="text-sm">No active conversations.</p>
                        <p className="text-xs mt-1">Join a group to start chatting!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ChatInterface;