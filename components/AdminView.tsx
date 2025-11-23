import React, { useState } from 'react';
import { Group, Product, User, AuditLog, AdminStats } from '../types';
import { 
  LayoutDashboardIcon, BoxIcon, ActivityIcon, ShieldIcon, 
  ArrowLeftIcon, TrashIcon, PlusIcon, CheckCircleIcon, 
  BanIcon, SearchIcon, AlertTriangleIcon 
} from './Icons';

interface AdminViewProps {
  stats: AdminStats;
  products: Product[];
  groups: Group[];
  logs: AuditLog[];
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onCancelGroup: (groupId: string) => void;
  onBack: () => void;
}

const AdminView: React.FC<AdminViewProps> = ({ 
  stats, products, groups, logs, 
  onAddProduct, onDeleteProduct, onCancelGroup, onBack 
}) => {
  const [activeTab, setActiveTab] = useState<'DASHBOARD' | 'PRODUCTS' | 'OPS' | 'LOGS'>('DASHBOARD');
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
      category: 'OTT',
      currency: '₹',
      features: []
  });

  const handleCreateProduct = () => {
      if (!newProduct.name || !newProduct.price) return;
      
      const product: Product = {
          id: `p-${Date.now()}`,
          name: newProduct.name,
          description: newProduct.description || '',
          price: Number(newProduct.price),
          originalPrice: Number(newProduct.price) + 50, // Mock
          currency: '₹',
          category: newProduct.category as any,
          icon: <div className="text-lg font-bold">{newProduct.name[0]}</div>,
          color: '#6C5DD3',
          features: ['Standard Feature'],
      };
      
      onAddProduct(product);
      setIsAddingProduct(false);
      setNewProduct({ category: 'OTT', currency: '₹' });
  };

  return (
    <div className="fixed inset-0 bg-[#09090b] z-[100] flex flex-col animate-slide-up">
        {/* Header */}
        <div className="p-6 flex items-center gap-4 border-b border-slate-900 bg-[#09090b] sticky top-0 z-10">
            <button onClick={onBack} className="text-slate-400 hover:text-white">
                <ArrowLeftIcon />
            </button>
            <h1 className="text-white font-bold text-lg flex items-center gap-2">
                <ShieldIcon /> Admin Dashboard
            </h1>
        </div>

        {/* Navigation */}
        <div className="flex border-b border-slate-900 overflow-x-auto no-scrollbar">
            {[
                { id: 'DASHBOARD', label: 'Overview', icon: <LayoutDashboardIcon /> },
                { id: 'PRODUCTS', label: 'Products', icon: <BoxIcon /> },
                { id: 'OPS', label: 'Operations', icon: <ActivityIcon /> },
                { id: 'LOGS', label: 'Audit Logs', icon: <ShieldIcon /> }
            ].map(tab => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-6 py-4 text-sm font-bold whitespace-nowrap transition-colors relative ${
                        activeTab === tab.id ? 'text-app-primary' : 'text-slate-500 hover:text-slate-300'
                    }`}
                >
                    {tab.icon}
                    {tab.label}
                    {activeTab === tab.id && (
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-app-primary"></div>
                    )}
                </button>
            ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 pb-20 no-scrollbar">
            
            {/* OVERVIEW TAB */}
            {activeTab === 'DASHBOARD' && (
                <div className="space-y-6 animate-fade-in">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-app-card border border-slate-800 p-4 rounded-2xl">
                            <p className="text-slate-500 text-xs uppercase font-bold">Active Groups</p>
                            <h2 className="text-2xl font-bold text-white mt-1">{stats.activeGroups}</h2>
                        </div>
                        <div className="bg-app-card border border-slate-800 p-4 rounded-2xl">
                            <p className="text-slate-500 text-xs uppercase font-bold">Total Users</p>
                            <h2 className="text-2xl font-bold text-white mt-1">{stats.totalUsers}</h2>
                        </div>
                        <div className="bg-app-card border border-slate-800 p-4 rounded-2xl">
                            <p className="text-slate-500 text-xs uppercase font-bold">Escrow Volume</p>
                            <h2 className="text-2xl font-bold text-indigo-400 mt-1">₹{stats.totalEscrow.toLocaleString()}</h2>
                        </div>
                        <div className="bg-app-card border border-slate-800 p-4 rounded-2xl">
                            <p className="text-slate-500 text-xs uppercase font-bold">Failed Payments</p>
                            <h2 className="text-2xl font-bold text-red-400 mt-1">{stats.failedPayments}</h2>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-white font-bold mb-4">System Health</h3>
                        <div className="bg-green-900/20 border border-green-500/20 p-4 rounded-xl flex items-center gap-3">
                            <CheckCircleIcon />
                            <div>
                                <p className="text-green-400 font-bold text-sm">All Systems Operational</p>
                                <p className="text-slate-500 text-xs">Payment Gateways: Active • Database: Healthy</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* PRODUCTS TAB */}
            {activeTab === 'PRODUCTS' && (
                <div className="animate-fade-in">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-white font-bold">Catalog Management</h3>
                        <button 
                            onClick={() => setIsAddingProduct(true)}
                            className="bg-app-primary text-white px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1"
                        >
                            <PlusIcon /> Add New
                        </button>
                    </div>

                    {isAddingProduct && (
                        <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-2xl mb-6 space-y-4 animate-slide-up">
                            <h4 className="text-white font-bold text-sm">New Product Details</h4>
                            <input 
                                type="text" placeholder="Product Name" 
                                className="w-full bg-black border border-slate-700 rounded-lg px-3 py-2 text-white text-sm"
                                value={newProduct.name || ''}
                                onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                            />
                            <div className="flex gap-3">
                                <input 
                                    type="number" placeholder="Price" 
                                    className="flex-1 bg-black border border-slate-700 rounded-lg px-3 py-2 text-white text-sm"
                                    value={newProduct.price || ''}
                                    onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})}
                                />
                                <select 
                                    className="bg-black border border-slate-700 rounded-lg px-3 py-2 text-white text-sm"
                                    value={newProduct.category}
                                    onChange={e => setNewProduct({...newProduct, category: e.target.value as any})}
                                >
                                    <option value="OTT">OTT</option>
                                    <option value="Music">Music</option>
                                    <option value="Gaming">Gaming</option>
                                </select>
                            </div>
                            <textarea 
                                placeholder="Description"
                                className="w-full bg-black border border-slate-700 rounded-lg px-3 py-2 text-white text-sm h-20"
                                value={newProduct.description || ''}
                                onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                            />
                            <div className="flex justify-end gap-2">
                                <button onClick={() => setIsAddingProduct(false)} className="px-3 py-2 text-slate-400 text-xs font-bold">Cancel</button>
                                <button onClick={handleCreateProduct} className="px-3 py-2 bg-green-600 text-white rounded-lg text-xs font-bold">Save Product</button>
                            </div>
                        </div>
                    )}

                    <div className="space-y-3">
                        {products.map(p => (
                            <div key={p.id} className="flex items-center justify-between bg-app-card border border-slate-800 p-3 rounded-xl">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-white font-bold" style={{ backgroundColor: p.color }}>
                                        {p.name[0]}
                                    </div>
                                    <div>
                                        <p className="text-white font-bold text-sm">{p.name}</p>
                                        <p className="text-slate-500 text-xs">₹{p.price} • {p.category}</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => onDeleteProduct(p.id)}
                                    className="p-2 text-slate-500 hover:text-red-500 transition-colors"
                                >
                                    <TrashIcon />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* OPERATIONS TAB */}
            {activeTab === 'OPS' && (
                <div className="animate-fade-in">
                     <h3 className="text-white font-bold mb-4">Active Groups Monitor</h3>
                     <div className="space-y-3">
                         {groups.length === 0 ? (
                             <p className="text-slate-500 text-sm">No active groups.</p>
                         ) : (
                             groups.map(g => (
                                 <div key={g.id} className="bg-app-card border border-slate-800 p-4 rounded-2xl">
                                     <div className="flex justify-between items-start mb-3">
                                         <div>
                                             <p className="text-white font-bold">{g.productName}</p>
                                             <p className="text-slate-500 text-xs">ID: {g.id}</p>
                                         </div>
                                         <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                                            g.status === 'FULL' ? 'bg-orange-900/20 text-orange-500 border-orange-900/50' : 
                                            g.status === 'COMPLETED' ? 'bg-green-900/20 text-green-500 border-green-900/50' :
                                            'bg-blue-900/20 text-blue-500 border-blue-900/50'
                                         }`}>
                                             {g.status}
                                         </span>
                                     </div>
                                     <div className="flex justify-between items-center bg-black/30 p-3 rounded-xl mb-3">
                                         <div className="text-xs text-slate-400">
                                             Members: <span className="text-white">{g.members.length}/{g.maxMembers}</span>
                                         </div>
                                         <div className="text-xs text-slate-400">
                                             Escrow: <span className="text-white">₹{g.price}</span>
                                         </div>
                                     </div>
                                     {g.status !== 'COMPLETED' && g.status !== 'CANCELLED' && (
                                         <button 
                                            onClick={() => onCancelGroup(g.id)}
                                            className="w-full border border-red-500/30 text-red-500 text-xs font-bold py-2 rounded-lg hover:bg-red-900/10 flex items-center justify-center gap-2"
                                         >
                                             <BanIcon /> Force Cancel & Refund
                                         </button>
                                     )}
                                 </div>
                             ))
                         )}
                     </div>
                </div>
            )}

            {/* LOGS TAB */}
            {activeTab === 'LOGS' && (
                <div className="animate-fade-in space-y-3">
                    <div className="relative mb-4">
                        <input 
                            type="text" placeholder="Search logs..."
                            className="w-full bg-app-card border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none"
                        />
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                            <SearchIcon />
                        </div>
                    </div>
                    
                    {logs.map(log => (
                        <div key={log.id} className="p-3 border-l-2 border-slate-700 bg-slate-800/20 pl-4">
                             <div className="flex justify-between items-start">
                                 <p className="text-white font-mono text-xs font-bold">{log.action}</p>
                                 <span className="text-[10px] text-slate-500">{log.timestamp.toLocaleTimeString()}</span>
                             </div>
                             <p className="text-slate-400 text-xs mt-1">{log.details}</p>
                             <p className="text-slate-600 text-[10px] mt-1">by {log.adminName}</p>
                        </div>
                    ))}
                </div>
            )}

        </div>
    </div>
  );
};

export default AdminView;