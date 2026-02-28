
import { ArrowRight } from 'lucide-react';

interface StepIndicatorProps {
    currentStep: number;
    totalSteps: number;
    onNext: () => void;
    nextLabel?: string;
    loading?: boolean;
}

export default function StepIndicator({
    currentStep,
    totalSteps,
    onNext,
    nextLabel = "Next",
    loading = false
}: StepIndicatorProps) {
    return (
        <div className="flex items-center justify-between w-full max-w-4xl mx-auto pt-8 border-t border-stone-100">
            <div className="text-stone-400 font-medium">
                Step {currentStep} of {totalSteps}
            </div>

            <button
                onClick={onNext}
                disabled={loading}
                className="bg-[#FF6B35] hover:bg-[#E85A24] disabled:bg-stone-300 text-white px-10 py-3 rounded-md font-bold text-lg transition-colors flex items-center gap-2 shadow-lg hover:shadow-xl active:scale-95 transform transition-transform"
            >
                {loading ? 'Please wait...' : nextLabel}
                {!loading && <ArrowRight className="w-5 h-5" />}
            </button>
        </div>
    );
}
