import { useEffect } from 'react';
import {
    LayoutDashboard,
    Calendar,
    Users,
    Settings,
    LogOut,
    FileBarChart,
    TreePine,
    Map,
    Camera,
    ShieldCheck,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link, useLocation } from 'react-router-dom';
import { useUser } from '@/contexts/UserContext';

// Navigation items based on role
const getNavItems = (role: string) => {
    const allItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', roles: ['ADMIN', 'VERIFIED_MEMBER', 'MEMBER', 'USER'] },
        { icon: TreePine, label: 'Family Tree', path: '/tree', roles: ['ADMIN', 'VERIFIED_MEMBER', 'MEMBER', 'USER'] },
        { icon: Map, label: 'Tribes & Clans', path: '/tribes', roles: ['ADMIN', 'VERIFIED_MEMBER', 'MEMBER', 'USER'] },
        { icon: Camera, label: 'Memory Vault', path: '/vault', roles: ['ADMIN', 'VERIFIED_MEMBER', 'MEMBER', 'USER'] },
        { icon: Camera, label: 'My Photos', path: '/photos', roles: ['ADMIN', 'VERIFIED_MEMBER', 'MEMBER', 'USER'] },
        { icon: Calendar, label: 'Events & Reunions', path: '/events', roles: ['ADMIN', 'VERIFIED_MEMBER', 'MEMBER', 'USER'] },
        { icon: ShieldCheck, label: 'Verification Center', path: '/verification', roles: ['ADMIN', 'VERIFIED_MEMBER'] },
        { icon: Users, label: 'User Management', path: '/users', roles: ['ADMIN'] },
        { icon: FileBarChart, label: 'Lineage Reports', path: '/reports', roles: ['ADMIN', 'VERIFIED_MEMBER', 'USER'] },
    ];

    return allItems.filter(item => item.roles.includes(role));
};

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
    isCollapsed: boolean;
    onToggleCollapse: () => void;
}

export default function Sidebar({ isOpen, onClose, isCollapsed, onToggleCollapse }: SidebarProps) {
    const location = useLocation();
    const { user, logout } = useUser();

    useEffect(() => {
        onClose();
    }, [location.pathname]);

    const navItems = user ? getNavItems(user.role) : [];

    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-stone-900/20 backdrop-blur-sm z-40 md:hidden animate-in fade-in duration-300"
                    onClick={onClose}
                />
            )}

            <div className={cn(
                "fixed inset-y-0 left-0 h-full glass-effect flex flex-col z-50 transition-all duration-500 ease-in-out md:relative md:translate-x-0",
                isCollapsed ? "w-20" : "w-72 shadow-2xl shadow-stone-200/50",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                {/* Logo Section */}
                <div className={cn("p-6 flex items-center gap-3 mb-4", isCollapsed ? "justify-center" : "")}>
                    <div className="heritage-gradient p-2.5 rounded-2xl shadow-lg shrink-0">
                        <Users className="w-6 h-6 text-white" />
                    </div>
                    {!isCollapsed && (
                        <div className="animate-in fade-in slide-in-from-left-2 duration-500">
                            <h1 className="font-serif font-black text-xl text-stone-900 leading-none">Heritage</h1>
                            <span className="text-[10px] text-amber-600 font-black uppercase tracking-widest">Nexus System</span>
                        </div>
                    )}
                </div>

                {/* Desktop Collapse Toggle */}
                <button
                    onClick={onToggleCollapse}
                    className="hidden md:flex absolute -right-3 top-20 w-6 h-6 bg-white border border-stone-100 rounded-full items-center justify-center shadow-sm hover:shadow-md transition-all text-stone-400 hover:text-stone-900 z-50"
                >
                    {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
                </button>

                {/* Navigation */}
                <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto custom-scrollbar">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                title={isCollapsed ? item.label : ''}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-3 rounded-2xl text-sm font-bold transition-all duration-300 group",
                                    isActive
                                        ? "bg-stone-900 text-white shadow-xl shadow-stone-900/20"
                                        : "text-stone-500 hover:bg-stone-100/50 hover:text-stone-900"
                                )}
                            >
                                <item.icon className={cn(
                                    "w-5 h-5 shrink-0 transition-transform group-hover:scale-110",
                                    isActive ? "text-amber-400" : "text-stone-400 group-hover:text-stone-900"
                                )} />
                                {!isCollapsed && <span className="truncate">{item.label}</span>}
                            </Link>
                        );
                    })}
                </nav>

                {/* Footer Section */}
                <div className="p-4 mt-auto border-t border-dashed border-stone-200/50 space-y-1">
                    <Link
                        to="/settings"
                        title={isCollapsed ? 'Settings' : ''}
                        className={cn(
                            "flex items-center gap-3 px-3 py-3 rounded-2xl text-sm font-bold text-stone-500 hover:bg-stone-100/50 hover:text-stone-900 transition-all group",
                            location.pathname === '/settings' && "bg-stone-100 text-stone-900"
                        )}
                    >
                        <Settings className="w-5 h-5 shrink-0 group-hover:rotate-45 transition-transform" />
                        {!isCollapsed && <span>Settings</span>}
                    </Link>
                    <button
                        onClick={logout}
                        title={isCollapsed ? 'Logout' : ''}
                        className="w-full flex items-center gap-3 px-3 py-3 rounded-2xl text-sm font-bold text-rose-500 hover:bg-rose-50 transition-all"
                    >
                        <LogOut className="w-5 h-5 shrink-0" />
                        {!isCollapsed && <span>Logout</span>}
                    </button>
                </div>
            </div>
        </>
    );
}
