'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Film, Heart, Search, Play } from 'lucide-react';

interface HeroHeaderProps {
    iconName?: 'film' | 'heart' | 'search' | 'play';
    title: string;
    subtitle?: string;
    description?: string;
}

const iconMap = {
    film: Film,
    heart: Heart,
    search: Search,
    play: Play,
};

const HeroHeader: React.FC<HeroHeaderProps> = ({
    iconName = 'film',
    title,
    subtitle,
    description
}) => {
    const Icon = iconMap[iconName];
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mb-8 md:mb-12 overflow-hidden py-8 md:py-10"
        >
            {/* Animated Background Gradients */}
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    rotate: [0, 180, 0],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-gradient-to-br from-netflix-red via-red-600 to-red-900 opacity-10 blur-3xl rounded-full"
            />
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, -90, 0],
                }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-gradient-to-tr from-red-800 via-netflix-red to-red-600 opacity-10 blur-3xl rounded-full"
            />

            {/* Content */}
            <div className="relative flex flex-row items-center space-x-6 md:space-x-8">
                {/* Animated Icon */}
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 150,
                        damping: 12,
                        delay: 0.3
                    }}
                    whileHover={{
                        scale: 1.1,
                        rotate: [0, -15, 15, -15, 0],
                        transition: { duration: 0.6 }
                    }}
                    className="relative flex-shrink-0"
                >
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-netflix-red via-red-600 to-red-800 flex items-center justify-center shadow-2xl">
                        <Icon size={32} className="text-white md:w-10 md:h-10" strokeWidth={2.5} />
                    </div>
                    <motion.div
                        animate={{
                            scale: [1, 1.4, 1],
                            opacity: [0.4, 0.8, 0.4]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-netflix-red via-red-600 to-red-800 blur-2xl"
                    />
                </motion.div>

                {/* Text Content */}
                <div className="flex-1">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight leading-none"
                        style={{
                            textShadow: '0 6px 30px rgba(0,0,0,0.9), 0 0 60px rgba(229,9,20,0.6)'
                        }}
                    >
                        {title}
                    </motion.h1>

                    {subtitle && (
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                            className="text-base md:text-lg lg:text-xl text-white/90 font-semibold mb-2"
                        >
                            {subtitle}
                        </motion.p>
                    )}

                    {description && (
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="text-lg text-text-secondary max-w-3xl leading-relaxed"
                        >
                            {description}
                        </motion.p>
                    )}
                </div>
            </div>

            {/* Bottom Accent Line */}
            <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, delay: 0.7 }}
                className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-netflix-red via-red-600 to-red-800 origin-left"
            />

            {/* Decorative Particles */}
            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 3 + i,
                        repeat: Infinity,
                        delay: i * 0.5,
                    }}
                    className="absolute w-2 h-2 bg-netflix-red rounded-full blur-sm"
                    style={{
                        left: `${20 + i * 15}%`,
                        bottom: `${10 + i * 5}%`,
                    }}
                />
            ))}
        </motion.div>
    );
};

export default HeroHeader;
