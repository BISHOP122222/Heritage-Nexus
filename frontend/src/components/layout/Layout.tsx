import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import ContextMenu from './ContextMenu';
import { useShortcuts } from '@/hooks/useShortcuts';
import MotionContainer from '@/components/animate/MotionContainer';

export default function Layout() {
    useShortcuts();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const location = useLocation();

    return (
        <div className="flex h-screen w-full bg-stone-50 overflow-hidden font-sans">
            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
                isCollapsed={isSidebarCollapsed}
                onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            />
            <div className="flex flex-col flex-1 h-full overflow-hidden relative">
                <Header
                    onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                    isSidebarOpen={isSidebarOpen}
                    isSidebarCollapsed={isSidebarCollapsed}
                />
                <main className="flex-1 overflow-y-auto bg-stone-50/30 scroll-smooth">
                    <div className="max-w-[1600px] mx-auto min-h-full">
                        <MotionContainer key={location.pathname} className="p-4 md:p-8 lg:p-10">
                            <Outlet />
                        </MotionContainer>
                    </div>
                </main>
            </div>
            <ContextMenu />
        </div>
    );
}
