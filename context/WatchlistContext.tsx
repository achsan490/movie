'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getWatchlist, saveWatchlist, addToWatchlist as addToWatchlistStorage, removeFromWatchlist as removeFromWatchlistStorage } from '@/lib/localStorage';

interface WatchlistContextType {
    watchlist: string[];
    addToWatchlist: (movieId: string) => void;
    removeFromWatchlist: (movieId: string) => void;
    isInWatchlist: (movieId: string) => boolean;
    toggleWatchlist: (movieId: string) => void;
}

const WatchlistContext = createContext<WatchlistContextType | undefined>(undefined);

export const WatchlistProvider = ({ children }: { children: ReactNode }) => {
    const [watchlist, setWatchlist] = useState<string[]>([]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const stored = getWatchlist();
        setWatchlist(stored.map(item => item.movieId));
    }, []);

    const addToWatchlist = (movieId: string) => {
        if (!watchlist.includes(movieId)) {
            const newWatchlist = [...watchlist, movieId];
            setWatchlist(newWatchlist);
            addToWatchlistStorage(movieId);
        }
    };

    const removeFromWatchlist = (movieId: string) => {
        const newWatchlist = watchlist.filter(id => id !== movieId);
        setWatchlist(newWatchlist);
        removeFromWatchlistStorage(movieId);
    };

    const isInWatchlist = (movieId: string): boolean => {
        return watchlist.includes(movieId);
    };

    const toggleWatchlist = (movieId: string) => {
        if (isInWatchlist(movieId)) {
            removeFromWatchlist(movieId);
        } else {
            addToWatchlist(movieId);
        }
    };


    return (
        <WatchlistContext.Provider
            value={{
                watchlist,
                addToWatchlist,
                removeFromWatchlist,
                isInWatchlist,
                toggleWatchlist,
            }}
        >
            {children}
        </WatchlistContext.Provider>
    );
};

export const useWatchlist = () => {
    const context = useContext(WatchlistContext);
    if (context === undefined) {
        throw new Error('useWatchlist must be used within a WatchlistProvider');
    }
    return context;
};
