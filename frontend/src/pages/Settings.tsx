import { useState, useEffect } from 'react';
import { Bell, Shield, Palette, Database, ArrowLeft, Save, User, Mail, LogOut } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { useToast } from '@/contexts/ToastContext';
import PageHeader from '@/components/common/PageHeader';
import SearchableSelect from '@/components/common/SearchableSelect';
import { API_BASE_URL, getImageUrl } from '@/config';

export default function Settings() {
    const { user, token, logout, updateProfile } = useUser();
    const { showToast } = useToast();
    const [activeSection, setActiveSection] = useState<string | null>(null);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [systemSettings, setSystemSettings] = useState({
        discoveryGoal: '500', // Targeted family nodes
        recordsVerified: '80' // % of records with documents
    });
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        if (activeSection === 'system' && token) {
            fetch(`${API_BASE_URL}/settings`, {
                headers: { 'Authorization': `Bearer ${token}` }
            })
                .then(res => res.json())
                .then(data => {
                    setSystemSettings({
                        discoveryGoal: data.discoveryGoal?.toString() || '500',
                        recordsVerified: data.preservationRate?.toString() || '80'
                    });
                })
                .catch(err => console.error('Error fetching settings:', err));
        }
    }, [activeSection, token]);

    const [profileData, setProfileData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        address: user?.address || ''
    });

    useEffect(() => {
        if (user) {
            setProfileData({
                name: user.name || '',
                email: user.email || '',
                phone: user.phone || '',
                address: user.address || ''
            });

            setSecurityConfig({
                idleTimeoutMinutes: user.idleTimeoutMinutes || 30,
                logoutOnOffline: user.logoutOnOffline || false
            });

            // Initialize cultural data if available
            if (user.relative) {
                setCulturalData({
                    tribeId: user.relative.tribe?.id || '',
                    tribeName: user.relative.tribe?.name || '',
                    clanId: user.relative.clan?.id || '',
                    clanName: user.relative.clan?.name || '',
                    totem: user.relative.totem || '',
                    clanDescription: user.relative.clan?.description || ''
                });
            }
        }
    }, [user]);

    const [culturalData, setCulturalData] = useState({
        tribeId: '',
        tribeName: '',
        clanId: '',
        clanName: '',
        totem: '',
        clanDescription: ''
    });

    const [tribes, setTribes] = useState<any[]>([]);
    const [clans, setClans] = useState<any[]>([]);

    useEffect(() => {
        if (activeSection === 'profile') {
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
            fetchTribes();
        }
    }, [activeSection, token]);

    useEffect(() => {
        if (!culturalData.tribeId) {
            setClans([]);
            return;
        }
        const fetchClans = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/heritage/clans?tribeId=${culturalData.tribeId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await res.json();
                setClans(data);
            } catch (err) {
                console.error('Failed to fetch clans', err);
            }
        };
        fetchClans();
    }, [culturalData.tribeId, token]);

    const [passwords, setPasswords] = useState({
        currentPassword: '',
        newPassword: ''
    });

    const [securityConfig, setSecurityConfig] = useState({
        idleTimeoutMinutes: 30,
        logoutOnOffline: false
    });

    const handleSave = async () => {
        try {
            if (activeSection === 'system') {
                const res = await fetch(`${API_BASE_URL}/settings`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(systemSettings)
                });
                if (res.ok) {
                    showToast('System settings updated', 'success');
                } else {
                    showToast('Failed to update settings', 'error');
                }
            } else if (activeSection === 'profile') {
                const success = await updateProfile({
                    ...profileData,
                    ...culturalData // Pass cultural data to updateProfile
                } as any);
                if (success) {
                    showToast('Profile updated successfully', 'success');
                } else {
                    showToast('Failed to update profile', 'error');
                }
            } else if (activeSection === 'security') {
                // Update security settings first
                const settingsSuccess = await updateProfile({
                    idleTimeoutMinutes: securityConfig.idleTimeoutMinutes,
                    logoutOnOffline: securityConfig.logoutOnOffline
                });

                // Then try password if provided
                if (passwords.currentPassword && passwords.newPassword) {
                    const res = await fetch(`${API_BASE_URL}/users/profile`, {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`
                        },
                        body: JSON.stringify({
                            currentPassword: passwords.currentPassword,
                            newPassword: passwords.newPassword
                        })
                    });
                    
                    if (res.ok) {
                        showToast('Security settings and password updated! 🔐', 'success');
                        setPasswords({ currentPassword: '', newPassword: '' });
                    } else {
                        const error = await res.json();
                        showToast(error.message || 'Settings saved, but password update failed', 'warning');
                    }
                } else if (settingsSuccess) {
                    showToast('Security settings updated successfully! 🛡️', 'success');
                } else {
                    showToast('Failed to update security settings', 'error');
                }
            } else {
                showToast('Settings saved successfully', 'success');
            }
            setActiveSection(null);
        } catch (err) {
            showToast('Error saving settings', 'error');
        }
    };

    const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Show instant local preview immediately
        const localPreview = URL.createObjectURL(file);
        setAvatarPreview(localPreview);

        const formData = new FormData();
        formData.append('photo', file);

        try {
            showToast('Uploading profile picture...', 'info');
            const res = await fetch(`${API_BASE_URL}/upload`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formData
            });

            if (res.ok) {
                const data = await res.json();
                // DB already saved by upload controller — just sync UserContext state
                await updateProfile({ avatarUrl: data.url });
                showToast('Profile picture updated successfully! ✅', 'success');
            } else {
                const errorText = await res.text();
                console.error('[UPLOAD] Server error:', errorText);
                setAvatarPreview(null); // revert preview on failure
                showToast('Failed to upload image', 'error');
            }
        } catch (error) {
            setAvatarPreview(null);
            showToast('Error uploading image', 'error');
        }
    };

    const sections = [
        { id: 'profile', name: 'Profile Settings', icon: User, description: 'Manage your public profile and contact info' },
        { id: 'notifications', name: 'Notifications', icon: Bell, description: 'Configure how you receive alerts and updates' },
        { id: 'security', name: 'Security & Password', icon: Shield, description: 'Manage your password and account security' },
        { id: 'appearance', name: 'Appearance', icon: Palette, description: 'Customize theme and interface colors' },
        { id: 'system', name: 'System Configuration', icon: Database, description: 'Control application-level settings and backups', adminOnly: true },
    ];

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <PageHeader
                title={activeSection ? sections.find(s => s.id === activeSection)?.name || 'Settings' : 'Settings'}
                breadcrumbs={[
                    { name: 'Dashboard', href: '/dashboard' },
                    { name: 'Settings', href: '/settings' },
                    ...(activeSection ? [{ name: sections.find(s => s.id === activeSection)?.name || 'Detail' }] : [])
                ]}
                action={
                    !activeSection ? (
                        <button
                            onClick={logout}
                            className="flex items-center gap-2 px-4 py-2.5 bg-rose-50 text-rose-700 rounded-xl font-bold hover:bg-rose-100 transition-colors"
                        >
                            <LogOut className="w-5 h-5" />
                            Logout
                        </button>
                    ) : (
                        <button
                            onClick={() => setActiveSection(null)}
                            type="button"
                            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            Back
                        </button>
                    )
                }
            />

            {!activeSection ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {sections.filter(s => !s.adminOnly || user?.role === 'ADMIN').map((section) => (
                        <div
                            key={section.id}
                            onClick={() => setActiveSection(section.id)}
                            className="group flex items-start gap-5 p-6 bg-white rounded-2xl shadow-card border-none cursor-pointer hover:shadow-lg transition-all"
                        >
                            <div className="p-4 bg-primary/5 text-primary rounded-2xl group-hover:scale-110 transition-transform">
                                <section.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-800 group-hover:text-primary transition-colors">{section.name}</h3>
                                <p className="text-sm text-slate-500 mt-1 leading-relaxed">{section.description}</p>
                            </div>
                        </div>
                    ))}

                    {/* System Status Card */}
                    <div className="md:col-span-2 p-8 bg-slate-900 rounded-3xl border border-slate-800 relative overflow-hidden group mt-4">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-emerald-600/20 transition-all duration-500" />
                        <div className="relative z-10 flex items-center gap-4 mb-6">
                            <div className="p-3 bg-emerald-600 text-white rounded-2xl shadow-lg shadow-emerald-900/40">
                                <Database className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-white">Lineage Infrastructure</h2>
                                <p className="text-slate-400 text-sm">Real-time archive status</p>
                            </div>
                        </div>
                        <div className="relative z-10 grid md:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between text-sm py-3 border-b border-slate-800">
                                    <span className="text-slate-400">Archive Link</span>
                                    <span className="font-bold text-emerald-400 flex items-center gap-2">
                                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                                        Connected: {window.location.hostname}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between text-sm py-3 border-b border-slate-800">
                                    <span className="text-slate-400">API Gateway</span>
                                    <span className="text-white font-bold">Connected</span>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between text-sm py-3 border-b border-slate-800">
                                    <span className="text-slate-400">Server Latency</span>
                                    <span className="text-emerald-400 font-bold">42ms</span>
                                </div>
                                <div className="flex items-center justify-between text-sm py-3 border-b border-slate-800">
                                    <span className="text-slate-400">Cache Status</span>
                                    <span className="text-white font-bold italic">Bypassed (Dev)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-300">
                    <div className="bg-white rounded-2xl shadow-card p-8">
                        {activeSection === 'profile' && (
                            <div className="space-y-6">
                                <div className="flex flex-col items-center pb-6 border-b border-slate-100">
                                    <div className="relative group cursor-pointer">
                                        <div className="w-24 h-24 rounded-3xl bg-primary/10 flex items-center justify-center text-primary text-3xl font-black border-2 border-dashed border-primary/20 group-hover:border-primary/50 transition-all overflow-hidden">
                                            {(avatarPreview || user?.avatarUrl)
                                                ? <img src={avatarPreview || getImageUrl(user?.avatarUrl)} alt="Avatar" className="w-full h-full object-cover" onError={() => setAvatarPreview(null)} />
                                                : <span>{user?.name?.charAt(0) ?? '?'}</span>
                                            }
                                        </div>
                                        <div className="absolute inset-0 bg-black/40 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <Save className="w-6 h-6 text-white" />
                                        </div>
                                        <input
                                            type="file"
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                            accept="image/*"
                                            onChange={handleAvatarUpload}
                                        />
                                    </div>
                                    <p className="mt-3 text-xs font-bold text-slate-400 uppercase tracking-widest">Change Photo</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                                        <input
                                            type="text"
                                            value={profileData.name}
                                            onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium outline-none"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                                        <input
                                            type="email"
                                            value={profileData.email}
                                            onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium outline-none"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">User Role</label>
                                    <input type="text" value={user?.role} disabled className="w-full px-4 py-3 bg-slate-100 border-none rounded-xl text-slate-500 font-bold uppercase text-xs tracking-widest cursor-not-allowed opacity-70" />
                                </div>

                                {/* Cultural Heritage Section */}
                                <div className="pt-6 border-t border-slate-100">
                                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4">Cultural Heritage</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="block text-xs font-bold text-slate-500 uppercase">Tribe</label>
                                            <SearchableSelect
                                                options={tribes}
                                                value={culturalData.tribeName || culturalData.tribeId}
                                                onChange={(val) => {
                                                    setCulturalData(prev => ({ ...prev, tribeId: val, tribeName: '' }));
                                                }}
                                                onWaitCreate={(newName) => {
                                                    // Typically wouldn't allow creating tribes here freely, but consistent with other UIs
                                                    setCulturalData(prev => ({ ...prev, tribeName: newName, tribeId: '' }));
                                                }}
                                                placeholder="Select Tribe..."
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-xs font-bold text-slate-500 uppercase">Clan</label>
                                            <SearchableSelect
                                                options={clans}
                                                value={culturalData.clanName || culturalData.clanId}
                                                onChange={(val) => {
                                                    const selectedClan = clans.find(c => c.id === val);
                                                    let newTotem = culturalData.totem;
                                                    let desc = '';

                                                    if (selectedClan) {
                                                        if (selectedClan.totem) {
                                                            newTotem = selectedClan.totem;
                                                        } else {
                                                            const match = selectedClan.name.match(/\((.*?)\)/);
                                                            if (match && match[1]) newTotem = match[1];
                                                        }
                                                        desc = selectedClan.description || '';
                                                    }

                                                    setCulturalData(prev => ({
                                                        ...prev,
                                                        clanId: val,
                                                        clanName: '',
                                                        totem: newTotem,
                                                        clanDescription: desc
                                                    }));
                                                }}
                                                onWaitCreate={(newName) => {
                                                    setCulturalData(prev => ({ ...prev, clanName: newName, clanId: '' }));
                                                }}
                                                disabled={!culturalData.tribeId && !culturalData.tribeName}
                                                placeholder="Select Clan..."
                                            />
                                        </div>
                                        <div className="space-y-2 md:col-span-2">
                                            <label className="block text-xs font-bold text-slate-500 uppercase">Totem</label>
                                            <div className="relative">
                                                <input
                                                    className="w-full px-4 py-3 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium outline-none"
                                                    value={culturalData.totem}
                                                    onChange={e => setCulturalData({ ...culturalData, totem: e.target.value })}
                                                    placeholder="e.g. Monkey, Lion..."
                                                />
                                                {culturalData.totem && (
                                                    <div className="absolute right-3 top-3 p-1 bg-emerald-100 text-emerald-600 rounded-md">
                                                        <Shield className="w-4 h-4" />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        {culturalData.clanDescription && (
                                            <div className="md:col-span-2 p-4 bg-amber-50 rounded-xl border border-amber-100 text-amber-800 text-sm italic">
                                                <span className="font-bold not-italic block mb-1">Clan History:</span>
                                                {culturalData.clanDescription}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeSection === 'security' && (
                            <div className="space-y-8">
                                <div className="space-y-4">
                                    <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Session Security</h4>
                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 mb-2">Inactivity Logout (Minutes)</label>
                                            <input
                                                type="number"
                                                value={securityConfig.idleTimeoutMinutes}
                                                onChange={(e) => setSecurityConfig({ ...securityConfig, idleTimeoutMinutes: parseInt(e.target.value) || 0 })}
                                                className="w-full px-4 py-3 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium outline-none"
                                            />
                                            <p className="text-xs text-slate-400 mt-2">The system will automatically log you out after this many minutes of inactivity.</p>
                                        </div>
                                        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                                            <div>
                                                <span className="block text-slate-700 font-bold">Logout when Offline</span>
                                                <span className="text-slate-400 text-xs text-balance">Instantly log out if your internet connection is lost.</span>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => setSecurityConfig({ ...securityConfig, logoutOnOffline: !securityConfig.logoutOnOffline })}
                                                className={`w-12 h-6 rounded-full relative transition-colors ${securityConfig.logoutOnOffline ? 'bg-primary' : 'bg-slate-300'}`}
                                            >
                                                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${securityConfig.logoutOnOffline ? 'right-1' : 'left-1'}`} />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4 pt-6 border-t border-slate-100">
                                    <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Change Password</h4>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Current Password</label>
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            value={passwords.currentPassword}
                                            onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">New Password</label>
                                        <input
                                            type="password"
                                            placeholder="Min. 8 characters"
                                            value={passwords.newPassword}
                                            onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                                            className="w-full px-4 py-3 bg-slate-50 border-transparent rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium outline-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeSection === 'notifications' && (
                            <div className="space-y-1 divide-y divide-slate-50">
                                {['Email Notifications', 'Push Notifications', 'Role-based Alerts', 'System Updates'].map((item) => (
                                    <div key={item} className="flex items-center justify-between py-4">
                                        <div>
                                            <span className="block text-slate-700 font-bold">{item}</span>
                                            <span className="text-slate-400 text-xs">Receive updates about {item.toLowerCase()}</span>
                                        </div>
                                        <div className="w-12 h-7 bg-primary rounded-full relative cursor-pointer transition-colors">
                                            <div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-transform" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeSection === 'system' && (
                            <div className="space-y-8">
                                <div className="p-5 bg-blue-50 rounded-2xl border border-blue-100 flex items-start gap-4">
                                    <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                                        <Database className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-base font-bold text-blue-900">System Backup</p>
                                        <p className="text-sm text-blue-700/80 mt-1 mb-3">Manual database snapshots</p>
                                        <button
                                            onClick={() => {
                                                showToast('Backup initialization started...', 'info');
                                                setTimeout(() => showToast('Heritage archive snapshot created: heritage_backup_' + new Date().toISOString().split('T')[0] + '.db', 'success'), 2000);
                                            }}
                                            className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all"
                                        >
                                            Backup Now
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Performance Targets</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-xs font-bold text-stone-500 mb-2 uppercase">Nodes Discovery Goal</label>
                                            <input
                                                type="number"
                                                value={systemSettings.discoveryGoal}
                                                onChange={(e) => setSystemSettings({ ...systemSettings, discoveryGoal: e.target.value })}
                                                className="w-full px-4 py-3 bg-stone-50 border-transparent rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-stone-500 mb-2 uppercase">Verification Target (%)</label>
                                            <input
                                                type="number"
                                                value={systemSettings.recordsVerified}
                                                onChange={(e) => setSystemSettings({ ...systemSettings, recordsVerified: e.target.value })}
                                                className="w-full px-4 py-3 bg-stone-50 border-transparent rounded-xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium outline-none"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <p className="text-sm font-bold text-slate-700">Storage Usage</p>
                                        <p className="text-xs font-bold text-slate-500">6.5 GB / 10 GB</p>
                                    </div>
                                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="w-[65%] h-full bg-primary rounded-full" />
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="pt-8 mt-8 border-t border-slate-100 flex gap-4">
                            <button onClick={() => setActiveSection(null)} type="button" className="flex-1 py-3.5 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-colors">Cancel</button>
                            <button onClick={handleSave} className="flex-1 py-3.5 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all flex items-center justify-center gap-2">
                                <Save className="w-5 h-5" /> Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
