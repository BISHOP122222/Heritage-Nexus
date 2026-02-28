import { Users } from 'lucide-react';
import { m, LazyMotion, domAnimation } from 'framer-motion';

export default function LoadingScreen() {
    return (
        <LazyMotion features={domAnimation}>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
                <m.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                        opacity: [0.5, 1, 0.5],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 2,
                        ease: "easeInOut",
                        repeat: Infinity,
                    }}
                    className="flex flex-col items-center gap-4"
                >
                    <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/30">
                        <Users className="w-8 h-8" />
                    </div>
                    <div className="text-xl font-bold text-primary tracking-tight animate-pulse">
                        Heritage
                    </div>
                </m.div>
            </div>
        </LazyMotion>
    );
}
