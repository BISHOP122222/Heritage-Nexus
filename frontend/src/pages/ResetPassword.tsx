import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Users, Lock, CheckCircle, ArrowLeft, Eye, EyeOff } from 'lucide-react';

import { API_BASE_URL as API_URL } from '@/config';

export default function ResetPassword() {
    const { token } = useParams<{ token: string }>();

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const res = await fetch(`${API_URL}/auth/reset-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, password })
            });

            if (res.ok) {
                setSuccess(true);
            } else {
                const data = await res.json();
                setError(data.message || 'Failed to reset password. Link may be expired.');
            }
        } catch (err) {
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen bg-background flex flex-col justify-center items-center px-6 py-12">
                <div className="w-full max-w-md bg-white p-10 rounded-[2.5rem] shadow-xl border border-stone-100 text-center animate-in fade-in zoom-in duration-500">
                    <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                        <CheckCircle className="w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-bold text-primary mb-2">Password Reset!</h2>
                    <p className="text-secondary text-sm mb-10 leading-relaxed px-4">Your password has been successfully updated. You can now log in with your new password.</p>
                    <Link to="/login" className="block w-full py-5 heritage-gradient text-white rounded-2xl font-bold text-lg hover:shadow-lg transition-all shadow-lg active:scale-95">
                        Go to Login
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background flex flex-col justify-center items-center px-6 py-12">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center p-3 heritage-gradient text-white rounded-[1.2rem] shadow-xl shadow-primary/20 mb-4 transition-transform hover:rotate-6">
                        <Users className="w-8 h-8" />
                    </div>
                    <h1 className="text-3xl font-black text-primary tracking-tight">Heritage</h1>
                    <p className="text-secondary font-medium">Reset Your Password</p>
                </div>

                <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-stone-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -mr-16 -mt-16 opacity-60" />

                    <div className="relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <h2 className="text-2xl font-bold text-primary mb-2">Create New Password</h2>
                        <p className="text-secondary text-sm mb-8">Please enter a strong password for your account.</p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">New Password</label>
                                    <div className="relative group">
                                        <Lock className="absolute left-4 top-4 w-5 h-5 text-stone-300 group-focus-within:text-accent transition-colors" />
                                        <input
                                            required
                                            type={showPassword ? "text" : "password"}
                                            className="w-full pl-12 pr-12 py-4 bg-stone-50 border-0 rounded-2xl focus:ring-2 focus:ring-accent/20 transition-all font-medium text-primary"
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-4 text-stone-400 hover:text-stone-600"
                                        >
                                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">Confirm Password</label>
                                    <div className="relative group">
                                        <Lock className="absolute left-4 top-4 w-5 h-5 text-stone-300 group-focus-within:text-accent transition-colors" />
                                        <input
                                            required
                                            type={showPassword ? "text" : "password"}
                                            className="w-full pl-12 pr-12 py-4 bg-stone-50 border-0 rounded-2xl focus:ring-2 focus:ring-accent/20 transition-all font-medium text-primary"
                                            placeholder="••••••••"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            {error && (
                                <p className="text-rose-500 text-xs font-bold bg-rose-50 border border-rose-100 p-3 rounded-xl">
                                    {error}
                                </p>
                            )}

                            <button
                                disabled={loading}
                                type="submit"
                                className="w-full py-5 heritage-gradient text-white rounded-2xl font-bold text-lg hover:shadow-lg transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
                                ) : (
                                    'Update Password'
                                )}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-8 text-center">
                    <Link to="/login" className="inline-flex items-center gap-2 text-stone-500 font-bold hover:text-primary transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
}
