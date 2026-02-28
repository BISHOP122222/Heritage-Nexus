import { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHeritage } from '@/contexts/HeritageContext';
import { Camera, Image as ImageIcon, Search, Plus, Calendar, Tag, Heart, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import AddMemoryModal from '@/components/modals/AddMemoryModal';
import MemoryDetailModal from '@/components/modals/MemoryDetailModal';
import { Memory } from '@/contexts/HeritageContext';
import { getImageUrl } from '@/config';

export default function MemoryVault() {
    const navigate = useNavigate();
    const { fetchMemories, fetchRelatives, memories, loading } = useHeritage();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);

    useEffect(() => {
        fetchMemories();
        fetchRelatives();
        // pre-fetch others if needed, but relatives is key for linking
    }, []);

    const filteredMemories = useMemo(() => memories.filter(m => {
        const matchesSearch = (
            m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            m.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            m.relative?.firstName?.toLowerCase().includes(searchQuery.toLowerCase())
        );

        if (!matchesSearch) return false;

        if (selectedCategory === 'all') return true;
        return m.category === selectedCategory;
    }), [memories, searchQuery, selectedCategory]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-8 pb-32">
            <header className="flex flex-col gap-8 pb-8 border-b border-stone-100">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-amber-600">
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                            Secure Archive
                        </div>
                        <h1 className="text-4xl font-black text-stone-900 tracking-tight">
                            The Heritage <span className="text-stone-300 font-serif font-normal italic lowercase">Vault</span>
                        </h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative group hidden sm:block">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 group-focus-within:text-stone-900 transition-colors" />
                            <input
                                type="text"
                                placeholder="Filter artifacts..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-11 pr-4 py-2.5 bg-stone-100 border-none rounded-xl focus:ring-2 focus:ring-stone-900/5 transition-all text-sm font-bold w-64 placeholder:text-stone-300"
                            />
                        </div>
                        <button
                            onClick={() => setIsAddModalOpen(true)}
                            className="flex items-center gap-2 px-5 py-2.5 bg-stone-900 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Add Artifact</span>
                        </button>
                    </div>
                </div>

                <div className="flex bg-stone-50 rounded-2xl p-1 gap-1 overflow-x-auto no-scrollbar border border-stone-100">
                    {[
                        { id: 'all', label: 'All Artifacts' },
                        { id: 'PHOTO', label: 'Photos' },
                        { id: 'VIDEO', label: 'Videos' },
                        { id: 'VOICE_NOTE', label: 'Oral History' },
                        { id: 'WILL', label: 'Wills' },
                        { id: 'DEED', label: 'Land Deeds' },
                        { id: 'LAND_AGREEMENT', label: 'Land Agreements' }
                    ].map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={cn(
                                "px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap",
                                selectedCategory === cat.id
                                    ? "bg-white text-stone-900 shadow-sm border border-stone-200/50"
                                    : "text-stone-400 hover:text-stone-900 hover:bg-white/50"
                            )}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>
            </header>

            {/* Content Section */}
            {loading && !memories.length ? (
                <div className="flex flex-col items-center justify-center py-40 gap-6">
                    <div className="w-16 h-16 border-4 border-stone-100 border-t-stone-900 rounded-full animate-spin"></div>
                    <p className="text-stone-400 font-serif italic text-lg">Unlocking the vault...</p>
                </div>
            ) : (
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20"
                >
                    <AnimatePresence>
                        {filteredMemories.length > 0 ? filteredMemories.map((memory) => (
                            <motion.div
                                key={memory.id}
                                variants={cardVariants}
                                layout
                                onClick={() => setSelectedMemory(memory)}
                                className="bg-white p-4 rounded-[2rem] shadow-sm border border-stone-100 hover:shadow-2xl hover:border-stone-200 transition-all group cursor-pointer h-full"
                            >
                                <div className="relative rounded-[2rem] bg-stone-50 overflow-hidden mb-6 aspect-square group-hover:shadow-lg transition-all duration-500">
                                    {memory.imageUrl ? (
                                        <img
                                            src={getImageUrl(memory.imageUrl)}
                                            alt={memory.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            loading="lazy"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex flex-col items-center justify-center text-stone-200 gap-4 italic bg-stone-50">
                                            <Camera className="w-12 h-12" />
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Missing Visual Fragment</span>
                                        </div>
                                    )}

                                    {/* Overlay Actions */}
                                    <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                                        <button className="w-10 h-10 rounded-full bg-white text-stone-900 flex items-center justify-center hover:scale-110 transition-transform">
                                            <Heart className="w-5 h-5" />
                                        </button>
                                        <button className="w-10 h-10 rounded-full bg-white text-stone-900 flex items-center justify-center hover:scale-110 transition-transform">
                                            <Maximize2 className="w-5 h-5" />
                                        </button>
                                    </div>

                                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                                        <div className="px-4 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black text-stone-900 border border-white/20 shadow-sm flex items-center gap-1.5">
                                            <Calendar className="w-3 h-3" />
                                            {memory.date ? new Date(memory.date).getFullYear() : 'Ancient'}
                                        </div>
                                        <div className="px-4 py-1.5 bg-stone-900/90 backdrop-blur-md rounded-full text-[10px] font-black text-white border border-white/10 shadow-sm self-start flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                                            <span>{memory.category?.replace('_', ' ') || 'PHOTO'}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4 px-1">
                                    <h3 className="font-black text-stone-900 text-xl leading-tight tracking-tight">
                                        {memory.title}
                                    </h3>
                                    <p className="text-sm text-stone-500 font-medium leading-relaxed line-clamp-3">
                                        {memory.description || "A silent testament to a moment that shaped our family history. Waiting for its full story to be told."}
                                    </p>

                                    <div className="pt-5 mt-5 border-t border-stone-100 flex items-center justify-between">
                                        <div
                                            className="flex items-center gap-2 cursor-pointer group/rel"
                                            onClick={(e) => {
                                                if (memory.relativeId) {
                                                    e.stopPropagation();
                                                    navigate(`/relative/${memory.relativeId}`);
                                                }
                                            }}
                                        >
                                            <div className="w-8 h-8 rounded-2xl bg-stone-50 flex items-center justify-center border border-stone-100 group-hover/rel:bg-amber-50 group-hover/rel:border-amber-200 transition-all">
                                                <Tag className="w-4 h-4 text-stone-400 group-hover/rel:text-amber-600 transition-colors" />
                                            </div>
                                            <span className="text-[10px] font-black text-stone-800 uppercase tracking-widest group-hover/rel:text-amber-700 transition-colors">
                                                {memory.relative?.firstName || 'Legacy'}
                                            </span>
                                        </div>
                                        <div className="text-[10px] font-bold text-stone-400 uppercase tracking-widest pb-1 border-b border-transparent hover:border-stone-200 cursor-pointer">
                                            Details
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )) : (
                            <motion.div
                                className="col-span-full py-40 flex flex-col items-center justify-center text-stone-300 gap-8"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <div className="relative">
                                    <div className="w-32 h-32 rounded-[3.5rem] bg-stone-50 flex items-center justify-center border-4 border-dashed border-stone-100 group">
                                        <ImageIcon className="w-12 h-12 opacity-10 group-hover:opacity-20 transition-opacity" />
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-white border shadow-xl flex items-center justify-center animate-bounce">
                                        <Search className="w-5 h-5 text-stone-400" />
                                    </div>
                                </div>
                                <div className="text-center space-y-3">
                                    <h3 className="text-3xl font-black text-stone-900/10 tracking-tighter uppercase">The Vault is Silent</h3>
                                    <p className="max-w-xs font-serif italic text-stone-400 text-lg leading-relaxed">
                                        "A legacy unwritten is a story lost to time."
                                    </p>
                                    <p className="text-sm font-medium text-stone-400 mt-2">No artifacts matching your criteria were found.</p>
                                </div>
                                <button
                                    onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                                    className="mt-4 px-10 py-4 bg-stone-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl hover:bg-black hover:scale-105 transition-all"
                                >
                                    Clear All Filters
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            )}
            {/* Modals */}
            <AddMemoryModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
            <AnimatePresence>
                {selectedMemory && (
                    <MemoryDetailModal memory={selectedMemory} onClose={() => setSelectedMemory(null)} />
                )}
            </AnimatePresence>
        </div>
    );
}
