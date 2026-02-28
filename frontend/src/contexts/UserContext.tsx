import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

import { API_BASE_URL as API_URL } from '@/config';

export type UserRole = 'ADMIN' | 'VERIFIED_MEMBER' | 'MEMBER' | 'USER';

export interface UserProfile {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    phone?: string;
    address?: string;
    isActive?: boolean;
    avatarUrl?: string;
    hasCompletedOnboarding: boolean;
    onboardingStep: number;
    relative?: any;
    // Security settings
    idleTimeoutMinutes?: number;
    logoutOnOffline?: boolean;
}

interface UserContextType {
    user: UserProfile | null;
    token: string | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    register: (name: string, email: string, password: string) => Promise<boolean>;
    logout: () => void;
    updateProfile: (updates: Partial<UserProfile>) => Promise<boolean>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [token, setToken] = useState<string | null>(() => {
        return localStorage.getItem('heritage_token');
    });
    const [loading, setLoading] = useState(true);

    // Session Security: Idle Timeout & Offline Detection
    useEffect(() => {
        if (!user || !token) return;

        let idleTimer: NodeJS.Timeout;
        const resetTimer = () => {
            if (idleTimer) clearTimeout(idleTimer);
            const timeout = (user.idleTimeoutMinutes || 30) * 60 * 1000;
            idleTimer = setTimeout(() => {
                console.log('[SECURITY] Idle timeout reached. Logging out...');
                logout();
            }, timeout);
        };

        const handleOffline = () => {
            if (user.logoutOnOffline) {
                console.log('[SECURITY] Connection lost. Logging out per security policy...');
                logout();
            }
        };

        // Events to track activity
        const activities = ['mousedown', 'keydown', 'scroll', 'touchstart'];
        activities.forEach(event => window.addEventListener(event, resetTimer));
        window.addEventListener('offline', handleOffline);

        resetTimer(); // Start initial timer

        return () => {
            if (idleTimer) clearTimeout(idleTimer);
            activities.forEach(event => window.removeEventListener(event, resetTimer));
            window.removeEventListener('offline', handleOffline);
        };
    }, [user, token]);

    // Check token on mount
    useEffect(() => {
        const checkAuth = async () => {
            const storedToken = localStorage.getItem('heritage_token');
            if (storedToken) {
                try {
                    const response = await fetch(`${API_URL}/auth/me`, {
                        headers: { 'Authorization': `Bearer ${storedToken}` }
                    });
                    if (response.ok) {
                        const userData = await response.json();
                        setUser(userData);
                        setToken(storedToken);
                    } else {
                        localStorage.removeItem('heritage_token');
                        setToken(null);
                    }
                } catch {
                    localStorage.removeItem('heritage_token');
                    setToken(null);
                }
            }
            setLoading(false);
        };
        checkAuth();
    }, []);

    const login = async (email: string, password: string): Promise<boolean> => {
        const cleanEmail = email.trim().toLowerCase();
        const cleanPassword = password.trim();
        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: cleanEmail, password: cleanPassword })
            });

            if (response.ok) {
                const data = await response.json();
                setToken(data.token);
                setUser(data.user);
                localStorage.setItem('heritage_token', data.token);
                return true;
            }
            await response.json();
            return false;
        } catch (error) {
            console.error('[DEBUG] Login error:', error);
            return false;
        }
    };

    const register = async (name: string, email: string, password: string): Promise<boolean> => {
        try {
            const response = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });

            if (response.ok) {
                const data = await response.json();
                setToken(data.token);
                setUser(data.user);
                localStorage.setItem('heritage_token', data.token);
                return true;
            }
            return false;
        } catch (error) {
            console.error('Registration error:', error);
            return false;
        }
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('heritage_token');
        window.location.href = '/login';
    };

    const updateProfile = async (updates: Partial<UserProfile>): Promise<boolean> => {
        if (!token) return false;
        try {
            const response = await fetch(`${API_URL}/users/profile`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(updates)
            });

            if (response.ok) {
                const updatedUser = await response.json();
                setUser(prev => prev ? { ...prev, ...updatedUser } : updatedUser);
                return true;
            }
            return false;
        } catch (error) {
            console.error('Profile update error:', error);
            return false;
        }
    };

    return (
        <UserContext.Provider value={{ user, token, loading, login, register, logout, updateProfile }}>
            {children}
        </UserContext.Provider>
    );
}

export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) throw new Error('useUser must be used within a UserProvider');
    return context;
};
