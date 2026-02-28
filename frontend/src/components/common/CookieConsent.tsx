import { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

const CookieConsent = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('cookie-consent');
        if (!consent) {
            const timer = setTimeout(() => setIsVisible(true), 2000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookie-consent', 'accepted');
        setIsVisible(false);
    };

    const handleDecline = () => {
        localStorage.setItem('cookie-consent', 'declined');
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:w-[400px] z-[100] animate-in slide-in-from-bottom-10 fade-in duration-500">
            <div className="bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-stone-200 p-6 md:p-8">
                <button
                    onClick={() => setIsVisible(false)}
                    className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-600 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="flex flex-col gap-6">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                        <ShieldCheck className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-xl font-serif font-bold text-primary">Cookie Privacy</h3>
                        <p className="text-sm text-secondary leading-relaxed">
                            We use cookies to enhance your journey through Heritage. This includes ancestry tracking, secure logins, and preserving your memories.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <button
                            onClick={handleAccept}
                            className="w-full py-3.5 bg-primary text-white rounded-xl font-bold hover:shadow-lg active:scale-95 transition-all text-sm"
                        >
                            Accept All Cookies
                        </button>
                        <button
                            onClick={handleDecline}
                            className="w-full py-3.5 bg-stone-100 text-stone-600 rounded-xl font-bold hover:bg-stone-200 active:scale-95 transition-all text-sm"
                        >
                            Essential Only
                        </button>
                    </div>

                    <p className="text-[10px] text-stone-400 text-center">
                        By using Heritage, you agree to our <a href="/privacy" className="underline hover:text-primary">Privacy Policy</a>.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CookieConsent;
