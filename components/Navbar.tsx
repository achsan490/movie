'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, Bell, Menu, X, Film, User, Compass, PlayCircle, Grid } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/movies?q=${encodeURIComponent(searchQuery)}`);
            setSearchOpen(false);
        }
    };

    const navLinks = [
        { name: 'Home', href: '/', icon: Film },
        { name: 'Movies', href: '/movies', icon: PlayCircle },
        { name: 'Series', href: '/series', icon: Grid },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 flex justify-center ${scrolled
                    ? 'pt-4' // Add top spacing for floating effect
                    : 'pt-0'
                    }`}
            >
                <div
                    className={`transition-all duration-500 ease-in-out px-4 md:px-6 flex items-center justify-between mx-auto ${scrolled
                        ? 'w-[95%] md:w-[85%] lg:w-[1200px] h-16 rounded-full glass-island shadow-2xl mt-2'
                        : 'w-full h-20 bg-gradient-to-b from-black/80 to-transparent'
                        }`}
                >
                    {/* LEFT — LOGO */}
                    <Link href="/" className="flex items-center gap-3 z-20 shrink-0 group pl-2">
                        <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary-red to-red-900 shadow-lg group-hover:scale-110 transition-all duration-500">
                            <Film size={22} className="text-white relative z-10" strokeWidth={2.5} />
                            <div className="absolute inset-0 bg-primary-red blur-lg opacity-40 group-hover:opacity-60 transition-opacity" />
                        </div>
                        <span className={`text-2xl brand-font font-extrabold tracking-tight ${scrolled ? 'text-white' : 'text-white drop-shadow-md'}`}>
                            CINE<span className="text-primary-red">STREAM</span>
                        </span>
                    </Link>

                    {/* CENTER — NAVIGATION (DESKTOP) */}
                    <div className="hidden md:flex items-center gap-1 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`relative px-6 py-2.5 rounded-full flex items-center gap-3 text-base md:text-lg font-black transition-all duration-300 group overflow-hidden ${isActive ? 'text-white' : 'text-text-secondary hover:text-white'
                                        }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="navTab"
                                            className="absolute inset-0 bg-white/10 rounded-full"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    <span className="relative z-10">{link.name}</span>
                                    {isActive && <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary-red rounded-full shadow-[0_0_8px_rgba(229,9,20,0.8)]" />}
                                </Link>
                            );
                        })}
                    </div>

                    {/* RIGHT — TOOLS */}
                    <div className="flex items-center gap-2 md:gap-4 z-20 shrink-0 pr-2">

                        {/* NOTIFICATION (Desktop) */}
                        <button className="hidden md:flex relative w-10 h-10 items-center justify-center rounded-full hover:bg-white/10 text-white transition-colors group">
                            <Bell size={22} strokeWidth={2} className="group-hover:animate-pulse" />
                            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary-red rounded-full shadow-[0_0_8px_#e50914]" />
                        </button>

                        {/* PROFILE */}
                        <Link href="/watchlist" className="shrink-0 ml-1">
                            <div className="w-10 h-10 rounded-full border-2 border-white/10 p-0.5 hover:border-primary-red transition-all duration-300 overflow-hidden shadow-lg shadow-black/50 hover:scale-110 active:scale-95 group">
                                <div className="w-full h-full rounded-full bg-gradient-to-tr from-gray-800 to-gray-700 flex items-center justify-center overflow-hidden">
                                    <User size={20} className="text-white/40 group-hover:text-white group-hover:scale-110 transition-all duration-300" />
                                </div>
                            </div>
                        </Link>

                        {/* MOBILE MENU TOGGLE */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 text-white hover:text-primary-red transition-colors"
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* MOBILE MENU OVERLAY */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 bg-bg-void/95 backdrop-blur-xl pt-24 px-6 md:hidden"
                    >
                        <div className="flex flex-col gap-4">
                            {navLinks.map((link, idx) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className={`flex items-center gap-4 text-2xl font-bold p-4 rounded-xl ${pathname === link.href ? 'bg-white/10 text-white' : 'text-text-secondary'
                                            }`}
                                    >
                                        <link.icon size={28} />
                                        {link.name}
                                    </motion.div>
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
