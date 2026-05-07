'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MovieCard from '@/components/MovieCard';
import { Movie } from '@/types';
import { Search, Filter, X, Film, Ghost, Zap, Smile, Coffee, Heart, Monitor, PlayCircle, Grid } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Visual Category Component (Compact version)
const CategoryChip = ({
    label,
    isActive,
    onClick
}: {
    label: string;
    isActive: boolean;
    onClick: () => void;
}) => (
    <motion.button
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
        onClick={onClick}
        className={`px-12 py-6 rounded-[2rem] text-xl font-black transition-all duration-500 border whitespace-nowrap ${isActive
            ? 'bg-primary-red border-primary-red text-white shadow-[0_0_40px_rgba(255,10,22,0.6)] scale-105'
            : 'bg-white/5 border-white/10 text-text-secondary hover:text-white hover:bg-white/10 hover:border-white/20'
            }`}
    >
        {label}
    </motion.button>
);

function MoviesContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const queryParam = searchParams.get('q') || '';

    const [searchQuery, setSearchQuery] = useState(queryParam);
    const [movies, setMovies] = useState<Movie[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<string>('All');

    // Sync state with URL param
    useEffect(() => {
        setSearchQuery(queryParam);
        if (queryParam) {
            setSelectedCategory('All');
        }
    }, [queryParam]);

    const categories = [
        { label: 'All', id: 0 },
        { label: 'Action', id: 28 },
        { label: 'Comedy', id: 35 },
        { label: 'Drama', id: 18 },
        { label: 'Horror', id: 27 },
        { label: 'Romance', id: 10749 },
        { label: 'Sci-Fi', id: 878 },
        { label: 'Animation', id: 16 },
        { label: 'Thriller', id: 53 }
    ];

    useEffect(() => {
        const fetchMovies = async () => {
            setIsLoading(true);
            try {
                const { searchMovies, getMoviesByGenre, getPopularMovies } = await import('@/lib/tmdb');
                const { tmdbMoviesToMovies } = await import('@/lib/tmdbMappers');

                let results: any[] = [];

                if (searchQuery.trim()) {
                    results = await searchMovies(searchQuery);
                } else {
                    const category = categories.find(c => c.label === selectedCategory);
                    if (!category || category.label === 'All') {
                        results = await getPopularMovies(1);
                    } else {
                        results = await getMoviesByGenre(category.id, 1);
                    }
                }

                setMovies(tmdbMoviesToMovies(results));
            } catch (error) {
                console.error('Error fetching movies:', error);
                setMovies([]);
            } finally {
                setIsLoading(false);
            }
        };

        const debounce = setTimeout(fetchMovies, 400);
        return () => clearTimeout(debounce);
    }, [searchQuery, selectedCategory]);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/movies?q=${encodeURIComponent(searchQuery)}`);
        } else {
            router.push('/movies');
        }
    };

    return (
        <main className="min-h-screen bg-bg-void pt-[400px]">
            <Navbar />

            {/* Hero-style Search Header */}
            <div className="flex flex-col items-center justify-center pb-24 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto">

                <div className="flex flex-col items-center justify-center gap-16 text-center w-full">

                    {/* 1. Category Section (Now at the top) */}
                    <div className="flex flex-col items-center gap-12 w-full">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-[2px] bg-gradient-to-r from-transparent to-primary-red/40" />
                            <span className="text-primary-red/80 text-sm font-black uppercase tracking-[0.5em] text-center">
                                Browse Genres
                            </span>
                            <div className="w-20 h-[2px] bg-gradient-to-l from-transparent to-primary-red/40" />
                        </div>
                        <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto px-4">
                            {categories.map((cat) => (
                                <CategoryChip
                                    key={cat.label}
                                    label={cat.label}
                                    isActive={selectedCategory === cat.label && !searchQuery}
                                    onClick={() => {
                                        setSelectedCategory(cat.label);
                                        setSearchQuery('');
                                        router.push('/movies');
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* 2. Search Section (Now below categories) */}
                    <div className="w-full flex flex-col items-center gap-10">
                        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-4xl group">
                            <div className="absolute -inset-2 bg-gradient-to-r from-primary-red/20 via-primary-red/5 to-primary-red/20 blur-3xl opacity-0 group-focus-within:opacity-100 transition-all duration-1000" />

                            <div className="relative flex items-center bg-bg-void/80 backdrop-blur-xl border border-white/5 rounded-[2.5rem] overflow-hidden focus-within:border-primary-red/40 transition-all duration-500 shadow-[0_30px_100px_-20px_rgba(0,0,0,0.8)]">
                                <div className="pl-10 text-primary-red/80">
                                    <Search size={28} strokeWidth={3} />
                                </div>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search your favorite movies..."
                                    className="w-full bg-transparent border-none outline-none focus:ring-0 text-white px-8 py-8 text-2xl font-bold placeholder:text-white/10 appearance-none"
                                />

                                <div className="flex items-center pr-4 gap-4">
                                    {searchQuery && (
                                        <button
                                            type="button"
                                            onClick={() => { setSearchQuery(''); router.push('/movies'); }}
                                            className="p-4 hover:bg-white/5 rounded-full text-text-muted hover:text-white transition-all"
                                        >
                                            <X size={24} />
                                        </button>
                                    )}
                                    <button
                                        type="submit"
                                        className="relative group/btn bg-primary-red hover:bg-red-600 text-white h-16 px-10 rounded-[1.8rem] font-black text-base uppercase tracking-[0.2em] transition-all overflow-hidden shadow-[0_10px_30px_rgba(229,9,20,0.3)] active:scale-95"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700" />
                                        <span className="relative z-10">Search</span>
                                    </button>
                                </div>
                            </div>
                        </form>

                        {/* Search Info (At the bottom of the header section) */}
                        <div className="min-h-[40px]">
                            <AnimatePresence>
                                {searchQuery && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="flex flex-col items-center gap-2"
                                    >
                                        <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
                                            Searching for <span className="text-primary-red">"{searchQuery}"</span>
                                        </h1>
                                        <div className="w-24 h-1.5 bg-primary-red rounded-full mt-2" />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    <div className="w-48 h-[2px] bg-gradient-to-r from-transparent via-primary-red/40 to-transparent rounded-full opacity-50" />
                </div>

                {/* Results Section */}
                {isLoading ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                        {[...Array(12)].map((_, i) => (
                            <div key={i} className="aspect-[2/3] rounded-2xl bg-white/5 animate-pulse" />
                        ))}
                    </div>
                ) : (
                    <AnimatePresence mode="wait">
                        {movies.length > 0 ? (
                            <motion.div
                                key={selectedCategory + searchQuery}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.4 }}
                                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6"
                            >
                                {movies.map((movie, index) => (
                                    <MovieCard key={movie.id} movie={movie} index={index} />
                                ))}
                            </motion.div>
                        ) : (
                            <div className="text-center py-20">
                                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Ghost size={32} className="text-text-muted" />
                                </div>
                                <h3 className="text-white text-xl font-bold">No movies found</h3>
                                <p className="text-text-muted mt-2">Try a different search or category.</p>
                            </div>
                        )}
                    </AnimatePresence>
                )}
            </div>

            <Footer />
        </main>
    );
}

export default function MoviesPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-bg-void flex items-center justify-center">
            <div className="w-10 h-10 border-4 border-primary-red border-t-transparent rounded-full animate-spin" />
        </div>}>
            <MoviesContent />
        </Suspense>
    );
}
