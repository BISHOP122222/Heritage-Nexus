import { ArrowLeft, Shield, Lock, Eye, Download, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen bg-stone-50 text-slate-800 py-12 px-6">
            <div className="max-w-4xl mx-auto space-y-12">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-4">
                        <Link to="/" className="inline-flex items-center gap-2 text-stone-500 hover:text-primary transition-colors font-bold uppercase tracking-widest text-xs">
                            <ArrowLeft className="w-4 h-4" />
                            Back to Heritage
                        </Link>
                        <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary">Privacy Policy</h1>
                        <p className="text-secondary">Last updated: February 19, 2026</p>
                    </div>
                    <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary">
                        <Shield className="w-10 h-10" />
                    </div>
                </div>

                {/* Main Content */}
                <div className="bg-white rounded-[2.5rem] shadow-xl border border-stone-200 overflow-hidden">
                    <div className="p-8 md:p-12 space-y-10 leading-relaxed">
                        <section className="space-y-4">
                            <div className="flex items-center gap-3 text-primary">
                                <Lock className="w-6 h-6" />
                                <h2 className="text-2xl font-serif font-bold">Introduction</h2>
                            </div>
                            <p>
                                At Heritage, we understand that family history is deeply personal. Your ancestry, memories, and connections are yours alone. This policy outlines how we protect your data while providing the tools to map your lineage.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <div className="flex items-center gap-3 text-primary">
                                <Eye className="w-6 h-6" />
                                <h2 className="text-2xl font-serif font-bold">Data We Collect</h2>
                            </div>
                            <ul className="list-disc pl-5 space-y-2 text-secondary">
                                <li><strong>Identity Data:</strong> Name, gender, and birth/death dates for lineage mapping.</li>
                                <li><strong>Contact Data:</strong> Email and phone for account security and notifications.</li>
                                <li><strong>Family Connections:</strong> Relationship links between relatives to build the tree.</li>
                                <li><strong>Media Assets:</strong> Photos, videos, and stories uploaded to the Memory Vault.</li>
                            </ul>
                        </section>

                        <section className="space-y-4">
                            <div className="flex items-center gap-3 text-primary">
                                <Shield className="w-6 h-6" />
                                <h2 className="text-2xl font-serif font-bold">GDPR Compliance</h2>
                            </div>
                            <p>
                                We adhere to the General Data Protection Regulation (GDPR). Under these rules, you have the following rights:
                            </p>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="p-6 bg-stone-50 rounded-2xl border border-stone-100">
                                    <div className="flex items-center gap-3 mb-3 text-primary">
                                        <Download className="w-5 h-5" />
                                        <h3 className="font-bold">Portability</h3>
                                    </div>
                                    <p className="text-sm text-secondary">You can request an export of all your family data and uploaded media at any time.</p>
                                </div>
                                <div className="p-6 bg-stone-50 rounded-2xl border border-stone-100">
                                    <div className="flex items-center gap-3 mb-3 text-rose-600">
                                        <Trash2 className="w-5 h-5" />
                                        <h3 className="font-bold">Right to be Forgotten</h3>
                                    </div>
                                    <p className="text-sm text-secondary">You can delete your account and all associated data permanently from our servers.</p>
                                </div>
                            </div>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-serif font-bold text-primary">Data Security</h2>
                            <p>
                                We use industry-standard encryption, rate-limiting, and multi-layered defense to protect your family archives. Your data is stored on secure servers and access is strictly controlled.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-serif font-bold text-primary">Contact Us</h2>
                            <p>
                                If you have any questions about this Privacy Policy or your data rights, please contact our Data Protection Officer at <strong>privacy@heritage-nexus.com</strong>.
                            </p>
                        </section>
                    </div>

                    <div className="bg-primary p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="space-y-2">
                            <h3 className="text-2xl font-serif font-bold">Preserving Legacies Securely</h3>
                            <p className="text-white/70">Your family history is safe in our hands.</p>
                        </div>
                        <Link to="/register" className="px-8 py-4 bg-white text-primary rounded-xl font-bold hover:scale-105 transition-transform whitespace-nowrap">
                            Start Your Journey
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
