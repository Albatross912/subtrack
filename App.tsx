
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ActionCard from './components/ActionCard';
import QuickPayments from './components/QuickPayments';
import SubscriptionList from './components/SubscriptionList';
import BottomNav from './components/BottomNav';
import ChatInterface from './components/ChatInterface';
import AuthScreen from './components/AuthScreen';
import ProfileView from './components/ProfileView';
import ExploreView from './components/ExploreView';
import GroupDetailView from './components/GroupDetailView';
import ActiveGroupsWidget from './components/ActiveGroupsWidget';
import WalletView from './components/WalletView';
import NotificationsSheet from './components/NotificationsSheet';
import SupportView from './components/SupportView';
import AdminView from './components/AdminView';
import { ToastContainer, ToastProps } from './components/Toast';
import { ThemeProvider } from './components/ThemeContext';
import { 
    User, Group, Product, GroupMember, Wallet, Transaction, 
    GroupCredentials, AppNotification, Dispute, AuditLog, AdminStats, GroupMessage, Enquiry 
} from './types';

// Initial Products Data
const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Spotify Premium',
    description: 'Ad-free music listening, offline playback.',
    price: 199,
    originalPrice: 199,
    currency: '₹',
    category: 'Music',
    icon: null,
    color: '#1DB954',
    features: ['Ad-free', 'Offline']
  },
  {
    id: 'p2',
    name: 'Netflix Premium',
    description: '4K Ultra HD, 4 Screens.',
    price: 649,
    originalPrice: 649,
    currency: '₹',
    category: 'OTT',
    icon: null,
    color: '#E50914',
    features: ['4K', '4 Screens']
  },
  {
    id: 'p3',
    name: 'YouTube Premium',
    description: 'Ad-free videos, Background play.',
    price: 129,
    originalPrice: 129,
    currency: '₹',
    category: 'OTT',
    icon: null,
    color: '#FF0000',
    features: ['No Ads', 'Music']
  },
  {
    id: 'p5',
    name: 'Xbox Game Pass',
    description: 'Access to over 100 high-quality games.',
    price: 549,
    originalPrice: 549,
    currency: '₹',
    category: 'Gaming',
    icon: null,
    color: '#107C10',
    features: ['100+ Games', 'Day 1 Release']
  }
];

const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [user, setUser] = useState<User | null>(null);
  
  // Products State (Lifted for Admin Access)
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);

  // Group Management State
  const [groups, setGroups] = useState<Group[]>([]);
  const [openGroups, setOpenGroups] = useState<Group[]>([]);
  
  // Navigation / Deep Linking State
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [initialGroupTab, setInitialGroupTab] = useState<'DETAILS' | 'CHAT' | 'ENQUIRY'>('DETAILS');
  const [initialEnquiryId, setInitialEnquiryId] = useState<string | undefined>(undefined);

  // Enquiry State
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);

  // Notification & Toast State
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [toasts, setToasts] = useState<ToastProps[]>([]);

  // Admin State
  const [showAdmin, setShowAdmin] = useState(false);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  
  // Dispute State
  const [showSupport, setShowSupport] = useState(false);
  const [disputes, setDisputes] = useState<Dispute[]>([]);

  // Wallet State
  const [wallet, setWallet] = useState<Wallet>({
    balance: 2450,
    escrowBalance: 0,
    currency: '₹',
    transactions: [
        { id: 't1', title: 'Deposit', date: new Date(Date.now() - 86400000), amount: 3000, currency: '₹', type: 'CREDIT', status: 'SUCCESS' }
    ]
  });

  // Check for persisted session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('subtrack_user');
    if (storedUser) {
        setUser(JSON.parse(storedUser));
    }
    
    // Mock Open Groups for Explore
    setOpenGroups([
        {
            id: 'g-mock-1',
            productId: 'p2',
            productName: 'Netflix Premium',
            price: 649,
            currency: '₹',
            maxMembers: 4,
            costPerMember: 163,
            expiresAt: new Date(Date.now() + 86400000),
            members: [{ id: 'admin', name: 'Admin', status: 'PAID', joinedAt: new Date(), isOwner: true }],
            status: 'OPEN',
            color: '#E50914',
            messages: [
                {
                    id: 'm1',
                    groupId: 'g-mock-1',
                    senderId: 'SYSTEM',
                    senderName: 'System',
                    text: 'Group created by Admin',
                    timestamp: new Date(Date.now() - 100000),
                    isSystem: true,
                    type: 'TEXT'
                }
            ]
        },
        {
            id: 'g-mock-2',
            productId: 'p5',
            productName: 'Xbox Game Pass',
            price: 549,
            currency: '₹',
            maxMembers: 2,
            costPerMember: 275,
            expiresAt: new Date(Date.now() + 43200000),
            members: [{ id: 'gamer1', name: 'ProGamer', status: 'PAID', joinedAt: new Date(), isOwner: true }],
            status: 'OPEN',
            color: '#107C10',
            messages: []
        }
    ]);

    // Mock Enquiry for Demo (Admin View)
    setEnquiries([
        {
            id: 'e1',
            groupId: 'g-mock-1',
            userId: 'u-unknown',
            userName: 'Rahul Kumar',
            ownerId: 'admin', // Admin owns g-mock-1
            lastUpdatedAt: new Date(),
            messages: [
                {
                    id: 'em1',
                    groupId: 'g-mock-1',
                    senderId: 'u-unknown',
                    senderName: 'Rahul Kumar',
                    text: 'Is this Netflix plan 4K UHD?',
                    timestamp: new Date(Date.now() - 3600000),
                    type: 'TEXT'
                }
            ]
        }
    ]);
  }, []);

  const removeToast = (id: string) => {
      setToasts(prev => prev.filter(t => t.id !== id));
  };

  const triggerNotification = (title: string, message: string, type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR') => {
      const newNotif: AppNotification = {
          id: `n-${Date.now()}`,
          title,
          message,
          type,
          timestamp: new Date(),
          read: false
      };
      setNotifications(prev => [newNotif, ...prev]);
      
      // Add Toast
      const newToast: ToastProps = {
          id: `t-${Date.now()}`,
          title,
          message,
          type,
          onClose: removeToast
      };
      setToasts(prev => [...prev, newToast]);
  };

  const addSystemMessage = (groupId: string, text: string) => {
      const msg: GroupMessage = {
          id: `sys-${Date.now()}`,
          groupId,
          senderId: 'SYSTEM',
          senderName: 'System',
          text,
          timestamp: new Date(),
          isSystem: true,
          type: 'TEXT'
      };

      const updater = (g: Group) => g.id === groupId ? { ...g, messages: [...g.messages, msg] } : g;
      setGroups(prev => prev.map(updater));
      setOpenGroups(prev => prev.map(updater));
      if (selectedGroup?.id === groupId) setSelectedGroup(prev => prev ? updater(prev) : null);
  };

  // --- AUTH HANDLERS ---
  const handleLogin = (userData: User) => {
      if(userData.phoneNumber === '9999999999') {
          userData.role = 'ADMIN';
          userData.name = 'Admin';
      }
      setUser(userData);
      localStorage.setItem('subtrack_user', JSON.stringify(userData));
      triggerNotification('Welcome back!', 'You have successfully logged in.', 'SUCCESS');
  };

  const handleLogout = () => {
      setUser(null);
      localStorage.removeItem('subtrack_user');
      setActiveTab('home');
  };

  const handleUpdateProfile = (updatedUser: User) => {
      setUser(updatedUser);
      localStorage.setItem('subtrack_user', JSON.stringify(updatedUser));
      triggerNotification('Profile Updated', 'Your profile details have been saved.', 'SUCCESS');
  };

  // --- GROUP HANDLERS ---
  const handleOpenGroup = (group: Group, tab: 'DETAILS' | 'CHAT' | 'ENQUIRY' = 'DETAILS', enquiryId?: string) => {
      setSelectedGroup(group);
      setInitialGroupTab(tab);
      setInitialEnquiryId(enquiryId);
  };

  const handleCreateGroup = (product: Product, config: { slots: number, duration: string }) => {
    if (!user) return;
    
    const costPerMember = Math.ceil(product.price / config.slots);
    
    if (wallet.balance < costPerMember) {
        triggerNotification('Insufficient Balance', 'Please top up your wallet to create a group.', 'ERROR');
        return;
    }

    const newTx: Transaction = {
        id: `tx-${Date.now()}`,
        title: `Created ${product.name} Group`,
        date: new Date(),
        amount: costPerMember,
        currency: '₹',
        type: 'DEBIT',
        status: 'SUCCESS'
    };

    setWallet(prev => ({
        ...prev,
        balance: prev.balance - costPerMember,
        escrowBalance: prev.escrowBalance + costPerMember, 
        transactions: [newTx, ...prev.transactions]
    }));

    const newGroup: Group = {
        id: `g-${Date.now()}`,
        productId: product.id,
        productName: product.name,
        price: product.price,
        currency: product.currency,
        maxMembers: config.slots,
        costPerMember: costPerMember,
        expiresAt: new Date(Date.now() + 86400000), 
        members: [{
            id: user.phoneNumber,
            name: user.name,
            avatarUrl: user.avatarUrl,
            status: 'PAID',
            joinedAt: new Date(),
            isOwner: true
        }],
        status: 'OPEN',
        color: product.color,
        messages: [
            {
                id: `msg-init-${Date.now()}`,
                groupId: `g-${Date.now()}`,
                senderId: 'SYSTEM',
                senderName: 'System',
                text: `Group created for ${product.name}`,
                timestamp: new Date(),
                isSystem: true,
                type: 'TEXT'
            }
        ]
    };

    setGroups(prev => [newGroup, ...prev]);
    handleOpenGroup(newGroup);
    triggerNotification('Group Created', `${product.name} group created successfully.`, 'SUCCESS');
  };

  const handleJoinGroup = (groupToJoin: Group) => {
      if (!user) return;
      
      const newTx: Transaction = {
          id: `tx-${Date.now()}`,
          title: `Joined ${groupToJoin.productName}`,
          date: new Date(),
          amount: groupToJoin.costPerMember,
          currency: '₹',
          type: 'ESCROW_HOLD',
          status: 'SUCCESS'
      };

      setWallet(prev => ({
          ...prev,
          balance: prev.balance - groupToJoin.costPerMember,
          escrowBalance: prev.escrowBalance + groupToJoin.costPerMember,
          transactions: [newTx, ...prev.transactions]
      }));

      const updateGroupList = (list: Group[]) => {
          return list.map(g => {
              if (g.id === groupToJoin.id) {
                  const updatedMembers = [...g.members, {
                      id: user.phoneNumber,
                      name: user.name,
                      avatarUrl: user.avatarUrl,
                      status: 'PAID' as const,
                      joinedAt: new Date()
                  }];
                  const isFull = updatedMembers.length >= g.maxMembers;
                  
                  const sysMsg: GroupMessage = {
                      id: `sys-${Date.now()}`,
                      groupId: g.id,
                      senderId: 'SYSTEM',
                      senderName: 'System',
                      text: `${user.name} joined the group`,
                      timestamp: new Date(),
                      isSystem: true,
                      type: 'TEXT'
                  };

                  return {
                      ...g,
                      members: updatedMembers,
                      status: isFull ? 'FULL' as const : 'OPEN' as const,
                      messages: [...g.messages, sysMsg]
                  };
              }
              return g;
          });
      };

      const updatedOpenGroups = updateGroupList(openGroups);
      setOpenGroups(updatedOpenGroups);
      
      const joinedGroup = updatedOpenGroups.find(g => g.id === groupToJoin.id);
      if (joinedGroup) {
           setGroups(prev => {
               if (prev.find(g => g.id === joinedGroup.id)) return updateGroupList(prev);
               return [joinedGroup, ...prev];
           });
           handleOpenGroup(joinedGroup);
           if (joinedGroup.status === 'FULL') {
                triggerNotification('Group Full', 'The group is now full and ready for fulfillment.', 'SUCCESS');
                addSystemMessage(joinedGroup.id, 'Group is now full. Admin will fulfill shortly.');
           }
      }
  };

  const handleFulfillGroup = (groupId: string, credentials: GroupCredentials, proofUrl: string) => {
      const updater = (g: Group) => {
          if (g.id === groupId) {
              return {
                  ...g,
                  status: 'COMPLETED' as const,
                  credentials,
                  proofUrl
              };
          }
          return g;
      };

      setGroups(prev => prev.map(updater));
      setOpenGroups(prev => prev.map(updater));
      setSelectedGroup(prev => prev?.id === groupId ? { ...prev, status: 'COMPLETED', credentials, proofUrl } : prev);
      addSystemMessage(groupId, 'Group order completed. Check details tab for access.');

      const group = groups.find(g => g.id === groupId);
      if(group) {
        setWallet(prev => ({
             ...prev,
             escrowBalance: Math.max(0, prev.escrowBalance - group.costPerMember),
             transactions: [
                 {
                     id: `tx-rel-${Date.now()}`,
                     title: `Escrow Released: ${group.productName}`,
                     date: new Date(),
                     amount: group.costPerMember,
                     currency: '₹',
                     type: 'ESCROW_RELEASE',
                     status: 'SUCCESS'
                 },
                 ...prev.transactions
             ]
        }));
      }
  };

  const handleSendMessage = (groupId: string, text: string) => {
      if (!user) return;
      const msg: GroupMessage = {
          id: `msg-${Date.now()}`,
          groupId,
          senderId: user.phoneNumber,
          senderName: user.name,
          avatarUrl: user.avatarUrl,
          text,
          timestamp: new Date(),
          type: 'TEXT'
      };
      
      const updater = (g: Group) => g.id === groupId ? { ...g, messages: [...g.messages, msg] } : g;
      setGroups(prev => prev.map(updater));
      setOpenGroups(prev => prev.map(updater));
      if (selectedGroup?.id === groupId) setSelectedGroup(prev => prev ? updater(prev) : null);
  };

  // --- ENQUIRY HANDLERS ---
  const handleStartEnquiry = (groupId: string) => {
      if (!user) return;
      const existing = enquiries.find(e => e.groupId === groupId && e.userId === user.phoneNumber);
      if (!existing) {
          const group = openGroups.find(g => g.id === groupId) || groups.find(g => g.id === groupId);
          if (group) {
              const owner = group.members.find(m => m.isOwner);
              if (owner) {
                  const newEnquiry: Enquiry = {
                      id: `enq-${Date.now()}`,
                      groupId: groupId,
                      userId: user.phoneNumber,
                      userName: user.name,
                      ownerId: owner.id === 'admin' ? 'admin' : owner.id, 
                      messages: [],
                      lastUpdatedAt: new Date()
                  };
                  setEnquiries(prev => [...prev, newEnquiry]);
              }
          }
      }
  };

  const handleSendEnquiryMessage = (enquiryId: string, text: string) => {
      if (!user) return;
      
      const msg: GroupMessage = {
          id: `em-${Date.now()}`,
          groupId: enquiryId, 
          senderId: user.phoneNumber,
          senderName: user.name,
          text,
          timestamp: new Date(),
          type: 'TEXT'
      };

      setEnquiries(prev => prev.map(e => {
          if (e.id === enquiryId) {
              return { ...e, messages: [...e.messages, msg], lastUpdatedAt: new Date() };
          }
          return e;
      }));
  };

  // --- WALLET HANDLERS ---
  const handleTopUp = (amount: number) => {
      setWallet(prev => ({
          ...prev,
          balance: prev.balance + amount,
          transactions: [{
              id: `tx-top-${Date.now()}`,
              title: 'Wallet Top Up',
              date: new Date(),
              amount: amount,
              currency: '₹',
              type: 'CREDIT',
              status: 'SUCCESS'
          }, ...prev.transactions]
      }));
      triggerNotification('Wallet Credited', `₹${amount} added to your wallet.`, 'SUCCESS');
  };

  const handleWithdraw = (amount: number) => {
      setWallet(prev => ({
          ...prev,
          balance: prev.balance - amount,
          transactions: [{
              id: `tx-wid-${Date.now()}`,
              title: 'Withdrawal to Bank',
              date: new Date(),
              amount: amount,
              currency: '₹',
              type: 'DEBIT',
              status: 'SUCCESS'
          }, ...prev.transactions]
      }));
      triggerNotification('Withdrawal Initiated', `₹${amount} transferred to bank.`, 'INFO');
  };

  // --- ADMIN HANDLERS ---
  const handleAddProduct = (product: Product) => {
      setProducts(prev => [...prev, product]);
      setAuditLogs(prev => [{
          id: `log-${Date.now()}`,
          action: 'ADD_PRODUCT',
          adminName: user?.name || 'Admin',
          details: `Added product: ${product.name}`,
          timestamp: new Date(),
          severity: 'INFO'
      }, ...prev]);
      triggerNotification('Product Added', `${product.name} added to catalog.`, 'SUCCESS');
  };

  const handleDeleteProduct = (id: string) => {
      setProducts(prev => prev.filter(p => p.id !== id));
      setAuditLogs(prev => [{
          id: `log-${Date.now()}`,
          action: 'DELETE_PRODUCT',
          adminName: user?.name || 'Admin',
          details: `Deleted product ID: ${id}`,
          timestamp: new Date(),
          severity: 'WARNING'
      }, ...prev]);
      triggerNotification('Product Deleted', 'Product removed from catalog.', 'INFO');
  };

  const handleCancelGroup = (groupId: string) => {
      const updateGroupStatus = (g: Group) => {
        if (g.id === groupId) {
             const updatedMembers = g.members.map(m => ({...m, status: 'REFUNDED' as const}));
             return { ...g, status: 'CANCELLED' as const, members: updatedMembers };
        }
        return g;
      };

      setGroups(prev => prev.map(updateGroupStatus));
      setOpenGroups(prev => prev.map(updateGroupStatus));
      setSelectedGroup(prev => prev?.id === groupId ? updateGroupStatus(prev) : prev);
      addSystemMessage(groupId, 'Group cancelled by Admin. Refunds processed.');

      const group = groups.find(g => g.id === groupId) || openGroups.find(g => g.id === groupId);
      if (group) {
          const myMembership = group.members.find(m => m.name === user?.name);
          if (myMembership && myMembership.status === 'PAID') {
              handleTopUp(group.costPerMember); 
              triggerNotification('Refund Processed', `₹${group.costPerMember} refunded for cancelled group.`, 'INFO');
          }
      }

      setAuditLogs(prev => [{
          id: `log-${Date.now()}`,
          action: 'CANCEL_GROUP',
          adminName: user?.name || 'Admin',
          details: `Force cancelled group ID: ${groupId}`,
          timestamp: new Date(),
          severity: 'CRITICAL'
      }, ...prev]);
  };

  const getAdminStats = (): AdminStats => {
      const active = groups.filter(g => g.status === 'OPEN' || g.status === 'FULL').length + openGroups.length;
      const escrow = groups.reduce((acc, g) => acc + (g.status !== 'COMPLETED' ? g.price : 0), 0);
      return {
          activeGroups: active,
          totalEscrow: escrow,
          failedPayments: 12,
          totalUsers: 1240
      };
  };

  // --- SUPPORT HANDLERS ---
  const handleRaiseDispute = (dispute: Dispute) => {
      setDisputes(prev => [dispute, ...prev]);
      triggerNotification('Ticket Created', `Ticket ${dispute.ticketId} has been created.`, 'INFO');
  };

  // --- VIEW RENDERING ---
  if (!user) {
    return <AuthScreen onLogin={handleLogin} />;
  }

  const mySubscriptions = groups.filter(g => 
      g.members.some(m => m.id === user.phoneNumber || m.name === user.name)
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="animate-fade-in pb-24">
            <ActionCard />
            <ActiveGroupsWidget groups={groups.filter(g => g.status !== 'CANCELLED')} onGroupClick={(g) => handleOpenGroup(g)} />
            <QuickPayments />
            <SubscriptionList 
                groups={mySubscriptions} 
                currentUser={user}
                onManage={(g) => handleOpenGroup(g)}
            />
          </div>
        );
      case 'explore':
        return (
          <ExploreView 
            onCreateGroup={handleCreateGroup} 
            openGroups={openGroups.filter(g => g.status === 'OPEN')}
            onGroupClick={(g) => handleOpenGroup(g)}
            products={products}
          />
        );
      case 'wallet':
        return <WalletView wallet={wallet} onTopUp={handleTopUp} onWithdraw={handleWithdraw} />;
      case 'chat':
        return (
            <ChatInterface 
                groups={groups}
                enquiries={enquiries}
                currentUser={user}
                onOpenGroup={(g) => handleOpenGroup(g, 'CHAT')}
                onOpenEnquiry={(e) => {
                     const group = groups.find(g => g.id === e.groupId) || openGroups.find(g => g.id === e.groupId);
                     if(group) handleOpenGroup(group, 'ENQUIRY', e.id);
                }}
            />
        );
      case 'account':
        return (
            <ProfileView 
                user={user} 
                onLogout={handleLogout} 
                onUpdateProfile={handleUpdateProfile}
                onOpenSupport={() => setShowSupport(true)}
                onOpenAdmin={() => setShowAdmin(true)}
            />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-app-bg text-app-text-main font-sans selection:bg-app-primary selection:text-white overflow-hidden transition-colors duration-300">
      <div className="max-w-md mx-auto min-h-screen bg-app-bg relative shadow-2xl shadow-black/20 overflow-hidden">
        
        <div className="px-6 pt-6 h-full overflow-y-auto no-scrollbar scroll-smooth">
          <Header 
            user={user} 
            unreadCount={notifications.filter(n => !n.read).length} 
            onOpenNotifications={() => setShowNotifications(true)}
          />
          {renderContent()}
        </div>

        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
        
        {/* TOAST CONTAINER */}
        <ToastContainer toasts={toasts} removeToast={removeToast} />

        {/* OVERLAYS */}
        
        {selectedGroup && (
            <GroupDetailView 
                group={selectedGroup} 
                currentUser={user} 
                initialTab={initialGroupTab}
                initialEnquiryId={initialEnquiryId}
                onBack={() => setSelectedGroup(null)} 
                onJoinGroup={handleJoinGroup}
                onFulfillGroup={handleFulfillGroup}
                onNotificationTrigger={triggerNotification}
                onReportIssue={(groupId, groupName) => {
                    setSelectedGroup(null); 
                    setShowSupport(true);
                }}
                onSendMessage={handleSendMessage}
                
                enquiries={user.role === 'ADMIN' 
                    ? enquiries.filter(e => e.groupId === selectedGroup.id) 
                    : enquiries.filter(e => e.userId === user.phoneNumber && e.groupId === selectedGroup.id)
                }
                onStartEnquiry={handleStartEnquiry}
                onSendEnquiryMessage={handleSendEnquiryMessage}
            />
        )}

        {showNotifications && (
            <NotificationsSheet 
                notifications={notifications} 
                onClose={() => setShowNotifications(false)}
                onClearAll={() => setNotifications([])}
                onMarkAllRead={() => setNotifications(prev => prev.map(n => ({...n, read: true})))}
            />
        )}

        {showSupport && (
            <SupportView 
                disputes={disputes}
                onRaiseDispute={handleRaiseDispute}
                onClose={() => setShowSupport(false)}
            />
        )}

        {showAdmin && (
            <AdminView 
                stats={getAdminStats()}
                products={products}
                groups={[...groups, ...openGroups]}
                logs={auditLogs}
                onAddProduct={handleAddProduct}
                onDeleteProduct={handleDeleteProduct}
                onCancelGroup={handleCancelGroup}
                onBack={() => setShowAdmin(false)}
            />
        )}

      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
