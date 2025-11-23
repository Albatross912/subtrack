
import React, { useEffect, useState } from 'react';
import { Group, GroupMember, User, GroupCredentials, Enquiry } from '../types';
import { 
    ArrowLeftIcon, CopyIcon, ShareIcon, UsersIcon, CheckIcon, ClockIcon, 
    ShieldIcon, UploadIcon, EyeIcon, EyeOffIcon, FileTextIcon, CheckCircleIcon,
    AlertTriangleIcon, LockIcon, HelpCircleIcon, MessageCircleIcon, Share2Icon, CheckBadgeIcon, XIcon
} from './Icons';
import PaymentModal from './PaymentModal';
import GroupChat from './GroupChat';
import EnquiryChat from './EnquiryChat';

interface GroupDetailViewProps {
  group: Group;
  currentUser: User;
  onBack: () => void;
  onJoinGroup: (group: Group) => void;
  onFulfillGroup?: (groupId: string, credentials: GroupCredentials, proofUrl: string) => void;
  onNotificationTrigger?: (title: string, message: string, type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR') => void;
  onReportIssue?: (groupId: string, groupName: string) => void;
  onSendMessage?: (groupId: string, text: string) => void;
  
  // Enquiry Props
  enquiries?: Enquiry[];
  onStartEnquiry?: (groupId: string) => void;
  onSendEnquiryMessage?: (enquiryId: string, text: string) => void;

  // Deep Linking Props
  initialTab?: 'DETAILS' | 'CHAT' | 'ENQUIRY';
  initialEnquiryId?: string;
}

const GroupDetailView: React.FC<GroupDetailViewProps> = ({ 
    group: initialGroup, currentUser, onBack, onJoinGroup, onFulfillGroup, 
    onNotificationTrigger, onReportIssue, onSendMessage,
    enquiries = [], onStartEnquiry, onSendEnquiryMessage,
    initialTab = 'DETAILS', initialEnquiryId
}) => {
  const [group, setGroup] = useState<Group>(initialGroup);
  const [activeTab, setActiveTab] = useState<'DETAILS' | 'CHAT' | 'ENQUIRY'>(initialTab);
  const [showPayment, setShowPayment] = useState(false);
  const [showInvite, setShowInvite] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Enquiry State
  const [activeEnquiryId, setActiveEnquiryId] = useState<string | null>(initialEnquiryId || null);
  
  // Fulfillment State
  const [isFulfilling, setIsFulfilling] = useState(false);
  const [credentialsForm, setCredentialsForm] = useState<GroupCredentials>({
      username: '',
      password: '',
      instructions: ''
  });
  const [proofFile, setProofFile] = useState<string | null>(null);

  // Check membership & Ownership
  const isMember = group.members.some(m => m.id === currentUser.phoneNumber || m.name === currentUser.name || m.id === currentUser.name);
  const hasPaid = isMember && group.members.find(m => (m.id === currentUser.phoneNumber || m.name === currentUser.name))?.status === 'PAID';
  const isOwner = group.members.find(m => m.isOwner)?.name === currentUser.name;
  
  const canAccessChat = hasPaid || isOwner;

  // Sync prop updates to local state
  useEffect(() => {
      setGroup(initialGroup);
  }, [initialGroup]);

  // Find my enquiry if I am not a member
  const myEnquiry = !isMember ? enquiries.find(e => e.userId === currentUser.phoneNumber) : null;

  const copyLink = () => {
    navigator.clipboard.writeText(`https://subtrack.app/join/${group.id}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePaymentSuccess = () => {
    setShowPayment(false);
    onJoinGroup(group);
    
    setGroup(prev => ({
        ...prev,
        members: [
            ...prev.members,
            {
                id: currentUser.phoneNumber,
                name: currentUser.name,
                avatarUrl: currentUser.avatarUrl,
                status: 'PAID',
                joinedAt: new Date()
            }
        ]
    }));

    setActiveTab('CHAT');
    onNotificationTrigger?.('Payment Successful', `You joined ${group.productName} successfully.`, 'SUCCESS');
  };

  const handleFulfillSubmit = () => {
      if (!onFulfillGroup) return;
      setIsFulfilling(true);
      setTimeout(() => {
          onFulfillGroup(
              group.id, 
              credentialsForm, 
              proofFile || 'https://via.placeholder.com/150?text=Receipt'
          );
          setIsFulfilling(false);
          onNotificationTrigger?.('Group Fulfilled', 'You have successfully fulfilled the group order.', 'SUCCESS');
      }, 1500);
  };

  const handleSendMessage = (text: string) => {
      if(onSendMessage) {
          onSendMessage(group.id, text);
      }
  };

  const handleStartEnquiryChat = () => {
      if (onStartEnquiry) {
          onStartEnquiry(group.id);
          setActiveTab('ENQUIRY');
      }
  };

  const progress = (group.members.length / group.maxMembers) * 100;

  return (
    <div className="fixed inset-0 bg-[#09090b] z-[60] flex flex-col animate-slide-up overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="group-title">
        {/* Header */}
        <div className="flex flex-col border-b border-slate-900 bg-[#09090b]/80 backdrop-blur-md sticky top-0 z-10">
            <div className="p-4 flex items-center gap-4">
                <button onClick={onBack} className="text-slate-400 hover:text-white" aria-label="Back">
                    <ArrowLeftIcon />
                </button>
                <div className="flex-1">
                    <h1 id="group-title" className="text-white font-bold text-lg leading-tight">{group.productName} Group</h1>
                    <p className="text-slate-500 text-xs">Created by {isOwner ? 'You' : 'Admin'}</p>
                </div>
                <button 
                    onClick={() => onReportIssue && onReportIssue(group.id, group.productName)}
                    className="text-slate-500 hover:text-red-400 p-2"
                    aria-label="Report Issue"
                >
                    <AlertTriangleIcon />
                </button>
            </div>

            {/* Tabs */}
            <div className="flex px-4" role="tablist">
                <button 
                    role="tab"
                    aria-selected={activeTab === 'DETAILS'}
                    onClick={() => setActiveTab('DETAILS')}
                    className={`flex-1 pb-3 text-sm font-bold text-center transition-colors relative ${activeTab === 'DETAILS' ? 'text-white' : 'text-slate-500'}`}
                >
                    Details
                    {activeTab === 'DETAILS' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-app-primary"></div>}
                </button>
                <button 
                    role="tab"
                    aria-selected={activeTab === 'CHAT'}
                    onClick={() => canAccessChat && setActiveTab('CHAT')}
                    className={`flex-1 pb-3 text-sm font-bold text-center transition-colors relative flex items-center justify-center gap-2 ${activeTab === 'CHAT' ? 'text-white' : 'text-slate-500'}`}
                >
                    Chat
                    {!canAccessChat && <LockIcon />}
                    {canAccessChat && <span className="bg-app-primary text-[10px] px-1.5 rounded-full text-white">New</span>}
                    {activeTab === 'CHAT' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-app-primary"></div>}
                </button>
                
                {isOwner && (
                     <button 
                        role="tab"
                        aria-selected={activeTab === 'ENQUIRY'}
                        onClick={() => setActiveTab('ENQUIRY')}
                        className={`flex-1 pb-3 text-sm font-bold text-center transition-colors relative flex items-center justify-center gap-2 ${activeTab === 'ENQUIRY' ? 'text-white' : 'text-slate-500'}`}
                    >
                        Enquiries
                        {enquiries.length > 0 && <span className="bg-red-500 text-[10px] px-1.5 rounded-full text-white">{enquiries.length}</span>}
                        {activeTab === 'ENQUIRY' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-app-primary"></div>}
                    </button>
                )}
            </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar bg-[#09090b]">
            
            {activeTab === 'CHAT' ? (
                canAccessChat ? (
                    <GroupChat 
                        group={group} 
                        currentUser={currentUser} 
                        onSendMessage={handleSendMessage}
                    />
                ) : (
                    <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                        <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 mb-4">
                            <LockIcon />
                        </div>
                        <h3 className="text-white font-bold text-lg">Chat Locked</h3>
                        <p className="text-slate-400 text-sm mt-2">
                            Join the group and complete your payment to access the members-only chat.
                        </p>
                    </div>
                )
            ) : activeTab === 'ENQUIRY' ? (
                 isOwner ? (
                     // OWNER VIEW OF ENQUIRIES
                     activeEnquiryId ? (
                         <div className="h-full flex flex-col">
                             <button onClick={() => setActiveEnquiryId(null)} className="p-2 text-slate-400 text-xs flex items-center gap-1 border-b border-slate-800 bg-slate-900">
                                 <ArrowLeftIcon /> Back to Inbox
                             </button>
                             <div className="flex-1 overflow-hidden">
                                 <EnquiryChat 
                                     enquiry={enquiries.find(e => e.id === activeEnquiryId)!} 
                                     currentUser={currentUser}
                                     onSendMessage={(txt) => onSendEnquiryMessage && onSendEnquiryMessage(activeEnquiryId, txt)}
                                 />
                             </div>
                         </div>
                     ) : (
                         <div className="p-4 space-y-3">
                             <h3 className="text-white font-bold text-sm mb-2">Incoming Enquiries</h3>
                             {enquiries.length === 0 ? (
                                 <div className="text-slate-500 text-center py-12 text-sm">No enquiries yet.</div>
                             ) : (
                                 enquiries.map(enq => (
                                     <div 
                                        key={enq.id} 
                                        onClick={() => setActiveEnquiryId(enq.id)}
                                        className="bg-app-card border border-slate-800 p-4 rounded-xl active:scale-95 transition-transform flex items-center gap-4 cursor-pointer"
                                     >
                                         <div className="w-10 h-10 rounded-full bg-indigo-900/50 flex items-center justify-center text-indigo-300 font-bold">
                                             {enq.userName[0]}
                                         </div>
                                         <div className="flex-1">
                                             <div className="flex justify-between">
                                                <h4 className="text-white font-bold text-sm">{enq.userName}</h4>
                                                <span className="text-[10px] text-slate-500">{enq.lastUpdatedAt.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</span>
                                             </div>
                                             <p className="text-slate-400 text-xs truncate">{enq.messages[enq.messages.length - 1]?.text || 'Start chat'}</p>
                                         </div>
                                         <div className="text-app-primary"><MessageCircleIcon /></div>
                                     </div>
                                 ))
                             )}
                         </div>
                     )
                 ) : (
                     // USER VIEW OF ENQUIRY (Single)
                     <EnquiryChat 
                         enquiry={myEnquiry!} 
                         currentUser={currentUser}
                         onSendMessage={(txt) => onSendEnquiryMessage && onSendEnquiryMessage(myEnquiry!.id, txt)}
                     />
                 )
            ) : (
                // DETAILS TAB CONTENT
                <div className="p-6 pb-32 animate-fade-in">
                    
                    {/* Group Status Badge Mobile */}
                    <div className="flex justify-center mb-6">
                        <div className={`px-4 py-1.5 rounded-full text-xs font-bold border shadow-lg ${
                            group.status === 'COMPLETED' ? 'bg-gradient-to-r from-green-900/40 to-emerald-900/40 text-green-400 border-green-500/30' :
                            group.status === 'FULL' ? 'bg-gradient-to-r from-orange-900/40 to-amber-900/40 text-orange-400 border-orange-500/30' : 
                            group.status === 'CANCELLED' ? 'bg-gradient-to-r from-red-900/40 to-pink-900/40 text-red-400 border-red-500/30' :
                            'bg-gradient-to-r from-blue-900/40 to-indigo-900/40 text-blue-400 border-blue-500/30'
                        }`}>
                            STATUS: {group.status === 'FULL' ? 'PROCESSING' : group.status}
                        </div>
                    </div>

                    {/* PROCESSING STATE FOR MEMBERS (Non-Owner) */}
                    {!isOwner && group.status === 'FULL' && (
                        <div className="bg-app-card border border-slate-800 rounded-3xl p-6 mb-6 flex flex-col items-center text-center">
                            <div className="w-16 h-16 rounded-full bg-orange-500/10 text-orange-500 flex items-center justify-center mb-4 animate-pulse">
                                <ClockIcon />
                            </div>
                            <h3 className="text-white font-bold text-lg">Processing Order</h3>
                            <p className="text-slate-400 text-sm mt-2 max-w-[200px]">
                                Group is full! The admin is currently purchasing the subscription. Access details will appear here shortly.
                            </p>
                        </div>
                    )}
                    
                    {/* Status Card (Progress) */}
                    {group.status !== 'COMPLETED' && (
                        <div className="bg-app-card rounded-3xl p-6 border border-slate-800 mb-6 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-slate-800">
                                <div className="h-full bg-app-primary transition-all duration-500" style={{ width: `${progress}%` }}></div>
                            </div>
                            
                            <div className="flex justify-between items-start mb-6 mt-2">
                                <div>
                                    <p className="text-slate-400 text-xs uppercase tracking-wider font-medium mb-1">Total Cost</p>
                                    <p className="text-2xl font-bold text-white">{group.currency}{group.price}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-slate-400 text-xs uppercase tracking-wider font-medium mb-1">Per Member</p>
                                    <p className="text-app-primary text-2xl font-bold">{group.currency}{group.costPerMember}</p>
                                </div>
                            </div>

                            {isMember && group.status === 'OPEN' && (
                                <div className="flex gap-2">
                                    <button 
                                        onClick={copyLink}
                                        className="flex-1 bg-app-primary hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
                                    >
                                        {copied ? <CheckIcon /> : <CopyIcon />}
                                        {copied ? 'Copied' : 'Copy Link'}
                                    </button>
                                    <button 
                                        onClick={() => setShowInvite(true)}
                                        className="w-12 bg-slate-800 hover:bg-slate-700 text-white rounded-xl flex items-center justify-center border border-slate-700"
                                    >
                                        <Share2Icon />
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Escrow Note */}
                    {group.status !== 'COMPLETED' && (
                        <div className="flex items-center gap-3 p-4 rounded-xl bg-yellow-900/10 border border-yellow-900/20 mb-6">
                            <div className="text-yellow-500">
                                <ShieldIcon />
                            </div>
                            <div>
                                <p className="text-white text-xs font-bold">Secure Escrow Payment</p>
                                <p className="text-slate-400 text-[10px]">Money is held safely until group is full.</p>
                            </div>
                        </div>
                    )}

                    {/* Members List */}
                    <div className="mb-6" role="list">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-white font-bold flex items-center gap-2">
                                <UsersIcon /> Members 
                                <span className="bg-slate-800 text-slate-400 text-xs px-2 py-0.5 rounded-full">{group.members.length}/{group.maxMembers}</span>
                            </h3>
                        </div>

                        <div className="space-y-3">
                            {group.members.map((member) => (
                                <div key={member.id} className="flex items-center justify-between bg-app-card/50 p-3 rounded-2xl border border-slate-800/50" role="listitem">
                                    <div className="flex items-center gap-3">
                                        <div className="relative">
                                            <div className={`w-10 h-10 rounded-full overflow-hidden bg-slate-700 ${member.isOwner ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-[#09090b]' : ''}`}>
                                                <img src={member.avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`} alt={member.name} />
                                            </div>
                                            {member.isOwner && (
                                                <div className="absolute -bottom-1 -right-1 text-indigo-500 bg-black rounded-full">
                                                    <CheckBadgeIcon />
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <p className="text-white text-sm font-bold flex items-center gap-1">
                                                {member.name}
                                                {member.isOwner && <span className="text-[9px] font-normal text-slate-400">(Owner)</span>}
                                            </p>
                                            <p className="text-slate-500 text-[10px]">Joined {member.joinedAt.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                                        </div>
                                    </div>
                                    <div className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider flex items-center gap-1 ${
                                        member.status === 'PAID' ? 'bg-green-900/30 text-green-400 border border-green-500/20' : 
                                        member.status === 'REFUNDED' ? 'bg-red-900/30 text-red-400 border border-red-500/20' :
                                        'bg-yellow-900/30 text-yellow-400 border border-yellow-500/20'
                                    }`}>
                                        {member.status === 'PAID' && <ShieldIcon />} 
                                        {member.status}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>

        {/* Join/Pay Bar for Non-Members */}
        {activeTab === 'DETAILS' && !isMember && group.status === 'OPEN' && (
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-[#09090b]/95 border-t border-slate-800 backdrop-blur-lg z-20 flex gap-3">
                <button 
                    onClick={handleStartEnquiryChat}
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
                >
                    <HelpCircleIcon />
                    Ask Owner
                </button>
                <button 
                    onClick={() => setShowPayment(true)}
                    className="flex-[2] bg-app-primary hover:bg-indigo-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-900/30 active:scale-[0.98]"
                >
                    Pay {group.currency}{group.costPerMember} & Join
                </button>
            </div>
        )}

        {/* INVITE SHEET */}
        {showInvite && (
            <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4">
                <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={() => setShowInvite(false)}></div>
                <div className="bg-[#18181b] w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 relative z-10 animate-slide-up border-t sm:border border-slate-800">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-white font-bold">Invite to Group</h3>
                        <button onClick={() => setShowInvite(false)} className="text-slate-400 hover:text-white"><XIcon /></button>
                    </div>
                    
                    {/* Preview Card */}
                    <div className="bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-indigo-500/30 rounded-2xl p-5 mb-6 text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-3 opacity-20"><Share2Icon /></div>
                        <div className="w-16 h-16 mx-auto rounded-2xl mb-3 flex items-center justify-center text-white text-2xl font-bold shadow-lg" style={{ backgroundColor: group.color }}>
                            {group.productName[0]}
                        </div>
                        <h4 className="text-white font-bold text-lg">Join my {group.productName} Family Plan</h4>
                        <p className="text-slate-400 text-sm mt-1">Only {group.currency}{group.costPerMember}/mo per person.</p>
                        <div className="mt-4 bg-indigo-600 text-white font-bold py-2 px-6 rounded-full inline-block text-sm">
                            Join Now
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <button 
                            onClick={copyLink}
                            className="bg-app-card hover:bg-slate-800 text-white font-bold py-3 rounded-xl border border-slate-700 flex flex-col items-center gap-1 transition-colors"
                        >
                            <CopyIcon />
                            <span className="text-xs">{copied ? 'Copied' : 'Copy Link'}</span>
                        </button>
                        <button 
                            className="bg-app-card hover:bg-slate-800 text-white font-bold py-3 rounded-xl border border-slate-700 flex flex-col items-center gap-1 transition-colors"
                        >
                            <ShareIcon />
                            <span className="text-xs">Share</span>
                        </button>
                    </div>
                </div>
            </div>
        )}

        {showPayment && (
            <PaymentModal 
                amount={group.costPerMember} 
                currency={group.currency}
                recipientName={`${group.productName} Group`}
                onSuccess={handlePaymentSuccess}
                onClose={() => setShowPayment(false)}
            />
        )}
    </div>
  );
};

export default GroupDetailView;
