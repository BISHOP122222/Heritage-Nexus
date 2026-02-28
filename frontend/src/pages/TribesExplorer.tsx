import { useEffect, useState, useMemo } from 'react';
import { useHeritage } from '@/contexts/HeritageContext';
import { useUser } from '@/contexts/UserContext';
import { Users, Info, Search, ChevronRight, Globe, Shield, BookOpen, Fingerprint, Sparkles, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const BANYANKOLE_RICH_DATA = {
    description: "The Banyankole (or Anyankole) are a semi-traditional Bantu ethnic group native to southwestern Uganda. They are traditionally divided into two social classes: the Bahima (pastoralists) and the Bairu (agriculturists).",
    history: "The kingdom of Ankole (Nkore) dates back to the 15th century. It was ruled by an Omugabe (King). The kingdom was known for its grand long-horned cattle, which were central to their culture, economy, and spiritual life. The legacy of the Omugabe remains a pillar of Banyankole identity, representing a rich tapestry of governance, artistic expression through oral poetry (Ekyevugo), and deep-rooted communal values.",
    totem: "Long-horned Ankole Cattle",
    region: "Western Uganda"
};

type TribeRegion = 'All' | 'Western' | 'Central' | 'Eastern' | 'Northern';
const REGIONS: TribeRegion[] = ['All', 'Western', 'Central', 'Eastern', 'Northern'];

const TRIBE_REGIONS: Record<string, TribeRegion> = {
    'Banyankole': 'Western',
    'Acholi': 'Northern',
    'Alur': 'Northern',
    'Baamba': 'Western',
    'Bakiga': 'Western',
    'Bakonzo': 'Western',
    'Basoga': 'Eastern',
    'Baganda': 'Central',
    'Bagisu': 'Eastern',
    'Banyoro': 'Western',
    'Batoro': 'Western',
    'Iteso': 'Eastern',
    'Langi': 'Northern',
    'Lugbara': 'Northern',
    'Madi': 'Northern'
};

export default function TribesExplorer() {
    const { fetchTribes, tribes, fetchClans, clans } = useHeritage();
    const { user } = useUser();
    const [selectedTribeId, setSelectedTribeId] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedRegion, setSelectedRegion] = useState<TribeRegion>('All');

    useEffect(() => {
        fetchTribes();
    }, []);

    const userTribeName = useMemo(() => {
        return user?.relative?.tribe?.name || 'Banyankole'; // Fallback to Banyankole for demo
    }, [user]);

    useEffect(() => {
        if (selectedTribeId) {
            fetchClans(selectedTribeId);
        }
    }, [selectedTribeId]);

    const userTribe = useMemo(() => {
        return tribes.find(t => t.name === userTribeName);
    }, [tribes, userTribeName]);

    const sortedAndFilteredTribes = useMemo(() => {
        return tribes
            .filter(t => {
                const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase());
                const region = TRIBE_REGIONS[t.name] || 'Central';
                const matchesRegion = selectedRegion === 'All' || region === selectedRegion;
                return matchesSearch && matchesRegion;
            })
            .sort((a, b) => {
                if (a.name === userTribeName) return -1;
                if (b.name === userTribeName) return 1;
                return a.name.localeCompare(b.name);
            });
    }, [tribes, searchQuery, selectedRegion, userTribeName]);

    const selectedTribe = useMemo(() => {
        const t = tribes.find(t => t.id === selectedTribeId);
        if (t?.name === 'Banyankole') {
            return {
                ...t,
                description: t.description || BANYANKOLE_RICH_DATA.description,
                history: t.history || BANYANKOLE_RICH_DATA.history,
                totem: t.totem || BANYANKOLE_RICH_DATA.totem
            };
        }
        return t;
    }, [tribes, selectedTribeId]);

    // Auto-select user's tribe on mount or if none selected
    useEffect(() => {
        if (!selectedTribeId && userTribe) {
            setSelectedTribeId(userTribe.id);
        } else if (!selectedTribeId && sortedAndFilteredTribes.length > 0) {
            setSelectedTribeId(sortedAndFilteredTribes[0].id);
        }
    }, [userTribe, sortedAndFilteredTribes, selectedTribeId]);

    return (
        <div className="space-y-10 max-w-7xl mx-auto px-4 pt-4 pb-20">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-2">
                    <h1 className="text-4xl font-black text-stone-900 tracking-tight">Tribal Registry</h1>
                    <p className="text-stone-500 font-medium max-w-lg">
                        Journey through the foundational structures of your ancestry, exploring the kingdoms and clans that shaped your legacy.
                    </p>
                </div>
                <div className="relative w-full md:w-80 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 group-focus-within:text-stone-800 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search kingdoms & tribes..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 bg-white border border-stone-200 rounded-2xl focus:ring-4 focus:ring-stone-100 focus:border-stone-300 transition-all text-sm font-medium shadow-sm"
                    />
                </div>
            </header>

            {/* Ancestral Spotlight Hero */}
            {userTribe && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-br from-amber-600 to-amber-800 rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden shadow-2xl border border-amber-500/20"
                >
                    <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                        <Heart className="w-64 h-64" />
                    </div>
                    <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
                        <div className="w-40 h-40 md:w-56 md:h-56 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-xl border border-white/20 shadow-inner group transition-transform hover:scale-105">
                            <Shield className="w-20 h-20 md:w-28 md:h-28 text-amber-200" />
                        </div>
                        <div className="flex-1 space-y-6 text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start gap-2 text-amber-200 font-black uppercase tracking-[0.4em] text-xs">
                                <Sparkles className="w-4 h-4" /> Ancestral Spotlight
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none">
                                The <span className="text-amber-200">{userTribe.name}</span> Kingdom
                            </h2>
                            <p className="text-amber-50/80 font-medium text-lg md:text-xl max-w-2xl leading-relaxed">
                                {userTribe.description || "Your heritage is rooted in the deep-seated traditions and resilience of this historic lineage."}
                            </p>
                            <div className="flex flex-wrap justify-center md:justify-start gap-4">
                                <button
                                    onClick={() => {
                                        setSelectedTribeId(userTribe.id);
                                        document.getElementById('tribe-detail')?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    className="px-8 py-4 bg-white text-amber-900 rounded-2xl font-black text-sm shadow-xl hover:bg-amber-50 transition-all flex items-center gap-2"
                                >
                                    Explore Your Lineage <ChevronRight className="w-4 h-4" />
                                </button>
                                <div className="px-6 py-4 bg-black/20 backdrop-blur-md rounded-2xl border border-white/10 flex items-center gap-4">
                                    <div className="text-center">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-amber-200/60">Clans</p>
                                        <p className="font-black text-lg leading-none">{userTribe._count?.clans || 0}</p>
                                    </div>
                                    <div className="w-px h-8 bg-white/10"></div>
                                    <div className="text-center">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-amber-200/60">Members</p>
                                        <p className="font-black text-lg leading-none">{userTribe._count?.relatives || 0}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Registry Controls */}
            <div className="space-y-6 pt-10">
                <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 border-b border-stone-100 pb-6">
                    <div>
                        <h3 className="text-xl font-black text-stone-900">Kingdom Discovery</h3>
                        <p className="text-sm font-medium text-stone-400">Filter and explore other documented realms across the nation.</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {REGIONS.map(region => (
                            <button
                                key={region}
                                onClick={() => setSelectedRegion(region)}
                                className={cn(
                                    "px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all",
                                    selectedRegion === region
                                        ? "bg-stone-900 text-white shadow-lg shadow-stone-900/20"
                                        : "bg-white text-stone-400 hover:text-stone-800 border border-stone-100"
                                )}
                            >
                                {region}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Kingdom Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {sortedAndFilteredTribes.map((tribe) => (
                        <motion.div
                            whileHover={{ y: -5 }}
                            key={tribe.id}
                            onClick={() => {
                                setSelectedTribeId(tribe.id);
                                document.getElementById('tribe-detail')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className={cn(
                                "p-6 rounded-[2.5rem] cursor-pointer transition-all border group relative overflow-hidden",
                                selectedTribeId === tribe.id
                                    ? "bg-stone-900 border-stone-800 shadow-2xl"
                                    : "bg-white border-stone-100 hover:border-stone-200 hover:shadow-xl shadow-sm",
                                tribe.name === userTribeName && selectedTribeId !== tribe.id && "ring-1 ring-amber-400 border-amber-100"
                            )}
                        >
                            <div className="space-y-4">
                                <div className={cn(
                                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                                    selectedTribeId === tribe.id 
                                        ? "bg-white/10 text-white" 
                                        : tribe.name === userTribeName 
                                            ? "bg-amber-100 text-amber-700"
                                            : "bg-stone-50 text-stone-400 group-hover:bg-stone-900 group-hover:text-stone-100"
                                )}>
                                    {tribe.name === userTribeName ? <Shield className="w-6 h-6" /> : <Globe className="w-6 h-6" />}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <p className={cn("font-extrabold text-base", selectedTribeId === tribe.id ? "text-white" : "text-stone-900")}>
                                            {tribe.name}
                                        </p>
                                        {tribe.name === userTribeName && (
                                            <Heart className="w-3 h-3 text-amber-500 fill-amber-500" />
                                        )}
                                    </div>
                                    <p className={cn(
                                        "text-[9px] uppercase font-bold tracking-widest mt-0.5",
                                        selectedTribeId === tribe.id ? "text-stone-400" : "text-stone-400"
                                    )}>
                                        {tribe._count?.clans || 0} Clans • {tribe._count?.relatives || 0} Members
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Active Tribe Detailed View */}
            <div id="tribe-detail" className="pt-20">
                <AnimatePresence mode="wait">
                    {selectedTribe ? (
                        <motion.div
                            key={selectedTribe.id}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            className="space-y-12"
                        >
                            {/* Feature Details Section */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                                {/* Story Card */}
                                <div className="bg-white p-12 rounded-[3.5rem] border border-stone-100 shadow-2xl shadow-stone-200/50 space-y-8 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                                        <BookOpen className="w-64 h-64" />
                                    </div>
                                    <div className="relative z-10 space-y-6">
                                        <div className="flex items-center gap-3 text-stone-400 font-bold uppercase tracking-[0.3em] text-[10px]">
                                            <Info className="w-4 h-4" /> Historical Narrative
                                        </div>
                                        <h3 className="text-3xl font-black text-stone-900 leading-tight">Origins & Legacy</h3>
                                        <div className="prose prose-stone max-w-none">
                                            <p className="text-stone-600 font-medium text-lg leading-[1.8] first-letter:text-5xl first-letter:font-black first-letter:mr-3 first-letter:float-left first-letter:text-stone-900">
                                                {selectedTribe.history || "This kingdom's historical narrative is currently being transcribed from oral traditions. The preservation of these stories is critical to our cultural continuity."}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Identity Card */}
                                <div className="space-y-8">
                                    <div className="bg-stone-900 p-12 rounded-[3.5rem] text-white space-y-8 relative overflow-hidden shadow-2xl">
                                        <div className="absolute bottom-0 right-0 p-8 opacity-10">
                                            <Fingerprint className="w-32 h-32" />
                                        </div>
                                        <div className="space-y-4">
                                            <div className="text-stone-500 font-bold uppercase tracking-[0.3em] text-[10px]">Kingdom Profile</div>
                                            <h3 className="text-4xl font-black">{selectedTribe.name}</h3>
                                            <p className="text-white/60 font-serif text-lg leading-relaxed italic">
                                                "{selectedTribe.description || "A lineage defined by history and marked by the resilience of its people."}"
                                            </p>
                                        </div>
                                        <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10">
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-500 mb-2">Primary Totem</p>
                                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-2xl border border-white/10">
                                                    <Fingerprint className="w-4 h-4 text-amber-500" />
                                                    <span className="text-sm font-black">{selectedTribe.totem || "Not Documented"}</span>
                                                </div>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-500 mb-2">Region</p>
                                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-2xl border border-white/10">
                                                    <Globe className="w-4 h-4 text-amber-500" />
                                                    <span className="text-sm font-black">{TRIBE_REGIONS[selectedTribe.name] || "Central"}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Quick Stats */}
                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="bg-stone-50 p-8 rounded-[2.5rem] border border-stone-100 flex items-center gap-6">
                                            <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center">
                                                <Users className="w-6 h-6 text-stone-400" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-stone-400">Total Clans</p>
                                                <p className="text-2xl font-black text-stone-900">{clans.length}</p>
                                            </div>
                                        </div>
                                        <div className="bg-stone-50 p-8 rounded-[2.5rem] border border-stone-100 flex items-center gap-6">
                                            <div className="w-14 h-14 rounded-2xl bg-white shadow-md flex items-center justify-center">
                                                <Shield className="w-6 h-6 text-stone-400" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black uppercase tracking-widest text-stone-400">Members</p>
                                                <p className="text-2xl font-black text-stone-900">{selectedTribe._count?.relatives || 0}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Clans Deep Dive */}
                            <div className="space-y-8">
                                <div className="flex items-center justify-between px-6">
                                    <div className="space-y-1">
                                        <h3 className="text-2xl font-black text-stone-900">Sub-Lineages (Clans)</h3>
                                        <p className="text-sm font-bold text-stone-400 tracking-tight">The structural foundation of the {selectedTribe.name} kingdom.</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                                    {clans.length > 0 ? clans.map((clan) => (
                                        <motion.div
                                            whileHover={{ y: -8, scale: 1.02 }}
                                            key={clan.id}
                                            className="bg-white p-10 rounded-[3rem] border border-stone-50 shadow-xl hover:shadow-2xl hover:border-amber-100 transition-all group relative overflow-hidden"
                                        >
                                            <div className="absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 bg-stone-50 rounded-full group-hover:bg-amber-50 transition-colors"></div>
                                            <div className="relative z-10 space-y-6">
                                                <div className="w-16 h-16 rounded-3xl bg-stone-900 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                                    <Users className="w-8 h-8" />
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="text-xl font-black text-stone-900">{clan.name}</p>
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                                        <p className="text-xs font-extrabold text-stone-400 uppercase tracking-widest">{clan._count?.relatives || 0} Registered Members</p>
                                                    </div>
                                                </div>
                                                <div className="pt-6 border-t border-stone-50">
                                                    <p className="text-sm text-stone-500 font-medium leading-relaxed italic">
                                                        "{clan.description || "A foundational clan building on the legacy of its ancestors."}"
                                                    </p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )) : (
                                        <div className="col-span-1 md:col-span-2 lg:col-span-3 p-20 text-center border-4 border-dashed border-stone-100 rounded-[4rem] text-stone-300 italic bg-stone-50/30">
                                            <Users className="w-16 h-16 mx-auto mb-6 opacity-20" />
                                            <h4 className="text-xl font-black text-stone-400">Oral Repository Empty</h4>
                                            <p className="max-w-xs mx-auto mt-2 font-medium">No clans have been documented for this kingdom in the archives yet.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <div className="h-[600px] flex flex-col items-center justify-center border-4 border-dashed border-stone-100 rounded-[4rem] text-stone-300 text-center p-12 bg-stone-50/50">
                            <Globe className="w-16 h-16 mb-6 opacity-20 animate-pulse" />
                            <h3 className="text-2xl font-black text-stone-400 mb-2">Select a Realm</h3>
                            <p className="max-w-xs font-medium">Explore the rich cultural tapestry and sub-lineages of each documented kingdom.</p>
                        </div>
                    )}
                </AnimatePresence>
            </div>

        </div>
    );
}
