import React, { useState } from 'react';
import { Dispute } from '../types';
import { ArrowLeftIcon, AlertTriangleIcon, CheckCircleIcon, ClockIcon, PaperclipIcon, PlusIcon, XIcon } from './Icons';

interface SupportViewProps {
    disputes: Dispute[];
    onRaiseDispute: (dispute: Dispute) => void;
    onClose: () => void;
    initialSubject?: string;
}

const SupportView: React.FC<SupportViewProps> = ({ disputes, onRaiseDispute, onClose, initialSubject = '' }) => {
    const [activeTab, setActiveTab] = useState<'NEW' | 'HISTORY'>('NEW');
    const [form, setForm] = useState({
        subject: initialSubject,
        description: '',
        attachment: null as string | null
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.subject || !form.description) return;

        setIsSubmitting(true);
        // Simulate API
        setTimeout(() => {
            const newDispute: Dispute = {
                id: `d-${Date.now()}`,
                ticketId: `#${Math.floor(Math.random() * 10000)}`,
                subject: form.subject,
                description: form.description,
                status: 'OPEN',
                createdAt: new Date(),
                hasAttachment: !!form.attachment
            };
            onRaiseDispute(newDispute);
            setIsSubmitting(false);
            setSuccessMsg('Ticket Created Successfully');
            
            setTimeout(() => {
                setSuccessMsg('');
                setForm({ subject: '', description: '', attachment: null });
                setActiveTab('HISTORY');
            }, 1500);
        }, 1500);
    };

    return (
        <div className="fixed inset-0 bg-[#09090b] z-[90] flex flex-col animate-slide-up">
            {/* Header */}
            <div className="p-6 flex items-center gap-4 border-b border-slate-900 bg-[#09090b] sticky top-0 z-10">
                <button onClick={onClose} className="text-slate-400 hover:text-white">
                    <ArrowLeftIcon />
                </button>
                <h1 className="text-white font-bold text-lg">Help & Support</h1>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-slate-900">
                <button 
                    onClick={() => setActiveTab('NEW')}
                    className={`flex-1 py-4 text-sm font-bold text-center transition-colors relative ${activeTab === 'NEW' ? 'text-white' : 'text-slate-500'}`}
                >
                    Raise Dispute
                    {activeTab === 'NEW' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-app-primary"></div>}
                </button>
                <button 
                    onClick={() => setActiveTab('HISTORY')}
                    className={`flex-1 py-4 text-sm font-bold text-center transition-colors relative ${activeTab === 'HISTORY' ? 'text-white' : 'text-slate-500'}`}
                >
                    Track Status
                    {activeTab === 'HISTORY' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-app-primary"></div>}
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
                
                {activeTab === 'NEW' && (
                    <div className="animate-fade-in">
                         {successMsg ? (
                             <div className="flex flex-col items-center justify-center py-12">
                                 <div className="w-16 h-16 bg-green-900/20 text-green-500 rounded-full flex items-center justify-center mb-4">
                                     <CheckCircleIcon />
                                 </div>
                                 <h3 className="text-white font-bold text-xl">{successMsg}</h3>
                                 <p className="text-slate-400 text-sm mt-2">We will respond within 24 hours.</p>
                             </div>
                         ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="bg-indigo-900/10 border border-indigo-500/30 rounded-2xl p-4 flex gap-3 mb-2">
                                    <div className="text-indigo-400 mt-0.5"><AlertTriangleIcon /></div>
                                    <div>
                                        <p className="text-white text-sm font-bold">Report an issue</p>
                                        <p className="text-indigo-200/70 text-xs mt-1">
                                            If you have problems with payment, group members, or service access, please describe it below.
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <label className="text-slate-400 text-xs uppercase tracking-wider font-medium mb-2 block">Subject</label>
                                    <input 
                                        type="text" 
                                        value={form.subject}
                                        onChange={(e) => setForm({...form, subject: e.target.value})}
                                        placeholder="e.g., Payment failed but deducted"
                                        className="w-full bg-app-card border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-app-primary transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="text-slate-400 text-xs uppercase tracking-wider font-medium mb-2 block">Description</label>
                                    <textarea 
                                        value={form.description}
                                        onChange={(e) => setForm({...form, description: e.target.value})}
                                        placeholder="Provide detailed information..."
                                        className="w-full h-32 bg-app-card border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-app-primary transition-colors resize-none"
                                    />
                                </div>

                                <div>
                                    <label className="text-slate-400 text-xs uppercase tracking-wider font-medium mb-2 block">Attachments</label>
                                    {form.attachment ? (
                                        <div className="flex items-center justify-between bg-slate-800 rounded-xl p-3 border border-slate-700">
                                            <div className="flex items-center gap-2 text-white text-sm">
                                                <PaperclipIcon />
                                                <span>screenshot_1.jpg</span>
                                            </div>
                                            <button type="button" onClick={() => setForm({...form, attachment: null})} className="text-slate-400 hover:text-white">
                                                <XIcon />
                                            </button>
                                        </div>
                                    ) : (
                                        <button 
                                            type="button"
                                            onClick={() => setForm({...form, attachment: 'mock_img'})}
                                            className="w-full border border-dashed border-slate-700 rounded-xl py-6 flex flex-col items-center justify-center text-slate-500 hover:bg-slate-800/50 hover:border-slate-600 transition-colors"
                                        >
                                            <PaperclipIcon />
                                            <span className="text-xs mt-2">Add Screenshot</span>
                                        </button>
                                    )}
                                </div>

                                <button 
                                    type="submit"
                                    disabled={isSubmitting || !form.subject || !form.description}
                                    className="w-full bg-app-primary hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-900/20 active:scale-[0.98]"
                                >
                                    {isSubmitting ? 'Submitting Ticket...' : 'Submit Ticket'}
                                </button>
                            </form>
                         )}
                    </div>
                )}

                {activeTab === 'HISTORY' && (
                    <div className="space-y-4 animate-fade-in">
                        {disputes.length === 0 ? (
                            <div className="text-center py-12 text-slate-500">
                                <p>No active disputes found.</p>
                            </div>
                        ) : (
                            disputes.map(dispute => (
                                <div key={dispute.id} className="bg-app-card border border-slate-800 rounded-2xl p-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-2">
                                            <span className="text-slate-500 text-xs font-mono">{dispute.ticketId}</span>
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                                                dispute.status === 'RESOLVED' ? 'bg-green-900/20 text-green-500 border-green-900/50' :
                                                dispute.status === 'IN_PROGRESS' ? 'bg-yellow-900/20 text-yellow-500 border-yellow-900/50' :
                                                'bg-blue-900/20 text-blue-500 border-blue-900/50'
                                            }`}>
                                                {dispute.status.replace('_', ' ')}
                                            </span>
                                        </div>
                                        <span className="text-slate-500 text-[10px]">{dispute.createdAt.toLocaleDateString()}</span>
                                    </div>
                                    <h4 className="text-white font-bold text-sm mb-1">{dispute.subject}</h4>
                                    <p className="text-slate-400 text-xs line-clamp-2">{dispute.description}</p>
                                    {dispute.hasAttachment && (
                                        <div className="mt-3 flex items-center gap-1 text-xs text-slate-500">
                                            <PaperclipIcon /> 1 Attachment
                                        </div>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default SupportView;