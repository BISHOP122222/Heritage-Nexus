import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Mail, ArrowRight, ArrowLeft, Send, CheckCircle } from 'lucide-react';

import { API_BASE_URL as API_URL } from '@/config';

export default function ForgotPassword() {
    const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: Success
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSendOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`${API_URL}/auth/forgot-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            if (res.ok) {
                setStep(2);
            } else {
                const data = await res.json();
                setError(data.message || 'Error sending reset code');
            }
        } catch (err) {
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="min-h-screen bg-background flex flex-col justify-center items-center px-6 py-12">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center p-3 heritage-gradient text-white rounded-[1.2rem] shadow-xl shadow-primary/20 mb-4 transition-transform hover:rotate-6">
                        <Users className="w-8 h-8" />
                    </div>
                    <h1 className="text-3xl font-black text-primary tracking-tight">Heritage</h1>
                    <p className="text-secondary font-medium">Secure Lineage Recovery</p>
                </div>

                <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-stone-100 relative overflow-hidden">
                    {/* Decorative element */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -mr-16 -mt-16 opacity-60" />

                    {step === 1 && (
                        <div className="relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <h2 className="text-2xl font-bold text-primary mb-2">Forgot Password?</h2>
                            <p className="text-secondary text-sm mb-8">No worries! Enter your email and we'll send you a secure reset link.</p>

                            <form onSubmit={handleSendOTP} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">Email Address</label>
                                    <div className="relative group">
                                        <Mail className="absolute left-4 top-4 w-5 h-5 text-stone-300 group-focus-within:text-accent transition-colors" />
                                        <input
                                            required
                                            type="email"
                                            className="w-full pl-12 pr-5 py-4 bg-stone-50 border-0 rounded-2xl focus:ring-2 focus:ring-accent/20 transition-all font-medium text-primary"
                                            placeholder="your@email.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>
                                </div>
                                {error && <p className="text-rose-500 text-xs font-bold bg-rose-50 border border-rose-100 p-3 rounded-xl flex items-center gap-2"><ArrowRight className="w-3 h-3 rotate-180" /> {error}</p>}
                                <button
                                    disabled={loading}
                                    type="submit"
                                    className="w-full py-5 heritage-gradient text-white rounded-2xl font-bold text-lg hover:shadow-lg transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
                                >
                                    {loading ? <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" /> : <>Send Reset Link <Send className="w-4 h-4" /></>}
                                </button>
                            </form>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="relative z-10 text-center py-4 animate-in fade-in zoom-in duration-500">
                            <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                                <CheckCircle className="w-10 h-10" />
                            </div>
                            <h2 className="text-2xl font-bold text-primary mb-2">Check Your Email!</h2>
                            <p className="text-secondary text-sm mb-10 leading-relaxed px-4">We've sent a secure password reset link to <span className="text-primary font-bold">{email}</span>. Please check your inbox and follow the instructions.</p>
                            <Link to="/login" className="block w-full py-5 heritage-gradient text-white rounded-2xl font-bold text-lg hover:shadow-lg transition-all shadow-lg active:scale-95">
                                Return to Login
                            </Link>
                            <button type="button" onClick={() => setStep(1)} className="mt-6 text-primary text-sm font-bold hover:underline">
                                Didn't receive the email? Try again
                            </button>
                        </div>
                    )}
                </div>

                <div className="mt-8 text-center space-y-4">
                    <Link to="/login" className="inline-flex items-center gap-2 text-stone-500 font-bold hover:text-primary transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to Login
                    </Link>
                </div>
            </div>
        </div>
    );
}
