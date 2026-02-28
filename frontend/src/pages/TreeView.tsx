import { useEffect, useState, useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, Users, TreePine, ArrowRight, Sparkles, Search, X as CloseIcon } from 'lucide-react';
import { useHeritage, Relative } from '@/contexts/HeritageContext';
import AddRelativeModal from '@/components/tree/AddRelativeModal';
import EditRelativeModal from '@/components/tree/EditRelativeModal';
import FamilyTreeView, { FamilyTreeRef } from '@/components/tree/FamilyTreeView';
import RelativeSideView from '@/components/tree/RelativeSideView';
import { cn } from '@/lib/utils';
import { useRef } from 'react';

// Define the relationship type used across components
type RelationshipType = 'FATHER' | 'MOTHER' | 'SPOUSE' | 'CHILD' | 'SIBLING';

export default function TreeView() {
    const { fetchTreeData, loading, addRelative: addRel, updateRelative, deleteRelative } = useHeritage();
    const [data, setData] = useState<Relative[]>([]);

    // Modal State
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [targetForAdd, setTargetForAdd] = useState<Relative | null>(null);
    const [initialAddType, setInitialAddType] = useState<RelationshipType>('CHILD');

    // Edit Modal State
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [relativeToEdit, setRelativeToEdit] = useState<Relative | null>(null);

    // Side View State
    const [isSideViewOpen, setIsSideViewOpen] = useState(false);
    const [selectedRelative, setSelectedRelative] = useState<Relative | null>(null);

    // Predictive Search State
    const [predictiveQuery, setPredictiveQuery] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);

    const suggestions = useMemo(() => {
        if (!predictiveQuery.trim()) return [];
        const q = predictiveQuery.toLowerCase();
        return data.filter(p => 
            `${p.firstName} ${p.lastName}`.toLowerCase().includes(q)
        ).slice(0, 5); // Limit to top 5 for cleaner UI
    }, [data, predictiveQuery]);

    // Handle clicking outside search to close suggestions
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);



    const [searchParams] = useSearchParams();
    const focusId = searchParams.get('focusId');

    useEffect(() => {
        loadTree();
    }, []);

    // Auto-focus logic
    useEffect(() => {
        if (focusId && data.length > 0) {
            const target = data.find(p => p.id === focusId);
            if (target) {
                setSelectedRelative(target);
                setIsSideViewOpen(true);
            }
        }
    }, [focusId, data]);

    const loadTree = async () => {
        try {
            const treeData = await fetchTreeData();
            setData(treeData);
        } catch (error) {
            console.error('Failed to load tree:', error);
        }
    };


    const handleAddRelativeSubmit = useCallback(async (formData: any) => {
        try {
            await addRel(formData);
            await loadTree();
            setIsAddModalOpen(false);
            setTargetForAdd(null);
        } catch (error) {
            console.error('Failed to add relative:', error);
        }
    }, [addRel, loadTree]);

    const handleEditRelativeSubmit = useCallback(async (id: string, formData: any) => {
        try {
            await updateRelative(id, formData);
            await loadTree();
            setIsEditModalOpen(false);
            setRelativeToEdit(null);
        } catch (error) {
            console.error('Failed to update relative:', error);
        }
    }, [updateRelative, loadTree]);

    const handleDeleteRelative = useCallback(async (id: string) => {
        try {
            const success = await deleteRelative(id);
            if (success) {
                await loadTree();
                setIsSideViewOpen(false);
                setSelectedRelative(null);
            }
        } catch (error) {
            console.error('Failed to delete relative:', error);
        }
    }, [deleteRelative, loadTree]);

    const handleNodeEdit = useCallback((nodeId: string) => {
        const person = data.find(p => p.id === nodeId);
        if (person) {
            setRelativeToEdit(person);
            setIsEditModalOpen(true);
            setIsSideViewOpen(false);
        }
    }, [data]);

    const handleNodeClick = useCallback((nodeId: string) => {
        const person = data.find(p => p.id === nodeId);
        if (person) {
            setSelectedRelative(person);
            setIsSideViewOpen(true);
        }
    }, [data]);

    const handleAddRelative = useCallback((nodeId: string, relationType: string) => {
        const person = data.find(p => p.id === nodeId);
        if (person) {
            setTargetForAdd(person);
            setInitialAddType(relationType.toUpperCase() as RelationshipType);
            setIsAddModalOpen(true);
        }
    }, [data]);



    if (loading) {
        return (
            <div className="flex items-center justify-center h-full bg-stone-50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-stone-200 border-t-amber-600 rounded-full animate-spin" />
                    <div className="text-stone-500 text-sm font-serif italic">
                        Accessing historical archives...
                    </div>
                </div>
            </div>
        );
    }

    if (data.length === 0) {
        return (
            <div className="h-full flex flex-col items-center justify-center bg-stone-50 p-8 text-center">
                <div className="max-w-md space-y-8 animate-in fade-in zoom-in duration-700">
                    <div className="relative inline-block">
                        <div className="w-24 h-24 bg-white rounded-[2rem] shadow-xl flex items-center justify-center text-amber-600">
                            <TreePine className="w-12 h-12" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-white border-4 border-stone-50 animate-bounce">
                            <Plus className="w-4 h-4" />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-4xl font-black text-stone-900 tracking-tight font-serif">
                            Your Lineage Awaits
                        </h1>
                        <p className="text-stone-500 font-serif italic text-lg leading-relaxed">
                            "Every tree begins with a single seed. Your family's story is waiting to be preserved for generations to come."
                        </p>
                    </div>

                    <div className="p-6 bg-white rounded-3xl border border-stone-100 shadow-sm space-y-4">
                        <div className="flex items-center gap-3 text-left">
                            <div className="w-8 h-8 rounded-full bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                                <Sparkles className="w-4 h-4" />
                            </div>
                            <p className="text-sm text-stone-600 font-medium">Build an interactive tree of your ancestors</p>
                        </div>
                        <div className="flex items-center gap-3 text-left">
                            <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                <Users className="w-4 h-4" />
                            </div>
                            <p className="text-sm text-stone-600 font-medium">Connect with brothers, sisters, and cousins</p>
                        </div>
                    </div>

                    <button
                        onClick={() => {
                            setTargetForAdd(null);
                            setIsAddModalOpen(true);
                        }}
                        className="w-full py-4 bg-stone-900 hover:bg-black text-white rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-2xl hover:shadow-stone-300 active:scale-95 flex items-center justify-center gap-3"
                    >
                        Start Your Heritage Tree
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full h-full min-h-[calc(100vh-120px)] bg-stone-50 overflow-hidden relative flex flex-col">
            {/* Family Tree Container */}
            <div className="flex-1 relative min-h-[600px]">



                {/* Predictive Search Floating UI */}
                <div ref={searchRef} className="absolute top-6 left-1/2 -translate-x-1/2 z-[60] w-full max-w-md px-4">
                    <div className={cn(
                        "relative transition-all duration-300",
                        showSuggestions ? "scale-[1.02]" : "scale-100"
                    )}>
                        <div className="absolute inset-0 bg-white/60 backdrop-blur-2xl rounded-3xl border border-white/40 shadow-2xl shadow-stone-200/50" />
                        <div className="relative flex items-center px-6 py-4">
                            <Search className={cn(
                                "w-5 h-5 transition-colors duration-300",
                                showSuggestions ? "text-amber-600" : "text-stone-400"
                            )} />
                            <input
                                type="text"
                                placeholder="Find an ancestor..."
                                className="flex-1 bg-transparent border-none outline-none px-4 text-stone-900 placeholder:text-stone-400 font-serif italic text-sm"
                                value={predictiveQuery}
                                onChange={(e) => {
                                    setPredictiveQuery(e.target.value);
                                    setShowSuggestions(true);
                                }}
                                onFocus={() => setShowSuggestions(true)}
                            />
                            {predictiveQuery && (
                                <button
                                    onClick={() => {
                                        setPredictiveQuery('');
                                        setShowSuggestions(false);
                                    }}
                                    className="p-1.5 hover:bg-stone-100 rounded-full text-stone-400 hover:text-stone-600 transition-all"
                                >
                                    <CloseIcon className="w-4 h-4" />
                                </button>
                            )}
                        </div>

                        {/* Suggestions Dropdown */}
                        {showSuggestions && suggestions.length > 0 && (
                            <div className="absolute top-full left-0 right-0 mt-3 p-2 bg-white/80 backdrop-blur-2xl rounded-3xl border border-white/40 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
                                <div className="space-y-1">
                                    {suggestions.map((p) => (
                                        <button
                                            key={p.id}
                                            onClick={() => {
                                                handleNodeClick(p.id);
                                                setPredictiveQuery('');
                                                setShowSuggestions(false);
                                            }}
                                            className="w-full flex items-center gap-4 p-3 hover:bg-amber-50 rounded-2xl transition-all group text-left"
                                        >
                                            <div className="w-10 h-10 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-400 group-hover:bg-amber-100 group-hover:border-amber-200 group-hover:text-amber-600 transition-colors">
                                                <Users className="w-5 h-5" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-bold text-stone-900 truncate">
                                                    {p.firstName} {p.lastName}
                                                </p>
                                                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mt-0.5">
                                                    {p.birthYear || 'Unknown'} — {p.tribe?.name || 'Lineage'}
                                                </p>
                                            </div>
                                            <ArrowRight className="w-4 h-4 text-stone-300 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                        
                        {showSuggestions && predictiveQuery && suggestions.length === 0 && (
                            <div className="absolute top-full left-0 right-0 mt-3 p-8 bg-white/80 backdrop-blur-2xl rounded-3xl border border-white/40 shadow-2xl text-center">
                                <Search className="w-8 h-8 text-stone-200 mx-auto mb-3" />
                                <p className="text-sm font-medium text-stone-400 italic">No ancestors found in archives</p>
                            </div>
                        )}
                    </div>
                </div>

                <FamilyTreeView
                    rootPerson={data}
                    onNodeEdit={handleNodeEdit}
                    onAddRelative={handleAddRelative}
                    onNodeClick={handleNodeClick}
                />

                <RelativeSideView
                    isOpen={isSideViewOpen}
                    onClose={() => setIsSideViewOpen(false)}
                    relative={selectedRelative}
                    onEdit={handleNodeEdit}
                    onAddRelative={handleAddRelative}
                    onDelete={handleDeleteRelative}
                />
            </div>

            {/* Modals */}
            {isAddModalOpen && (
                <AddRelativeModal
                    isOpen={isAddModalOpen}
                    onClose={() => {
                        setIsAddModalOpen(false);
                        setTargetForAdd(null);
                    }}
                    targetRelative={targetForAdd}
                    allRelatives={data}
                    initialType={initialAddType}
                    onAdd={handleAddRelativeSubmit}
                />
            )}

            {isEditModalOpen && relativeToEdit && (
                <EditRelativeModal
                    isOpen={isEditModalOpen}
                    onClose={() => {
                        setIsEditModalOpen(false);
                        setRelativeToEdit(null);
                    }}
                    relative={relativeToEdit}
                    onUpdate={handleEditRelativeSubmit}
                    onDelete={handleDeleteRelative}
                />
            )}
        </div>
    );
}
