import { User, Calendar, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import SearchableSelect from '@/components/common/SearchableSelect';

interface PersonalInfoFormProps {
    data: {
        firstName: string;
        lastName: string;
        yearOfBirth: string;
        gender: 'MALE' | 'FEMALE' | '';
        tribeId: string;
        tribeName?: string;
        clanId: string;
        clanName?: string;
        totem: string;
        address: string;
    };
    updateData: (field: string, value: any) => void;
    tribes: any[];
    clans: any[];
}

export default function PersonalInfoForm({ data, updateData, tribes, clans }: PersonalInfoFormProps) {
    return (
        <div className="w-full max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Gender Selection */}
                <div className="space-y-4 md:col-span-2">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-stone-400 block ml-1 text-center">
                        Select Your Gender
                    </label>
                    <div className="flex justify-center gap-6">
                        {[
                            { value: 'MALE', label: 'Male', icon: '👨' },
                            { value: 'FEMALE', label: 'Female', icon: '👩' }
                        ].map((g) => (
                            <button
                                key={g.value}
                                onClick={() => updateData('gender', g.value)}
                                className={cn(
                                    "flex flex-col items-center gap-3 p-6 rounded-[2rem] border-2 transition-all w-32",
                                    data.gender === g.value
                                        ? "bg-stone-800 border-stone-800 text-white shadow-xl -translate-y-1"
                                        : "bg-white border-stone-100 text-stone-400 hover:border-stone-200"
                                )}
                            >
                                <span className="text-3xl">{g.icon}</span>
                                <span className="text-xs font-bold uppercase tracking-widest">{g.label}</span>
                                {data.gender === g.value && (
                                    <div className="bg-orange-500 rounded-full p-1 mt-1">
                                        <Check className="w-3 h-3 text-white" />
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-stone-400 block ml-1">
                        First Name
                    </label>
                    <div className="relative group">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-300 group-focus-within:text-stone-800 transition-colors" />
                        <input
                            type="text"
                            value={data.firstName}
                            onChange={(e) => updateData('firstName', e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-stone-50 border-none rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-stone-201 transition-all"
                            placeholder="Your first name"
                        />
                    </div>
                </div>

                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-stone-400 block ml-1">
                        Last Name
                    </label>
                    <div className="relative group">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-300 group-focus-within:text-stone-800 transition-colors" />
                        <input
                            type="text"
                            value={data.lastName}
                            onChange={(e) => updateData('lastName', e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-stone-50 border-none rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-stone-201 transition-all"
                            placeholder="Your family name"
                        />
                    </div>
                </div>

                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-stone-400 block ml-1 text-center">
                        Year of Birth
                    </label>
                    <div className="relative group max-w-xs mx-auto">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-300 group-focus-within:text-stone-800 transition-colors" />
                        <input
                            type="text"
                            value={data.yearOfBirth}
                            onChange={(e) => updateData('yearOfBirth', e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-stone-50 border-none rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-stone-201 transition-all text-center"
                            placeholder="e.g. 1990"
                        />
                    </div>
                </div>

                {/* Lineage Details */}
                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-stone-400 block ml-1">
                        Select Tribe (Mandatory)
                    </label>
                    <SearchableSelect
                        options={tribes}
                        value={data.tribeName || data.tribeId} // Display name if custom created
                        onChange={(val) => {
                            // clear custom name if selecting existing ID
                            updateData('tribeId', val);
                            updateData('tribeName', '');
                        }}
                        onWaitCreate={(newName) => {
                            updateData('tribeName', newName); // Set temporary name
                            updateData('tribeId', ''); // Clear ID
                        }}
                        placeholder="Search or add your tribe..."
                    />
                </div>

                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-stone-400 block ml-1">
                        Select Clan (Optional)
                    </label>
                    <SearchableSelect
                        options={clans}
                        value={data.clanName || data.clanId}
                        onChange={(val) => {
                            updateData('clanId', val);
                            updateData('clanName', '');

                            // Smart Totem Autofill
                            const selectedClan = clans.find(c => c.id === val);
                            if (selectedClan) {
                                // 1. Check if backend provided totem (future proofing)
                                if (selectedClan.totem) {
                                    updateData('totem', selectedClan.totem);
                                }
                                // 2. Pattern Match: "Nkima (Monkey)" -> "Monkey"
                                else {
                                    const match = selectedClan.name.match(/\((.*?)\)/);
                                    if (match && match[1]) {
                                        updateData('totem', match[1]);
                                    }
                                }
                            }
                        }}
                        onWaitCreate={(newName) => {
                            updateData('clanName', newName);
                            updateData('clanId', '');
                        }}
                        disabled={!data.tribeId && !data.tribeName} // Enable if either ID or custom name is set
                        placeholder="Search or add your clan..."
                    />
                </div>

                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-stone-400 block ml-1">
                        Lineage Totem (Optional)
                    </label>
                    <input
                        type="text"
                        value={data.totem}
                        onChange={(e) => updateData('totem', e.target.value)}
                        className="w-full px-5 py-4 bg-stone-50 border-none rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-stone-201 transition-all"
                        placeholder="e.g. Leopard, Eagle..."
                    />
                </div>

                <div className="space-y-4">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-stone-400 block ml-1">
                        Current Residence (Optional)
                    </label>
                    <input
                        type="text"
                        value={data.address}
                        onChange={(e) => updateData('address', e.target.value)}
                        className="w-full px-5 py-4 bg-stone-50 border-none rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-stone-201 transition-all"
                        placeholder="e.g. Nairobi, Kenya"
                    />
                </div>
            </div>
        </div>
    );
}
