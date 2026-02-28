import { useState, useRef, useEffect } from 'react';
import { Check, ChevronsUpDown, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface Option {
    id: string;
    name: string;
}

interface SearchableSelectProps {
    options: Option[];
    value: string;
    onChange: (value: string) => void;
    onWaitCreate?: (newValue: string) => void;
    placeholder?: string;
    disabled?: boolean;
}

export default function SearchableSelect({
    options,
    value,
    onChange,
    onWaitCreate,
    placeholder = "Select...",
    disabled = false
}: SearchableSelectProps) {
    const [open, setOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 });
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (open && wrapperRef.current) {
            const updatePosition = () => {
                const rect = wrapperRef.current?.getBoundingClientRect();
                if (rect) {
                    setCoords({
                        top: rect.bottom + 4, // Viewport relative
                        left: rect.left,
                        width: rect.width
                    });
                }
            };

            updatePosition();
            window.addEventListener('scroll', updatePosition, true);
            window.addEventListener('resize', updatePosition);

            return () => {
                window.removeEventListener('scroll', updatePosition, true);
                window.removeEventListener('resize', updatePosition);
            };
        }
    }, [open]);

    // Find selected option name for display
    const selectedOption = options.find(o => o.id === value);
    useEffect(() => {
        if (open) console.log('SearchableSelect opened. Options:', options.length, 'Example:', options[0]);
    }, [open, options]);
    // If value is set but not in options, it might be a new custom value
    const displayValue = selectedOption ? selectedOption.name : (value && !options.some(o => o.id === value) ? value : '');

    const filteredOptions = options.filter(option =>
        option.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSelect = (optionValue: string) => {
        onChange(optionValue);
        setOpen(false);
        setSearchTerm("");
    };

    const handleCreate = () => {
        if (onWaitCreate && searchTerm) {
            onWaitCreate(searchTerm);
            setOpen(false);
        }
    };

    return (
        <div className="relative" ref={wrapperRef}>
            {/* ... trigger div ... */}
            <div
                className={cn(
                    "flex items-center justify-between w-full px-5 py-4 bg-stone-50 rounded-2xl border cursor-pointer transition-all",
                    open ? "border-stone-800 ring-2 ring-stone-200" : "border-transparent",
                    disabled && "opacity-50 cursor-not-allowed"
                )}
                onClick={() => !disabled && setOpen(!open)}
            >
                <span className={cn("text-sm font-medium", !displayValue && "text-stone-400")}>
                    {displayValue || placeholder}
                </span>
                <ChevronsUpDown className="w-4 h-4 text-stone-400" />
            </div>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        style={{
                            position: 'fixed',
                            top: coords.top,
                            left: coords.left,
                            width: coords.width,
                            zIndex: 9999
                        }}
                        className="bg-white rounded-xl shadow-xl border border-stone-100 overflow-hidden max-h-60 flex flex-col"
                    >
                        {/* ... content ... */}
                        <div className="p-2 border-b border-stone-100 sticky top-0 bg-white">
                            <input
                                type="text"
                                className="w-full px-3 py-2 bg-stone-50 rounded-lg text-sm outline-none focus:ring-1 focus:ring-stone-200"
                                placeholder="Type to search..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                autoFocus
                                onClick={(e) => e.stopPropagation()}
                            />
                        </div>

                        <div className="overflow-y-auto flex-1 p-1">
                            {filteredOptions.length === 0 && (
                                <div className="p-4 text-center">
                                    <p className="text-xs text-stone-400 mb-2">No matching results.</p>
                                    {onWaitCreate && searchTerm && (
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleCreate();
                                            }}
                                            className="w-full py-2 px-3 bg-stone-800 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-2 hover:bg-stone-700 transition-colors"
                                        >
                                            <Plus className="w-3 h-3" />
                                            Create "{searchTerm}"
                                        </button>
                                    )}
                                </div>
                            )}

                            {filteredOptions.map((option) => (
                                <div
                                    key={option.id}
                                    className={cn(
                                        "flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer text-sm font-medium transition-colors hover:bg-stone-50",
                                        value === option.id && "bg-stone-100 text-stone-900"
                                    )}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleSelect(option.id);
                                    }}
                                >
                                    <span>{option.name}</span>
                                    {value === option.id && <Check className="w-4 h-4 text-stone-800" />}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
