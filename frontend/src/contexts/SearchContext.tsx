import { createContext, useContext, useState, ReactNode, useMemo } from 'react';

interface SearchContextType {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: ReactNode }) {
    console.log('[DEBUG] SearchProvider rendering');
    const [searchQuery, setSearchQuery] = useState('');

    const value = useMemo(() => {
        console.log('[DEBUG] SearchContext value updating');
        return { searchQuery, setSearchQuery };
    }, [searchQuery]);

    return (
        <SearchContext.Provider value={value}>
            {children}
        </SearchContext.Provider>
    );
}

export const useSearch = () => {
    const context = useContext(SearchContext);
    if (!context) {
        throw new Error('useSearch must be used within a SearchProvider');
    }
    return context;
};
