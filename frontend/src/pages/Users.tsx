import { useEffect, useState } from 'react';
import { Plus, MapPin, Phone, Edit, Trash2, X } from 'lucide-react';
import { useUser } from '@/contexts/UserContext';
import { useToast } from '@/contexts/ToastContext';
import { cn } from '@/lib/utils';
import PageHeader from '@/components/common/PageHeader';
import CardTable from '@/components/common/CardTable';

import { API_BASE_URL as API_URL } from '@/config';

interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    phone: string | null;
    address: string | null;
    isActive: boolean;
    zone: { id: string; name: string } | null;
}

const ROLE_COLORS: Record<string, string> = {
    ADMIN: 'bg-stone-800 text-white border-stone-800',
    VERIFIED_MEMBER: 'bg-amber-50 text-amber-700 border-amber-200',
    MEMBER: 'bg-stone-50 text-stone-700 border-stone-200'
};

export default function Users() {
    const { token } = useUser();
    const { showToast } = useToast();
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', role: 'ADMIN',
        phone: '', address: '', zoneId: ''
    });

    useEffect(() => {
        if (!token) return;
        fetchData();
    }, [token]);

    const fetchData = async () => {
        try {
            const usersRes = await fetch(`${API_URL}/users`, { headers: { 'Authorization': `Bearer ${token}` } });
            if (usersRes.ok) setUsers(await usersRes.json());
        } catch (error) {
            console.error('Error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const url = editingUser ? `${API_URL}/users/${editingUser.id}` : `${API_URL}/auth/register`;
        const method = editingUser ? 'PUT' : 'POST';

        try {
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                showToast(editingUser ? 'User updated' : 'User registered', 'success');
                setShowModal(false);
                setEditingUser(null);
                setFormData({ name: '', email: '', password: '', role: 'RESIDENT', phone: '', address: '', zoneId: '' });
                fetchData();
            } else {
                const error = await res.json();
                showToast(error.message || 'Error saving user', 'error');
            }
        } catch (error) {
            showToast('Network error', 'error');
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this user?')) return;
        try {
            const res = await fetch(`${API_URL}/users/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                showToast('User deleted', 'success');
                fetchData();
            }
        } catch (error) {
            showToast('Failed to delete user', 'error');
        }
    };

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) {
        return <div className="flex items-center justify-center h-full"><div className="w-8 h-8 border-4 border-emerald-200 border-t-primary rounded-full animate-spin"></div></div>;
    }

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <PageHeader
                title="Users"
                breadcrumbs={[
                    { name: 'Dashboard', href: '/dashboard' },
                    { name: 'Management' },
                    { name: 'Users' }
                ]}
                action={
                    <button
                        onClick={() => { setEditingUser(null); setShowModal(true); }}
                        className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all active:scale-[0.98]"
                    >
                        <Plus className="w-5 h-5" /> New User
                    </button>
                }
            />

            <CardTable
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                searchPlaceholder="Search users..."
            >
                <thead className="bg-muted/50 border-b border-border/50">
                    <tr>
                        <th className="text-left py-4 px-6 text-xs font-bold text-muted-foreground uppercase tracking-wider">Heritage Member</th>
                        <th className="text-left py-4 px-6 text-xs font-bold text-muted-foreground uppercase tracking-wider">Access Level</th>
                        <th className="text-left py-4 px-6 text-xs font-bold text-muted-foreground uppercase tracking-wider">Contact</th>
                        <th className="text-right py-4 px-6 text-xs font-bold text-muted-foreground uppercase tracking-wider">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                    {filteredUsers.map(u => (
                        <tr key={u.id} className="hover:bg-muted/30 transition-colors">
                            <td className="py-4 px-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-800 font-bold">
                                        {u.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm text-stone-900">{u.name}</p>
                                        <p className="text-xs text-stone-500">{u.email}</p>
                                    </div>
                                </div>
                            </td>
                            <td className="py-4 px-6">
                                <span className={cn("text-[11px] px-2.5 py-1 rounded-lg font-bold border", ROLE_COLORS[u.role] || 'bg-stone-100 text-stone-600')}>
                                    {u.role}
                                </span>
                            </td>
                            <td className="py-4 px-6">
                                <div className="flex flex-col gap-1">
                                    {u.phone && <div className="flex items-center gap-1.5 text-xs text-stone-500"><Phone className="w-3 h-3" /> {u.phone}</div>}
                                    {u.address && <div className="flex items-center gap-1.5 text-xs text-stone-500"><MapPin className="w-3 h-3" /> {u.address}</div>}
                                </div>
                            </td>
                            <td className="py-4 px-6 text-right">
                                <button onClick={() => { setEditingUser(u); setFormData({ ...u, password: '' } as any); setShowModal(true); }} className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full transition-colors">
                                    <Edit className="w-4 h-4" />
                                </button>
                                <button onClick={() => handleDelete(u.id)} className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full transition-colors ml-1">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </CardTable>

            {showModal && (
                <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-card w-full max-w-lg rounded-2xl shadow-xl border border-border animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between p-6 border-b border-border">
                            <h2 className="text-xl font-bold text-foreground">{editingUser ? 'Edit User' : 'Register New User'}</h2>
                            <button onClick={() => setShowModal(false)} className="p-2 hover:bg-muted rounded-full transition-colors"><X className="w-5 h-5 text-muted-foreground" /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-foreground mb-2">Name</label>
                                    <input type="text" value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} className="w-full px-4 py-2.5 bg-transparent border border-input rounded-xl text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-muted-foreground/50" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                                    <input type="email" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} className="w-full px-4 py-2.5 bg-transparent border border-input rounded-xl text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-muted-foreground/50" required />
                                </div>
                            </div>

                            {!editingUser && (
                                <div>
                                    <label className="block text-sm font-semibold text-foreground mb-2">Password</label>
                                    <input type="password" value={formData.password} onChange={e => setFormData(p => ({ ...p, password: e.target.value }))} className="w-full px-4 py-2.5 bg-transparent border border-input rounded-xl text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-muted-foreground/50" required />
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-foreground mb-2">Access Level</label>
                                    <div className="relative">
                                        <select value={formData.role} onChange={e => setFormData(p => ({ ...p, role: e.target.value }))} className="w-full px-4 py-2.5 bg-transparent border border-input rounded-xl text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all appearance-none cursor-pointer">
                                            <option value="ADMIN">Admin</option>
                                            <option value="VERIFIED_MEMBER">Verified Member</option>
                                            <option value="MEMBER">General Member</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-foreground mb-2">Phone</label>
                                    <input type="text" value={formData.phone} onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))} className="w-full px-4 py-2.5 bg-transparent border border-input rounded-xl text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-muted-foreground/50" />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-foreground mb-2">Address</label>
                                    <input type="text" value={formData.address} onChange={e => setFormData(p => ({ ...p, address: e.target.value }))} className="w-full px-4 py-2.5 bg-transparent border border-input rounded-xl text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-muted-foreground/50" />
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-2.5 border border-input text-foreground rounded-xl font-bold hover:bg-muted transition-colors">Cancel</button>
                                <button type="submit" className="flex-1 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25">Save User</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
