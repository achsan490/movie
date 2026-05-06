'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MovieCard from '@/components/MovieCard';
import HeroHeader from '@/components/HeroHeader';
import { useWatchlist } from '@/context/WatchlistContext';
import { Movie } from '@/types';
import { Film, Heart, Plus } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getMovieDetails } from '@/lib/tmdb';
import { tmdbDetailsToMovie } from '@/lib/tmdbMappers';

export default function WatchlistPage() {
    const { watchlist } = useWatchlist();
    const [movies, setMovies] = useState<Movie[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Fetch watchlist movies details
    useEffect(() => {
        const fetchWatchlistMovies = async () => {
            setIsLoading(true);
            try {
                // If watchlist is empty, just plain return
                if (watchlist.length === 0) {
                    setMovies([]);
                    setIsLoading(false);
                    return;
                }

                // Fetch details for each movie ID in watchlist
                const moviePromises = watchlist.map(id => getMovieDetails(parseInt(id)));
                const movieDetails = await Promise.all(moviePromises);

                // Filter out nulls and convert
                const validMovies = movieDetails
                    .filter(detail => detail !== null)
                    .map(detail => tmdbDetailsToMovie(detail!));

                setMovies(validMovies);
            } catch (error) {
                console.error("Error fetching watchlist:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchWatchlistMovies();
    }, [watchlist]);

    return (
        <main className="min-h-screen bg-dark-bg overflow-x-hidden">
            <Navbar />

            {/* Ambient Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-netflix-red/10 blur-[120px] rounded-full pointer-events-none opacity-40 z-0" />

            {/* Header Content Removed */}
            <div className="relative pt-32 pb-8 px-4 sm:px-6 lg:px-8">
                {/* Background Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[400px] bg-netflix-red/5 blur-[120px] rounded-full pointer-events-none opacity-30" />
            </div>

            {/* Content - Constrained Width */}
            <div className="relative z-10 pb-20 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto min-h-[50vh]">

                {isLoading ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="aspect-[2/3] rounded-xl bg-white/5 animate-pulse" />
                        ))}
                    </div>
                ) : movies.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col items-center justify-center py-20 text-center"
                    >
                        <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6 ring-1 ring-white/10 shadow-2xl">
                            <Plus size={40} className="text-text-muted" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-3">
                            Your list is empty
                        </h2>
                        <p className="text-text-secondary text-lg mb-8 max-w-md mx-auto leading-relaxed">
                            Movies you add to your watchlist will appear here. <br />
                            Find something you like and tap the <span className="inline-block mx-1"><Plus size={16} className="inline text-netflix-red" /></span> button.
                        </p>
                        <Link href="/" className="btn-primary px-8 py-3 rounded-full shadow-lg shadow-netflix-red/20 hover:shadow-netflix-red/40 transition-all">
                            Browse Movies
                        </Link>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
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
                )}
            </div>

            <Footer />
        </main>
    );
}
