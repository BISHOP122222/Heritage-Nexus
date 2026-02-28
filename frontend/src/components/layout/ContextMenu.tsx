import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    LayoutDashboard, TreePine, Users2, Camera,
    Calendar, Settings, LogOut, ChevronRight
} from 'lucide-react';
import { useUser } from '@/contexts/UserContext';

export default function ContextMenu() {
    const [visible, setVisible] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const navigate = useNavigate();
    const { logout } = useUser();

    const handleContextMenu = useCallback((e: MouseEvent) => {
        e.preventDefault();
        setVisible(true);
        setPosition({ x: e.pageX, y: e.pageY });
    }, []);

    const handleClick = useCallback(() => {
        setVisible(false);
    }, []);

    useEffect(() => {
        window.addEventListener('contextmenu', handleContextMenu);
        window.addEventListener('click', handleClick);
        return () => {
            window.removeEventListener('contextmenu', handleContextMenu);
            window.removeEventListener('click', handleClick);
        };
    }, [handleContextMenu, handleClick]);

    if (!visible) return null;

    const menuItems = [
        { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { label: 'Family Tree', icon: TreePine, path: '/tree' },
        { label: 'Tribes & Clans', icon: Users2, path: '/tribes' },
        { label: 'Memory Vault', icon: Camera, path: '/memories' },
        { label: 'Events', icon: Calendar, path: '/events' },
        { label: 'Settings', icon: Settings, path: '/settings' },
        { label: 'Logout', icon: LogOut, action: logout, danger: true },
    ];

    return (
        <div
            className="fixed z-[9999] bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 w-56 animate-in fade-in zoom-in-95 duration-100"
            style={{ top: position.y, left: position.x }}
        >
            <p className="px-4 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-dashed border-slate-100 mb-1">
                Quick Shortcuts
            </p>
            {menuItems.map((item, i) => (
                <button
                    key={i}
                    onClick={() => {
                        if (item.action) item.action();
                        if (item.path) navigate(item.path);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-2.5 text-sm font-bold transition-all ${item.danger
                        ? 'text-rose-500 hover:bg-rose-50'
                        : 'text-slate-700 hover:bg-slate-50'
                        }`}
                >
                    <div className="flex items-center gap-3">
                        <item.icon className="w-4 h-4" />
                        {item.label}
                    </div>
                    <ChevronRight className="w-3 h-3 opacity-30" />
                </button>
            ))}
        </div>
    );
}
