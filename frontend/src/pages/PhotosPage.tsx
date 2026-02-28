import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    ChevronDown, 
    Search, 
    LayoutGrid, 
    List, 
    Plus, 
    Trash2, 
    Image as ImageIcon, 
    Upload
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/contexts/ToastContext';
import { useUser } from '@/contexts/UserContext';
import { cn } from '@/lib/utils';
import { API_BASE_URL, getImageUrl } from '@/config';
import AddMemoryModal from '@/components/modals/AddMemoryModal';

export default function PhotosPage() {
    const navigate = useNavigate();
    const { token } = useUser();
    const { showToast } = useToast();
    const [photos, setPhotos] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddMemoryModalOpen, setIsAddMemoryModalOpen] = useState(false);
    const [promotedImageUrl, setPromotedImageUrl] = useState<string | undefined>(undefined);

    useEffect(() => {
        const fetchPhotos = async () => {
            if (!token) return;
            try {
                const res = await fetch(`${API_BASE_URL}/photos`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    setPhotos(data);
                }
            } catch (error) {
                console.error('Error fetching photos:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchPhotos();
    }, []);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('photo', file);

        try {
            const res = await fetch(`${API_BASE_URL}/photos/upload`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
                body: formData
            });

            if (res.ok) {
                const newPhoto = await res.json();
                setPhotos(prev => [newPhoto, ...prev]);
                showToast('Photo uploaded successfully');
            } else {
                showToast('Upload failed', 'error');
            }
        } catch (error) {
            showToast('Something went wrong', 'error');
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this photo?')) return;

        try {
            const res = await fetch(`${API_BASE_URL}/photos/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                setPhotos(prev => prev.filter(p => p.id !== id));
                showToast('Photo deleted');
            }
        } catch (error) {
            showToast('Delete failed', 'error');
        }
    };

    const filteredPhotos = photos.filter(p =>
        (p.title?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
        (p.description?.toLowerCase() || '').includes(searchQuery.toLowerCase())
    );

    return (
        <div className="h-full flex flex-col gap-6 p-6 bg-stone-50/50 rounded-[2rem]">
            {/* Header / Sub-nav */}
            <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-8">
                    <div>
                        <h1 className="text-xl font-bold text-stone-800">My Photos</h1>
                        <p className="text-xs text-stone-500">{photos.length} memories preserved</p>
                    </div>

                    <div className="relative group">
                        <button className="flex items-center gap-2 text-stone-600 hover:text-stone-900 font-medium py-2 px-3 rounded-xl hover:bg-stone-50 transition-colors">
                            Family tree
                            <ChevronDown className="w-4 h-4" />
                        </button>
                        <div className="absolute top-full left-0 mt-1 w-56 bg-white/80 backdrop-blur-xl rounded-[1.5rem] shadow-2xl border border-white/40 py-3 hidden group-hover:block z-20 animate-in fade-in slide-in-from-top-2 duration-300">
                            {[
                                { label: 'My family tree', action: () => navigate('/tree') },
                                { label: 'My photos', action: () => navigate('/photos'), active: true },
                                { label: 'Import GEDCOM', action: () => showToast('GEDCOM import coming soon', 'info') },
                                { label: 'Manage trees', action: () => showToast('Tree management featured in next update', 'info') },
                                { label: 'Print charts & books', action: () => showToast('Preservation printing service coming soon', 'info') },
                                { label: 'Consistency checker', action: () => showToast('Data audit engine in development', 'info') },
                            ].map(item => (
                                <button
                                    key={item.label}
                                    onClick={item.action}
                                    className={cn(
                                        "w-full text-left px-5 py-2.5 text-sm transition-all flex items-center justify-between",
                                        item.active ? "bg-stone-900 text-white" : "text-stone-600 hover:bg-white hover:text-stone-900"
                                    )}
                                >
                                    {item.label}
                                    {item.active && <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 flex-1 max-w-md">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                        <input
                            type="text"
                            placeholder="Find a memory..."
                            className="w-full pl-10 pr-4 py-2 bg-stone-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-stone-200 outline-none"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="flex border border-stone-100 rounded-xl overflow-hidden">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={cn("p-2 transition-colors", viewMode === 'grid' ? "bg-stone-100 text-stone-900" : "bg-white text-stone-400 hover:text-stone-600")}
                        >
                            <LayoutGrid className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={cn("p-2 transition-colors", viewMode === 'list' ? "bg-stone-100 text-stone-900" : "bg-white text-stone-400 hover:text-stone-600")}
                        >
                            <List className="w-4 h-4" />
                        </button>
                    </div>
                    <label className="bg-[#FF6B35] hover:bg-[#E85A24] text-white p-2 rounded-xl cursor-pointer transition-all shadow-md hover:shadow-lg active:scale-95">
                        <Plus className="w-5 h-5" />
                        <input type="file" className="hidden" onChange={handleUpload} accept="image/*" />
                    </label>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                <AnimatePresence mode="wait">
                    {loading ? (
                        <motion.div
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="h-full flex flex-col items-center justify-center space-y-4"
                        >
                            <div className="w-12 h-12 border-4 border-stone-100 border-t-amber-500 rounded-full animate-spin"></div>
                            <p className="text-stone-400 font-serif italic">Accessing historical archives...</p>
                        </motion.div>
                    ) : filteredPhotos.length > 0 ? (
                        <motion.div
                            key="grid"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={cn(
                                viewMode === 'grid'
                                    ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8"
                                    : "flex flex-col gap-3"
                            )}
                        >
                            {filteredPhotos.map((photo, idx) => (
                                <motion.div
                                    key={photo.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className={cn(
                                        "bg-white rounded-[2rem] border border-stone-50 overflow-hidden group hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all cursor-pointer",
                                        viewMode === 'list' && "flex items-center p-4 gap-6"
                                    )}
                                >
                                    <div className={cn(
                                        "relative overflow-hidden bg-stone-100",
                                        viewMode === 'grid' ? "aspect-square" : "w-20 h-20 rounded-2xl shrink-0"
                                    )}>
                                        <img
                                            src={getImageUrl(photo.imageUrl)}
                                            alt={photo.title}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                        />
                                            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-stone-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-all flex items-center justify-between">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setPromotedImageUrl(photo.imageUrl);
                                                    setIsAddMemoryModalOpen(true);
                                                }}
                                                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-black uppercase tracking-widest rounded-lg shadow-lg transition-all active:scale-95"
                                            >
                                                Preserve
                                            </button>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleDelete(photo.id); }}
                                                className="p-2 bg-white/20 hover:bg-rose-500 rounded-lg text-white backdrop-blur-md transition-all active:scale-90"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className={cn("p-6", viewMode === 'list' && "p-0 flex-1")}>
                                        <h3 className="font-bold text-stone-900 group-hover:text-amber-600 transition-colors truncate">{photo.title || 'Untitled Archive'}</h3>
                                        <p className="text-xs text-stone-500 mt-1.5 line-clamp-2 font-serif italic leading-relaxed">
                                            {photo.description || 'A timeless fragment of history, awaiting your narration.'}
                                        </p>
                                        <div className="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-stone-300">Artifact #{photo.id.slice(-4)}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="empty"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="h-full bg-white/50 backdrop-blur-sm rounded-[3rem] border-2 border-dashed border-stone-200 flex flex-col items-center justify-center p-12 text-center"
                        >
                            <div className="w-24 h-24 bg-stone-100 rounded-[2rem] flex items-center justify-center mb-8 relative">
                                <ImageIcon className="w-10 h-10 text-stone-300" />
                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-amber-400 rounded-full flex items-center justify-center border-2 border-white">
                                    <Plus className="w-3 h-3 text-white" />
                                </div>
                            </div>
                            <h2 className="text-3xl font-black text-stone-900 font-serif mb-3 tracking-tight">Your Visual Archives are Silent</h2>
                            <p className="text-stone-500 mt-2 mb-10 max-w-sm font-serif italic text-lg leading-relaxed">
                                Upload your precious photographs to breathe life into the names on your family tree.
                            </p>

                            <label className="bg-stone-900 hover:bg-black text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs cursor-pointer transition-all shadow-2xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)] active:scale-95 flex items-center gap-3">
                                <Upload className="w-4 h-4" />
                                Preserve a New Memory
                                <input type="file" className="hidden" onChange={handleUpload} accept="image/*" />
                            </label>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Modals */}
            {isAddMemoryModalOpen && (
                <AddMemoryModal
                    isOpen={isAddMemoryModalOpen}
                    onClose={() => {
                        setIsAddMemoryModalOpen(false);
                        setPromotedImageUrl(undefined);
                    }}
                    initialImageUrl={promotedImageUrl}
                />
            )}
        </div>
    );
}
