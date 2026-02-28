import { Link } from 'react-router-dom';
import { Users, Heart, BookOpen, Calendar, ArrowRight, ShieldCheck, TreePine, Map, Camera } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-500">
            {/* Navigation Header */}
            <nav className="sticky top-0 z-50 glass-effect px-6 py-4 flex items-center justify-between backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 heritage-gradient rounded-xl flex items-center justify-center text-white shadow-xl rotate-3">
                        <Users className="w-6 h-6" />
                    </div>
                    <span className="text-2xl font-serif font-bold tracking-tight text-primary">Heritage</span>
                </div>
                <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                    <Link to="/tree" className="text-secondary hover:text-primary transition-colors">The Tree</Link>
                    <Link to="/memories" className="text-secondary hover:text-primary transition-colors">Memories</Link>
                    <Link to="/tribes" className="text-secondary hover:text-primary transition-colors">Tribes</Link>
                    <Link to="/events" className="text-secondary hover:text-primary transition-colors">Events</Link>
                </div>
                <div className="flex items-center gap-4">
                    <Link to="/login" className="px-6 py-2.5 bg-primary text-white rounded-full text-sm font-semibold hover:opacity-90 transition-all shadow-lg active:scale-95">
                        Get Started
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-16 pb-24 md:pt-32 md:pb-48 px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 text-primary text-xs font-bold mb-8 border border-accent/30 uppercase tracking-[0.2em] animate-fade-in">
                        <ShieldCheck className="w-4 h-4" />
                        A Legacy Preserved Forever
                    </div>

                    <h1 className="text-5xl md:text-8xl font-serif font-bold text-primary leading-[1.05] mb-10 max-w-5xl tracking-tight">
                        Connect with your <span className="italic text-accent">Roots</span>.
                        Build your <span className="underline decoration-accent/30">Future</span>.
                    </h1>

                    <p className="text-xl md:text-2xl text-secondary mb-12 leading-relaxed max-w-3xl font-light">
                        The ultimate family ecosystem for tracking lineage, celebrating milestones, and preserving memories across generations.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
                        <Link to="/login" className="flex items-center justify-center gap-3 px-10 py-5 bg-primary text-white rounded-full font-bold text-lg hover:shadow-2xl hover:scale-[1.02] transition-all active:scale-95 group">
                            Start Your Tree
                            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/portal" className="flex items-center justify-center gap-3 px-10 py-5 glass-effect rounded-full font-bold text-lg hover:bg-white/50 transition-all active:scale-95 border border-stone-200">
                            Find Your Lineage
                        </Link>
                        <Link to="/about" className="flex items-center justify-center gap-3 px-10 py-5 text-stone-500 rounded-full font-bold text-lg hover:text-stone-800 transition-all">
                            Learn More
                        </Link>
                    </div>

                    {/* Tribal & Visual Decorative Elements */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[140%] aspect-square max-w-[1200px] opacity-10 pointer-events-none">
                        <div className="w-full h-full border-[1px] border-primary rounded-full animate-[spin_60s_linear_infinite]"></div>
                        <div className="absolute top-0 left-0 w-full h-full border-[1px] border-accent rounded-full animate-[spin_45s_linear_infinite_reverse] scale-90"></div>
                    </div>
                </div>
            </section>

            {/* Feature Cards Grid (Mobile-First) */}
            <section className="py-24 bg-white/40 border-y border-border px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        {
                            icon: <TreePine className="w-8 h-8" />,
                            title: "Living Family Tree",
                            desc: "Visualize your ancestry with an interactive, expandable tree that updates in real-time.",
                            accent: "bg-primary"
                        },
                        {
                            icon: <Map className="w-8 h-8" />,
                            title: "Tribal Patterns",
                            desc: "Deep dive into clan lineages and tribal history. See where you fit in the grand pattern.",
                            accent: "bg-accent"
                        },
                        {
                            icon: <Camera className="w-8 h-8" />,
                            title: "Memory Vault",
                            desc: "Store and tag images, stories, and videos. Never let a family moment fade away.",
                            accent: "bg-secondary"
                        },
                        {
                            icon: <BookOpen className="w-8 h-8" />,
                            title: "Custom Narratives",
                            desc: "Automated story generation based on your family data. Your history, perfectly told.",
                            accent: "bg-primary"
                        },
                        {
                            icon: <Calendar className="w-8 h-8" />,
                            title: "Event Hub",
                            desc: "Organize reunions, parties, and weddings. Keep the whole family in sync.",
                            accent: "bg-accent"
                        },
                        {
                            icon: <Heart className="w-8 h-8" />,
                            title: "Bonding Tracker",
                            desc: "Automatically congratulate relatives on birthdays and anniversaries.",
                            accent: "bg-secondary"
                        }
                    ].map((feature, i) => (
                        <div key={i} className="group p-10 glass-effect rounded-[2.5rem] card-hover border border-primary/5">
                            <div className={`w-14 h-14 ${feature.accent} text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg group-hover:rotate-6 transition-transform`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-primary mb-4">{feature.title}</h3>
                            <p className="text-secondary leading-relaxed mb-6 italic text-sm">
                                "{feature.desc}"
                            </p>
                            <div className="w-12 h-1 bg-accent/20 rounded-full group-hover:w-full transition-all duration-500"></div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Mobile-Focus Preview Section */}
            <section className="py-32 px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
                    <div className="flex-1 order-2 lg:order-1 relative">
                        <div className="relative z-10 w-[300px] h-[600px] mx-auto bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden p-2">
                            <div className="w-full h-full heritage-gradient rounded-[2.5rem] p-6 text-white flex flex-col justify-end">
                                <div className="space-y-4">
                                    <div className="w-12 h-12 bg-white/20 rounded-full backdrop-blur-md flex items-center justify-center">
                                        <Heart className="w-6 h-6" />
                                    </div>
                                    <h4 className="text-2xl font-bold font-serif leading-tight">Happy Birthday,<br />Aunt Sarah! 🎂</h4>
                                    <p className="text-sm opacity-80 font-light">Join the family chat to wish her well.</p>
                                    <button className="w-full py-3 bg-accent text-primary rounded-xl font-bold">Open Message</button>
                                </div>
                            </div>
                        </div>
                        {/* Decorative background shapes for the phone */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent/10 rounded-full blur-3xl -z-10"></div>
                    </div>

                    <div className="flex-1 order-1 lg:order-2 space-y-8">
                        <h2 className="text-4xl md:text-6xl font-serif font-bold text-primary leading-tight">
                            Your Family in the Palm of Your Hand.
                        </h2>
                        <p className="text-lg text-secondary leading-relaxed">
                            Built from the ground up to be ultra-responsive. Every detail, from the curve of the family tree to the clarity of the typography, is optimized for your smartphone.
                        </p>
                        <ul className="space-y-4">
                            {['Zero formatting errors.', 'One-touch navigation.', 'Real-time notifications.', 'Optimized for high-DPI displays.'].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-primary font-medium">
                                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                                        <ArrowRight className="w-3 h-3 text-accent" />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Heritage CTA */}
            <section className="py-24 px-6">
                <div className="max-w-5xl mx-auto heritage-gradient rounded-[3rem] p-12 lg:p-24 text-center text-white relative shadow-2xl overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-10 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px]"></div>
                    <div className="relative z-10 space-y-10">
                        <h2 className="text-4xl md:text-6xl font-serif font-bold leading-tight">
                            Dont let your family story become a mystery.
                        </h2>
                        <p className="text-sm md:text-xl opacity-80 max-w-2xl mx-auto font-light tracking-wide uppercase">
                            Connect the dots. Track the lineage. Celebrate the bonding.
                        </p>
                        <div className="flex justify-center pt-6">
                            <Link to="/login" className="px-12 py-5 bg-white text-primary rounded-full font-bold text-xl hover:shadow-2xl hover:-translate-y-1 transition-all active:scale-95 shadow-xl">
                                Join the Heritage System
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Minimal Footer */}
            <footer className="py-16 border-t border-border px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 heritage-gradient rounded-lg flex items-center justify-center text-white">
                            <Users className="w-5 h-5" />
                        </div>
                        <span className="text-xl font-serif font-bold text-primary tracking-tight">Heritage</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <Link to="/privacy" className="text-secondary text-sm hover:text-primary transition-colors">Privacy Policy</Link>
                        <p className="text-secondary text-sm">© 2026 Heritage Preservation. Built for the future of every family.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
