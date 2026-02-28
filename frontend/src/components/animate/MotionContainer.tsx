import { m, LazyMotion, domAnimation } from 'framer-motion';

type Props = {
    children: React.ReactNode;
    className?: string;
};

export default function MotionContainer({ children, className }: Props) {
    return (
        <LazyMotion features={domAnimation}>
            <m.div
                initial="initial"
                animate="animate"
                exit="exit"
                variants={{
                    initial: { opacity: 0, scale: 0.98 },
                    animate: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: [0.43, 0.13, 0.23, 0.96] } },
                    exit: { opacity: 0, scale: 0.98, transition: { duration: 0.3, ease: [0.43, 0.13, 0.23, 0.96] } }
                }}
                className={className}
            >
                {children}
            </m.div>
        </LazyMotion>
    );
}
