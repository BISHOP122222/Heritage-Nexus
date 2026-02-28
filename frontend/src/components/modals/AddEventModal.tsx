import { useState } from 'react';
import { X, Calendar, MapPin, Type, AlignLeft, Layers } from 'lucide-react';
import { useHeritage } from '@/contexts/HeritageContext';
import { useToast } from '@/contexts/ToastContext';
import SearchableSelect from '@/components/common/SearchableSelect';
import { motion, AnimatePresence } from 'framer-motion';

interface AddEventModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const EVENT_TYPES = [
    { id: 'REUNION', name: 'Family Reunion' },
    { id: 'BIRTHDAY', name: 'Birthday Celebration' },
    { id: 'WEDDING', name: 'Wedding' },
    { id: 'FUNERAL', name: 'Funeral / Memorial' },
    { id: 'CULTURAL', name: 'Cultural Ceremony' },
    { id: 'OTHER', name: 'Other Gathering' }
];

export default function AddEventModal({ isOpen, onClose }: AddEventModalProps) {
    const { addEvent } = useHeritage();
    const { showToast } = useToast();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        type: '',
        date: '',
        location: '',
        description: '',
        isPublic: true
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.title || !formData.date || !formData.type) {
            showToast('Please fill in all required fields', 'error');
            return;
        }

        try {
            setLoading(true);
            const result = await addEvent(formData);
            if (result) {
                showToast('Event scheduled successfully!', 'success');
                onClose();
                setFormData({
                    title: '',
                    type: '',
                    date: '',
                    location: '',
                    description: '',
                    isPublic: true
                });
            } else {
                showToast('Failed to schedule event', 'error');
            }
        } catch (error) {
            console.error(error);
            showToast('An error occurred', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                    >
                        {/* Header */}
                        <div className="px-8 py-6 border-b border-stone-100 flex items-center justify-between bg-white sticky top-0 z-10">
                            <div>
                                <h2 className="text-2xl font-bold text-stone-800 font-serif">Organize Gathering</h2>
                                <p className="text-stone-500 text-sm">Bring the family together</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-stone-100 rounded-full transition-colors"
                            >
                                <X className="w-6 h-6 text-stone-400" />
                            </button>
                        </div>

                        {/* Scrollable Content */}
                        <div className="p-8 overflow-y-auto space-y-6">
                            {/* Title */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-stone-700 uppercase tracking-wider flex items-center gap-2">
                                    <Type className="w-4 h-4" /> Event Title *
                                </label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full px-5 py-4 bg-stone-50 rounded-2xl border-2 border-transparent focus:border-stone-800 focus:bg-white transition-all outline-none font-medium"
                                    placeholder="e.g., Annual Smith Reunion 2024"
                                />
                            </div>

                            {/* Type */}
                            <div className="space-y-2 relative z-20">
                                <label className="text-sm font-bold text-stone-700 uppercase tracking-wider flex items-center gap-2">
                                    <Layers className="w-4 h-4" /> Event Type *
                                </label>
                                <SearchableSelect
                                    options={EVENT_TYPES}
                                    value={formData.type}
                                    onChange={val => setFormData({ ...formData, type: val })}
                                    onWaitCreate={() => setFormData({ ...formData, type: 'OTHER' })} // fallback or custom handling
                                    placeholder="Select type..."
                                />
                            </div>

                            {/* Date & Location */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-stone-700 uppercase tracking-wider flex items-center gap-2">
                                        <Calendar className="w-4 h-4" /> Date *
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.date}
                                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                                        className="w-full px-5 py-4 bg-stone-50 rounded-2xl border-2 border-transparent focus:border-stone-800 focus:bg-white transition-all outline-none font-medium"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-stone-700 uppercase tracking-wider flex items-center gap-2">
                                        <MapPin className="w-4 h-4" /> Location
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.location}
                                        onChange={e => setFormData({ ...formData, location: e.target.value })}
                                        className="w-full px-5 py-4 bg-stone-50 rounded-2xl border-2 border-transparent focus:border-stone-800 focus:bg-white transition-all outline-none font-medium"
                                        placeholder="e.g., Central Park"
                                    />
                                </div>
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-stone-700 uppercase tracking-wider flex items-center gap-2">
                                    <AlignLeft className="w-4 h-4" /> Description
                                </label>
                                <textarea
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-5 py-4 bg-stone-50 rounded-2xl border-2 border-transparent focus:border-stone-800 focus:bg-white transition-all outline-none font-medium min-h-[120px] resize-none"
                                    placeholder="Add details about the event..."
                                />
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="p-6 border-t border-stone-100 bg-stone-50 flex gap-4">
                            <button
                                onClick={onClose}
                                className="flex-1 px-6 py-4 bg-white border border-stone-200 text-stone-600 rounded-2xl font-bold hover:bg-stone-100 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSubmit}
                                disabled={loading}
                                className="flex-[2] px-6 py-4 bg-stone-800 text-white rounded-2xl font-bold shadow-xl shadow-stone-800/20 hover:bg-stone-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {loading ? 'Scheduling...' : 'Schedule Event'}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
