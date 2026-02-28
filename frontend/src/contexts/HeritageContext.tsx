import { createContext, useContext, useState, ReactNode } from 'react';
import { useUser } from './UserContext';

import { API_BASE_URL as API_URL } from '@/config';

export interface Tribe {
    id: string;
    name: string;
    description?: string;
    history?: string;
    totem?: string;
    _count?: { clans: number; relatives: number };
}

export interface Clan {
    id: string;
    name: string;
    description?: string;
    tribeId: string;
    tribe?: { name: string };
    _count?: { relatives: number };
}

export interface Relative {
    id: string;
    firstName: string;
    lastName: string;
    otherNames?: string;
    gender?: 'MALE' | 'FEMALE' | 'OTHER';
    dateOfBirth?: string;
    dateOfDeath?: string;
    isAlive: boolean;
    tribeId?: string;
    clanId?: string;
    fatherId?: string;
    motherId?: string;
    imageUrl?: string;
    secondaryImageUrl?: string;
    audioUrl?: string;
    videoUrl?: string;
    bio?: string;
    totem?: string;
    isVerified?: boolean;
    tribe?: { name: string };
    clan?: { name: string; description?: string; totem?: string };
    address?: string;
    father?: Relative;
    mother?: Relative;
    partnershipsAsPersonA?: { personBId: string, type: string }[];
    partnershipsAsPersonB?: { personAId: string, type: string }[];
    culturalInsights?: { text: string; confidence: number }[];
}

export interface FamilyEvent {
    id: string;
    title: string;
    type: string;
    date: string;
    location?: string;
    description?: string;
    isPublic: boolean;
    _count?: { attendees: number };
}

export interface Memory {
    id: string;
    title: string;
    description?: string;
    imageUrl?: string;
    videoUrl?: string;
    date?: string;
    relativeId: string;
    relative?: { firstName: string, lastName: string };
    category: string;
}

export interface Partnership {
    id: string;
    personAId: string;
    personBId: string;
    type: 'MARRIAGE' | 'PARTNERSHIP' | 'DIVORCED';
    startDate?: string;
    endDate?: string;
    personA?: { firstName: string, lastName: string };
    personB?: { firstName: string, lastName: string };
}

export interface Comment {
    id: string;
    content: string;
    authorId: string;
    author: { name: string; avatarUrl?: string };
    memoryId?: string;
    relativeId?: string;
    createdAt: string;
}

interface HeritageContextType {
    tribes: Tribe[];
    clans: Clan[];
    relatives: Relative[];
    events: FamilyEvent[];
    memories: Memory[];
    partnerships: Partnership[];
    loading: boolean;
    fetchTribes: () => Promise<void>;
    fetchClans: (tribeId?: string) => Promise<void>;
    fetchRelatives: () => Promise<void>;
    fetchTreeData: () => Promise<Relative[]>;
    fetchEvents: () => Promise<void>;
    fetchEventById: (id: string) => Promise<FamilyEvent | null>;
    fetchMemories: (relativeId?: string) => Promise<void>;
    fetchPartnerships: () => Promise<void>;
    tribeLogin: (tribeName: string, password: string) => Promise<any>;
    findMyself: (query: string, tribeId: string) => Promise<Relative[]>;
    claimIdentity: (relativeId: string, message?: string) => Promise<any>;
    addRelative: (data: Partial<Relative>) => Promise<Relative | null>;
    updateRelative: (id: string, data: Partial<Relative>) => Promise<Relative | null>;
    addPartnership: (data: { personAId: string, personBId: string, type: string }) => Promise<any>;
    addMemory: (data: Partial<Memory>) => Promise<Memory | null>;
    updateMemory: (id: string, data: Partial<Memory>) => Promise<Memory | null>;
    deleteMemory: (id: string) => Promise<boolean>;
    addEvent: (data: Partial<FamilyEvent>) => Promise<FamilyEvent | null>;
    updateEvent: (id: string, data: Partial<FamilyEvent>) => Promise<FamilyEvent | null>;
    deleteEvent: (id: string) => Promise<boolean>;
    addRSVP: (eventId: string, status: string) => Promise<any>;
    addComment: (data: { content: string; memoryId?: string; relativeId?: string }) => Promise<Comment | null>;
    fetchComments: (query: { memoryId?: string; relativeId?: string }) => Promise<Comment[]>;
    deleteComment: (id: string) => Promise<boolean>;
    fetchRelativeById: (id: string) => Promise<Relative | null>;
    deleteRelative: (id: string) => Promise<boolean>;
}

const HeritageContext = createContext<HeritageContextType | undefined>(undefined);

export function HeritageProvider({ children }: { children: ReactNode }) {
    const { token } = useUser();
    const [tribes, setTribes] = useState<Tribe[]>([]);
    const [clans, setClans] = useState<Clan[]>([]);
    const [relatives, setRelatives] = useState<Relative[]>([]);
    const [events, setEvents] = useState<FamilyEvent[]>([]);
    const [memories, setMemories] = useState<Memory[]>([]);
    const [partnerships, setPartnerships] = useState<Partnership[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchWithAuth = async (endpoint: string) => {
        if (!token) return null;
        const response = await fetch(`${API_URL}${endpoint}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) return response.json();
        return null;
    };

    const fetchTribes = async () => {
        setLoading(true);
        const data = await fetchWithAuth('/heritage/tribes');
        if (data) setTribes(data);
        setLoading(false);
    };

    const fetchClans = async (tribeId?: string) => {
        setLoading(true);
        const endpoint = tribeId ? `/heritage/clans?tribeId=${tribeId}` : '/heritage/clans';
        const data = await fetchWithAuth(endpoint);
        if (data) setClans(data);
        setLoading(false);
    };

    const fetchRelatives = async () => {
        setLoading(true);
        const data = await fetchWithAuth('/heritage/relatives');
        if (data) setRelatives(data);
        setLoading(false);
    };

    const fetchTreeData = async (): Promise<Relative[]> => {
        setLoading(true);
        try {
            const data = await fetchWithAuth('/heritage/relatives/tree');
            return data || [];
        } finally {
            setLoading(false);
        }
    };

    const fetchEvents = async () => {
        setLoading(true);
        const data = await fetchWithAuth('/heritage/events');
        if (data) setEvents(data);
        setLoading(false);
    };

    const fetchEventById = async (id: string): Promise<FamilyEvent | null> => {
        return fetchWithAuth(`/heritage/events/${id}`);
    };

    const fetchMemories = async (relativeId?: string) => {
        setLoading(true);
        const endpoint = relativeId ? `/heritage/memories?relativeId=${relativeId}` : '/heritage/memories';
        const data = await fetchWithAuth(endpoint);
        if (data) setMemories(data);
        setLoading(false);
    };

    const fetchPartnerships = async () => {
        setLoading(true);
        const data = await fetchWithAuth('/heritage/partnerships');
        if (data) setPartnerships(data);
        setLoading(false);
    };

    const tribeLogin = async (tribeName: string, password: string) => {
        const response = await fetch(`${API_URL}/tribe-portal/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ tribeName, password })
        });
        return response.json();
    };

    const findMyself = async (query: string, tribeId: string) => {
        const response = await fetch(`${API_URL}/tribe-portal/find-myself?query=${query}&tribeId=${tribeId}`);
        if (response.ok) return response.json();
        return [];
    };

    const claimIdentity = async (relativeId: string, message?: string) => {
        const response = await fetch(`${API_URL}/tribe-portal/claim`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ relativeId, message })
        });
        return response.json();
    };

    const addRelative = async (data: Partial<Relative>): Promise<Relative | null> => {
        console.log('[HeritageContext] Adding relative with data:', data);
        const response = await fetch(`${API_URL}/heritage/relatives`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });
        if (response.ok) return response.json();
        return null;
    };

    const updateRelative = async (id: string, data: Partial<Relative>): Promise<Relative | null> => {
        console.log(`[HeritageContext] Updating relative ${id} with data:`, data);
        const response = await fetch(`${API_URL}/heritage/relatives/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });
        if (response.ok) return response.json();
        return null;
    };

    const addPartnership = async (data: { personAId: string, personBId: string, type: string }) => {
        const response = await fetch(`${API_URL}/heritage/partnerships`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });
        return response.json();
    };

    const addMemory = async (data: Partial<Memory>): Promise<Memory | null> => {
        const response = await fetch(`${API_URL}/heritage/memories`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });
        if (response.ok) {
            const newMemory = await response.json();
            setMemories(prev => [newMemory, ...prev]);
            return newMemory;
        }
        return null;
    };

    const updateMemory = async (id: string, data: Partial<Memory>): Promise<Memory | null> => {
        const response = await fetch(`${API_URL}/heritage/memories/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });
        if (response.ok) {
            const updated = await response.json();
            setMemories(prev => prev.map(m => m.id === id ? updated : m));
            return updated;
        }
        return null;
    };

    const deleteMemory = async (id: string): Promise<boolean> => {
        const response = await fetch(`${API_URL}/heritage/memories/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
            setMemories(prev => prev.filter(m => m.id !== id));
            return true;
        }
        return false;
    };

    const addEvent = async (data: Partial<FamilyEvent>): Promise<FamilyEvent | null> => {
        const response = await fetch(`${API_URL}/heritage/events`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });
        if (response.ok) {
            const newEvent = await response.json();
            setEvents(prev => [...prev, newEvent].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
            return newEvent;
        }
        return null;
    };

    const updateEvent = async (id: string, data: Partial<FamilyEvent>): Promise<FamilyEvent | null> => {
        const response = await fetch(`${API_URL}/heritage/events/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });
        if (response.ok) {
            const updated = await response.json();
            setEvents(prev => prev.map(e => e.id === id ? updated : e).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
            return updated;
        }
        return null;
    };

    const deleteEvent = async (id: string): Promise<boolean> => {
        const response = await fetch(`${API_URL}/heritage/events/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
            setEvents(prev => prev.filter(e => e.id !== id));
            return true;
        }
        return false;
    };

    const addRSVP = async (eventId: string, status: string) => {
        const response = await fetch(`${API_URL}/heritage/events/${eventId}/rsvp`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status })
        });
        return response.json();
    };

    const addComment = async (data: { content: string; memoryId?: string; relativeId?: string }): Promise<Comment | null> => {
        const response = await fetch(`${API_URL}/heritage/comments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });
        if (response.ok) return response.json();
        return null;
    };

    const fetchComments = async (query: { memoryId?: string; relativeId?: string }): Promise<Comment[]> => {
        const q = new URLSearchParams(query as any).toString();
        const data = await fetchWithAuth(`/heritage/comments?${q}`);
        return data || [];
    };

    const deleteComment = async (id: string): Promise<boolean> => {
        const response = await fetch(`${API_URL}/heritage/comments/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return response.ok;
    };

    const fetchRelativeById = async (id: string): Promise<Relative | null> => {
        return fetchWithAuth(`/heritage/relatives/${id}`);
    };

    const deleteRelative = async (id: string): Promise<boolean> => {
        const response = await fetch(`${API_URL}/heritage/relatives/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
            setRelatives(prev => prev.filter(r => r.id !== id));
            return true;
        }
        return false;
    };

    return (
        <HeritageContext.Provider value={{
            tribes, clans, relatives, events, memories, partnerships, loading,
            fetchTribes, fetchClans, fetchRelatives, fetchTreeData, fetchEvents, fetchEventById, fetchMemories, fetchPartnerships,
            tribeLogin, findMyself, claimIdentity, addRelative, updateRelative, addPartnership,
            addMemory, updateMemory, deleteMemory,
            addEvent, updateEvent, deleteEvent,
            addRSVP, addComment, fetchComments, deleteComment, fetchRelativeById, deleteRelative
        }}>
            {children}
        </HeritageContext.Provider>
    );
}

export const useHeritage = () => {
    const context = useContext(HeritageContext);
    if (!context) throw new Error('useHeritage must be used within a HeritageProvider');
    return context;
};
