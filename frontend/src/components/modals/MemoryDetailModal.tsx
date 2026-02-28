import { useState, useRef } from 'react';
import { X, Calendar, Type, Image as ImageIcon, Loader2, Edit2, Trash2, Save } from 'lucide-react';
import { useHeritage, Memory } from '@/contexts/HeritageContext';
import { useToast } from '@/contexts/ToastContext';
import { useUser } from '@/contexts/UserContext';
import SearchableSelect from '@/components/common/SearchableSelect';
import { useNavigate } from 'react-router-dom';
import { getImageUrl } from '@/config';
import { uploadImage } from '@/utils/upload';
import CommentSection from '@/components/common/CommentSection';

interface MemoryDetailModalProps {
    memory: Memory | null;
    onClose: () => void;
}

export default function MemoryDetailModal({ memory, onClose }: MemoryDetailModalProps) {
    const { updateMemory, deleteMemory, relatives } = useHeritage();
    const { showToast } = useToast();
    const { token } = useUser();
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Get the most up-to-date version of this memory from context
    const currentMemory = relatives.length > 0 ? (memories.find(m => m.id === memory.id) || memory) : memory;

    // Use a secondary state for the form so edits don't flicker context immediately
    const [formData, setFormData] = useState({
        title: memory.title,
        description: memory.description || '',
        date: memory.date ? new Date(memory.date).toISOString().split('T')[0] : '',
        location: '', 
        relativeId: memory.relativeId,
        imageUrl: memory.imageUrl || ''
    });

    // Keep form in sync if external data changes (e.g. after successful auto-save)
    useEffect(() => {
        if (currentMemory && !isEditing) {
            setFormData({
                title: currentMemory.title,
                description: currentMemory.description || '',
                date: currentMemory.date ? new Date(currentMemory.date).toISOString().split('T')[0] : '',
                location: '', 
                relativeId: currentMemory.relativeId,
                imageUrl: currentMemory.imageUrl || ''
            });
        }
    }, [currentMemory, isEditing]);

    if (!memory) return null;

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
            setLoading(true);
            const url = await uploadImage(file, token, 'MEMORY', memory.id);

            if (url) {
                setFormData(prev => ({ ...prev, imageUrl: url }));
                // Sync with context so UI updates immediately
                await updateMemory(memory.id, { imageUrl: url });
                showToast('Image preserved successfully', 'success');
            } else {
                showToast('Failed to upload image', 'error');
            }
        } catch (error) {
            console.error(error);
            showToast('Failed to upload image', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!formData.title) {
            showToast('Title is required', 'error');
            return;
        }

        try {
            setLoading(true);
            await updateMemory(memory.id, formData);
            showToast('Memory updated successfully', 'success');
            setIsEditing(false);
        } catch (error) {
            console.error(error);
            showToast('Failed to update memory', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (confirm('Are you sure you want to delete this memory? This action cannot be undone.')) {
            try {
                setLoading(true);
                await deleteMemory(memory.id);
                showToast('Memory deleted successfully', 'success');
                onClose();
            } catch (error) {
                console.error(error);
                showToast('Failed to delete memory', 'error');
                setLoading(false);
            }
        }
    };

    const relativeOptions = relatives.map(r => ({
        id: r.id,
        name: `${r.firstName} ${r.lastName}`
    }));

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]">

                {/* Image Section */}
                <div className="w-full md:w-1/2 bg-stone-900 relative flex items-center justify-center overflow-hidden">
                    {isEditing ? (
                        <div
                            className="relative w-full h-full flex flex-col items-center justify-center cursor-pointer hover:bg-stone-800 transition-colors group"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            {formData.imageUrl ? (
                                <img src={getImageUrl(formData.imageUrl)} alt={formData.title} className="w-full h-full object-contain" />
                            ) : (
                                <div className="text-center p-6">
                                    <div className="w-16 h-16 rounded-full bg-stone-800 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                        <ImageIcon className="w-8 h-8 text-stone-400" />
                                    </div>
                                    <p className="text-stone-400 font-bold">Click to change photo</p>
                                </div>
                            )}
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <p className="text-white font-bold border border-white/30 px-4 py-2 rounded-full backdrop-blur-sm">Change Image</p>
                            </div>
                            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
                        </div>
                    ) : (
                        currentMemory.imageUrl ? (
                            <img src={getImageUrl(currentMemory.imageUrl)} alt={currentMemory.title} className="w-full h-full object-contain" />
                        ) : (
                            <div className="text-stone-600 flex flex-col items-center p-10 text-center">
                                <ImageIcon className="w-16 h-16 mb-4 opacity-20" />
                                <p className="font-serif italic text-lg opacity-40">No visual artifact preserved</p>
                            </div>
                        )
                    )}

                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-black/20 text-white rounded-full hover:bg-white hover:text-black transition-all backdrop-blur-sm md:hidden"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Details Section */}
                <div className="w-full md:w-1/2 flex flex-col h-full bg-white">
                    <div className="p-6 border-b border-stone-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="px-3 py-1 bg-stone-100 rounded-full text-[10px] font-black uppercase tracking-widest text-stone-500">
                                {isEditing ? 'Editing Mode' : 'Artifact Detail'}
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            {!isEditing && (
                                <>
                                    <button onClick={() => setIsEditing(true)} className="p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-500 hover:text-stone-900" title="Edit">
                                        <Edit2 className="w-5 h-5" />
                                    </button>
                                    <button onClick={handleDelete} className="p-2 hover:bg-rose-50 rounded-full transition-colors text-stone-400 hover:text-rose-600" title="Delete">
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </>
                            )}
                            <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors hidden md:block">
                                <X className="w-6 h-6 text-stone-400" />
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {isEditing ? (
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Title</label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                                        className="w-full p-3 bg-stone-50 border-transparent rounded-xl focus:bg-white focus:border-stone-900 focus:ring-4 focus:ring-stone-100 transition-all font-bold text-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Date</label>
                                    <input
                                        type="date"
                                        value={formData.date}
                                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                                        className="w-full p-3 bg-stone-50 border-transparent rounded-xl focus:bg-white focus:border-stone-900 focus:ring-4 focus:ring-stone-100 transition-all font-medium"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Linked Relative</label>
                                    <SearchableSelect
                                        options={relativeOptions}
                                        value={formData.relativeId}
                                        onChange={(val) => setFormData({ ...formData, relativeId: val })}
                                        placeholder="Select family member..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Description</label>
                                    <textarea
                                        value={formData.description}
                                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full p-3 bg-stone-50 border-transparent rounded-xl focus:bg-white focus:border-stone-900 focus:ring-4 focus:ring-stone-100 transition-all font-medium h-40 resize-none"
                                    />
                                </div>
                            </div>
                        ) : (
                            <>
                                <div>
                                    <h2 className="text-3xl font-black text-stone-900 leading-tight mb-2">{currentMemory.title}</h2>
                                    <div className="flex items-center gap-4 text-sm text-stone-500 font-medium">
                                        <div className="flex items-center gap-1.5">
                                            <Calendar className="w-4 h-4" />
                                            <span>{currentMemory.date ? new Date(currentMemory.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'Unknown Date'}</span>
                                        </div>
                                    </div>
                                </div>

                                <div
                                    className="flex items-center gap-3 p-4 bg-stone-50 rounded-2xl border border-stone-100 cursor-pointer hover:bg-stone-100 transition-all group/rel"
                                    onClick={() => { onClose(); navigate(`/relative/${currentMemory.relativeId}`); }}
                                >
                                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-stone-200 group-hover/rel:border-amber-200 group-hover/rel:bg-amber-50 transition-all">
                                        <Type className="w-5 h-5 text-stone-400 group-hover/rel:text-amber-600 transition-colors" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Linked To</p>
                                        <p className="text-stone-900 font-bold group-hover/rel:text-amber-800 transition-colors">{currentMemory.relative?.firstName} {currentMemory.relative?.lastName}</p>
                                    </div>
                                </div>

                                <div className="prose prose-stone">
                                    <p className="text-stone-600 leading-relaxed whitespace-pre-wrap">
                                        {currentMemory.description || "No written story accompanies this artifact."}
                                    </p>
                                </div>

                                <div className="pt-8 mt-8 border-t border-stone-100">
                                    <h3 className="text-sm font-bold text-stone-900 uppercase tracking-widest mb-4">Family Comments</h3>
                                    <CommentSection memoryId={memory.id} />
                                </div>
                            </>
                        )}
                    </div>

                    {isEditing && (
                        <div className="p-6 border-t border-stone-100 bg-stone-50 flex gap-4">
                            <button
                                onClick={() => setIsEditing(false)}
                                disabled={loading}
                                className="flex-1 py-3 bg-white border border-stone-200 text-stone-600 rounded-xl font-bold hover:bg-stone-50 transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={loading}
                                className="flex-1 py-3 bg-stone-900 text-white rounded-xl font-bold shadow-lg hover:bg-black transition-all flex items-center justify-center gap-2"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5" /> Save Changes</>}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
