import { WatchlistItem, WatchHistory, UserPreferences } from '@/types';

const WATCHLIST_KEY = 'movieStreamingWatchlist';
const WATCH_HISTORY_KEY = 'movieStreamingHistory';
const PREFERENCES_KEY = 'movieStreamingPreferences';

// Watchlist functions
export const getWatchlist = (): WatchlistItem[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(WATCHLIST_KEY);
    return data ? JSON.parse(data) : [];
};

export const saveWatchlist = (watchlist: WatchlistItem[]): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
};

export const addToWatchlist = (movieId: string): void => {
    const watchlist = getWatchlist();
    const exists = watchlist.find(item => item.movieId === movieId);
    if (!exists) {
        watchlist.push({ movieId, addedAt: Date.now() });
        saveWatchlist(watchlist);
    }
};

export const removeFromWatchlist = (movieId: string): void => {
    const watchlist = getWatchlist();
    const filtered = watchlist.filter(item => item.movieId !== movieId);
    saveWatchlist(filtered);
};

export const isInWatchlist = (movieId: string): boolean => {
    const watchlist = getWatchlist();
    return watchlist.some(item => item.movieId === movieId);
};

// Watch history functions
export const getWatchHistory = (): WatchHistory[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(WATCH_HISTORY_KEY);
    return data ? JSON.parse(data) : [];
};

export const saveWatchHistory = (history: WatchHistory[]): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(WATCH_HISTORY_KEY, JSON.stringify(history));
};

export const addToWatchHistory = (movieId: string, progress: number = 0): void => {
    const history = getWatchHistory();
    const existingIndex = history.findIndex(item => item.movieId === movieId);

    if (existingIndex >= 0) {
        history[existingIndex] = { movieId, watchedAt: Date.now(), progress };
    } else {
        history.push({ movieId, watchedAt: Date.now(), progress });
    }

    // Keep only last 50 items
    if (history.length > 50) {
        history.sort((a, b) => b.watchedAt - a.watchedAt);
        history.splice(50);
    }

    saveWatchHistory(history);
};

// User preferences
export const getUserPreferences = (): UserPreferences => {
    if (typeof window === 'undefined') {
        return { watchlist: [], watchHistory: [], favoriteGenres: [] };
    }
    const data = localStorage.getItem(PREFERENCES_KEY);
    return data ? JSON.parse(data) : { watchlist: [], watchHistory: [], favoriteGenres: [] };
};

export const saveUserPreferences = (preferences: UserPreferences): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
};

export const updateFavoriteGenres = (genres: string[]): void => {
    const prefs = getUserPreferences();
    prefs.favoriteGenres = genres;
    saveUserPreferences(prefs);
};
