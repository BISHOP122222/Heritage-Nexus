import { useState } from 'react';
import { useHeritage, Relative } from '@/contexts/HeritageContext';
import { Search, Shield, UserCheck, MessageSquare, ArrowRight, Map } from 'lucide-react';
import { getImageUrl } from '@/config';
import { useSearchParams } from 'react-router-dom';

export default function TribePortal() {
    const { tribeLogin, findMyself, claimIdentity } = useHeritage();
    const [searchParams] = useSearchParams();
    const [step, setStep] = useState<'LOGIN' | 'SEARCH' | 'CLAIM'>('LOGIN');
    const [tribeName, setTribeName] = useState('');
    const [password, setPassword] = useState('');
    const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
    const [results, setResults] = useState<Relative[]>([]);
    const [selectedRelative, setSelectedRelative] = useState<Relative | null>(null);
    const [currentTribe, setCurrentTribe] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const res = await tribeLogin(tribeName, password);
            if (res.token) {
                setCurrentTribe(res.tribe);
                setStep('SEARCH');
            } else {
                setError(res.message || 'Invalid credentials');
            }
        } catch (err) {
            setError('Failed to connect to the heritage server');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (!searchQuery.trim()) return;
        setLoading(true);
        try {
            const data = await findMyself(searchQuery, currentTribe.id);
            setResults(data);
        } catch (err) {
            setError('Search failed');
        } finally {
            setLoading(false);
        }
    };

    const handleClaim = async (relative: Relative) => {
        setSelectedRelative(relative);
        setStep('CLAIM');
    };

    const submitClaim = async (message: string) => {
        if (!selectedRelative) return;
        setLoading(true);
        try {
            const res = await claimIdentity(selectedRelative.id, message);
            setSuccess(res.message);
            // After success, we could redirect to a registration page with the claim ID
        } catch (err) {
            setError('Claim submission failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 bg-stone-50 rounded-[3rem]">
            <div className="w-full max-w-2xl bg-white p-10 rounded-[2.5rem] shadow-xl border border-stone-100">
                {step === 'LOGIN' && (
                    <div className="space-y-8">
                        <div className="text-center space-y-2">
                            <div className="w-16 h-16 bg-stone-800 text-white rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Shield className="w-8 h-8" />
                            </div>
                            <h1 className="text-3xl font-bold text-stone-800 font-serif">Gatekeeper Entry</h1>
                            <p className="text-stone-500">Enter your tribe name and shared password to access the archives.</p>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-stone-400 mb-2">Tribe Name</label>
                                <input
                                    type="text"
                                    value={tribeName}
                                    onChange={(e) => setTribeName(e.target.value)}
                                    placeholder="e.g. Buganda"
                                    className="w-full px-6 py-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-stone-200"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-stone-400 mb-2">Access Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full px-6 py-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-stone-200"
                                    required
                                />
                            </div>
                            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                            <button
                                disabled={loading}
                                className="w-full py-4 bg-stone-800 text-white rounded-2xl font-bold shadow-lg hover:-translate-y-1 transition-all disabled:opacity-50"
                            >
                                {loading ? 'Checking Archives...' : 'Verify & Enter'}
                            </button>
                        </form>
                    </div>
                )}

                {step === 'SEARCH' && (
                    <div className="space-y-8">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-stone-100 rounded-xl text-stone-500"><Map className="w-5 h-5" /></div>
                                <div>
                                    <h2 className="text-xl font-bold font-serif">{currentTribe.name} Archives</h2>
                                    <p className="text-xs text-stone-400">Search for yourself or your family elders</p>
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-300" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                placeholder="Enter your name..."
                                className="w-full pl-12 pr-6 py-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-stone-200"
                            />
                        </div>

                        <div className="space-y-3 max-h-[400px] overflow-auto pr-2">
                            {results.map(relative => (
                                <div
                                    key={relative.id}
                                    className="p-4 bg-white border border-stone-100 rounded-2xl flex items-center justify-between hover:border-stone-300 hover:shadow-md transition-all group"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-stone-50 rounded-xl flex items-center justify-center text-stone-300 overflow-hidden">
                                            {relative.imageUrl ? (
                                                <img src={getImageUrl(relative.imageUrl)} className="w-full h-full object-cover" />
                                            ) : (
                                                <UserCheck className="w-6 h-6" />
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-bold text-stone-800">{relative.firstName} {relative.lastName}</p>
                                            <p className="text-[10px] text-stone-400 uppercase font-bold tracking-tighter">
                                                {relative.clan?.name || 'Unknown Clan'} • {relative.isAlive ? 'Living' : 'Root'}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleClaim(relative)}
                                        className="p-3 bg-stone-50 text-stone-400 rounded-xl group-hover:bg-stone-800 group-hover:text-white transition-all"
                                    >
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                            {searchQuery && results.length === 0 && !loading && (
                                <div className="py-10 text-center space-y-4">
                                    <p className="text-stone-400 italic">No exact matches found in the tree.</p>
                                    <button className="px-6 py-3 border-2 border-stone-100 rounded-2xl text-stone-500 font-bold hover:bg-stone-50 transition-all">
                                        Contact Tribe Elders to be Added
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {step === 'CLAIM' && selectedRelative && (
                    <div className="space-y-8">
                        <div className="text-center space-y-2">
                            <h2 className="text-2xl font-bold font-serif text-stone-800">Identify as {selectedRelative.firstName}?</h2>
                            <p className="text-stone-500 text-sm">To ensure the accuracy of the lineage, your identity must be verified by existing members.</p>
                        </div>

                        <div className="p-6 bg-stone-50 rounded-3xl space-y-4">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-stone-300 border border-stone-100">
                                    <UserCheck className="w-8 h-8" />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-stone-400 uppercase tracking-widest leading-none mb-1">Target Node</p>
                                    <p className="text-xl font-bold text-stone-800">{selectedRelative.firstName} {selectedRelative.lastName}</p>
                                </div>
                            </div>
                            <div className="pt-4 border-t border-white">
                                <label className="block text-xs font-bold uppercase tracking-widest text-stone-400 mb-2">Message for Verifiers</label>
                                <textarea
                                    className="w-full bg-white border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-stone-200"
                                    rows={4}
                                    placeholder="Describe your family connection to help others recognize you..."
                                ></textarea>
                            </div>
                        </div>

                        {success ? (
                            <div className="p-6 bg-green-50 text-green-700 rounded-2xl text-center space-y-4">
                                <p className="font-bold">{success}</p>
                                <button onClick={() => setStep('SEARCH')} className="font-bold underline">Back to Search</button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => setStep('SEARCH')}
                                    className="py-4 border-2 border-stone-100 rounded-2xl font-bold text-stone-500 hover:bg-stone-50 transition-all"
                                >
                                    Go Back
                                </button>
                                <button
                                    onClick={() => submitClaim("Verification message")}
                                    disabled={loading}
                                    className="py-4 bg-stone-800 text-white rounded-2xl font-bold shadow-lg hover:-translate-y-1 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    <Shield className="w-4 h-4" /> {loading ? 'Submitting...' : 'Submit Claim'}
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <div className="mt-8 flex items-center gap-4 text-stone-400 text-sm font-medium">
                <span className="flex items-center gap-1"><Shield className="w-4 h-4" /> Secure Vault</span>
                <span className="text-stone-200">|</span>
                <span className="flex items-center gap-1"><MessageSquare className="w-4 h-4" /> Proof of Lineage</span>
            </div>
        </div>
    );
}
