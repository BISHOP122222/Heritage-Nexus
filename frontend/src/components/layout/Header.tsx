import { useState, useEffect, useCallback } from 'react';
import { Search, RotateCw, Plus, Bell, Menu, X, ChevronDown, Calendar, LogOut, Settings as SettingsIcon, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUser } from '@/contexts/UserContext';
import { useToast } from '@/contexts/ToastContext';
import { useNavigate, Link } from 'react-router-dom';
import CommandPalette from './CommandPalette';
import { API_BASE_URL, getImageUrl } from '@/config';

interface Notification {
    id: string;
    title: string;
    message: string;
    type: string;
    isRead: boolean;
    createdAt: string;
    link?: string;
}

interface HeaderProps {
    onToggleSidebar: () => void;
    isSidebarOpen: boolean;
    isSidebarCollapsed?: boolean;
}

export default function Header({ onToggleSidebar, isSidebarOpen, isSidebarCollapsed }: HeaderProps) {
    const { user, token, logout } = useUser();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [isSyncing, setIsSyncing] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);

    // Notification Sound
    const playNotificationSound = useCallback(() => {
        try {
            const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
            if (!AudioCtx) return;
            const ctx = new AudioCtx();
            ctx.resume().then(() => {
                const notes = [523.25, 659.25, 783.99]; // C5, E5, G5 (Major chord)
                notes.forEach((freq, i) => {
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.type = 'sine';
                    osc.frequency.value = freq;
                    const t = ctx.currentTime + i * 0.08;
                    gain.gain.setValueAtTime(0, t);
                    gain.gain.linearRampToValueAtTime(0.1, t + 0.02);
                    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
                    osc.start(t);
                    osc.stop(t + 0.45);
                });
            });
        } catch { /* fail silently */ }
    }, []);

    // Fetch Notifications
    const fetchNotifications = useCallback(async () => {
        if (!token) return;
        try {
            const res = await fetch(`${API_BASE_URL}/notifications`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                const newUnread = data.filter((n: any) => !n.isRead).length;
                if (newUnread > unreadCount && unreadCount !== 0) {
                    playNotificationSound();
                }
                setNotifications(data);
                setUnreadCount(newUnread);
            }
        } catch (err) {
            console.error('Failed to fetch notifications', err);
        }
    }, [token, unreadCount, playNotificationSound]);

    useEffect(() => {
        fetchNotifications();
        const interval = setInterval(fetchNotifications, 30000);
        return () => clearInterval(interval);
    }, [fetchNotifications]);

    useEffect(() => {
        const handleOpenSearch = () => setIsSearchOpen(true);
        window.addEventListener('open-search', handleOpenSearch);
        return () => window.removeEventListener('open-search', handleOpenSearch);
    }, []);

    const markRead = async (id: string) => {
        try {
            await fetch(`${API_BASE_URL}/notifications/${id}/read`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
            setUnreadCount(prev => Math.max(0, prev - 1));
        } catch (err) { }
    };

    const handleSync = () => {
        setIsSyncing(true);
        setTimeout(() => {
            setIsSyncing(false);
            showToast('Archives synchronized successfully');
            fetchNotifications();
        }, 1500);
    };

    const handleQuickAction = () => {
        if (user?.role === 'ADMIN') {
            navigate('/users');
        } else {
            navigate('/tree');
        }
    };

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    if (!user) return null;

    return (
        <header className={cn(
            "h-20 px-4 md:px-8 flex items-center justify-between shrink-0 z-20 sticky top-0 glass-effect border-b border-stone-100 transition-all duration-300 shadow-sm",
            isSidebarCollapsed ? "bg-white/80" : "bg-white/60"
        )}>
            <div className="flex items-center gap-6 lg:gap-8">
                <button
                    onClick={onToggleSidebar}
                    className="p-2 -ml-2 text-stone-400 hover:text-stone-900 hover:bg-stone-100/50 rounded-xl md:hidden transition-all"
                >
                    {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>

                <div className="flex flex-col min-w-max">
                    <h2 className="text-base md:text-lg font-black text-stone-900 tracking-tight leading-tight">
                        {getGreeting()}, <span className="text-amber-600 font-serif italic lowercase font-normal">{user.name.split(' ')[0]}</span>
                    </h2>
                    <p className="text-[10px] md:text-xs text-stone-400 font-bold uppercase tracking-widest hidden sm:block mt-0.5">
                        {user.role === 'ADMIN' ? "Archive Overseer" : "Lineage Explorer"}
                    </p>
                </div>

                <div className="hidden lg:flex items-center gap-1">
                    <div className="w-px h-6 bg-stone-200 mx-2" />
                    <div className="relative group">
                        <button className="flex items-center gap-2 text-stone-500 hover:text-stone-900 font-black py-2 px-3 rounded-xl hover:bg-stone-50 transition-all uppercase tracking-widest text-[10px]">
                            Family Tree
                            <ChevronDown className="w-3 h-3 opacity-50" />
                        </button>
                        <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-stone-100 py-3 hidden group-hover:block z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                            {[
                                { label: 'My family tree', path: '/tree', icon: '🌳' },
                                { label: 'My photos', path: '/photos', icon: '📸' },
                                { label: 'Events & Reunions', path: '/events', icon: '📅' },
                                { label: 'Heritage Reports', path: '/reports', icon: '📊' },
                                { label: 'Import GEDCOM', path: '#', icon: '📥', disabled: true },
                            ].map((item, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => !item.disabled && navigate(item.path)}
                                    className={cn(
                                        "w-full text-left px-5 py-3 text-sm transition-all flex items-center gap-3",
                                        item.disabled ? "text-stone-300 cursor-not-allowed opacity-50" : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"
                                    )}
                                >
                                    <span className="text-xl">{item.icon}</span>
                                    <span className="font-bold">{item.label}</span>
                                    {item.disabled && <span className="ml-auto text-[8px] bg-stone-100 text-stone-400 px-2 py-0.5 rounded-full uppercase font-black tracking-tighter">Soon</span>}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2 md:gap-4">
                <div className="relative hidden xl:block group">
                    <button
                        onClick={() => setIsSearchOpen(true)}
                        className="flex items-center gap-3 pl-4 pr-12 py-2.5 bg-stone-100 hover:bg-stone-200/50 rounded-xl text-xs transition-all text-stone-400 font-black tracking-widest uppercase border border-transparent hover:border-stone-200 w-72 text-left group-hover:shadow-sm"
                    >
                        <Search className="w-3.5 h-3.5 text-stone-400 group-hover:text-stone-900 transition-colors" />
                        Search archives...
                    </button>
                    <CommandPalette isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
                </div>

                <div className="flex items-center gap-1 md:gap-2">
                    <button
                        onClick={handleSync}
                        className="p-2.5 text-stone-400 hover:text-stone-900 hover:bg-stone-50 rounded-xl transition-all"
                        title="Sync Data"
                    >
                        <RotateCw className={cn("w-4 h-4", isSyncing && 'animate-spin text-amber-600')} />
                    </button>

                    <button
                        onClick={handleQuickAction}
                        className="flex items-center gap-2 pl-3 pr-4 py-2 bg-stone-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-stone-200/50 hover:bg-black hover:-translate-y-0.5 transition-all"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{user.role === 'ADMIN' ? 'Members' : 'View tree'}</span>
                    </button>

                    <div className="relative">
                        <button
                            onClick={() => { setIsNotificationsOpen(!isNotificationsOpen); setIsProfileOpen(false); }}
                            className="p-2.5 text-stone-400 hover:text-stone-900 hover:bg-stone-50 rounded-xl transition-all relative"
                        >
                            <Bell className="w-4 h-4" />
                            {unreadCount > 0 && (
                                <span className="absolute top-2 right-2 w-2 h-2 bg-amber-500 rounded-full border-2 border-white"></span>
                            )}
                        </button>

                        {isNotificationsOpen && (
                            <div className="absolute right-0 top-full mt-4 w-80 bg-white rounded-3xl shadow-2xl border border-stone-100 z-50 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
                                <div className="p-5 bg-stone-50/50 border-b border-stone-100 flex justify-between items-center">
                                    <h3 className="font-black text-stone-900 text-xs uppercase tracking-widest">Recent Activity</h3>
                                    <span className="text-[9px] font-black text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full uppercase tracking-tighter">{unreadCount} New</span>
                                </div>
                                <div className="max-h-[350px] overflow-y-auto no-scrollbar">
                                    {notifications.length > 0 ? (
                                        notifications.map((n) => (
                                            <div
                                                key={n.id}
                                                onClick={() => {
                                                    markRead(n.id);
                                                    if (n.link) navigate(n.link);
                                                    setIsNotificationsOpen(false);
                                                }}
                                                className={cn(
                                                    "p-5 border-b border-stone-50 hover:bg-stone-50 transition-colors cursor-pointer flex gap-4",
                                                    !n.isRead && "bg-white"
                                                )}
                                            >
                                                <div className={cn(
                                                    "w-10 h-10 rounded-2xl flex-shrink-0 flex items-center justify-center",
                                                    n.type === 'REUNION' || n.type === 'EVENT' ? "bg-amber-100 text-amber-600" : "bg-stone-100 text-stone-600"
                                                )}>
                                                    {n.type === 'REUNION' || n.type === 'EVENT' ? <Calendar className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex justify-between items-start mb-1">
                                                        <p className={cn("text-xs font-black truncate tracking-tight", !n.isRead ? "text-stone-900" : "text-stone-500")}>{n.title}</p>
                                                        {!n.isRead && <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 shrink-0" />}
                                                    </div>
                                                    <p className="text-[11px] text-stone-500 line-clamp-2 leading-normal font-medium">{n.message}</p>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-10 text-center text-stone-300 text-xs italic font-serif">
                                            The archives are silent...
                                        </div>
                                    )}
                                </div>
                                <Link to="/events" onClick={() => setIsNotificationsOpen(false)} className="block p-4 text-center text-[10px] font-black uppercase tracking-widest text-stone-900 hover:bg-stone-50 border-t border-stone-100 transition-colors">
                                    View All Events
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

                <div className="relative ml-2">
                    <button
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className="w-10 h-10 rounded-2xl bg-stone-100 ring-2 ring-transparent hover:ring-stone-200 transition-all flex items-center justify-center overflow-hidden shadow-sm"
                    >
                        {user.avatarUrl ? (
                            <img src={getImageUrl(user.avatarUrl)} alt={user.name} className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-stone-900 font-black text-sm">{user.name.charAt(0)}</span>
                        )}
                    </button>

                    {isProfileOpen && (
                        <div className="absolute right-0 top-full mt-4 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
                            <div className="px-4 py-3 border-b mb-1">
                                <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
                                <p className="text-xs text-slate-500 truncate">{user.email}</p>
                            </div>
                            <button onClick={() => { navigate('/settings'); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 flex items-center gap-3">
                                <SettingsIcon className="w-4 h-4" />
                                <span>Settings</span>
                            </button>
                            <button onClick={() => { logout(); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-3">
                                <LogOut className="w-4 h-4" />
                                <span>Logout</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
