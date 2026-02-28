
import { Check, X } from 'lucide-react';

interface SuccessModalProps {
    isOpen: boolean;
    onClose: () => void;
    onStartTour: () => void;
    userName: string;
    personCount: number;
}

export default function SuccessModal({ isOpen, onClose, onStartTour, userName, personCount }: SuccessModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

            {/* Modal Content */}
            <div className="relative bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 text-stone-400 hover:text-stone-600 transition-colors"
                >
                    <X className="w-6 h-6" />
                </button>

                <div className="p-12 flex flex-col items-center text-center space-y-8">
                    {/* Icon/Illustration Area */}
                    <div className="relative w-48 h-32 flex items-center justify-center">
                        {/* Connecting Lines Illustration */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 rounded-full border-2 border-stone-200 border-dashed animate-spin-slow"></div>
                        </div>

                        <div className="flex gap-4 items-center">
                            <div className="w-12 h-12 rounded-full border-2 border-stone-300 bg-orange-50/50 flex items-center justify-center">
                                <span className="text-xl">👩</span>
                            </div>
                            <div className="w-16 h-16 rounded-full border-4 border-orange-200 bg-white flex items-center justify-center shadow-lg transform translate-y-[-10px]">
                                <Check className="w-8 h-8 text-orange-500" />
                            </div>
                            <div className="w-12 h-12 rounded-full border-2 border-stone-300 bg-stone-50 flex items-center justify-center">
                                <span className="text-xl">👨</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold text-stone-800">Well done, {userName}!</h2>
                        <h3 className="text-2xl font-semibold text-stone-700">Your family tree now has {personCount} people</h3>
                    </div>

                    <p className="text-lg text-stone-500 max-w-md">
                        Add more people, dates, and places so we can make new discoveries for you and help grow your tree.
                        Take a quick tour to see what you can do on Heritage.
                    </p>

                    <div className="flex flex-col w-full space-y-4 pt-4">
                        <button
                            onClick={onStartTour}
                            className="bg-[#FF6B35] hover:bg-[#E85A24] text-white px-10 py-4 rounded-full font-bold text-xl transition-all shadow-lg hover:shadow-xl active:scale-95 transform"
                        >
                            Start tour
                        </button>
                        <button
                            onClick={onClose}
                            className="text-stone-400 hover:text-orange-500 font-bold transition-colors py-2"
                        >
                            Skip to tree
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .animate-spin-slow {
                    animation: spin-slow 10s linear infinite;
                }
            `}</style>
        </div>
    );
}
