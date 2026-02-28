import { User, Check } from 'lucide-react';

interface ParentsInfoFormProps {
    data: {
        motherData: any;
        fatherData: any;
    };
    updateData: (type: 'mother' | 'father', field: string, value: any) => void;
}

export default function ParentsInfoForm({ data, updateData }: ParentsInfoFormProps) {
    const renderParentForm = (type: 'mother' | 'father', title: string) => {
        const parentData = type === 'mother' ? data.motherData : data.fatherData;
        const isMother = type === 'mother';

        return (
            <div className="flex-1 space-y-6">
                <div className="flex flex-col items-center gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
                        <User className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-medium text-stone-700">{title}</h3>
                </div>

                <div className="space-y-4">
                    <div className="space-y-1">
                        <input
                            type="text"
                            placeholder="First name"
                            className="w-full p-4 bg-white border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all"
                            value={parentData.firstName || ''}
                            onChange={(e) => updateData(type, 'firstName', e.target.value)}
                        />
                    </div>

                    <div className="space-y-1">
                        <input
                            type="text"
                            placeholder={isMother ? "Maiden name" : "Last name"}
                            className="w-full p-4 bg-white border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all"
                            value={isMother ? (parentData.maidenName || '') : (parentData.lastName || '')}
                            onChange={(e) => updateData(type, isMother ? 'maidenName' : 'lastName', e.target.value)}
                        />
                    </div>

                    <div className="space-y-1">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Year of birth"
                                className="w-full p-4 bg-white border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all"
                                value={parentData.yearOfBirth || ''}
                                onChange={(e) => updateData(type, 'yearOfBirth', e.target.value)}
                            />
                        </div>
                        <p className="text-[10px] text-stone-400 pl-1 italic">Or the full date if known</p>
                    </div>

                    <div className="space-y-1">
                        <input
                            type="text"
                            placeholder="Country of birth"
                            className="w-full p-4 bg-white border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all"
                            value={parentData.countryOfBirth || ''}
                            onChange={(e) => updateData(type, 'countryOfBirth', e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <div
                            className={`w-5 h-5 rounded border flex items-center justify-center cursor-pointer transition-colors ${parentData.isAlive ? 'bg-stone-800 border-stone-800' : 'bg-white border-stone-300'}`}
                            onClick={() => updateData(type, 'isAlive', !parentData.isAlive)}
                        >
                            {parentData.isAlive && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <label className="text-sm text-stone-600 cursor-pointer" onClick={() => updateData(type, 'isAlive', !parentData.isAlive)}>
                            Is alive
                        </label>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="w-full max-w-4xl mx-auto py-10">
            <div className="flex flex-col lg:flex-row gap-16">
                {renderParentForm('mother', 'Your Mother')}
                {renderParentForm('father', 'Your Father')}
            </div>
        </div>
    );
}
