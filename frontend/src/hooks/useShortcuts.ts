import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const useShortcuts = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Check for Ctrl/Command key
            if (e.ctrlKey || e.metaKey) {
                switch (e.key.toLowerCase()) {
                    default:
                        break;
                }
            } else if (e.key === '/') {
                // Focus search if not typing in an input
                if (document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
                    e.preventDefault();
                    window.dispatchEvent(new CustomEvent('open-search'));
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [navigate]);
};
