
interface GrandparentsInfoFormProps {
    data: {
        maternalGrandma: any;
        maternalGrandpa: any;
        paternalGrandma: any;
        paternalGrandpa: any;
    };
    updateData: (key: string, field: string, value: any) => void;
}

export default function GrandparentsInfoForm({ data, updateData }: GrandparentsInfoFormProps) {
    const branches = [
        { title: "Maternal Branch", subtitle: "Mother's Parents", typeA: "Grandma", typeB: "Grandpa", keyA: "maternalGrandma", keyB: "maternalGrandpa", color: "bg-pink-50" },
        { title: "Paternal Branch", subtitle: "Father's Parents", typeA: "Grandma", typeB: "Grandpa", keyA: "paternalGrandma", keyB: "paternalGrandpa", color: "bg-blue-50" }
    ];

    return (
        <div className="w-full max-w-5xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {branches.map((branch, idx) => (
                <div key={idx} className="space-y-6">
                    <div className="text-center">
                        <h3 className="text-lg font-bold text-stone-800">{branch.title}</h3>
                        <p className="text-xs text-stone-400 font-bold uppercase tracking-[0.1em]">{branch.subtitle}</p>
                        <p className="text-[10px] text-stone-400 italic mt-1">(Leave Last/Maiden name blank if unknown)</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 rounded-[2.5rem] bg-stone-50/50 border border-stone-100">
                        {/* Grandma */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-sm">👵</div>
                                <span className="text-sm font-black uppercase tracking-widest text-stone-800">{branch.typeA}</span>
                            </div>
                            <div className="space-y-4">
                                <input
                                    type="text"
                                    placeholder="First Name"
                                    value={data[branch.keyA as keyof typeof data].firstName}
                                    onChange={(e) => updateData(branch.keyA, 'firstName', e.target.value)}
                                    className="w-full px-5 py-4 bg-white border-none rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-pink-200 transition-all shadow-sm"
                                />
                                <input
                                    type="text"
                                    placeholder="Maiden Name"
                                    value={data[branch.keyA as keyof typeof data].maidenName}
                                    onChange={(e) => updateData(branch.keyA, 'maidenName', e.target.value)}
                                    className="w-full px-5 py-4 bg-white border-none rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-pink-200 transition-all shadow-sm"
                                />
                            </div>
                        </div>

                        {/* Grandpa */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-sm">👴</div>
                                <span className="text-sm font-black uppercase tracking-widest text-stone-800">{branch.typeB}</span>
                            </div>
                            <div className="space-y-4">
                                <input
                                    type="text"
                                    placeholder="First Name"
                                    value={data[branch.keyB as keyof typeof data].firstName}
                                    onChange={(e) => updateData(branch.keyB, 'firstName', e.target.value)}
                                    className="w-full px-5 py-4 bg-white border-none rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-blue-200 transition-all shadow-sm"
                                />
                                <input
                                    type="text"
                                    placeholder="Last Name"
                                    value={data[branch.keyB as keyof typeof data].lastName}
                                    onChange={(e) => updateData(branch.keyB, 'lastName', e.target.value)}
                                    className="w-full px-5 py-4 bg-white border-none rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-blue-200 transition-all shadow-sm"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

// In OnboardingWizard, we will need to update the maternalGrandma, maternalGrandpa, etc. nested fields.
