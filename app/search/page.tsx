'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MovieCard from '@/components/MovieCard';
import HeroHeader from '@/components/HeroHeader';
import { Movie } from '@/types';
import { Search, Filter, X, Film, Ghost, TrendingUp, Star, Clapperboard, Monitor, Heart, Smile, Zap, Coffee } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Visual Category Component
const CategoryCard = ({
    label,
    icon: Icon,
    isActive,
    onClick
}: {
    label: string;
    icon: any;
    isActive: boolean;
    onClick: () => void;
}) => (
    <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        className={`relative flex items-center space-x-2 px-6 py-4 rounded-xl transition-all duration-300 min-w-[140px] justify-center overflow-hidden group ${isActive
            ? 'bg-netflix-red text-white shadow-[0_0_20px_rgba(229,9,20,0.4)]'
            : 'bg-white/5 text-text-secondary hover:bg-white/10 hover:text-white border border-white/5'
            }`}
    >
        <span className="relative z-10 flex items-center gap-2 font-medium">
            <Icon size={18} />
            {label}
        </span>
        {isActive && (
            <motion.div
                layoutId="activeCategory"
                className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent pointer-events-none"
            />
        )}
    </motion.button>
);

function SearchContent() {
    const searchParams = useSearchParams();
    const queryParam = searchParams.get('q') || '';

    const [searchQuery, setSearchQuery] = useState(queryParam);
    const [movies, setMovies] = useState<Movie[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<string>('All');

    // Quick categories for visual browsing
    const categories = [
        { label: 'All', icon: Film },
        { label: 'Action', icon: Zap },
        { label: 'Comedy', icon: Smile },
        { label: 'Drama', icon: Coffee },
        { label: 'Horror', icon: Ghost },
        { label: 'Romance', icon: Heart },
        { label: 'Sci-Fi', icon: Monitor },
    ];

    // Fetch movies logic with simulated category filtering for proper demo feel
    useEffect(() => {
        const fetchMovies = async () => {
            setIsLoading(true);
            try {
                // Determine source: Search vs Discovery
                let results: any[] = [];
                const { searchMovies, getMoviesByGenre, getPopularMovies } = await import('@/lib/tmdb');
                const { tmdbMoviesToMovies } = await import('@/lib/tmdbMappers');

                if (searchQuery.trim()) {
                    results = await searchMovies(searchQuery);
                } else {
                    // If no search, show popular or category based
                    /* Mapping for demo purposes */
                    const genreMap: { [key: string]: number } = {
                        'Action': 28, 'Comedy': 35, 'Drama': 18,
                        'Horror': 27, 'Romance': 10749, 'Sci-Fi': 878
                    };

                    if (selectedCategory === 'All') {
                        results = await getPopularMovies(1);
                    } else {
                        const genreId = genreMap[selectedCategory];
                        if (genreId) results = await getMoviesByGenre(genreId, 1);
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

        const debounce = setTimeout(fetchMovies, 500);
        return () => clearTimeout(debounce);
    }, [searchQuery, selectedCategory]);

    return (
        <main className="min-h-screen bg-dark-bg overflow-x-hidden">
            <Navbar />

            {/* Immersive Header & Search Section */}
            <div className="relative pt-32 px-4 sm:px-6 lg:px-8">
                {/* Background Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-netflix-red/10 blur-[120px] rounded-full pointer-events-none opacity-50" />
            </div>

            {/* Categories & Results */}
            <div className="px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto pb-20 relative z-10 mt-8">

                {/* Categories */}
                {!searchQuery && (
                    <div className="mb-12 overflow-x-auto pb-4 scrollbar-hide">
                        <div className="flex space-x-4 min-w-max justify-start md:justify-center px-2">
                            {categories.map((cat, idx) => (
                                <motion.div
                                    key={cat.label}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.05 + 0.3 }}
                                >
                                    <CategoryCard
                                        label={cat.label}
                                        icon={cat.icon}
                                        isActive={selectedCategory === cat.label}
                                        onClick={() => setSelectedCategory(cat.label)}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Loading State */}
                {isLoading ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                        {[...Array(12)].map((_, i) => (
                            <div key={i} className="aspect-[2/3] rounded-xl bg-white/5 animate-pulse" />
                        ))}
                    </div>
                ) : (
                    <>
                        <div className="flex items-end justify-between mb-8 border-b border-white/5 pb-4">
                            <div>
                                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                    {searchQuery ? `Results for "${searchQuery}"` : `${selectedCategory} Movies`}
                                </h2>
                                <p className="text-text-muted text-sm mt-1">
                                    {movies.length} titles found
                                </p>
                            </div>
                        </div>

                        {movies.length > 0 ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6"
                            >
                                {movies.map((movie, index) => (
                                    <motion.div
                                        key={movie.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <MovieCard movie={movie} index={index} />
                                    </motion.div>
                                ))}
                            </motion.div>
                        ) : (
                            <div className="max-w-md mx-auto text-center py-20">
                                <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Ghost size={40} className="text-text-muted" />
                                </div>
                                <h3 className="text-white text-xl font-semibold mb-2">No movies found</h3>
                                <p className="text-text-muted">
                                    We couldn't find anything matching "{searchQuery}". Try a different keyword or browse our categories.
                                </p>
                            </div>
                        )}
                    </>
                )}
            </div>

            <Footer />
        </main >
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-dark-bg" />}>
            <SearchContent />
        </Suspense>
    );
}
