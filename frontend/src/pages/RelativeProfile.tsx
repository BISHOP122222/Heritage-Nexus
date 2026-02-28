import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useHeritage, Relative } from '@/contexts/HeritageContext';
import {
    Calendar, MapPin, Users, Heart, ArrowLeft, Camera,
    Shield, Info, User, BrainCircuit, AlertTriangle, Edit2, Trash2, Settings
} from 'lucide-react';
import { getImageUrl } from '@/config';
import CommentSection from '@/components/common/CommentSection';
import EditRelativeModal from '@/components/tree/EditRelativeModal';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function RelativeProfile() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { fetchRelativeById, fetchMemories, memories, updateRelative, deleteRelative } = useHeritage();
    const [relative, setRelative] = useState<Relative | null>(null);
    const [loading, setLoading] = useState(true);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    useEffect(() => {
        const loadProfile = async () => {
            if (!id) return;
            setLoading(true);
            try {
                const data = await fetchRelativeById(id);
                setRelative(data);
                // Also fetch memories for this specific relative
                await fetchMemories(id);
            } catch (err) {
                console.error('Failed to load profile', err);
            } finally {
                setLoading(false);
            }
        };
        loadProfile();
    }, [id]);

    const handleUpdate = async (updateId: string, formData: any) => {
        try {
            const updated = await updateRelative(updateId, formData);
            if (updated) {
                setRelative(updated);
            }
        } catch (error) {
            console.error('Failed to update relative', error);
        }
    };

    const handleDelete = async (deleteId: string) => {
        try {
            const success = await deleteRelative(deleteId);
            if (success) {
                navigate('/tree');
            }
        } catch (error) {
            console.error('Failed to delete relative', error);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="w-10 h-10 border-4 border-stone-100 border-t-stone-800 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!relative) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-stone-400">
                <Info className="w-12 h-12 mb-4" />
                <p className="text-xl font-bold">Relative not found</p>
                <button onClick={() => navigate(-1)} className="mt-4 text-stone-800 underline font-bold">Go Back</button>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto space-y-12 pb-20">
            {/* Header Section */}
            <div className="relative">
                <button
                    onClick={() => navigate(-1)}
                    className="absolute -left-16 top-4 p-3 bg-white rounded-full shadow-md text-stone-400 hover:text-stone-800 transition-all z-10 hidden lg:flex"
                >
                    <ArrowLeft className="w-5 h-5" />
                </button>

                <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl border border-stone-50 overflow-hidden">
                    <div className="flex flex-col md:flex-row gap-10 items-start md:items-center">
                        {/* Avatar */}
                        <div className="relative group shrink-0">
                            <div className="w-48 h-48 rounded-[2.5rem] bg-stone-100 border-8 border-stone-50 overflow-hidden shadow-inner">
                                {relative.imageUrl ? (
                                    <img src={getImageUrl(relative.imageUrl)} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-stone-200 bg-stone-50">
                                        <User className="w-20 h-20" />
                                    </div>
                                )}
                            </div>
                            {relative.isVerified && (
                                <div className="absolute -bottom-2 -right-2 bg-stone-800 text-white p-2 rounded-2xl border-4 border-white shadow-lg">
                                    <Shield className="w-5 h-5" />
                                </div>
                            )}
                        </div>

                        {/* Core Info */}
                        <div className="flex-1 space-y-4">
                            <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-3">
                                    <h1 className="text-4xl font-black text-stone-900 font-serif tracking-tight">
                                        {relative.firstName} {relative.lastName}
                                    </h1>
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${relative.isAlive ? 'bg-green-50 text-green-700' : 'bg-stone-800 text-white'
                                        }`}>
                                        {relative.isAlive ? 'Living' : 'Resting'}
                                    </span>
                                </div>
                                <p className="text-xl text-stone-400 font-medium font-serif italic">{relative.otherNames}</p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <button
                                    onClick={() => setIsEditModalOpen(true)}
                                    className="px-6 py-2 bg-stone-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-stone-800 transition-all shadow-xl shadow-stone-900/20 active:scale-95 flex items-center gap-2 group"
                                >
                                    <Settings className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform" />
                                    Edit Profile
                                </button>
                                <button
                                    onClick={() => navigate(`/tree?focusId=${relative.id}`)}
                                    className="px-6 py-2 bg-stone-100 text-stone-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-stone-200 transition-all active:scale-95 flex items-center gap-2"
                                >
                                    <Users className="w-3.5 h-3.5" />
                                    View in Tree
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-6 text-sm">
                                <span className="flex items-center gap-2 text-stone-600">
                                    <Calendar className="w-4 h-4 text-stone-400" />
                                    <span className="font-bold">Born:</span> {relative.dateOfBirth ? new Date(relative.dateOfBirth).toLocaleDateString() : 'Unknown'}
                                </span>
                                {!relative.isAlive && (
                                    <span className="flex items-center gap-2 text-stone-600">
                                        <Heart className="w-4 h-4 text-stone-400" />
                                        <span className="font-bold">Passed:</span> {relative.dateOfDeath ? new Date(relative.dateOfDeath).toLocaleDateString() : 'Resting'}
                                    </span>
                                )}
                                <span className="flex items-center gap-2 text-stone-600">
                                    <MapPin className="w-4 h-4 text-stone-400" />
                                    <span className="font-bold">Lineage:</span> {relative.tribe?.name} ({relative.clan?.name})
                                </span>
                            </div>

                            <div className="pt-4 flex gap-3">
                                <div className="bg-stone-50 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-stone-400 border border-stone-100">
                                    Totem: {relative.totem || 'None'}
                                </div>
                                <div className="bg-stone-50 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-stone-400 border border-stone-100 flex items-center gap-2">
                                    <Users className="w-3 h-3" /> Branch 01
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left Column: Story & Connections */}
                <div className="lg:col-span-2 space-y-12">
                    {/* Biography */}
                    <section className="bg-white p-10 md:p-12 rounded-[3rem] shadow-sm border border-stone-50 space-y-6">
                        <h2 className="text-2xl font-black text-stone-800 font-serif tracking-tight flex items-center gap-3">
                            Life Chronicle
                        </h2>
                        <div className="text-stone-600 leading-[1.8] font-serif text-lg space-y-4">
                            {relative.bio ? (
                                <p className="whitespace-pre-wrap">{relative.bio}</p>
                            ) : (
                                <div className="py-10 text-center border-2 border-dashed border-stone-50 rounded-3xl">
                                    <p className="text-stone-400 italic">No biography has been scribed for this relative yet.</p>
                                    <button className="mt-4 text-stone-800 font-bold underline">Add Bio</button>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Cultural Intelligence Section */}
                    {relative.culturalInsights && relative.culturalInsights.length > 0 && (
                        <section className="bg-stone-50 p-10 md:p-12 rounded-[3rem] border border-stone-100 space-y-8">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center">
                                    <BrainCircuit className="w-7 h-7 text-amber-600" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black text-stone-900 font-serif tracking-tight">Cultural Intelligence</h2>
                                    <p className="text-sm text-stone-500 font-medium">AI-driven analysis of lineage and traditional norms</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {relative.culturalInsights.map((insight, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className={cn(
                                            "p-6 rounded-2xl border flex gap-4 items-start transition-all hover:scale-[1.01] bg-white shadow-sm",
                                            insight.text.includes('⚠️') ? "border-rose-100" : "border-stone-100"
                                        )}
                                    >
                                        <div className={cn(
                                            "shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
                                            insight.text.includes('⚠️') ? "bg-rose-50 text-rose-600" : "bg-amber-50 text-amber-600"
                                        )}>
                                            {insight.text.includes('⚠️') ? <AlertTriangle className="w-4 h-4" /> : <Info className="w-4 h-4" />}
                                        </div>
                                        <div className="text-stone-700 font-serif leading-relaxed prose prose-stone max-w-none"
                                            dangerouslySetInnerHTML={{ __html: insight.text.replace(/\*\*(.*?)\*\*/g, '<strong class="text-stone-900 font-black">$1</strong>').replace('⚠️ ', '') }}
                                        />
                                    </motion.div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Memories / Media */}
                    <section className="space-y-6">
                        <div className="flex items-center justify-between px-4">
                            <h2 className="text-2xl font-black text-stone-800 font-serif tracking-tight">Preserved Memories</h2>
                            <button className="text-stone-400 hover:text-stone-800 font-bold uppercase text-[10px] tracking-widest flex items-center gap-2">
                                <Camera className="w-4 h-4" /> Add Memory
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {memories.length > 0 ? (
                                memories.map(memory => (
                                    <motion.div
                                        key={memory.id}
                                        whileHover={{ y: -5 }}
                                        className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-stone-100 space-y-4 group"
                                    >
                                        <div className="aspect-[4/3] rounded-3xl bg-stone-100 overflow-hidden relative">
                                            {memory.imageUrl ? (
                                                <img src={getImageUrl(memory.imageUrl)} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-stone-200">
                                                    <Camera className="w-10 h-10" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="px-2">
                                            <h4 className="font-bold text-stone-900 text-lg">{memory.title}</h4>
                                            <p className="text-[10px] uppercase font-black tracking-widest text-stone-400 mt-1">
                                                {memory.date ? new Date(memory.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' }) : 'Undated Memory'}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <div className="col-span-full py-20 bg-white rounded-[3rem] border border-dashed border-stone-100 flex flex-col items-center justify-center text-stone-300">
                                    <Camera className="w-12 h-12 mb-4" />
                                    <p className="italic">No photos or media have been archived.</p>
                                </div>
                            )}
                        </div>
                    </section>
                </div>

                {/* Right Column: Ancestry & Social */}
                <div className="space-y-12">
                    {/* Key Connections */}
                    <section className="bg-stone-800 text-white p-10 rounded-[3rem] shadow-2xl space-y-8">
                        <div className="space-y-1">
                            <h3 className="font-black uppercase text-[10px] tracking-widest text-stone-400">Pillars of Lineage</h3>
                            <h2 className="text-xl font-bold font-serif italic text-white/90">Connections</h2>
                        </div>

                        <div className="space-y-6">
                            {[
                                { label: 'Father', rel: relative.father, icon: '👴' },
                                { label: 'Mother', rel: relative.mother, icon: '👵' },
                            ].map((p, i) => (
                                <div key={i} className="flex items-center justify-between group cursor-pointer" onClick={() => p.rel && navigate(`/relative/${p.rel.id}`)}>
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xl group-hover:bg-white/10 transition-colors">
                                            {p.icon}
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase text-stone-500 tracking-widest">{p.label}</p>
                                            <p className="font-bold text-stone-100 group-hover:text-amber-400 transition-colors">
                                                {p.rel ? `${p.rel.firstName} ${p.rel.lastName}` : 'Unknown'}
                                            </p>
                                        </div>
                                    </div>
                                    {p.rel && <ChevronRight className="w-4 h-4 text-stone-600 group-hover:translate-x-1 transition-all" />}
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={() => navigate(`/tree?focusId=${relative.id}`)}
                            className="w-full py-4 bg-white/10 border border-white/10 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-white/20 transition-all"
                        >
                            Open Family Tree Explorer
                        </button>
                    </section>

                    {/* Social Section */}
                    <section className="glass-effect p-8 md:p-10 rounded-[3rem] shadow-lg border border-stone-50">
                        <CommentSection relativeId={relative.id} />
                    </section>
                </div>
            </div>

            {/* Edit Modal */}
            {isEditModalOpen && relative && (
                <EditRelativeModal
                    isOpen={isEditModalOpen}
                    onClose={() => setIsEditModalOpen(false)}
                    relative={relative}
                    onUpdate={handleUpdate}
                    onDelete={handleDelete}
                />
            )}
        </div>
    );
}

function ChevronRight({ className }: { className?: string }) {
    return <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>;
}
