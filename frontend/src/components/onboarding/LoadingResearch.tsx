

export default function LoadingResearch() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-12 animate-in fade-in duration-700">
            <div className="relative">
                {/* Animated paper/document icons */}
                <div className="flex gap-4">
                    <div className="w-16 h-20 bg-stone-100 rounded-sm border border-stone-200 transform -rotate-12 animate-pulse translate-y-4 shadow-sm"></div>
                    <div className="w-20 h-24 bg-white rounded-sm border border-stone-200 z-10 shadow-md flex items-center justify-center">
                        <div className="w-12 h-1 bg-stone-100 mb-2"></div>
                        <div className="w-12 h-1 bg-stone-100 mb-2"></div>
                        <div className="w-8 h-1 bg-stone-100"></div>
                    </div>
                    <div className="w-16 h-20 bg-stone-100 rounded-sm border border-stone-200 transform rotate-12 animate-pulse translate-y-4 shadow-sm"></div>
                </div>
            </div>

            <h2 className="text-2xl font-medium text-stone-800 tracking-wide">Researching your family</h2>

            <div className="w-64 h-1.5 bg-stone-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#FF6B35] rounded-full animate-progress-ind"></div>
            </div>

            <style>{`
                @keyframes progress-ind {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
                .animate-progress-ind {
                    width: 50%;
                    animation: progress-ind 2s infinite ease-in-out;
                }
            `}</style>
        </div>
    );
}
