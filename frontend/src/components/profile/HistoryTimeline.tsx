import { Calendar, MapPin, Star, Camera } from 'lucide-react';

interface TimelineItem {
    id: string;
    date: Date;
    title: string;
    description?: string;
    icon: any;
    location?: string;
    type: 'EVENT' | 'MEMORY' | 'BIOGRAPHICAL';
}

export default function HistoryTimeline({ relative }: { relative: any }) {
    // Construct timeline from various sources
    const items: TimelineItem[] = [];

    // 1. Birth
    if (relative.dateOfBirth) {
        items.push({
            id: 'birth',
            date: new Date(relative.dateOfBirth),
            title: 'Born',
            description: relative.birthPlace || 'Recorded in family history',
            icon: Star,
            type: 'BIOGRAPHICAL'
        });
    }

    // 2. Memories
    relative.memories?.forEach((m: any) => {
        items.push({
            id: m.id,
            date: m.date ? new Date(m.date) : new Date(m.createdAt),
            title: m.title,
            description: m.description,
            location: m.location,
            icon: Camera,
            type: 'MEMORY'
        });
    });

    // Sort by date
    items.sort((a, b) => a.date.getTime() - b.date.getTime());

    return (
        <div className="relative pl-6 space-y-8">
            {/* Timeline Vertical Line */}
            <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-stone-100 italic"></div>

            {items.map((item) => (
                <div key={item.id} className="relative">
                    {/* Dot */}
                    <div className="absolute -left-[23px] top-1.5 w-3 h-3 rounded-full bg-white border-2 border-stone-300 ring-4 ring-white z-10"></div>

                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[10px] font-bold text-stone-400 uppercase tracking-widest leading-none">
                            <span className="flex items-center gap-1 opacity-60">
                                <Calendar className="w-3 h-3" />
                                {item.date.toLocaleDateString()}
                            </span>
                        </div>
                        <div className="bg-stone-50/50 p-4 rounded-2xl border border-stone-100 group hover:bg-white hover:shadow-lg hover:border-transparent transition-all">
                            <h4 className="font-bold text-stone-800 flex items-center gap-2">
                                <item.icon className="w-4 h-4 text-stone-400" />
                                {item.title}
                            </h4>
                            {item.description && (
                                <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                                    {item.description}
                                </p>
                            )}
                            {item.location && (
                                <div className="flex items-center gap-1 mt-2 text-[10px] text-stone-400 font-medium">
                                    <MapPin className="w-3 h-3" /> {item.location}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            ))}

            {items.length === 0 && (
                <div className="text-center py-10 text-stone-300 italic text-sm">
                    No historical events recorded for this lineage member yet.
                </div>
            )}
        </div>
    );
}
