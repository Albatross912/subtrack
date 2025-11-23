
import React, { useState, useMemo } from 'react';
import { 
  SearchIcon, XIcon, CheckIcon
} from './Icons';
import { Product, Group } from '../types';
import CreateGroupFlow from './CreateGroupFlow';

interface ExploreViewProps {
    onCreateGroup: (product: Product, config: { slots: number, duration: string }) => void;
    openGroups: Group[];
    onGroupClick: (group: Group) => void;
    products: Product[];
}

const CATEGORIES = ['All', 'OTT', 'Music', 'Gaming', 'Utility'];

const ExploreView: React.FC<ExploreViewProps> = ({ onCreateGroup, openGroups, onGroupClick, products }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isCreatingGroup, setIsCreatingGroup] = useState(false);

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory, products]);

    const handleProductClick = (product: Product) => {
        setSelectedProduct(product);
        setIsCreatingGroup(false);
    };

    const handleCreateGroupConfig = (config: { slots: number; duration: string }) => {
        if (!selectedProduct) return;
        onCreateGroup(selectedProduct, config);
        setSelectedProduct(null);
        setIsCreatingGroup(false);
    };

    return (
        <div className="animate-fade-in pb-24">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-4">Explore</h2>
                
                <div className="relative mb-6">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                        <SearchIcon />
                    </div>
                    <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search subscriptions..."
                        className="w-full bg-app-card border border-slate-800 rounded-2xl py-3 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-app-primary focus:ring-1 focus:ring-app-primary transition-all shadow-lg"
                    />
                    {searchQuery && (
                         <button 
                            onClick={() => setSearchQuery('')}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                        >
                            <XIcon />
                        </button>
                    )}
                </div>

                <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar -mx-6 px-6">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                                selectedCategory === cat 
                                    ? 'bg-app-primary text-white shadow-lg shadow-app-primary/25' 
                                    : 'bg-app-card border border-slate-800 text-slate-400 hover:bg-slate-800'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Active Splits Carousel */}
            {openGroups.length > 0 && !searchQuery && selectedCategory === 'All' && (
                <div className="mb-8">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-white font-bold">Join Active Splits</h3>
                        <span className="text-xs text-app-primary font-medium">View All</span>
                    </div>
                    <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-6 px-6 pb-4">
                        {openGroups.map(group => (
                             <div 
                                key={group.id} 
                                onClick={() => onGroupClick(group)}
                                className="min-w-[260px] bg-app-card border border-slate-800 rounded-2xl p-4 relative active:scale-95 transition-transform cursor-pointer hover:border-slate-700 shadow-lg"
                            >
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold shadow-lg" style={{ backgroundColor: group.color }}>
                                        {group.productName[0]}
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold text-sm">{group.productName}</h4>
                                        <p className="text-slate-500 text-[10px]">Created by Admin</p>
                                    </div>
                                    <div className="ml-auto">
                                         <span className="text-green-400 text-xs font-bold bg-green-900/20 px-2 py-1 rounded">Open</span>
                                    </div>
                                </div>
                                <div className="flex justify-between items-end">
                                    <div className="flex -space-x-2">
                                        {group.members.map((_, i) => (
                                            <div key={i} className="w-6 h-6 rounded-full bg-slate-700 border-2 border-app-card"></div>
                                        ))}
                                        <div className="w-6 h-6 rounded-full bg-slate-800 border-2 border-app-card flex items-center justify-center text-[10px] text-slate-400">
                                            +{group.maxMembers - group.members.length}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-slate-400 text-[10px]">Your share</p>
                                        <p className="text-white font-bold">{group.currency}{group.costPerMember}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="mb-6">
                 <h3 className="text-white font-bold mb-4">Available Subscriptions</h3>
                 <div className="grid grid-cols-2 gap-4">
                     {filteredProducts.map(product => (
                         <div 
                            key={product.id}
                            onClick={() => handleProductClick(product)}
                            className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border border-white/5 rounded-2xl p-4 flex flex-col items-center text-center active:scale-95 hover:-translate-y-1 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-2xl hover:border-white/10"
                         >
                             <div className="w-14 h-14 rounded-2xl mb-4 flex items-center justify-center text-white text-2xl font-bold shadow-2xl shadow-black/50" style={{ backgroundColor: product.color }}>
                                 {product.name[0]}
                             </div>
                             
                             {/* Price Badge Top Right (Simulated via flex since card is col) */}
                             <div className="w-full flex justify-end mb-[-20px] mt-[-40px] pointer-events-none">
                                 <div className="bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-full text-[10px] text-white font-bold border border-white/10">
                                     {product.currency}{product.price}
                                 </div>
                             </div>
                             <div className="mt-8"></div>

                             <h4 className="text-white font-bold text-sm mb-1">{product.name}</h4>
                             <p className="text-slate-400 text-xs mb-3 line-clamp-2 h-8">{product.description}</p>
                             
                             <div className="w-full bg-black/30 border border-white/5 rounded-xl py-2 px-3 backdrop-blur-sm">
                                 <p className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Starting at</p>
                                 <p className="text-app-primary font-bold text-lg">₹{Math.ceil(product.price / 4)}<span className="text-slate-600 text-[10px] font-normal ml-0.5">/mo</span></p>
                             </div>
                         </div>
                     ))}
                 </div>
                 {filteredProducts.length === 0 && (
                     <div className="text-center py-12 text-slate-500">
                         <p>No subscriptions found matching your criteria.</p>
                     </div>
                 )}
            </div>

            {/* Product Details Modal OR Create Flow Wizard */}
            {selectedProduct && (
                isCreatingGroup ? (
                    <CreateGroupFlow 
                        product={selectedProduct}
                        onBack={() => setIsCreatingGroup(false)}
                        onCreate={handleCreateGroupConfig}
                    />
                ) : (
                    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4">
                        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedProduct(null)}></div>
                        <div className="bg-[#18181b] w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 relative z-10 animate-slide-up border-t sm:border border-slate-800 shadow-2xl h-[85vh] flex flex-col">
                            <button 
                                onClick={() => setSelectedProduct(null)}
                                className="absolute top-6 right-6 text-slate-400 hover:text-white"
                            >
                                <XIcon />
                            </button>

                            <div className="flex-1 overflow-y-auto no-scrollbar">
                                <div className="flex flex-col items-center mb-6">
                                    <div className="w-20 h-20 rounded-3xl mb-4 flex items-center justify-center text-white text-3xl font-bold shadow-2xl" style={{ backgroundColor: selectedProduct.color }}>
                                        {selectedProduct.name[0]}
                                    </div>
                                    <h2 className="text-2xl font-bold text-white text-center">{selectedProduct.name}</h2>
                                    <span className="mt-2 px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-400">{selectedProduct.category}</span>
                                </div>

                                <div className="bg-app-card border border-slate-800 rounded-2xl p-4 mb-6">
                                    <h3 className="text-slate-300 font-bold text-sm mb-2">Plan Benefits</h3>
                                    <ul className="space-y-2">
                                        {selectedProduct.features.map((feature, idx) => (
                                            <li key={idx} className="flex items-center gap-2 text-slate-400 text-sm">
                                                <CheckIcon /> {feature}
                                            </li>
                                        ))}
                                        <li className="flex items-center gap-2 text-slate-400 text-sm">
                                            <CheckIcon /> Instant Access
                                        </li>
                                    </ul>
                                </div>

                                <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-indigo-500/30 rounded-2xl p-4 mb-6">
                                    <p className="text-indigo-300 text-xs font-bold uppercase tracking-wider mb-1">Split & Save</p>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-3xl font-bold text-white">₹{Math.ceil(selectedProduct.price / 4)}</span>
                                        <span className="text-slate-400 text-sm line-through">₹{selectedProduct.price}</span>
                                    </div>
                                    <p className="text-slate-400 text-xs mt-1">Save up to 75% by splitting with 3 others.</p>
                                </div>
                            </div>

                            <div className="mt-auto pt-4 border-t border-slate-800">
                                <button 
                                    onClick={() => setIsCreatingGroup(true)}
                                    className="w-full bg-app-primary hover:bg-indigo-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-900/20 active:scale-[0.98]"
                                >
                                    Create Group Split
                                </button>
                            </div>
                        </div>
                    </div>
                )
            )}
        </div>
    );
};

export default ExploreView;
