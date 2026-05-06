'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface PageHeaderProps {
    icon: LucideIcon;
    title: string;
    subtitle?: string;
    gradient?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
    icon: Icon,
    title,
    subtitle,
    gradient = 'from-netflix-red via-red-600 to-red-800'
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative mb-12 overflow-hidden rounded-2xl p-8 md:p-10"
            style={{
                background: 'linear-gradient(135deg, rgba(229,9,20,0.1) 0%, rgba(0,0,0,0.3) 100%)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(229,9,20,0.2)'
            }}
        >
            {/* Animated Background Gradient */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className={`absolute -top-20 -right-20 w-96 h-96 bg-gradient-to-br ${gradient} opacity-20 blur-3xl rounded-full`}
            />

            {/* Content */}
            <div className="relative flex items-center space-x-4 md:space-x-6">
                {/* Animated Icon */}
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 15,
                        delay: 0.2
                    }}
                    whileHover={{
                        scale: 1.15,
                        rotate: [0, -10, 10, -10, 0],
                        transition: { duration: 0.5 }
                    }}
                    className="relative"
                >
                    <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-2xl`}>
                        <Icon size={32} className="text-white md:w-10 md:h-10" strokeWidth={2.5} />
                    </div>
                    <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${gradient} blur-xl`}
                    />
                </motion.div>

                {/* Text Content */}
                <div className="flex-1">
                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-4xl md:text-6xl font-black text-white mb-2 tracking-tight"
                        style={{
                            textShadow: '0 4px 20px rgba(0,0,0,0.8), 0 0 40px rgba(229,9,20,0.5)'
                        }}
                    >
                        {title}
                    </motion.h1>

                    {subtitle && (
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="text-text-secondary text-lg md:text-xl font-medium"
                        >
                            {subtitle}
                        </motion.p>
                    )}
                </div>
            </div>

            {/* Bottom Accent Line */}
            <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient} origin-left`}
            />
        </motion.div>
    );
};

export default PageHeader;
