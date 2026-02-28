import { useState, useEffect } from 'react';
import { useUser } from '@/contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, UserPlus, CheckCircle2, XCircle, Clock, Info } from 'lucide-react';
import { useToast } from '@/contexts/ToastContext';
import { API_BASE_URL, getImageUrl } from '@/config';

interface VerificationRequest {
    id: string;
    targetId: string;
    requesterId: string;
    message: string;
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    createdAt: string;
    target: {
        firstName: string;
        lastName: string;
        imageUrl?: string;
        clan?: { name: string };
    };
}

export default function VerificationCenter() {
    const { token } = useUser();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [requests, setRequests] = useState<VerificationRequest[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchRequests = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/tribe-portal/verifications`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                const data = await response.json();
                setRequests(data);
            }
        } catch (error) {
            console.error('Failed to fetch requests', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) fetchRequests();
    }, [token]);

    const handleAction = async (requestId: string, action: 'approve' | 'reject') => {
        try {
            const response = await fetch(`${API_BASE_URL}/tribe-portal/verifications/${requestId}/${action}`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.ok) {
                showToast(`Request ${action === 'approve' ? 'approved' : 'rejected'} successfully`, 'success');
                fetchRequests();
            } else {
                showToast('Action failed', 'error');
            }
        } catch (error) {
            showToast('Connection error', 'error');
        }
    };

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-stone-800 font-serif">Verification Center</h1>
                    <p className="text-stone-500">Safeguarding the integrity of your lineage through peer review.</p>
                </div>
                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex items-center gap-3">
                    <ShieldCheck className="w-6 h-6 text-amber-600" />
                    <div>
                        <p className="text-xs font-bold text-amber-900 uppercase tracking-widest leading-none">Trust Score</p>
                        <p className="text-lg font-bold text-amber-700">Verified Member</p>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                    <div className="flex items-center gap-3 text-stone-400 mb-2">
                        <Clock className="w-4 h-4" />
                        <h2 className="text-xs font-bold uppercase tracking-[0.2em]">Pending Lineage Claims</h2>
                    </div>

                    {loading ? (
                        <div className="p-20 text-center italic text-stone-400">Loading requests...</div>
                    ) : requests.length === 0 ? (
                        <div className="p-20 text-center bg-white rounded-[2.5rem] border border-stone-100 italic text-stone-400">
                            No pending claims to review in your tribe.
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {requests.map(request => (
                                <div key={request.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-stone-100 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between group hover:shadow-md transition-all">
                                    <div
                                        className="flex items-center gap-4 cursor-pointer group/rel"
                                        onClick={() => navigate(`/relative/${request.targetId}`)}
                                    >
                                        <div className="w-16 h-16 rounded-2xl bg-stone-50 flex items-center justify-center border border-stone-100 text-stone-300 overflow-hidden group-hover/rel:border-amber-200 transition-all">
                                            {request.target.imageUrl ? (
                                                <img src={getImageUrl(request.target.imageUrl)} className="w-full h-full object-cover group-hover/rel:scale-110 transition-transform duration-500" />
                                            ) : (
                                                <UserPlus className="w-8 h-8" />
                                            )}
                                        </div>
                                        <div className="space-y-1">
                                            <h3 className="font-bold text-stone-800 text-lg group-hover/rel:text-amber-700 transition-colors">{request.target.firstName} {request.target.lastName}</h3>
                                            <p className="text-[10px] uppercase font-bold tracking-widest text-stone-400">
                                                Claiming Identity • {request.target.clan?.name || 'Unknown Clan'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex-1 px-4 py-3 bg-stone-50 rounded-2xl text-sm italic text-stone-600 border border-stone-100">
                                        "{request.message}"
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => handleAction(request.id, 'reject')}
                                            className="p-3 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                            title="Reject Claim"
                                        >
                                            <XCircle className="w-6 h-6" />
                                        </button>
                                        <button
                                            onClick={() => handleAction(request.id, 'approve')}
                                            className="p-3 bg-stone-800 text-white rounded-xl hover:bg-stone-700 shadow-lg shadow-stone-800/10 transition-all flex items-center gap-2 font-bold px-6"
                                        >
                                            <CheckCircle2 className="w-5 h-5" /> Verify
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="space-y-6">
                    <div className="bg-stone-800 text-white p-8 rounded-[2.5rem] shadow-xl space-y-6">
                        <div className="flex items-center gap-3">
                            <Info className="w-5 h-5 text-accent" />
                            <h3 className="font-bold uppercase tracking-widest text-xs">Guidelines</h3>
                        </div>
                        <ul className="space-y-4 text-sm text-stone-300">
                            <li className="flex gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                                Only verify people you personally know or can confirm through family records.
                            </li>
                            <li className="flex gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                                Rejected claims can be submitted again with more proof.
                            </li>
                            <li className="flex gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                                High accuracy is key to preserving our ancestral history.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
