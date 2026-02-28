import { useState, useEffect } from 'react';
import { X, Calendar, MapPin, Type, Layers, AlignLeft, Edit2, Trash2, Save, Loader2, Users } from 'lucide-react';
import { useHeritage, FamilyEvent } from '@/contexts/HeritageContext';
import { useUser } from '@/contexts/UserContext';
import { useToast } from '@/contexts/ToastContext';
import { useNavigate } from 'react-router-dom';
import { getImageUrl } from '@/config';
import SearchableSelect from '@/components/common/SearchableSelect';
import { motion, AnimatePresence } from 'framer-motion';

interface EventDetailModalProps {
    event: FamilyEvent | null;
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

export default function EventDetailModal({ event, onClose }: EventDetailModalProps) {
    const { updateEvent, deleteEvent, addRSVP, fetchEventById } = useHeritage();
    const { user } = useUser();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [fullEvent, setFullEvent] = useState<any>(null);
    const [fetchingAttendees, setFetchingAttendees] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        type: '',
        date: '',
        location: '',
        description: '',
        isPublic: true
    });

    useEffect(() => {
        if (event) {
            setFormData({
                title: event.title,
                type: event.type,
                date: event.date ? new Date(event.date).toISOString().split('T')[0] : '',
                location: event.location || '',
                description: event.description || '',
                isPublic: event.isPublic
            });
            setIsEditing(false);
            loadFullEvent();
        }
    }, [event]);

    const loadFullEvent = async () => {
        if (!event) return;
        setFetchingAttendees(true);
        const data = await fetchEventById(event.id);
        setFullEvent(data);
        setFetchingAttendees(false);
    };

    const handleRSVP = async (status: string) => {
        try {
            setLoading(true);
            await addRSVP(event!.id, status);
            showToast(`RSVP set to ${status.toLowerCase()}`, 'success');
            loadFullEvent();
        } catch (error) {
            showToast('Failed to RSVP', 'error');
        } finally {
            setLoading(false);
        }
    };

    if (!event) return null;

    const handleSave = async () => {
        if (!formData.title || !formData.date || !formData.type) {
            showToast('Please fill in all required fields', 'error');
            return;
        }

        try {
            setLoading(true);
            await updateEvent(event.id, formData);
            showToast('Event updated successfully', 'success');
            setIsEditing(false);
        } catch (error) {
            console.error(error);
            showToast('Failed to update event', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (confirm('Are you sure you want to cancel this event? This action cannot be undone.')) {
            try {
                setLoading(true);
                await deleteEvent(event.id);
                showToast('Event cancelled successfully', 'success');
                onClose();
            } catch (error) {
                console.error(error);
                showToast('Failed to cancel event', 'error');
            } finally {
                setLoading(false);
            }
        }
    };

    const getTypeName = (typeId: string) => EVENT_TYPES.find(t => t.id === typeId)?.name || typeId;

    return (
        <AnimatePresence>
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
                    className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                >
                    {/* Header */}
                    <div className="px-8 py-6 border-b border-stone-100 flex items-center justify-between bg-white sticky top-0 z-10">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${isEditing ? 'bg-amber-100 text-amber-700' : 'bg-stone-100 text-stone-500'}`}>
                                    {isEditing ? 'Editing Mode' : 'Event Details'}
                                </span>
                            </div>
                            {!isEditing && <h2 className="text-2xl font-bold text-stone-800 font-serif">{event.title}</h2>}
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
                            <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
                                <X className="w-6 h-6 text-stone-400" />
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 overflow-y-auto space-y-6">
                        {isEditing ? (
                            <div className="space-y-6">
                                {/* Title */}
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-stone-700 uppercase tracking-wider flex items-center gap-2">
                                        <Type className="w-4 h-4" /> Event Title *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                                        className="w-full px-5 py-4 bg-stone-50 rounded-2xl border-2 border-transparent focus:border-stone-800 focus:bg-white transition-all outline-none font-medium text-lg"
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
                                        onWaitCreate={() => setFormData({ ...formData, type: 'OTHER' })}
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
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-8">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="p-4 bg-stone-50 rounded-2xl border border-stone-100 flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-stone-400 shadow-sm">
                                            <Calendar className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest">When</p>
                                            <p className="text-stone-900 font-bold text-lg">
                                                {new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-stone-50 rounded-2xl border border-stone-100 flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-stone-400 shadow-sm">
                                            <MapPin className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Where</p>
                                            <p className="text-stone-900 font-bold text-lg">{event.location || 'Unknown Location'}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="p-4 bg-stone-50 rounded-2xl border border-stone-100 flex items-center gap-4 flex-1">
                                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-stone-400 shadow-sm">
                                            <Layers className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Type</p>
                                            <p className="text-stone-900 font-bold">{getTypeName(event.type)}</p>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-stone-50 rounded-2xl border border-stone-100 flex items-center gap-4 flex-1">
                                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-stone-400 shadow-sm">
                                            <Users className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest">RSVPs</p>
                                            <p className="text-stone-900 font-bold">{event._count?.attendees || 0} Attending</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="prose prose-stone max-w-none">
                                    <h3 className="text-sm font-bold text-stone-900 uppercase tracking-widest mb-2 border-b border-stone-100 pb-2">About this event</h3>
                                    <p className="text-stone-600 leading-relaxed whitespace-pre-wrap">
                                        {event.description || "No details provided."}
                                    </p>
                                </div>

                                {/* RSVP Actions */}
                                {new Date(event.date) >= new Date() && (
                                    <div className="pt-6 border-t border-stone-50 space-y-4">
                                        <h3 className="text-sm font-bold text-stone-900 uppercase tracking-widest">Will you be there?</h3>
                                        <div className="flex gap-3">
                                            {['GOING', 'MAYBE', 'NOT_GOING'].map(status => (
                                                <button
                                                    key={status}
                                                    onClick={() => handleRSVP(status)}
                                                    disabled={loading}
                                                    className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${fullEvent?.attendees?.find((a: any) => a.relativeId === (user as any)?.relative?.id)?.status === status
                                                        ? 'bg-stone-800 text-white shadow-lg'
                                                        : 'bg-stone-50 text-stone-400 hover:bg-stone-100'
                                                        }`}
                                                >
                                                    {status.replace('_', ' ')}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Attendee List */}
                                <div className="space-y-4 pt-6 border-t border-stone-50">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-sm font-bold text-stone-900 uppercase tracking-widest">Family Attending</h3>
                                        <span className="text-[10px] font-black text-stone-400">{fullEvent?.attendees?.length || 0} RSVPs</span>
                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                        {fetchingAttendees ? (
                                            <div className="col-span-full py-4 text-center text-xs text-stone-400 italic">Finding the herd...</div>
                                        ) : fullEvent?.attendees?.length > 0 ? (
                                            fullEvent.attendees.map((att: any) => (
                                                <div
                                                    key={att.id}
                                                    onClick={() => { onClose(); navigate(`/relative/${att.relativeId}`); }}
                                                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-stone-50 cursor-pointer transition-colors group"
                                                >
                                                    <div className="w-8 h-8 rounded-lg bg-stone-100 overflow-hidden shrink-0">
                                                        {att.relative.imageUrl ? (
                                                            <img src={getImageUrl(att.relative.imageUrl)} className="w-full h-full object-cover" />
                                                        ) : (
                                                            <div className="w-full h-full flex items-center justify-center text-stone-300">
                                                                <Users className="w-4 h-4" />
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="min-w-0">
                                                        <p className="text-[11px] font-bold text-stone-800 truncate group-hover:text-amber-700">{att.relative.firstName}</p>
                                                        <p className="text-[9px] font-black text-stone-400 uppercase tracking-tighter">{att.status === 'GOING' ? 'Confirmed' : 'Maybe'}</p>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="col-span-full py-4 text-center text-xs text-stone-400 italic">No one has RSVP'd yet.</div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    {isEditing && (
                        <div className="p-6 border-t border-stone-100 bg-stone-50 flex gap-4">
                            <button
                                onClick={() => setIsEditing(false)}
                                disabled={loading}
                                className="flex-1 py-4 bg-white border border-stone-200 text-stone-600 rounded-2xl font-bold hover:bg-stone-100 transition-colors"
                            >
                                Cancel Changes
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={loading}
                                className="flex-[2] py-4 bg-stone-800 text-white rounded-2xl font-bold shadow-xl shadow-stone-800/20 hover:bg-stone-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5" /> Save Updates</>}
                            </button>
                        </div>
                    )}
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
