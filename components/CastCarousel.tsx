'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CastMember } from '@/types';
import { User } from 'lucide-react';

interface CastCarouselProps {
    cast: CastMember[];
}

const CastCarousel: React.FC<CastCarouselProps> = ({ cast }) => {
    if (!cast || cast.length === 0) return null;

    return (
        <div className="py-6">
            <h3 className="text-white font-semibold mb-4 text-xl flex items-center">
                Top Cast <span className="ml-2 text-text-secondary text-base font-normal">({cast.length})</span>
            </h3>

            <div className="relative group">
                {/* Gradient Masks for Overflow Indication */}
                <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-dark-bg to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-dark-bg to-transparent z-10 pointer-events-none" />

                <div className="flex overflow-x-auto gap-4 pb-6 pt-2 px-1 scrollbar-hide snap-x">
                    {cast.map((member, index) => (
                        <motion.div
                            key={`${member.id}-${index}`}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex-shrink-0 w-32 md:w-36 snap-start"
                        >
                            <div className="bg-dark-bg-secondary/50 rounded-xl overflow-hidden border border-white/5 hover:border-netflix-red/30 transition-all duration-300 hover:shadow-lg hover:shadow-netflix-red/10 group/card">
                                {/* Image */}
                                <div className="aspect-[2/3] w-full relative overflow-hidden bg-zinc-800">
                                    {member.profileUrl && !member.profileUrl.includes('no-image') ? (
                                        <img
                                            src={member.profileUrl}
                                            alt={member.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-110"
                                            loading="lazy"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-zinc-600">
                                            <User size={32} />
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
                                </div>

                                {/* Info */}
                                <div className="p-3">
                                    <h4 className="text-white font-medium text-sm line-clamp-2 leading-tight mb-1">
                                        {member.name}
                                    </h4>
                                    <p className="text-text-muted text-xs line-clamp-1">
                                        {member.character}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CastCarousel;
