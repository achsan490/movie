'use client';

import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Movie } from '@/types';
import MovieCard from './MovieCard';

interface MovieRowProps {
    title: string;
    movies: Movie[];
}

const MovieRow: React.FC<MovieRowProps> = ({ title, movies }) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
            const newScrollLeft =
                direction === 'left'
                    ? scrollContainerRef.current.scrollLeft - scrollAmount
                    : scrollContainerRef.current.scrollLeft + scrollAmount;

            scrollContainerRef.current.scrollTo({
                left: newScrollLeft,
                behavior: 'smooth',
            });
        }
    };

    const handleScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
        }
    };

    if (!movies || movies.length === 0) return null;

    return (
        <div className="relative group mb-10 md:mb-16 z-10">
            {/* Title */}
            <h2 className="text-xl md:text-3xl font-bold text-white mb-6 px-4 md:px-12 flex items-center gap-2 brand-font">
                <span className="w-1.5 h-6 md:h-8 bg-primary-red rounded-full shadow-[0_0_10px_#e50914]" />
                {title}
            </h2>

            {/* Scroll Container */}
            <div className="relative group/carousel">
                {/* Left Arrow */}
                <div className={`hidden md:flex absolute left-0 top-0 bottom-0 z-20 w-16 bg-gradient-to-r from-bg-void via-bg-void/80 to-transparent items-center justify-center transition-opacity duration-300 ${showLeftArrow ? 'opacity-0 group-hover/carousel:opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    <button
                        onClick={() => scroll('left')}
                        className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-primary-red hover:border-primary-red transition-all"
                        aria-label="Scroll left"
                    >
                        <ChevronLeft size={28} color="white" />
                    </button>
                </div>

                {/* Right Arrow */}
                <div className={`hidden md:flex absolute right-0 top-0 bottom-0 z-20 w-16 bg-gradient-to-l from-bg-void via-bg-void/80 to-transparent items-center justify-center transition-opacity duration-300 ${showRightArrow ? 'opacity-0 group-hover/carousel:opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    <button
                        onClick={() => scroll('right')}
                        className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-primary-red hover:border-primary-red transition-all"
                        aria-label="Scroll right"
                    >
                        <ChevronRight size={28} color="white" />
                    </button>
                </div>

                {/* Movies Container */}
                <div
                    ref={scrollContainerRef}
                    onScroll={handleScroll}
                    className="flex gap-4 md:gap-6 px-4 md:px-12 overflow-x-auto hide-scrollbar scroll-smooth pb-8 pt-4 w-full"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {movies.map((movie, index) => (
                        <div key={movie.id} className="first:pl-0 last:pr-12">
                            <MovieCard movie={movie} index={index} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MovieRow;
