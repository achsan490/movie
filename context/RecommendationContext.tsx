'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Movie, WatchHistory } from '@/types';
import { getWatchHistory, saveWatchHistory, addToWatchHistory as addToHistoryStorage } from '@/lib/localStorage';
import { getRecommendations } from '@/lib/recommendations';
import moviesData from '@/data/movies.json';

interface RecommendationContextType {
    watchHistory: WatchHistory[];
    recommendations: Movie[];
    addToHistory: (movieId: string, progress?: number) => void;
    refreshRecommendations: () => void;
}

const RecommendationContext = createContext<RecommendationContextType | undefined>(undefined);

export const RecommendationProvider = ({ children }: { children: ReactNode }) => {
    const [watchHistory, setWatchHistory] = useState<WatchHistory[]>([]);
    const [recommendations, setRecommendations] = useState<Movie[]>([]);
    const [mounted, setMounted] = useState(false);

    const refreshRecommendations = () => {
        const history = getWatchHistory();
        const watchlist: string[] = []; // Will be populated from WatchlistContext if needed
        const recs = getRecommendations(moviesData.movies as Movie[], history, watchlist, 10);
        setRecommendations(recs);
    };

    useEffect(() => {
        setMounted(true);
        const history = getWatchHistory();
        setWatchHistory(history);
        refreshRecommendations();
    }, []);

    const addToHistory = (movieId: string, progress: number = 0) => {
        addToHistoryStorage(movieId, progress);
        const updatedHistory = getWatchHistory();
        setWatchHistory(updatedHistory);
        refreshRecommendations();
    };


    return (
        <RecommendationContext.Provider
            value={{
                watchHistory,
                recommendations,
                addToHistory,
                refreshRecommendations,
            }}
        >
            {children}
        </RecommendationContext.Provider>
    );
};

export const useRecommendations = () => {
    const context = useContext(RecommendationContext);
    if (context === undefined) {
        throw new Error('useRecommendations must be used within a RecommendationProvider');
    }
    return context;
};
