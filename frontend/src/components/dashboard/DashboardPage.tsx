import { useEffect, useState } from 'react';
import {
    Users, TreePine, Star, Search, Globe, ChevronRight
} from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { useHeritage } from '@/contexts/HeritageContext';
import { API_BASE_URL } from '@/config';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
    const { user, token } = useUser();
    const { fetchTribes, fetchEvents, relatives, fetchRelatives } = useHeritage();
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const localResults = searchQuery
        ? relatives.filter(r => `${r.firstName} ${r.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()))
        : [];

    const handleGlobalSearch = () => {
        if (!searchQuery.trim()) return;
        navigate(`/portal?q=${encodeURIComponent(searchQuery)}`);
    };

    useEffect(() => {
        fetchRelatives();
    }, []);

    const loadDashboard = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(`${API_BASE_URL}/dashboard/stats`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setStats(data);
            } else {
                setError('Failed to fetch dashboard statistics.');
            }
            // Pre-fetch other modules
            fetchTribes();
            fetchEvents();
        } catch (error) {
            console.error('Dashboard load error:', error);
            setError('An error occurred while connecting to the server.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) loadDashboard();
    }, [token]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="w-10 h-10 border-4 border-stone-100 border-t-stone-800 rounded-full animate-spin"></div>
            </div>
        );
    }

    if (error || !stats) {
        return (
            <div className="flex flex-col items-center justify-center h-full space-y-4">
                <div className="p-4 bg-red-50 text-red-600 rounded-2xl border border-red-100 text-sm font-medium">
                    {error || 'Dashboard data is unavailable.'}
                </div>
                <button
                    onClick={loadDashboard}
                    className="px-6 py-2 bg-stone-800 text-white rounded-xl text-sm font-bold hover:bg-stone-700 transition-colors"
                >
                    Retry Loading
                </button>
            </div>
        );
    }

    const { overview, upcomingEvents } = stats;


    return (
        <div className="max-w-7xl mx-auto px-4 pb-12 font-serif">
            {/* Header / Welcome */}
            <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-stone-900 tracking-tight leading-none">Archives of the {user?.name.split(' ')[0]} Lineage</h1>
                    <p className="text-stone-500 text-sm mt-3 uppercase font-black tracking-widest flex items-center gap-2">
                        <Star className="w-3 h-3 text-amber-500" /> Site Creator & Guardian
                    </p>
                </div>
                <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-sm border border-stone-100">
                    <div className="px-4 py-2 border-r border-stone-100">
                        <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Total Ancestors</p>
                        <p className="text-lg font-black text-stone-900">{overview.totalRelatives}</p>
                    </div>
                    <div className="px-4 py-2">
                        <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Growth</p>
                        <p className="text-lg font-black text-amber-600">+{overview.totalRelatives > 5 ? '12%' : 'Active'}</p>
                    </div>
                </div>
            </div>

            <div className="space-y-12">
                {/* Top Actions & Research */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Grow Your Tree Banner */}
                    <div className="md:col-span-2 relative bg-[#FFF4E3] rounded-[3rem] p-10 overflow-hidden shadow-sm group border border-amber-100 flex flex-col justify-center">
                        <div className="relative z-10 max-w-md space-y-4">
                            <h2 className="text-3xl font-black text-stone-900 tracking-tight leading-tight">Branch out your <span className="text-amber-700">family legacy</span></h2>
                            <p className="text-stone-600 font-medium text-sm leading-relaxed">
                                Each connection added is a bridge built for future generations.
                            </p>
                            <button
                                onClick={() => navigate('/tree')}
                                className="w-fit px-8 py-3 bg-[#FF6B35] text-white rounded-xl font-black text-xs shadow-xl shadow-orange-500/20 hover:scale-105 transition-all"
                            >
                                Start Branching
                            </button>
                        </div>
                        <div className="absolute top-1/2 right-0 -translate-y-1/2 opacity-10 group-hover:opacity-30 transition-opacity duration-1000">
                            <TreePine className="w-48 h-48 text-[#FF6B35]" />
                        </div>
                    </div>

                    {/* Research Tool (Integrated) */}
                    <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-stone-50 flex flex-col justify-center space-y-4">
                        <div className="space-y-1">
                            <h4 className="text-stone-900 font-black uppercase text-[10px] tracking-[0.2em] flex items-center gap-2">
                                <Search className="w-3 h-3 text-amber-600" /> Lineage Search
                            </h4>
                            <p className="text-xs text-stone-400 font-medium">Scan the global family archives</p>
                        </div>
                        <div className="relative">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleGlobalSearch()}
                                placeholder="Search names..."
                                className="w-full pl-10 pr-4 py-4 bg-stone-50 rounded-2xl border-none text-sm font-bold focus:ring-4 focus:ring-stone-100 transition-all outline-none"
                            />
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />

                            {searchQuery && (
                                <div className="absolute top-full left-0 right-0 mt-3 bg-white rounded-3xl shadow-2xl border border-stone-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-300">
                                    {localResults.length > 0 && (
                                        <div className="p-3">
                                            <div className="text-[10px] font-black uppercase tracking-widest text-stone-400 px-3 py-2">My Tree</div>
                                            {localResults.slice(0, 3).map(relative => (
                                                <button
                                                    key={relative.id}
                                                    onClick={() => navigate(`/relative/${relative.id}`)}
                                                    className="w-full flex items-center gap-3 p-3 hover:bg-stone-50 rounded-2xl transition-all text-left"
                                                >
                                                    <div className="w-8 h-8 rounded-xl bg-stone-100 flex items-center justify-center shrink-0">
                                                        <Users className="w-4 h-4 text-stone-400" />
                                                    </div>
                                                    <p className="font-bold text-stone-900 text-sm">{relative.firstName} {relative.lastName}</p>
                                                    <ChevronRight className="w-3 h-3 text-stone-300 ml-auto" />
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                    <button
                                        onClick={handleGlobalSearch}
                                        className="w-full p-4 bg-stone-900 text-white text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-black transition-colors"
                                    >
                                        <Globe className="w-4 h-4 text-amber-400" /> Full Global Search
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Activity Feed & Stats Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Activity Feed Section */}
                    <div className="space-y-8 lg:col-span-2">
                        <div className="flex items-center justify-between border-b border-stone-100 pb-6">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-400">Chronicle of Recent Events</h3>
                            {upcomingEvents?.length > 0 && (
                                <span className="text-[10px] font-black uppercase bg-stone-900 text-white px-3 py-1 rounded-full">{upcomingEvents.length} Pending</span>
                            )}
                        </div>

                        <div className="space-y-12 pl-4 border-l-2 border-stone-50">
                            {stats.recentActivity?.map((activity: any) => (
                                <div key={activity.id} className="relative">
                                    {/* Timeline Dot */}
                                    <div className="absolute -left-[2.15rem] top-0 w-4 h-4 bg-white border-4 border-stone-900 rounded-full shadow-sm"></div>

                                    <div className="space-y-3">
                                        <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest">
                                            {new Date(activity.time).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </p>
                                        <div
                                            className="group cursor-pointer"
                                            onClick={() => {
                                                if (activity.type === 'RELATIVE') navigate(`/relative/${activity.id}`);
                                                else if (activity.type === 'EVENT') navigate('/events');
                                                else if (activity.type === 'MEMORY') navigate('/vault');
                                            }}
                                        >
                                            <h4 className="text-lg font-black text-stone-900 group-hover:text-amber-700 transition-colors">
                                                {activity.title}
                                            </h4>
                                            <p className="text-stone-500 italic mt-2 leading-relaxed font-serif max-w-2xl">
                                                "{activity.desc}"
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {(!stats.recentActivity || stats.recentActivity.length === 0) && (
                                <div className="py-20 text-center text-stone-300 italic">
                                    The archives are silent. Begin your journey to record the chronicles.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
