import { X, Edit2, Share2, FileText, Calendar, User, Heart, Shield, Trash2, Plus, Volume2, Video, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Relative } from '@/contexts/HeritageContext';
import { getImageUrl } from '@/config';

interface RelativeSideViewProps {
    isOpen: boolean;
    onClose: () => void;
    relative: Relative | null;
    onEdit: (id: string) => void;
    onAddRelative: (id: string, type: string) => void;
    onDelete: (id: string) => void;
}

export default function RelativeSideView({
    isOpen,
    onClose,
    relative,
    onEdit,
    onAddRelative,
    onDelete
}: RelativeSideViewProps) {
    if (!relative) return null;

    const fullName = `${relative.firstName} ${relative.lastName}`;
    const birthYear = relative.dateOfBirth ? new Date(relative.dateOfBirth).getFullYear() : 'Unknown';
    const profileImage = getImageUrl(relative.imageUrl);

    const deathYear = relative.dateOfDeath ? new Date(relative.dateOfDeath).getFullYear() : null;

    return (
        <>
            {/* Backdrop with sophisticated blur */}
            <div
                className={cn(
                    "fixed inset-0 bg-stone-900/20 backdrop-blur-[6px] z-[80] transition-opacity duration-500",
                    isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
                onClick={onClose}
            />

            {/* Premium Floating Archive Card */}
            <div className={cn(
                "fixed top-1/2 right-6 -translate-y-1/2 w-full max-w-[340px] max-h-[90vh] bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-[0_30px_70px_rgba(0,0,0,0.15)] z-[90] transform transition-all duration-700 cubic-bezier(0.19, 1, 0.22, 1) flex flex-col overflow-hidden border border-white/40",
                isOpen ? "translate-x-0 opacity-100 scale-100" : "translate-x-32 opacity-0 scale-90 pointer-events-none"
            )}>
                {/* Visual Accent */}
                <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-stone-50 to-transparent pointer-events-none" />

                {/* Header Controls */}
                <div className="relative z-30 flex items-center justify-between p-5 pb-0">
                    <button
                        onClick={onClose}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-stone-400 hover:text-stone-900 transition-all bg-white/50 rounded-full border border-stone-100/50"
                    >
                        <X className="w-3 h-3" />
                        Back to Tree
                    </button>
                    <div className="flex gap-2">
                        <button
                            onClick={() => onEdit(relative.id)}
                            className="p-2 text-stone-400 hover:text-stone-900 bg-white/50 rounded-full border border-stone-100/50 transition-all"
                            title="Edit Record"
                        >
                            <Edit2 className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>

                <div className="relative flex flex-col items-center pt-4 px-6 pb-6 flex-1 overflow-y-auto custom-scrollbar">
                    {/* Portrait Section (Slightly smaller) */}
                    <div className="relative mb-6">
                        <div className="w-28 h-28 rounded-full border-[6px] border-white shadow-xl overflow-hidden bg-stone-100 group transition-transform duration-500 hover:scale-[1.02]">
                            {profileImage ? (
                                <img
                                    src={profileImage}
                                    alt={fullName}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <User className="w-12 h-12 text-stone-200" />
                                </div>
                            )}
                        </div>
                        {relative.isVerified && (
                            <div className="absolute -bottom-0.5 -right-0.5 bg-amber-500 text-white p-1.5 rounded-full shadow-lg border-[3px] border-white animate-pulse">
                                <Shield className="w-2.5 h-2.5 fill-current" />
                            </div>
                        )}
                    </div>

                    {/* Identity Heading */}
                    <div className="text-center space-y-0.5 mb-5">
                        <h2 className="text-xl font-black text-stone-900 tracking-tight leading-tight">{fullName}</h2>
                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-amber-600/80 bg-amber-50 px-2.5 py-1 rounded-full inline-block">
                            Ancestral ID {relative.id.slice(-4)}
                        </p>
                    </div>

                    {/* Action Bar (More compact) */}
                    <div className="flex gap-2.5 mb-6">
                        <ActionButton icon={Share2} title="Share Identity" />
                        <ActionButton icon={FileText} title="Generation Report" />
                    </div>

                    {/* Key Stats Row (Combined) */}
                    <div className="w-full grid grid-cols-2 gap-3 mb-6">
                        <CompactStatBox icon={Calendar} value={relative.isAlive ? `Born ${birthYear}` : `${birthYear} — ${deathYear || 'Present'}`} />
                        <CompactStatBox icon={Heart} value={relative.isAlive ? 'Vibrant' : 'Ascended'} active={relative.isAlive} />
                    </div>

                    {/* Bio Snippet (More compact) */}
                    <div className="w-full bg-stone-50 rounded-[1.5rem] p-5 relative group mb-6 border border-stone-100/30">
                        <Quote className="absolute top-2 right-2 w-8 h-8 text-stone-100 group-hover:text-stone-200 transition-colors" />
                        <p className="text-[11px] italic text-stone-600 leading-relaxed relative z-10 line-clamp-4">
                            {relative.bio || "No chronicled biography exists for this ancestor yet. Add their story to preserve it for future generations."}
                        </p>
                    </div>

                    {/* Media Vault Access */}
                    <div className="w-full space-y-2 mb-4">
                        <div className="grid grid-cols-2 gap-2">
                            <MediaButton icon={Volume2} label="Audio" disabled={!relative.audioUrl} url={relative.audioUrl} />
                            <MediaButton icon={Video} label="Film" disabled={!relative.videoUrl} url={relative.videoUrl} />
                        </div>
                    </div>
                </div>

                {/* Footer Controls */}
                <div className="p-5 bg-stone-50/50 backdrop-blur-sm flex items-center justify-between border-t border-stone-100 px-6">
                    <button
                        onClick={() => onAddRelative(relative.id, 'child')}
                        className="flex items-center gap-2 px-5 py-2.5 bg-stone-900 text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg hover:-translate-y-0.5 transition-all active:scale-95"
                    >
                        <Plus className="w-3.5 h-3.5 text-amber-400" />
                        Add Node
                    </button>
                    <button
                        onClick={() => {
                            if (window.confirm(`Are you sure you want to permanently erase the records of ${fullName}?`)) onDelete(relative.id);
                        }}
                        className="p-2 text-stone-300 hover:text-red-500 transition-all"
                        title="Delete Record"
                    >
                        <Trash2 className="w-4.5 h-4.5" />
                    </button>
                </div>
            </div>
        </>
    );
}

function ActionButton({ icon: Icon, color = "bg-stone-100 text-stone-600", title, onClick }: { icon: any, color?: string, title: string, onClick?: () => void }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-sm hover:shadow-xl hover:-translate-y-1 active:scale-90",
                color
            )}
            title={title}
        >
            <Icon className="w-4 h-4" />
        </button>
    );
}

function CompactStatBox({ icon: Icon, value, active }: { icon: any, value: string, active?: boolean }) {
    return (
        <div className="bg-stone-50/50 p-3 rounded-2xl border border-stone-100/30 flex items-center gap-3">
            <div className={cn("p-1.5 rounded-lg", active ? "bg-emerald-50 text-emerald-500" : "bg-white text-stone-300 shadow-sm")}>
                <Icon className="w-3.5 h-3.5" />
            </div>
            <p className="text-[10px] font-bold text-stone-700 leading-tight">{value}</p>
        </div>
    );
}

function MediaButton({ icon: Icon, label, disabled, url }: { icon: any, label: string, disabled?: boolean, url?: string }) {
    return (
        <a
            href={disabled ? undefined : url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
                "flex items-center gap-2 px-4 py-3 rounded-2xl transition-all border border-stone-100",
                disabled
                    ? "bg-stone-50/50 text-stone-300 cursor-not-allowed border-transparent"
                    : "bg-white text-stone-700 hover:shadow-md hover:bg-stone-50 cursor-pointer"
            )}
        >
            <Icon className={cn("w-4 h-4", disabled ? "text-stone-200" : "text-amber-500")} />
            <span className="text-[10px] font-black uppercase tracking-tight">{label}</span>
        </a>
    );
}
