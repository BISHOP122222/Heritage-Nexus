import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, Users, ArrowRight, ShieldCheck } from 'lucide-react';
import { useToast } from '@/contexts/ToastContext';
import { useUser } from '@/contexts/UserContext';

export default function Login() {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const { login } = useUser();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        const success = await login(email, password);

        if (success) {
            showToast('Welcome back to your Heritage!', 'success');
            navigate('/dashboard');
        } else {
            setError('Invalid credentials. Please verify your ancestry.');
            showToast('Authentication failed.', 'error');
        }

        setIsLoading(false);
    };

    return (
        <div className="min-h-screen flex bg-background font-serif">
            {/* Left Panel - Premium Branding */}
            <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center heritage-gradient relative overflow-hidden p-20 text-white">
                <div className="absolute top-12 left-12 flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white shadow-xl">
                        <Users className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-bold tracking-tight">Heritage</span>
                </div>

                <div className="relative z-10 text-center space-y-8">
                    <h3 className="text-5xl font-bold leading-tight max-w-lg">
                        Preserving the past,<br />
                        <span className="text-accent italic font-normal">for the generations to come.</span>
                    </h3>
                    <p className="text-xl opacity-80 font-light max-w-md mx-auto">
                        Secure access to your family's living lineage, tribal histories, and shared memories.
                    </p>
                </div>

                {/* Decorative Pattern */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[1px] border-white rounded-full animate-[spin_120s_linear_infinite]"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border-[1px] border-white/50 rounded-full animate-[spin_90s_linear_infinite_reverse]"></div>
                </div>

                <div className="absolute bottom-12 flex items-center gap-2 text-sm opacity-60">
                    <ShieldCheck className="w-4 h-4" />
                    Encrypted General Data Protection
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-background">
                <div className="w-full max-w-md space-y-12">
                    {/* Mobile Logo */}
                    <div className="lg:hidden flex justify-center mb-12">
                        <div className="inline-flex items-center gap-3 bg-primary text-white px-6 py-3 rounded-2xl shadow-2xl">
                            <Users className="w-6 h-6" />
                            <span className="font-bold text-xl">Heritage</span>
                        </div>
                    </div>

                    <div className="text-center space-y-2">
                        <h2 className="text-4xl font-bold text-primary tracking-tight">Welcome Back</h2>
                        <p className="text-secondary font-medium">Please enter your credentials to access your family hub.</p>
                    </div>

                    {error && (
                        <div className="p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-medium border border-red-100 animate-shake">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-primary ml-1">Family Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary group-focus-within:text-accent transition-colors" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 bg-white border border-border rounded-2xl text-sm outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all shadow-sm"
                                    placeholder="yourname@family.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between ml-1">
                                <label className="text-sm font-bold text-primary">Secure Password</label>
                                <Link to="/forgot-password" shaking-text="true" className="text-xs font-bold text-accent hover:underline">
                                    Lost your key?
                                </Link>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary group-focus-within:text-accent transition-colors" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-12 pr-12 py-4 bg-white border border-border rounded-2xl text-sm outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all shadow-sm"
                                    placeholder="••••••••"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary hover:text-primary transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-4 heritage-gradient text-white rounded-2xl font-bold hover:shadow-2xl hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group shadow-xl"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    Enter Family Hub
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="text-center">
                        <p className="text-sm text-secondary">
                            Not part of the system yet?{' '}
                            <Link to="/register" className="text-primary font-bold hover:underline">Request Access</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
