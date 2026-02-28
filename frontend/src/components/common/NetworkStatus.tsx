import { useState, useEffect } from 'react';
import { WifiOff, X } from 'lucide-react';

/**
 * NetworkStatus — shows a toast-style banner when the user goes offline,
 * and a brief success banner when they come back online.
 */
export default function NetworkStatus() {
    const [isOnline, setIsOnline] = useState(navigator.onLine);
    const [showOnlineBanner, setShowOnlineBanner] = useState(false);
    const [dismissed, setDismissed] = useState(false);

    useEffect(() => {
        const handleOffline = () => { setIsOnline(false); setDismissed(false); };
        const handleOnline = () => {
            setIsOnline(true);
            setShowOnlineBanner(true);
            setTimeout(() => setShowOnlineBanner(false), 3500);
        };

        window.addEventListener('offline', handleOffline);
        window.addEventListener('online', handleOnline);
        return () => {
            window.removeEventListener('offline', handleOffline);
            window.removeEventListener('online', handleOnline);
        };
    }, []);

    if (dismissed) return null;

    // Offline banner — persistent until reconnected
    if (!isOnline) {
        return (
            <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] animate-in slide-in-from-top-4 duration-300">
                <div className="flex items-center gap-3 px-5 py-3 bg-stone-900 text-white rounded-2xl shadow-2xl border border-stone-700 min-w-[300px]">
                    <div className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <WifiOff className="w-4 h-4 text-red-400" />
                    </div>
                    <div className="flex-1">
                        <p className="font-bold text-sm">You're offline</p>
                        <p className="text-stone-400 text-xs">Check your internet connection</p>
                    </div>
                    <button type="button" onClick={() => setDismissed(true)}
                        className="p-1 hover:bg-white/10 rounded-lg transition-colors text-stone-400 hover:text-white">
                        <X className="w-4 h-4" />
                    </button>
                </div>
            </div>
        );
    }

    // Back online — brief success flash
    if (showOnlineBanner) {
        return (
            <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] animate-in slide-in-from-top-4 duration-300">
                <div className="flex items-center gap-3 px-5 py-3 bg-emerald-900 text-white rounded-2xl shadow-2xl border border-emerald-700">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    <p className="font-bold text-sm">Back online!</p>
                </div>
            </div>
        );
    }

    return null;
}
