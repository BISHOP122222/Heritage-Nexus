import { useState } from 'react';
import { X, Heart, Baby, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Relative } from '@/contexts/HeritageContext';
import { useUser } from '@/contexts/UserContext';
import { uploadImage } from '@/utils/upload';
import { Camera } from 'lucide-react';


interface AddRelativeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (data: any) => Promise<void>;
    targetRelative?: Relative | null;
    initialType?: 'FATHER' | 'MOTHER' | 'SPOUSE' | 'CHILD' | 'SIBLING';
    initialGender?: 'MALE' | 'FEMALE';
    allRelatives?: Relative[];
}

export default function AddRelativeModal({
    isOpen,
    onClose,
    onAdd,
    targetRelative = null,
    initialType = 'CHILD',
    initialGender = 'MALE',
    allRelatives = []
}: AddRelativeModalProps) {
    const [relType, setRelType] = useState<'FATHER' | 'MOTHER' | 'SPOUSE' | 'CHILD' | 'SIBLING'>(initialType);
    const [formData, setFormData] = useState<{
        firstName: string;
        lastName: string;
        gender: 'MALE' | 'FEMALE' | 'OTHER';
        yearOfBirth: string;
        isAlive: boolean;
        address: string;
    }>({
        firstName: '',
        lastName: targetRelative?.lastName || '',
        gender: initialGender,
        yearOfBirth: '',
        isAlive: true,
        address: ''
    });
    const [otherParentId, setOtherParentId] = useState<string>('NEW'); // 'NEW' or specific ID
    const [newParentData, setNewParentData] = useState({ firstName: '', lastName: '', yearOfBirth: '' });
    const [submitting, setSubmitting] = useState(false);
    const { token } = useUser();
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [uploadingImage, setUploadingImage] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [imageSource, setImageSource] = useState<'UPLOAD' | 'LINK'>('UPLOAD');
    const [externalImageUrl, setExternalImageUrl] = useState('');
    const [audioUrl, setAudioUrl] = useState('');
    const [videoUrl, setVideoUrl] = useState('');
    const [secondaryImageUrl, setSecondaryImageUrl] = useState('');

    const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result as string);
        };
        reader.readAsDataURL(file);

        // Upload
        setUploadingImage(true);
        try {
            // targetId is null here because the relative doesn't exist yet
            const url = await uploadImage(file, token, 'RELATIVE');
            if (url) {
                setImageUrl(url);
            }
        } finally {
            setUploadingImage(false);
        }
    };

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const finalImageUrl = imageSource === 'LINK' ? externalImageUrl : imageUrl;

            const data: any = {
                firstName: formData.firstName,
                lastName: formData.lastName,
                gender: formData.gender,
                dateOfBirth: formData.yearOfBirth,
                isAlive: formData.isAlive,
                address: formData.address,
                imageUrl: finalImageUrl,
                secondaryImageUrl: secondaryImageUrl,
                audioUrl: audioUrl,
                videoUrl: videoUrl
            };

            // Calculate relationships
            if (!targetRelative) {
                // First person in the tree
                await onAdd({ ...data });
            } else if (relType === 'FATHER') {
                await onAdd({ ...data, gender: 'MALE', childId: targetRelative.id, type: 'FATHER' });
            } else if (relType === 'MOTHER') {
                await onAdd({ ...data, gender: 'FEMALE', childId: targetRelative.id, type: 'MOTHER' });
            } else if (relType === 'SPOUSE') {
                await onAdd({ ...data, spouseOfId: targetRelative.id, type: 'SPOUSE' });
            } else if (relType === 'CHILD') {
                // Determine primary parent link
                const primaryLink = targetRelative.gender === 'MALE' ? { fatherId: targetRelative.id } : { motherId: targetRelative.id };

                // Handle Other Parent Logic
                let extraProps = {};
                if (otherParentId === 'NEW') {
                    // Pass new parent details so the backend can create them
                    const isOtherParentMale = targetRelative.gender !== 'MALE';
                    extraProps = {
                        createSpouse: true,
                        newSpouseFirstName: newParentData.firstName || undefined,
                        newSpouseLastName: newParentData.lastName || undefined,
                        newSpouseDateOfBirth: newParentData.yearOfBirth || undefined,
                        newSpouseGender: isOtherParentMale ? 'MALE' : 'FEMALE'
                    };
                } else if (otherParentId !== 'NONE') {
                    // Link to existing spouse
                    const spouseLink = targetRelative.gender === 'MALE' ? { motherId: otherParentId } : { fatherId: otherParentId };
                    extraProps = { ...spouseLink };
                }

                await onAdd({ ...data, ...primaryLink, ...extraProps, type: 'CHILD' });
            } else if (relType === 'SIBLING') {
                // Sibling shares the same parents
                const link = { fatherId: targetRelative.fatherId, motherId: targetRelative.motherId };
                await onAdd({ ...data, ...link, type: 'CHILD' });
            }
            onClose();
        } catch (error) {
            console.error('Error adding relative:', error);
        } finally {
            setSubmitting(false);
        }
    };

    // Helper to get spouses if available (needs safe access)
    const spouses = (() => {
        if (!targetRelative) return [];
        const partnerIds = [
            ...(targetRelative.partnershipsAsPersonA?.map(p => p.personBId) || []),
            ...(targetRelative.partnershipsAsPersonB?.map(p => p.personAId) || [])
        ];

        return allRelatives.filter(r => partnerIds.includes(r.id));
    })();

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-stone-100">
                <div className="p-8 border-b border-stone-50 flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-stone-900">
                            {!targetRelative ? 'Start Your Tree' :
                                relType === 'SIBLING' ? `Add Sibling` :
                                    relType === 'CHILD' ? `Add Child` :
                                        `Add ${relType.charAt(0) + relType.slice(1).toLowerCase()}`}
                        </h2>
                        <p className="text-stone-500 text-xs italic mt-1">
                            {!targetRelative ? 'Add the first person to your lineage archives' :
                                relType === 'SIBLING' ? `Brother/Sister of ${targetRelative.firstName}` :
                                    relType === 'CHILD' ? `Child of ${targetRelative.firstName}` :
                                        `Relative of ${targetRelative.firstName}`}
                        </p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-stone-50 rounded-full transition-colors">
                        <X className="w-6 h-6 text-stone-400" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="flex-1 overflow-y-auto p-8 pt-0 space-y-6 custom-scrollbar max-h-[70vh]">
                        <div className="pt-8 space-y-6">
                            {/* Image Source Selection */}
                            <div className="flex gap-2 p-1 bg-stone-100 rounded-2xl">
                                <button
                                    type="button"
                                    onClick={() => setImageSource('UPLOAD')}
                                    className={cn(
                                        "flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all",
                                        imageSource === 'UPLOAD' ? "bg-white text-stone-900 shadow-sm" : "text-stone-400 hover:text-stone-600"
                                    )}
                                >
                                    Upload File
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setImageSource('LINK')}
                                    className={cn(
                                        "flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all",
                                        imageSource === 'LINK' ? "bg-white text-stone-900 shadow-sm" : "text-stone-400 hover:text-stone-600"
                                    )}
                                >
                                    Paste Link
                                </button>
                            </div>

                            {/* Image Input Area */}
                            <div className="flex flex-col items-center gap-4">
                                {imageSource === 'UPLOAD' ? (
                                    <div className="relative group">
                                        <div className={cn(
                                            "w-24 h-24 rounded-full bg-stone-100 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg",
                                            imagePreview ? "" : "border-stone-50"
                                        )}>
                                            {imagePreview ? (
                                                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                            ) : (
                                                <Camera className="w-8 h-8 text-stone-300" />
                                            )}
                                            {uploadingImage && (
                                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-[10px] font-bold">
                                                    Uploading...
                                                </div>
                                            )}
                                        </div>
                                        <label className="absolute bottom-0 right-0 p-2 bg-stone-800 text-white rounded-full shadow-lg cursor-pointer hover:bg-stone-900 transition-all scale-90">
                                            <PlusIcon className="w-3 h-3" />
                                            <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} disabled={uploadingImage} />
                                        </label>
                                    </div>
                                ) : (
                                    <div className="w-full space-y-1.5">
                                        <label className="text-[10px] uppercase font-black text-stone-400 tracking-widest ml-1">Photo URL</label>
                                        <input
                                            placeholder="https://example.com/photo.jpg"
                                            className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-stone-200"
                                            value={externalImageUrl}
                                            onChange={e => setExternalImageUrl(e.target.value)}
                                        />
                                    </div>
                                )}
                                <span className="text-[10px] font-black uppercase tracking-widest text-stone-400">Primary Photo</span>
                            </div>

                            {/* Relationship Type Selection - only if we have a target */}
                            {targetRelative && (
                                <div className="grid grid-cols-5 gap-1">
                                    {[
                                        { id: 'FATHER', label: 'Father', icon: Users, color: 'text-blue-500 bg-blue-50' },
                                        { id: 'MOTHER', label: 'Mother', icon: Users, color: 'text-pink-500 bg-pink-50' },
                                        { id: 'SIBLING', label: 'Sibling', icon: Users, color: 'text-purple-500 bg-purple-50' },
                                        { id: 'SPOUSE', label: 'Spouse', icon: Heart, color: 'text-emerald-500 bg-emerald-50' },
                                        { id: 'CHILD', label: 'Child', icon: Baby, color: 'text-amber-500 bg-amber-50' },
                                    ].map((type) => (
                                        <button
                                            key={type.id}
                                            type="button"
                                            onClick={() => {
                                                setRelType(type.id as any);
                                                if (type.id === 'MOTHER') setFormData(d => ({ ...d, gender: 'FEMALE' }));
                                                if (type.id === 'FATHER') setFormData(d => ({ ...d, gender: 'MALE' }));
                                            }}
                                            className={cn(
                                                "flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition-all",
                                                relType === type.id
                                                    ? "border-stone-800 bg-stone-800 text-white"
                                                    : "border-stone-50 bg-white hover:border-stone-200"
                                            )}
                                        >
                                            <type.icon className={cn("w-4 h-4", relType === type.id ? "text-white" : type.color)} />
                                            <span className="text-[8px] font-black uppercase tracking-widest">{type.label}</span>
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] uppercase font-black text-stone-400 tracking-widest ml-1">First Name</label>
                                        <input
                                            required
                                            className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-stone-200"
                                            value={formData.firstName}
                                            onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] uppercase font-black text-stone-400 tracking-widest ml-1">Last Name</label>
                                        <input
                                            required
                                            className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-stone-200"
                                            value={formData.lastName}
                                            onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] uppercase font-black text-stone-400 tracking-widest ml-1">Gender</label>
                                        <select
                                            className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-stone-200 appearance-none"
                                            value={formData.gender}
                                            onChange={e => setFormData({ ...formData, gender: e.target.value as any })}
                                        >
                                            <option value="MALE">Male</option>
                                            <option value="FEMALE">Female</option>
                                            <option value="OTHER">Other</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-[10px] uppercase font-black text-stone-400 tracking-widest ml-1">Birth Year</label>
                                        <input
                                            placeholder="YYYY"
                                            className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-stone-200"
                                            value={formData.yearOfBirth}
                                            onChange={e => setFormData({ ...formData, yearOfBirth: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-1.5 md:col-span-2">
                                        <label className="text-[10px] uppercase font-black text-stone-400 tracking-widest ml-1">Area of Residence</label>
                                        <input
                                            placeholder="Town / City / Region"
                                            className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-stone-200"
                                            value={formData.address}
                                            onChange={e => setFormData({ ...formData, address: e.target.value })}
                                        />
                                    </div>
                                </div>

                                {/* Other Parent Selection for Child */}
                                {relType === 'CHILD' && (
                                    <div className="space-y-3">
                                        <label className="text-[10px] uppercase font-black text-stone-400 tracking-widest ml-1">
                                            {targetRelative.gender === 'MALE' ? 'Mother' : 'Father'}
                                        </label>
                                        <select
                                            className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-stone-200 appearance-none"
                                            value={otherParentId}
                                            onChange={e => setOtherParentId(e.target.value)}
                                        >
                                            <option value="NEW">➕ Add New {targetRelative.gender === 'MALE' ? 'Mother' : 'Father'}</option>
                                            {spouses.map((spouse: any) => (
                                                <option key={spouse.id} value={spouse.id}>
                                                    {spouse.firstName} {spouse.lastName}
                                                </option>
                                            ))}
                                            <option value="NONE">Unknown / None</option>
                                        </select>

                                        {/* Inline new parent form — shown only when 'NEW' is selected */}
                                        {otherParentId === 'NEW' && (
                                            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 space-y-3 animate-in fade-in duration-200">
                                                <p className="text-[10px] font-black uppercase tracking-widest text-blue-500">
                                                    New {targetRelative.gender === 'MALE' ? 'Mother' : 'Father'} Details
                                                </p>
                                                <div className="grid grid-cols-2 gap-3">
                                                    <div className="space-y-1">
                                                        <label className="text-[9px] uppercase font-black text-stone-400 tracking-widest ml-1">First Name</label>
                                                        <input
                                                            placeholder="First name"
                                                            className="w-full bg-white border border-blue-100 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-200"
                                                            value={newParentData.firstName}
                                                            onChange={e => setNewParentData(d => ({ ...d, firstName: e.target.value }))}
                                                        />
                                                    </div>
                                                    <div className="space-y-1">
                                                        <label className="text-[9px] uppercase font-black text-stone-400 tracking-widest ml-1">Last Name</label>
                                                        <input
                                                            placeholder="Last name"
                                                            className="w-full bg-white border border-blue-100 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-200"
                                                            value={newParentData.lastName}
                                                            onChange={e => setNewParentData(d => ({ ...d, lastName: e.target.value }))}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="space-y-1">
                                                    <label className="text-[9px] uppercase font-black text-stone-400 tracking-widest ml-1">Birth Year (optional)</label>
                                                    <input
                                                        placeholder="YYYY"
                                                        className="w-full bg-white border border-blue-100 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-blue-200"
                                                        value={newParentData.yearOfBirth}
                                                        onChange={e => setNewParentData(d => ({ ...d, yearOfBirth: e.target.value }))}
                                                    />
                                                </div>
                                                <p className="text-[9px] text-blue-400 italic">Leave blank to create an unnamed parent placeholder</p>
                                            </div>
                                        )}
                                    </div>
                                )}

                                <label className="flex items-center gap-3 p-4 bg-stone-50 rounded-2xl cursor-pointer group hover:bg-stone-100 transition-colors">
                                    <input
                                        type="checkbox"
                                        checked={formData.isAlive}
                                        onChange={e => setFormData({ ...formData, isAlive: e.target.checked })}
                                        className="w-5 h-5 rounded-lg border-stone-200 text-stone-800 focus:ring-stone-800"
                                    />
                                    <span className="text-sm font-bold text-stone-700">Currently Living</span>
                                </label>

                                {/* Extra Media Fields */}
                                <div className="pt-4 border-t border-stone-100 space-y-4">
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400">Premium Heritage Media</p>

                                    <div className="space-y-1.5">
                                        <label className="text-[10px] uppercase font-black text-stone-400 tracking-widest ml-1">Secondary Photo URL</label>
                                        <input
                                            placeholder="https://example.com/extra-photo.jpg"
                                            className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-stone-200"
                                            value={secondaryImageUrl}
                                            onChange={e => setSecondaryImageUrl(e.target.value)}
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] uppercase font-black text-stone-400 tracking-widest ml-1">Audio Legacy URL</label>
                                            <input
                                                placeholder="Audio Link"
                                                className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-stone-200"
                                                value={audioUrl}
                                                onChange={e => setAudioUrl(e.target.value)}
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-[10px] uppercase font-black text-stone-400 tracking-widest ml-1">Video Memory URL</label>
                                            <input
                                                placeholder="Video Link"
                                                className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-stone-200"
                                                value={videoUrl}
                                                onChange={e => setVideoUrl(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 bg-stone-50 border-t border-stone-100">
                        <button
                            disabled={submitting}
                            type="submit"
                            className="w-full py-4 bg-stone-800 text-white rounded-2xl font-bold shadow-xl hover:bg-stone-900 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                        >
                            {submitting ? 'Creating Relationship...' : 'Build Relationship'}
                            <PlusIcon className="w-5 h-5" />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function PlusIcon(props: any) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
    );
}
