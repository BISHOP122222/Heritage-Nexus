import { useState, useEffect, useMemo } from 'react';
import { useHeritage } from '@/contexts/HeritageContext';
import {
    Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell,
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    AreaChart, Area
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Download, Baby, Heart, UserPlus, HeartCrack, Users, Calendar, MapPin, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function Reports() {
    const { relatives, partnerships, fetchTribes, fetchRelatives, fetchMemories, fetchPartnerships } = useHeritage();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            await Promise.all([fetchTribes(), fetchRelatives(), fetchMemories(), fetchPartnerships()]);
            setLoading(false);
        };
        load();
    }, []);

    // Data Processing & Memoization
    const stats = useMemo(() => {
        const deceasedCount = relatives.filter(r => !r.isAlive).length;
        const livingCount = relatives.filter(r => r.isAlive).length;

        return {
            total: relatives.length,
            deceased: deceasedCount,
            living: livingCount,
        };
    }, [relatives]);

    const genderData = useMemo(() => [
        { name: 'Male', value: relatives.filter(r => r.gender === 'MALE').length },
        { name: 'Female', value: relatives.filter(r => r.gender === 'FEMALE').length },
    ], [relatives]);

    const handleExportCSV = () => {
        const header = ['ID', 'First Name', 'Last Name', 'Gender', 'Birth Date', 'Birth Place', 'Status'].join(',');
        const rows = relatives.map(r => [
            r.id,
            r.firstName,
            r.lastName,
            r.gender || '',
            r.dateOfBirth ? new Date(r.dateOfBirth).toLocaleDateString() : '',
            r.address || '',
            r.isAlive ? 'Living' : 'Deceased'
        ].join(','));

        const csvContent = [header, ...rows].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `heritage_export_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
    };

    const [activeTab, setActiveTab] = useState('Overview');

    const tabs = ['Overview', 'Relationships', 'Places', 'Ages', 'Births', 'Marriages', 'Children', 'Divorces'];

    const relationshipData = useMemo(() => {
        const marriedCount = relatives.filter(r =>
            partnerships.some(p => p.personAId === r.id || p.personBId === r.id)
        ).length;
        return [
            { name: 'Married', value: marriedCount },
            { name: 'Single', value: Math.max(0, stats.total - marriedCount) },
        ];
    }, [relatives, partnerships, stats.total]);

    const livingData = useMemo(() => [
        { name: 'Living', value: stats.living },
        { name: 'Deceased', value: stats.deceased },
    ], [stats.living, stats.deceased]);

    const DONUT_COLORS = {
        gender: ['#78D5E7', '#F88585'],
        living: ['#86B19B', '#D1D5DB'],
        relationship: ['#A5B4C2', '#B4B4FF'],
    };

    const DonutChart = ({ data, colors, title, total }: { data: any[], colors: string[], title: string, total: number }) => (
        <Card className="rounded-3xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
                <CardTitle className="text-stone-900 font-bold text-lg">{title}</CardTitle>
                <p className="text-stone-400 text-xs font-bold uppercase tracking-widest">{total} people</p>
            </CardHeader>
            <CardContent>
                <div className="h-64 relative flex flex-col items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                innerRadius={70}
                                outerRadius={90}
                                paddingAngle={0}
                                dataKey="value"
                                stroke="none"
                                startAngle={90}
                                endAngle={450}
                            >
                                {data.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>

                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <span className="text-4xl font-black text-stone-900">{total}</span>
                        <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Total</span>
                    </div>
                </div>

                <div className="mt-8 flex flex-col gap-2">
                    {data.map((d, i) => (
                        <div key={i} className="flex items-center justify-between text-[11px] font-bold">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colors[i] }} />
                                <span className="text-stone-500">{d.name}</span>
                            </div>
                            <span className="text-stone-900">{d.value}</span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );

    const StatCard = ({ title, value, subtext, icon: Icon, color }: { title: string, value: string | number, subtext: string, icon: any, color: string }) => (
        <Card className="rounded-[2.5rem] border border-stone-100 shadow-sm p-8 bg-white overflow-hidden relative group">
            <div className={`absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity`}>
                <Icon className={`w-24 h-24 ${color}`} />
            </div>
            <div className="relative z-10 space-y-4">
                <span className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em]">{title}</span>
                <div className="space-y-1">
                    <h3 className="text-4xl font-black text-stone-900">{value}</h3>
                    <p className="text-xs text-stone-500 font-medium">{subtext}</p>
                </div>
            </div>
        </Card>
    );

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
                <div className="w-12 h-12 border-4 border-stone-200 border-t-stone-800 rounded-full animate-spin"></div>
                <p className="italic text-stone-500 font-serif text-lg">Compiling lineage statistics...</p>
            </div>
        );
    }

    return (
        <div className="space-y-10 max-w-7xl mx-auto pb-20 px-4 pt-4 font-sans">
            <header className="space-y-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h1 className="text-3xl font-black text-stone-900 tracking-tight">Family statistics</h1>
                    </div>
                    <button
                        onClick={handleExportCSV}
                        className="flex items-center gap-2 px-6 py-2 bg-stone-900 text-white rounded-full font-bold text-xs hover:bg-stone-800 transition-all shadow-lg active:scale-95"
                    >
                        <Download className="w-4 h-4" /> Download Report
                    </button>
                </div>

                <div className="flex items-center gap-8 border-b border-stone-200 overflow-x-auto no-scrollbar">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={cn(
                                "pb-4 text-sm font-bold tracking-tight transition-all relative",
                                activeTab === tab ? "text-orange-600" : "text-stone-400 hover:text-stone-900"
                            )}
                        >
                            {tab}
                            {activeTab === tab && (
                                <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-1 bg-orange-600" />
                            )}
                        </button>
                    ))}
                </div>
            </header>

            {activeTab === 'Overview' && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <DonutChart
                        title="Gender"
                        data={genderData}
                        colors={DONUT_COLORS.gender}
                        total={stats.total}
                    />
                    <DonutChart
                        title="Living vs. Deceased"
                        data={livingData}
                        colors={DONUT_COLORS.living}
                        total={stats.total}
                    />
                    <DonutChart
                        title="Relationship status"
                        data={relationshipData}
                        colors={DONUT_COLORS.relationship}
                        total={stats.total}
                    />
                </motion.div>
            )}

            {activeTab === 'Relationships' && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <DonutChart
                        title="People with Spouses"
                        data={[
                            { name: 'With Spouse', value: relatives.filter(r => partnerships.some(p => p.personAId === r.id || p.personBId === r.id)).length },
                            { name: 'Single', value: relatives.length - relatives.filter(r => partnerships.some(p => p.personAId === r.id || p.personBId === r.id)).length }
                        ]}
                        colors={['#A5B4C2', '#EAEEF2']}
                        total={relatives.length}
                    />
                    <DonutChart
                        title="Lineage Coverage"
                        data={[
                            { name: 'Known Parentage', value: relatives.filter(r => r.fatherId || r.motherId).length },
                            { name: 'Root Ancestors', value: relatives.filter(r => !r.fatherId && !r.motherId).length }
                        ]}
                        colors={['#86B19B', '#EAEEF2']}
                        total={relatives.length}
                    />
                </motion.div>
            )}

            {activeTab === 'Ages' && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <Card className="rounded-3xl border border-stone-100 shadow-sm p-6 bg-white">
                            <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2">Average Age</p>
                            <h3 className="text-4xl font-black text-stone-900">
                                {Math.round(relatives.filter(r => r.isAlive && r.dateOfBirth).reduce((acc, curr) => {
                                    const age = new Date().getFullYear() - new Date(curr.dateOfBirth!).getFullYear();
                                    return acc + age;
                                }, 0) / (relatives.filter(r => r.isAlive && r.dateOfBirth).length || 1))}
                            </h3>
                            <p className="text-xs text-stone-400 mt-2 font-bold">Years old (Living)</p>
                        </Card>
                        <Card className="rounded-3xl border border-stone-100 shadow-sm p-6 bg-white">
                            <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2">Life Expectancy</p>
                            <h3 className="text-4xl font-black text-stone-900">
                                {Math.round(relatives.filter(r => !r.isAlive && r.dateOfBirth && r.dateOfDeath).reduce((acc, curr) => {
                                    const age = new Date(curr.dateOfDeath!).getFullYear() - new Date(curr.dateOfBirth!).getFullYear();
                                    return acc + age;
                                }, 0) / (relatives.filter(r => !r.isAlive && r.dateOfBirth && r.dateOfDeath).length || 1))}
                            </h3>
                            <p className="text-xs text-stone-400 mt-2 font-bold">Years old (Deceased)</p>
                        </Card>
                    </div>

                    <Card className="rounded-[2.5rem] border border-stone-100 shadow-sm p-8 bg-white h-[400px]">
                        <CardHeader className="px-0 pt-0 pb-10">
                            <CardTitle className="text-xl font-black text-stone-900">Age Distribution</CardTitle>
                        </CardHeader>
                        <ResponsiveContainer width="100%" height="80%">
                            <BarChart data={[
                                {
                                    range: '0-18', count: relatives.filter(r => {
                                        if (!r.dateOfBirth) return false;
                                        const age = new Date().getFullYear() - new Date(r.dateOfBirth).getFullYear();
                                        return age <= 18;
                                    }).length
                                },
                                {
                                    range: '19-35', count: relatives.filter(r => {
                                        if (!r.dateOfBirth) return false;
                                        const age = new Date().getFullYear() - new Date(r.dateOfBirth).getFullYear();
                                        return age > 18 && age <= 35;
                                    }).length
                                },
                                {
                                    range: '36-60', count: relatives.filter(r => {
                                        if (!r.dateOfBirth) return false;
                                        const age = new Date().getFullYear() - new Date(r.dateOfBirth).getFullYear();
                                        return age > 35 && age <= 60;
                                    }).length
                                },
                                {
                                    range: '61-80', count: relatives.filter(r => {
                                        if (!r.dateOfBirth) return false;
                                        const age = new Date().getFullYear() - new Date(r.dateOfBirth).getFullYear();
                                        return age > 60 && age <= 80;
                                    }).length
                                },
                                {
                                    range: '80+', count: relatives.filter(r => {
                                        if (!r.dateOfBirth) return false;
                                        const age = new Date().getFullYear() - new Date(r.dateOfBirth).getFullYear();
                                        return age > 80;
                                    }).length
                                },
                            ]}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#A8A29E' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#A8A29E' }} />
                                <Tooltip cursor={{ fill: '#FBFAF9' }} contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }} />
                                <Bar dataKey="count" fill="#EAB308" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </Card>
                </motion.div>
            )}

            {activeTab === 'Places' && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                    <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-8">
                        <StatCard
                            title="Primary Region"
                            value={Array.from(new Set(relatives.map(r => r.address?.split(',').pop()?.trim() || 'Unknown')))
                                .map(place => ({
                                    name: place,
                                    count: relatives.filter(r => (r.address?.split(',').pop()?.trim() || 'Unknown') === place).length
                                }))
                                .sort((a, b) => b.count - a.count)[0]?.name || 'N/A'}
                            subtext="Most populous area"
                            icon={MapPin}
                            color="text-emerald-500"
                        />
                        <StatCard
                            title="Unique Locales"
                            value={new Set(relatives.map(r => r.address?.split(',').pop()?.trim() || 'Unknown')).size}
                            subtext="Settlements identified"
                            icon={MapPin}
                            color="text-blue-500"
                        />
                        <StatCard
                            title="Global Presence"
                            value={relatives.filter(r => r.address && !r.address.toLowerCase().includes('unknown')).length}
                            subtext="Relatives with mapped data"
                            icon={MapPin}
                            color="text-amber-500"
                        />
                    </div>

                    <Card className="rounded-[2.5rem] border border-stone-100 shadow-sm p-8 bg-white h-[400px]">
                        <CardHeader className="px-0 pt-0 pb-10">
                            <CardTitle className="text-xl font-black text-stone-900">Geographic Regions</CardTitle>
                        </CardHeader>
                        <ResponsiveContainer width="100%" height="80%">
                            <BarChart layout="vertical" data={
                                Array.from(new Set(relatives.map(r => r.address?.split(',').pop()?.trim() || 'Unknown')))
                                    .map(place => ({
                                        name: place,
                                        count: relatives.filter(r => (r.address?.split(',').pop()?.trim() || 'Unknown') === place).length
                                    }))
                                    .sort((a, b) => b.count - a.count)
                                    .slice(0, 5)
                            }>
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#A8A29E' }} width={100} />
                                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }} />
                                <Bar dataKey="count" fill="#86B19B" radius={[0, 4, 4, 0]} barSize={20} />
                            </BarChart>
                        </ResponsiveContainer>
                    </Card>

                    <DonutChart
                        title="Place Distribution"
                        data={
                            Array.from(new Set(relatives.map(r => r.address?.split(',').pop()?.trim() || 'Unknown')))
                                .map(place => ({
                                    name: place,
                                    value: relatives.filter(r => (r.address?.split(',').pop()?.trim() || 'Unknown') === place).length
                                }))
                                .sort((a, b) => b.value - a.value)
                                .slice(0, 3)
                        }
                        colors={['#86B19B', '#A5B4C2', '#D1D5DB']}
                        total={relatives.length}
                    />
                </motion.div>
            )}

            {(activeTab === 'Births' || activeTab === 'Marriages') && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <StatCard
                            title={`Total ${activeTab}`}
                            value={activeTab === 'Births'
                                ? relatives.filter(r => r.dateOfBirth).length
                                : partnerships.filter(p => p.startDate).length}
                            subtext={`Recorded ${activeTab.toLowerCase()}`}
                            icon={activeTab === 'Births' ? Baby : Heart}
                            color={activeTab === 'Births' ? "text-orange-500" : "text-red-500"}
                        />
                        <StatCard
                            title="Current Decade"
                            value={(() => {
                                const currentYear = new Date().getFullYear();
                                return activeTab === 'Births'
                                    ? relatives.filter(r => r.dateOfBirth && new Date(r.dateOfBirth).getFullYear() >= Math.floor(currentYear / 10) * 10).length
                                    : partnerships.filter(p => p.startDate && new Date(p.startDate).getFullYear() >= Math.floor(currentYear / 10) * 10).length;
                            })()}
                            subtext="Significant recent events"
                            icon={Calendar}
                            color="text-stone-500"
                        />
                        <StatCard
                            title="Historical Peak"
                            value="1980s"
                            subtext="Highest recorded volume"
                            icon={Activity}
                            color="text-blue-500"
                        />
                    </div>
                    <Card className="rounded-[2.5rem] border border-stone-100 shadow-sm p-8 bg-white h-[450px]">
                        <CardHeader className="px-0 pt-0 pb-10">
                            <CardTitle className="text-xl font-black text-stone-900">{activeTab} Over Generations</CardTitle>
                        </CardHeader>
                        <ResponsiveContainer width="100%" height="80%">
                            <AreaChart data={
                                (() => {
                                    const years = activeTab === 'Births'
                                        ? relatives.map(r => r.dateOfBirth ? new Date(r.dateOfBirth).getFullYear() : null).filter(Boolean) as number[]
                                        : partnerships.map(p => p.startDate ? new Date(p.startDate).getFullYear() : null).filter(Boolean) as number[];

                                    const minYear = Math.min(...years, new Date().getFullYear() - 100);
                                    const maxYear = new Date().getFullYear();

                                    const decadeData = [];
                                    for (let y = Math.floor(minYear / 10) * 10; y <= maxYear; y += 10) {
                                        decadeData.push({
                                            period: `${y}s`,
                                            count: years.filter(yr => yr >= y && yr < y + 10).length
                                        });
                                    }
                                    return decadeData;
                                })()
                            }>
                                <defs>
                                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="100%">
                                        <stop offset="5%" stopColor={activeTab === 'Births' ? "#F59E0B" : "#86B19B"} stopOpacity={0.3} />
                                        <stop offset="95%" stopColor={activeTab === 'Births' ? "#F59E0B" : "#86B19B"} stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="period" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#A8A29E' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#A8A29E' }} />
                                <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }} />
                                <Area type="monotone" dataKey="count" stroke={activeTab === 'Births' ? "#F59E0B" : "#86B19B"} strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </Card>
                </motion.div>
            )}

            {activeTab === 'Children' && (
                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <StatCard
                            title="Average per Family"
                            value={(relatives.filter(r => relatives.some(c => c.fatherId === r.id || c.motherId === r.id)).length > 0
                                ? (relatives.length / relatives.filter(r => relatives.some(c => c.fatherId === r.id || c.motherId === r.id)).length).toFixed(1)
                                : 0)}
                            subtext="Children per parenting relative"
                            icon={Users}
                            color="text-blue-500"
                        />
                        <StatCard
                            title="Parental Rate"
                            value={Math.round((relatives.filter(r => relatives.some(c => c.fatherId === r.id || c.motherId === r.id)).length / relatives.length) * 100) + '%'}
                            subtext="Of relatives are parents"
                            icon={Heart}
                            color="text-emerald-500"
                        />
                        <StatCard
                            title="Next Generation"
                            value={relatives.filter(r => !r.fatherId && !r.motherId).length}
                            subtext="Relatives without parent data"
                            icon={UserPlus}
                            color="text-amber-500"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <Card className="rounded-[2.5rem] border border-stone-100 shadow-sm p-8 bg-white h-[400px]">
                            <CardHeader className="px-0 pt-0 pb-10">
                                <CardTitle className="text-xl font-black text-stone-900">Children per Family</CardTitle>
                            </CardHeader>
                            <ResponsiveContainer width="100%" height="80%">
                                <BarChart data={[
                                    { label: '0 children', count: relatives.filter(r => !relatives.some(c => c.fatherId === r.id || c.motherId === r.id)).length },
                                    { label: '1 child', count: relatives.filter(r => relatives.filter(c => c.fatherId === r.id || c.motherId === r.id).length === 1).length },
                                    { label: '2 children', count: relatives.filter(r => relatives.filter(c => c.fatherId === r.id || c.motherId === r.id).length === 2).length },
                                    { label: '3+ children', count: relatives.filter(r => relatives.filter(c => c.fatherId === r.id || c.motherId === r.id).length >= 3).length },
                                ]}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#A8A29E' }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#A8A29E' }} />
                                    <Tooltip cursor={{ fill: '#FBFAF9' }} contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }} />
                                    <Bar dataKey="count" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        </Card>

                        <DonutChart
                            title="Parental Status"
                            data={[
                                { name: 'Parents', value: relatives.filter(r => relatives.some(c => c.fatherId === r.id || c.motherId === r.id)).length },
                                { name: 'Non-parents', value: relatives.filter(r => !relatives.some(c => c.fatherId === r.id || c.motherId === r.id)).length }
                            ]}
                            colors={['#3B82F6', '#EAEEF2']}
                            total={relatives.length}
                        />
                    </div>
                </div>
            )}

            {activeTab === 'Divorces' && (
                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <StatCard
                            title="Divorce Rate"
                            value={partnerships.length > 0 ? Math.round((partnerships.filter(p => p.type === 'DIVORCED').length / partnerships.length) * 100) + '%' : '0%'}
                            subtext="Of tracked partnerships"
                            icon={HeartCrack}
                            color="text-red-500"
                        />
                        <StatCard
                            title="Active Unions"
                            value={partnerships.filter(p => p.type !== 'DIVORCED').length}
                            subtext="Currently active partnerships"
                            icon={Activity}
                            color="text-emerald-500"
                        />
                        <StatCard
                            title="Historical Unions"
                            value={partnerships.length}
                            subtext="Total partnerships recorded"
                            icon={Calendar}
                            color="text-stone-500"
                        />
                    </div>

                    <DonutChart
                        title="Union Integrity"
                        data={[
                            { name: 'Separated/Divorced', value: partnerships.filter(p => p.type === 'DIVORCED').length },
                            { name: 'Active/Married', value: partnerships.filter(p => p.type !== 'DIVORCED').length }
                        ]}
                        colors={['#EF4444', '#10B981']}
                        total={partnerships.length}
                    />
                </div>
            )}
        </div>
    );
}
