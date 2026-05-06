'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, Plus, Check, Info, Star } from 'lucide-react';
import { Movie } from '@/types';
import { useWatchlist } from '@/context/WatchlistContext';

interface MovieCardProps {
    movie: Movie;
    index?: number;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, index = 0 }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [showTrailer, setShowTrailer] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const { isInWatchlist, toggleWatchlist } = useWatchlist();
    const inWatchlist = isInWatchlist(movie.id);

    useEffect(() => {
        return () => {
            if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        };
    }, []);

    const handleMouseEnter = () => {
        setIsHovered(true);
        hoverTimeoutRef.current = setTimeout(() => {
            setShowTrailer(true);
            if (videoRef.current) {
                videoRef.current.play().catch(() => { });
            }
        }, 800);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        setShowTrailer(false);
        if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    };

    const handleWatchlistClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWatchlist(movie.id);
    };

    const handleCardClick = () => {
        window.location.href = `/movie/${movie.id}`;
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
            className="relative group w-[200px] sm:w-[240px] md:w-[260px] flex-shrink-0 cursor-pointer perspective-1000"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleCardClick}
        >
            <motion.div
                whileHover={{ scale: 1.05, y: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative aspect-[2/3] rounded-3xl overflow-hidden bg-bg-panel shadow-xl ring-1 ring-white/10 group-hover:ring-primary-red/50 group-hover:shadow-[0_0_30px_rgba(255,10,22,0.4)] transition-all duration-500"
            >
                {/* Image */}
                <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ${isHovered ? 'scale-110 brightness-50 blur-[2px]' : 'scale-100'}`}
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://via.placeholder.com/280x420/1a1a1a/ffffff?text=${encodeURIComponent(movie.title)}`;
                    }}
                />

                {/* Trailer Layer */}
                <div className={`absolute inset-0 transition-opacity duration-500 ${showTrailer ? 'opacity-100' : 'opacity-0'}`}>
                    {movie.trailerUrl && (
                        <video
                            ref={videoRef}
                            src={movie.trailerUrl}
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover"
                        />
                    )}
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Content Overlay */}
                <div className={`absolute inset-0 p-5 flex flex-col justify-end transition-all duration-300 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0'}`}>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white leading-tight mb-2 drop-shadow-md font-brand transform transition-transform duration-300 group-hover:scale-105 origin-left">
                        {movie.title}
                    </h3>

                    {/* Metadata */}
                    <div className="flex items-center gap-3 text-xs font-semibold text-gray-300 mb-4">
                        <span className="flex items-center gap-1 text-green-400">
                            <Star size={12} fill="currentColor" /> {movie.rating.toFixed(1)}
                        </span>
                        <span>•</span>
                        <span>{movie.year}</span>
                    </div>

                    {/* Genre Pills */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {movie.genres.slice(0, 2).map((g) => (
                            <span key={g} className="px-2 py-1 rounded-md bg-white/10 text-[10px] font-medium text-white backdrop-blur-md border border-white/5">
                                {g}
                            </span>
                        ))}
                    </div>

                    {/* Action Bar */}
                    <div className="flex items-center gap-3 mt-auto">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => { e.stopPropagation(); window.location.href = `/watch/${movie.id}`; }}
                            className="w-10 h-10 rounded-full bg-primary-red flex items-center justify-center text-white shadow-lg shadow-red-600/30 hover:shadow-red-600/50 transition-all border border-white/10"
                        >
                            <Play size={18} fill="currentColor" />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={handleWatchlistClick}
                            className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md border transition-all ${inWatchlist ? 'bg-green-500 text-white border-green-400' : 'bg-white/10 text-white border-white/20 hover:bg-white/20'}`}
                        >
                            {inWatchlist ? <Check size={18} /> : <Plus size={18} />}
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => { e.stopPropagation(); window.location.href = `/movie/${movie.id}`; }}
                            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white backdrop-blur-md border border-white/20 hover:bg-white/20 ml-auto"
                        >
                            <Info size={18} />
                        </motion.button>
                    </div>
                </div>

                {/* Rating Badge (Non-Hover State) */}
                <div className={`absolute top-3 right-3 px-2 py-1 rounded-lg bg-black/40 backdrop-blur-md border border-white/10 flex items-center gap-1 transition-opacity duration-300 ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
                    <Star size={10} className="text-yellow-400" fill="currentColor" />
                    <span className="text-xs font-bold text-white">{movie.rating.toFixed(1)}</span>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default MovieCard;
