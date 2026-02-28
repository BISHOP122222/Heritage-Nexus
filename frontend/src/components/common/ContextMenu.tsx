import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ContextMenuItem {
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
    variant?: 'default' | 'danger' | 'success';
}

interface ContextMenuProps {
    items: ContextMenuItem[];
    children: React.ReactNode;
    className?: string;
}

export default function ContextMenu({ items, children, className }: ContextMenuProps) {
    const [isVisible, setIsVisible] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const menuRef = useRef<HTMLDivElement>(null);

    const handleContextMenu = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsVisible(true);

        // Calculate position, ensuring it doesn't go off screen
        const menuWidth = 200;
        const menuHeight = items.length * 40;

        let x = e.clientX;
        let y = e.clientY;

        if (x + menuWidth > window.innerWidth) x = window.innerWidth - menuWidth - 10;
        if (y + menuHeight > window.innerHeight) y = window.innerHeight - menuHeight - 10;

        setPosition({ x, y });
    };

    const handleClickOutside = (e: MouseEvent) => {
        if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
            setIsVisible(false);
        }
    };

    useEffect(() => {
        document.addEventListener('click', handleClickOutside);
        document.addEventListener('scroll', () => setIsVisible(false));
        return () => {
            document.removeEventListener('click', handleClickOutside);
            document.removeEventListener('scroll', () => setIsVisible(false));
        };
    }, []);

    return (
        <div onContextMenu={handleContextMenu} className={cn("relative", className)}>
            {children}
            <AnimatePresence>
                {isVisible && (
                    <motion.div
                        ref={menuRef}
                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        className="fixed z-[999] bg-white/90 backdrop-blur-xl border border-stone-200 rounded-2xl shadow-2xl overflow-hidden min-w-[200px] p-1.5"
                        style={{ top: position.y, left: position.x }}
                    >
                        {items.map((item, idx) => (
                            <button
                                key={idx}
                                onClick={() => {
                                    item.onClick();
                                    setIsVisible(false);
                                }}
                                className={cn(
                                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all",
                                    item.variant === 'danger'
                                        ? "text-red-500 hover:bg-red-50"
                                        : item.variant === 'success'
                                            ? "text-emerald-600 hover:bg-emerald-50"
                                            : "text-stone-700 hover:bg-stone-50 hover:text-stone-900"
                                )}
                            >
                                {item.icon && <span className="w-5 h-5 flex items-center justify-center">{item.icon}</span>}
                                {item.label}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
