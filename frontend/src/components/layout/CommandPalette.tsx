import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, LayoutDashboard, Settings, User, FileText, X, TreePine, Users2, Camera } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';

import { API_BASE_URL } from '@/config';
const API_URL = `${API_BASE_URL}/heritage`;

export default function CommandPalette({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const { token } = useUser();
    const navigate = useNavigate();
    const inputRef = useRef<HTMLInputElement>(null);

    const pages = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, category: 'Pages', description: 'Overview of your family heritage' },
        { name: 'Family Tree', path: '/tree', icon: TreePine, category: 'Pages', description: 'Explore lineage and connections' },
        { name: 'Memory Vault', path: '/photos', icon: Camera, category: 'Pages', description: 'Preserved photographs and archives' },
        { name: 'Tribes & Clans', path: '/tribes', icon: Users2, category: 'Pages', description: 'Cultural origins and traditional ties' },
        { name: 'Events Manager', path: '/events', icon: Calendar, category: 'Pages', description: 'Anniversaries and traditional ceremonies' },
        { name: 'Lineage Reports', path: '/reports', icon: FileText, category: 'Pages', description: 'Deep reasoning documents' },
        { name: 'Settings', path: '/settings', icon: Settings, category: 'Pages', description: 'Account and security preferences' },
    ];

    useEffect(() => {
        if (isOpen) {
            inputRef.current?.focus();
            setQuery('');
            setResults([]);
        }
    }, [isOpen]);

    useEffect(() => {
        if (query.length < 2) {
            setResults(pages.filter(p => p.name.toLowerCase().includes(query.toLowerCase())));
            return;
        }

        const timer = setTimeout(async () => {
            setLoading(true);
            try {
                // Search for relatives and tribes
                const [relRes, tribesRes] = await Promise.all([
                    fetch(`${API_URL}/relatives?search=${query}`, { headers: { 'Authorization': `Bearer ${token}` } }),
                    fetch(`${API_URL}/tribes?name=${query}`, { headers: { 'Authorization': `Bearer ${token}` } })
                ]);

                const relatives = relRes.ok ? (await relRes.json()).map((r: any) => ({ ...r, name: `${r.firstName} ${r.lastName}`, category: 'Relatives', icon: User, path: `/relative/${r.id}`, description: `View profile for ${r.firstName}` })) : [];
                const tribes = tribesRes.ok ? (await tribesRes.json()).map((t: any) => ({ ...t, name: t.name, category: 'Tribes', icon: Users2, path: `/tribes?tribeId=${t.id}`, description: `${t.description || 'Cultural community'}` })) : [];

                const filteredPages = pages.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));

                setResults([...filteredPages, ...relatives, ...tribes].slice(0, 10));
            } catch (err) {
                console.error('Search error:', err);
            } finally {
                setLoading(false);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [query, token]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[10000] flex items-start justify-center pt-[15vh] px-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
            <div
                className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden animate-in slide-in-from-top-8 duration-300"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex items-center px-6 py-5 border-b border-slate-100">
                    <Search className="w-6 h-6 text-slate-400 mr-4" />
                    <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        placeholder="Search for relatives, tribes, clans or pages..."
                        className="flex-1 bg-transparent border-none outline-none text-lg font-bold text-slate-800 placeholder:text-slate-300"
                        onKeyDown={e => e.key === 'Escape' && onClose()}
                    />
                    <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full transition-colors">
                        <X className="w-5 h-5 text-slate-400" />
                    </button>
                </div>

                <div className="max-h-[60vh] overflow-y-auto p-4">
                    {loading ? (
                        <div className="py-20 text-center">
                            <div className="w-12 h-12 border-4 border-stone-100 border-t-amber-500 rounded-full animate-spin mx-auto" />
                            <p className="mt-6 text-[10px] font-black text-stone-400 uppercase tracking-[0.2em]">Scanning Ancestral Archives...</p>
                        </div>
                    ) : results.length > 0 ? (
                        <div className="space-y-4">
                            {['Pages', 'Relatives', 'Tribes'].map(category => {
                                const catResults = results.filter(r => r.category === category);
                                if (catResults.length === 0) return null;
                                return (
                                    <div key={category}>
                                        <p className="px-4 py-2 text-[10px] font-black text-stone-400 uppercase tracking-widest">{category}</p>
                                        <div className="space-y-1">
                                            {catResults.map((result, i) => (
                                                <button
                                                    key={i}
                                                    onClick={() => {
                                                        navigate(result.path);
                                                        onClose();
                                                    }}
                                                    className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl hover:bg-stone-50 transition-all text-left group"
                                                >
                                                    <div className="p-2.5 bg-stone-50 text-stone-500 rounded-xl group-hover:bg-primary group-hover:text-white group-hover:shadow-sm transition-all border border-transparent group-hover:border-stone-100">
                                                        <result.icon className="w-5 h-5" />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-stone-800">{result.name}</p>
                                                        {result.description && <p className="text-xs text-stone-400 line-clamp-1">{result.description}</p>}
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="py-20 text-center">
                            <Search className="w-12 h-12 text-stone-200 mx-auto mb-4" />
                            <p className="text-stone-400 font-bold">No threads found for "{query}"</p>
                        </div>
                    )}
                </div>

                <div className="px-6 py-4 bg-stone-50/50 border-t border-stone-100 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5 uppercase tracking-widest text-[10px] font-black text-stone-400">
                            <span className="px-1.5 py-0.5 bg-white border border-stone-200 rounded shadow-sm text-stone-500">Esc</span>
                            <span>to close</span>
                        </div>
                        <div className="flex items-center gap-1.5 uppercase tracking-widest text-[10px] font-black text-stone-400">
                            <span className="px-1.5 py-0.5 bg-white border border-stone-200 rounded shadow-sm text-stone-500">Enter</span>
                            <span>to select</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
