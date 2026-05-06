'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Info, Volume2, VolumeX, Star, Calendar, Clock } from 'lucide-react';
import { Movie } from '@/types';

interface HeroBannerProps {
    movies: Movie[];
}

const HeroBanner: React.FC<HeroBannerProps> = ({ movies }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isMuted, setIsMuted] = useState(true);
    const currentMovie = movies[currentIndex];

    // Auto-rotate logic
    useEffect(() => {
        if (movies.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % movies.length);
        }, 10000);
        return () => clearInterval(interval);
    }, [movies.length]);

    if (!currentMovie) return null;

    return (
        <div className="relative h-[85vh] md:h-screen w-full overflow-hidden">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentMovie.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2 }}
                    className="absolute inset-0"
                >
                    {/* Background Backdrop */}
                    <div className="absolute inset-0 transform scale-105 animate-[kenburns_20s_infinite_alternate]">
                        <img
                            src={currentMovie.backdropUrl}
                            alt={currentMovie.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = `https://via.placeholder.com/1920x1080/030305/ffffff?text=${encodeURIComponent(currentMovie.title)}`;
                            }}
                        />
                    </div>

                    {/* Cinematic Gradients */}
                    <div className="absolute inset-0 bg-gradient-to-r from-bg-void via-bg-void/60 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-void via-bg-void/40 to-transparent" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(3,3,5,0.4)_100%)]" />

                    {/* Content Container */}
                    <div className="relative h-full flex items-center">
                        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                                className="max-w-3xl"
                            >
                                {/* Badge / Category */}
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="px-3 py-1 rounded-full bg-primary-red/20 border border-primary-red/30 text-primary-red text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                                        Featured
                                    </span>
                                    {currentMovie.genres.slice(0, 2).map((genre) => (
                                        <span key={genre} className="px-3 py-1 rounded-full bg-white/10 text-white/80 text-xs font-medium backdrop-blur-md border border-white/5">
                                            {genre}
                                        </span>
                                    ))}
                                </div>

                                {/* Title */}
                                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-[0.9] brand-font tracking-tight drop-shadow-[0_0_25px_rgba(0,0,0,0.5)]">
                                    {currentMovie.title}
                                </h1>

                                {/* Meta Info */}
                                <div className="flex items-center gap-6 mb-8 text-white/90">
                                    <div className="flex items-center gap-2">
                                        <Star className="text-primary-red" fill="currentColor" size={20} />
                                        <span className="text-xl font-bold">{currentMovie.rating.toFixed(1)}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm md:text-base text-gray-300">
                                        <Calendar size={18} />
                                        <span>{currentMovie.year}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm md:text-base text-gray-300">
                                        <Clock size={18} />
                                        <span>{currentMovie.duration || '2h 14m'}</span>
                                    </div>
                                    <div className="px-2 py-0.5 border border-white/30 rounded text-xs font-bold text-gray-300">
                                        4K HDR
                                    </div>
                                </div>

                                {/* Synopsis */}
                                <p className="text-lg md:text-xl text-gray-300 mb-10 line-clamp-3 leading-relaxed max-w-2xl drop-shadow-md">
                                    {currentMovie.longDescription || currentMovie.description}
                                </p>

                                {/* Buttons */}
                                <div className="flex flex-wrap items-center gap-4">
                                    <Link
                                        href={`/watch/${currentMovie.id}`}
                                        className="group relative px-8 py-4 bg-primary-red text-white font-bold rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_rgba(229,9,20,0.4)]"
                                    >
                                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                                        <div className="relative flex items-center gap-3">
                                            <Play size={24} fill="currentColor" />
                                            <span className="text-lg">Watch Now</span>
                                        </div>
                                    </Link>

                                    <Link
                                        href={`/movie/${currentMovie.id}`}
                                        className="px-8 py-4 bg-white/10 text-white font-bold rounded-xl backdrop-blur-md border border-white/10 hover:bg-white/20 transition-all duration-300 flex items-center gap-3 group"
                                    >
                                        <Info size={24} className="group-hover:rotate-12 transition-transform" />
                                        <span className="text-lg">More Details</span>
                                    </Link>

                                    <button
                                        onClick={() => setIsMuted(!isMuted)}
                                        className="w-14 h-14 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all backdrop-blur-sm"
                                    >
                                        {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Indicators */}
                    <div className="absolute bottom-10 right-10 flex gap-3 z-20">
                        {movies.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`h-1.5 rounded-full transition-all duration-500 ${index === currentIndex
                                    ? 'w-8 bg-primary-red shadow-[0_0_10px_rgba(229,9,20,0.6)]'
                                    : 'w-2 bg-white/20 hover:bg-white/40'
                                    }`}
                            />
                        ))}
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Bottom Fade to Content */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-void to-transparent pointer-events-none" />
        </div>
    );
};

export default HeroBanner;
