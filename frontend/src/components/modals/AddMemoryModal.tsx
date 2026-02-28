import { useState, useRef } from 'react';
import { X, Upload, Calendar, MapPin, Type, Loader2 } from 'lucide-react';
import { useHeritage } from '@/contexts/HeritageContext';
import { useToast } from '@/contexts/ToastContext';
import { useUser } from '@/contexts/UserContext';
import SearchableSelect from '@/components/common/SearchableSelect';
import { getImageUrl } from '@/config';
import { uploadImage } from '@/utils/upload';
import { cn } from '@/lib/utils';

interface AddMemoryModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialImageUrl?: string;
}

export default function AddMemoryModal({ isOpen, onClose, initialImageUrl }: AddMemoryModalProps) {
    const { addMemory, relatives } = useHeritage();
    const { showToast } = useToast();
    const { token } = useUser();
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        relativeId: '',
        imageUrl: initialImageUrl || '',
        category: 'PHOTO'
    });

    if (!isOpen) return null;

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
            setLoading(true);
            const url = await uploadImage(file, token);

            if (url) {
                setFormData(prev => ({ ...prev, imageUrl: url }));
                showToast('Image uploaded successfully', 'success');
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.title || !formData.relativeId) {
            showToast('Title and Relative are required', 'error');
            return;
        }

        try {
            setLoading(true);
            await addMemory(formData);
            showToast('Memory added successfully', 'success');
            onClose();
            // Reset form
            setFormData({
                title: '',
                description: '',
                date: '',
                location: '',
                relativeId: '',
                imageUrl: '',
                category: 'PHOTO'
            });
        } catch (error) {
            console.error(error);
            showToast('Failed to add memory', 'error');
        } finally {
            setLoading(false);
        }
    };

    const relativeOptions = relatives.map(r => ({
        id: r.id,
        name: `${r.firstName} ${r.lastName}`
    }));

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <div className="p-6 border-b border-stone-100 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-black text-stone-900">Add Artifact</h2>
                        <p className="text-sm text-stone-500 font-medium">Preserve a moment in the vault</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
                        <X className="w-6 h-6 text-stone-400" />
                    </button>
                </div>

                <div className="p-6 overflow-y-auto space-y-6">
                    {/* Image Upload */}
                    <div
                        className="relative w-full aspect-video rounded-2xl border-2 border-dashed border-stone-200 bg-stone-50 flex flex-col items-center justify-center cursor-pointer hover:border-stone-400 transition-all group overflow-hidden"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        {formData.imageUrl ? (
                            <img src={getImageUrl(formData.imageUrl)} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                            <>
                                <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                    <Upload className="w-6 h-6 text-stone-400" />
                                </div>
                                <p className="text-sm font-bold text-stone-500">Click to upload photo</p>
                                <p className="text-xs text-stone-400 mt-1">Supports JPG, PNG, WEBP</p>
                            </>
                        )}
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/*"
                            onChange={handleFileUpload}
                        />
                        {loading && <div className="absolute inset-0 bg-white/50 flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-stone-900" /></div>}
                    </div>

                    <div className="space-y-4">
                        {/* Category */}
                        <div>
                            <label className="block text-xs font-black text-stone-400 uppercase tracking-[0.2em] mb-3">Artifact Category</label>
                            <div className="grid grid-cols-2 gap-2">
                                {[
                                    { id: 'PHOTO', label: 'Photo', icon: '📸' },
                                    { id: 'VIDEO', label: 'Video', icon: '🎥' },
                                    { id: 'VOICE_NOTE', label: 'Voice', icon: '🎙️' },
                                    { id: 'WILL', label: 'Will', icon: '📜' },
                                    { id: 'DEED', label: 'Deed', icon: '🏠' },
                                    { id: 'LAND_AGREEMENT', label: 'Land', icon: '🗺️' },
                                ].map(cat => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, category: cat.id })}
                                        className={cn(
                                            "flex items-center gap-3 px-4 py-3 rounded-2xl border-2 transition-all text-left",
                                            formData.category === cat.id
                                                ? "border-stone-900 bg-stone-900 text-white shadow-xl scale-[1.02]"
                                                : "border-stone-100 bg-stone-50 text-stone-500 hover:border-stone-200"
                                        )}
                                    >
                                        <span className="text-xl">{cat.icon}</span>
                                        <span className="text-xs font-black uppercase tracking-wider">{cat.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Title */}
                        <div>
                            <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Title *</label>
                            <div className="relative">
                                <Type className="absolute left-4 top-3.5 w-5 h-5 text-stone-400" />
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full pl-12 pr-4 py-3 bg-stone-50 border-transparent rounded-xl focus:bg-white focus:border-stone-900 focus:ring-4 focus:ring-stone-100 transition-all font-bold outline-none"
                                    placeholder="e.g. Grandma's 80th Birthday"
                                />
                            </div>
                        </div>

                        {/* Relative */}
                        <div>
                            <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Linked Relative *</label>
                            <SearchableSelect
                                options={relativeOptions}
                                value={formData.relativeId}
                                onChange={(val) => setFormData({ ...formData, relativeId: val })}
                                placeholder="Select family member..."
                            />
                        </div>

                        {/* Date & Location Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Date</label>
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-3.5 w-4 h-4 text-stone-400" />
                                    <input
                                        type="date"
                                        value={formData.date}
                                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                                        className="w-full pl-10 pr-4 py-3 bg-stone-50 border-transparent rounded-xl focus:bg-white focus:border-stone-900 focus:ring-4 focus:ring-stone-100 transition-all font-medium outline-none text-sm"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Location</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-3.5 w-4 h-4 text-stone-400" />
                                    <input
                                        type="text"
                                        value={formData.location}
                                        onChange={e => setFormData({ ...formData, location: e.target.value })}
                                        className="w-full pl-10 pr-4 py-3 bg-stone-50 border-transparent rounded-xl focus:bg-white focus:border-stone-900 focus:ring-4 focus:ring-stone-100 transition-all font-medium outline-none text-sm"
                                        placeholder="City, Country"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Story / Description</label>
                            <textarea
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                className="w-full p-4 bg-stone-50 border-transparent rounded-xl focus:bg-white focus:border-stone-900 focus:ring-4 focus:ring-stone-100 transition-all font-medium outline-none h-32 resize-none"
                                placeholder="Tell the story behind this memory..."
                            />
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-stone-100 bg-stone-50">
                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="w-full py-4 bg-stone-900 text-white rounded-xl font-black tracking-wide shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2"
                    >
                        {loading && <Loader2 className="w-5 h-5 animate-spin" />}
                        {loading ? 'Archiving...' : 'Save to Vault'}
                    </button>
                </div>
            </div>
        </div>
    );
}
