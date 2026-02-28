import { useState, useEffect } from 'react';
import { X, Save, Trash2, HeartPulse, Camera } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Relative } from '@/contexts/HeritageContext';
import { useUser } from '@/contexts/UserContext';
import { useToast } from '@/contexts/ToastContext';
import { uploadImage } from '@/utils/upload';
import SearchableSelect from '@/components/common/SearchableSelect';
import { API_BASE_URL, getImageUrl } from '@/config';

interface EditRelativeModalProps {
    isOpen: boolean;
    onClose: () => void;
    onUpdate: (id: string, data: any) => Promise<void>;
    onDelete: (id: string) => void;
    relative: Relative;
}

export default function EditRelativeModal({ isOpen, onClose, onUpdate, onDelete, relative }: EditRelativeModalProps) {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        gender: 'MALE',
        dateOfBirth: '',
        dateOfDeath: '',
        isAlive: true,
        isVerified: false,
        bio: '',
        tribeId: '',
        tribeName: '',
        clanId: '',
        clanName: '',
        totem: '',
        address: ''
    });
    const [submitting, setSubmitting] = useState(false);
    const { token } = useUser();
    const { showToast } = useToast();
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [uploadingImage, setUploadingImage] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);

    const [imageSource, setImageSource] = useState<'UPLOAD' | 'LINK'>('UPLOAD');
    const [externalImageUrl, setExternalImageUrl] = useState('');
    const [audioUrl, setAudioUrl] = useState('');
    const [videoUrl, setVideoUrl] = useState('');
    const [secondaryImageUrl, setSecondaryImageUrl] = useState('');

    const [tribes, setTribes] = useState<any[]>([]);
    const [clans, setClans] = useState<any[]>([]);

    useEffect(() => {
        const fetchTribes = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/heritage/tribes`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await res.json();
                setTribes(data);
            } catch (err) {
                console.error('Failed to fetch tribes', err);
            }
        };
        if (isOpen) fetchTribes();
    }, [isOpen, token]);

    useEffect(() => {
        if (!formData.tribeId) {
            setClans([]);
            return;
        }
        const fetchClans = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/heritage/clans?tribeId=${formData.tribeId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await res.json();
                setClans(data);
            } catch (err) {
                console.error('Failed to fetch clans', err);
            }
        };
        fetchClans();
    }, [formData.tribeId, token]);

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
            // Pass targetType and targetId so the backend auto-saves correctly
            const url = await uploadImage(file, token, 'RELATIVE', relative.id);
            if (url) {
                setImageUrl(url);
                showToast('Photo uploaded and saved to profile', 'success');
            }
        } finally {
            setUploadingImage(false);
        }
    };

    useEffect(() => {
        if (relative) {
            setFormData({
                firstName: relative.firstName || '',
                lastName: relative.lastName || '',
                gender: relative.gender || 'MALE',
                dateOfBirth: relative.dateOfBirth ? new Date(relative.dateOfBirth).toISOString().split('T')[0] : '',
                dateOfDeath: relative.dateOfDeath ? new Date(relative.dateOfDeath).toISOString().split('T')[0] : '',
                isAlive: relative.isAlive ?? true,
                isVerified: relative.isVerified ?? false,
                bio: relative.bio || '',
                tribeId: relative.tribeId || '',
                tribeName: '', // relative doesn't store tribeName string usually, but for editing we might need it if custom
                clanId: relative.clanId || '',
                clanName: '',
                totem: relative.totem || '',
                address: relative.address || ''
            });
            setImageUrl(relative.imageUrl || null);
            setImagePreview(relative.imageUrl || null);
            setAudioUrl(relative.audioUrl || '');
            setVideoUrl(relative.videoUrl || '');
            setSecondaryImageUrl(relative.secondaryImageUrl || '');

            // If imageUrl looks like a URL (starts with http), set imageSource to LINK
            if (relative.imageUrl?.startsWith('http')) {
                setImageSource('LINK');
                setExternalImageUrl(relative.imageUrl);
            } else {
                setImageSource('UPLOAD');
            }
        }
    }, [relative]);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const finalImageUrl = imageSource === 'LINK' ? externalImageUrl : imageUrl;

            await onUpdate(relative.id, {
                ...formData,
                address: formData.address,
                imageUrl: finalImageUrl,
                secondaryImageUrl: secondaryImageUrl,
                audioUrl: audioUrl,
                videoUrl: videoUrl,
                dateOfBirth: formData.dateOfBirth ? new Date(formData.dateOfBirth).toISOString() : null,
                dateOfDeath: !formData.isAlive && formData.dateOfDeath ? new Date(formData.dateOfDeath).toISOString() : null
            });
            onClose();
        } catch (error) {
            console.error('Error updating relative:', error);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-stone-100 flex flex-col max-h-[90vh]">
                <div className="p-8 border-b border-stone-50 flex justify-between items-center shrink-0">
                    <div>
                        <h2 className="text-2xl font-bold text-stone-900">Edit Profile</h2>
                        <p className="text-stone-500 text-xs italic mt-1">Updating records for {relative.firstName} {relative.lastName}</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-stone-50 rounded-full transition-colors">
                        <X className="w-6 h-6 text-stone-400" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
                    <div className="p-8 space-y-8 overflow-y-auto flex-1 custom-scrollbar max-h-[65vh]">
                        {/* Image Source Selection */}
                        <div className="flex gap-2 p-1 bg-stone-100 rounded-2xl max-w-xs mx-auto">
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
                                        "w-32 h-32 rounded-full bg-stone-100 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg transition-transform hover:scale-105",
                                        imagePreview ? "" : "border-stone-50"
                                    )}>
                                        {imagePreview ? (
                                            <img src={getImageUrl(imagePreview)} alt="Preview" className="w-full h-full object-cover" />
                                        ) : (
                                            <Camera className="w-10 h-10 text-stone-300" />
                                        )}
                                        {uploadingImage && (
                                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-xs font-bold">
                                                Uploading...
                                            </div>
                                        )}
                                    </div>
                                    <label className="absolute bottom-1 right-1 p-2 bg-stone-800 text-white rounded-full shadow-lg cursor-pointer hover:bg-stone-900 transition-all">
                                        <PlusIconSmall className="w-4 h-4" />
                                        <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} disabled={uploadingImage} />
                                    </label>
                                </div>
                            ) : (
                                <div className="w-full max-w-sm space-y-1.5">
                                    <label className="text-[10px] uppercase font-black text-stone-400 tracking-widest ml-1">Photo URL</label>
                                    <input
                                        placeholder="https://example.com/photo.jpg"
                                        className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-stone-200"
                                        value={externalImageUrl}
                                        onChange={e => setExternalImageUrl(e.target.value)}
                                    />
                                </div>
                            )}
                            <span className="text-xs font-black uppercase tracking-widest text-stone-400">Primary Photo</span>
                        </div>

                        {/* Extra Media Fields */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-stone-50 rounded-[2rem]">
                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-stone-400 tracking-widest ml-1">Secondary Photo</label>
                                <input
                                    placeholder="Link to photo"
                                    className="w-full bg-white border-none rounded-xl px-4 py-2 text-xs focus:ring-2 focus:ring-stone-200"
                                    value={secondaryImageUrl}
                                    onChange={e => setSecondaryImageUrl(e.target.value)}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-stone-400 tracking-widest ml-1">Audio Legacy</label>
                                <input
                                    placeholder="Link to audio"
                                    className="w-full bg-white border-none rounded-xl px-4 py-2 text-xs focus:ring-2 focus:ring-stone-200"
                                    value={audioUrl}
                                    onChange={e => setAudioUrl(e.target.value)}
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] uppercase font-black text-stone-400 tracking-widest ml-1">Video Memory</label>
                                <input
                                    placeholder="Link to video"
                                    className="w-full bg-white border-none rounded-xl px-4 py-2 text-xs focus:ring-2 focus:ring-stone-200"
                                    value={videoUrl}
                                    onChange={e => setVideoUrl(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <h3 className="text-xs font-black uppercase tracking-widest text-stone-400 border-b border-stone-100 pb-2">Identity</h3>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-bold text-stone-500 ml-1">First Name</label>
                                    <input
                                        required
                                        className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm font-bold text-stone-900 focus:ring-2 focus:ring-stone-200"
                                        value={formData.firstName}
                                        onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-bold text-stone-500 ml-1">Last Name</label>
                                    <input
                                        required
                                        className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm font-bold text-stone-900 focus:ring-2 focus:ring-stone-200"
                                        value={formData.lastName}
                                        onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-bold text-stone-500 ml-1">Gender</label>
                                    <select
                                        className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm font-bold text-stone-900 focus:ring-2 focus:ring-stone-200"
                                        value={formData.gender}
                                        onChange={e => setFormData({ ...formData, gender: e.target.value as any })}
                                    >
                                        <option value="MALE">Male</option>
                                        <option value="FEMALE">Female</option>
                                        <option value="OTHER">Other</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-xs font-black uppercase tracking-widest text-stone-400 border-b border-stone-100 pb-2">Vital Statistics</h3>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-bold text-stone-500 ml-1">Date of Birth</label>
                                    <input
                                        type="date"
                                        className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm font-bold text-stone-900 focus:ring-2 focus:ring-stone-200"
                                        value={formData.dateOfBirth}
                                        onChange={e => setFormData({ ...formData, dateOfBirth: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-bold text-stone-500 ml-1">Area of Residence</label>
                                    <input
                                        placeholder="Town / City / Region"
                                        className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm font-bold text-stone-900 focus:ring-2 focus:ring-stone-200"
                                        value={formData.address}
                                        onChange={e => setFormData({ ...formData, address: e.target.value })}
                                    />
                                </div>

                                <label className="flex items-center gap-3 p-4 bg-stone-50 rounded-2xl cursor-pointer group hover:bg-stone-100 transition-colors border border-transparent hover:border-stone-200">
                                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center transition-colors", formData.isAlive ? "bg-emerald-100 text-emerald-600" : "bg-stone-200 text-stone-500")}>
                                        <HeartPulse className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-sm font-bold text-stone-900">Living Status</div>
                                        <div className="text-[10px] text-stone-500 font-medium">Is this person currently alive?</div>
                                    </div>
                                    <input
                                        type="checkbox"
                                        checked={formData.isAlive}
                                        onChange={e => setFormData({ ...formData, isAlive: e.target.checked })}
                                        className="w-5 h-5 rounded-lg border-stone-300 text-emerald-600 focus:ring-emerald-500"
                                    />
                                </label>

                                {!formData.isAlive && (
                                    <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                                        <label className="text-[10px] uppercase font-bold text-stone-500 ml-1">Date of Passing</label>
                                        <input
                                            type="date"
                                            className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm font-bold text-stone-900 focus:ring-2 focus:ring-stone-200"
                                            value={formData.dateOfDeath}
                                            onChange={e => setFormData({ ...formData, dateOfDeath: e.target.value })}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-xs font-black uppercase tracking-widest text-stone-400 border-b border-stone-100 pb-2">Cultural Heritage</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-bold text-stone-500 ml-1">Tribe</label>
                                    <SearchableSelect
                                        options={tribes}
                                        value={formData.tribeName || formData.tribeId}
                                        onChange={(val) => {
                                            setFormData(prev => ({ ...prev, tribeId: val, tribeName: '' }));
                                        }}
                                        onWaitCreate={(newName) => {
                                            setFormData(prev => ({ ...prev, tribeName: newName, tribeId: '' }));
                                        }}
                                        placeholder="Select Tribe..."
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-bold text-stone-500 ml-1">Clan</label>
                                    <SearchableSelect
                                        options={clans}
                                        value={formData.clanName || formData.clanId}
                                        onChange={(val) => {
                                            const selectedClan = clans.find(c => c.id === val);
                                            let newTotem = formData.totem;

                                            if (selectedClan) {
                                                if (selectedClan.totem) {
                                                    newTotem = selectedClan.totem;
                                                } else {
                                                    const match = selectedClan.name.match(/\((.*?)\)/);
                                                    if (match && match[1]) newTotem = match[1];
                                                }
                                            }

                                            setFormData(prev => ({
                                                ...prev,
                                                clanId: val,
                                                clanName: '',
                                                totem: newTotem
                                            }));
                                        }}
                                        onWaitCreate={(newName) => {
                                            setFormData(prev => ({ ...prev, clanName: newName, clanId: '' }));
                                        }}
                                        disabled={!formData.tribeId && !formData.tribeName}
                                        placeholder="Select Clan..."
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-[10px] uppercase font-bold text-stone-500 ml-1">Totem</label>
                                    <input
                                        className="w-full bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm font-bold text-stone-900 focus:ring-2 focus:ring-stone-200"
                                        value={formData.totem}
                                        onChange={e => setFormData({ ...formData, totem: e.target.value })}
                                        placeholder="e.g. Monkey, Lion..."
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-xs font-black uppercase tracking-widest text-stone-400 border-b border-stone-100 pb-2">Biography</h3>
                            <textarea
                                className="w-full h-32 bg-stone-50 border-none rounded-2xl px-4 py-3 text-sm font-medium text-stone-700 focus:ring-2 focus:ring-stone-200 resize-none"
                                placeholder="Share their story..."
                                value={formData.bio}
                                onChange={e => setFormData({ ...formData, bio: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="p-8 bg-stone-50 border-t border-stone-100 flex items-center justify-end gap-4 shrink-0">
                        <button
                            type="button"
                            onClick={() => {
                                if (window.confirm(`Are you sure you want to remove ${relative.firstName} ${relative.lastName} from the family tree? This cannot be undone.`)) {
                                    onDelete(relative.id);
                                    onClose();
                                }
                            }}
                            className="p-3 text-red-100 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors mr-auto"
                            title="Delete Record"
                        >
                            <Trash2 className="w-5 h-5" />
                        </button>

                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-3 text-stone-500 font-bold hover:bg-stone-50 rounded-xl transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            disabled={submitting}
                            type="submit"
                            className="px-8 py-3 bg-stone-900 text-white rounded-xl font-bold shadow-xl hover:bg-stone-800 active:scale-[0.98] transition-all flex items-center gap-2"
                        >
                            {submitting ? 'Saving...' : 'Save Changes'}
                            <Save className="w-4 h-4" />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function PlusIconSmall(props: any) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
    );
}
