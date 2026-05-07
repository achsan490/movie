'use client';

import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube, Film, Mail, ArrowRight, Github, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
    const footerLinks = [
        {
            title: 'Universe',
            links: [
                { name: 'Movies', href: '/movies' },
                { name: 'TV Shows', href: '/series' },
                { name: 'Watchlist', href: '/watchlist' },
                { name: 'Trending', href: '#' },
            ],
        },
        {
            title: 'Information',
            links: [
                { name: 'About san project', href: '#' },
                { name: 'Careers', href: '#' },
                { name: 'Press Kit', href: '#' },
                { name: 'Partners', href: '#' },
            ],
        },
        {
            title: 'Support',
            links: [
                { name: 'Help Center', href: '#' },
                { name: 'Privacy', href: '#' },
                { name: 'Terms', href: '#' },
                { name: 'Contact', href: '#' },
            ],
        },
    ];

    const socialLinks = [
        { icon: Facebook, href: '#', label: 'Facebook' },
        { icon: Twitter, href: '#', label: 'Twitter' },
        { icon: Instagram, href: '#', label: 'Instagram' },
        { icon: Github, href: '#', label: 'GitHub' },
    ];

    return (
        <footer className="relative bg-bg-void pt-32 pb-16 overflow-hidden">
            {/* Architectural Accent Line */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-red/50 to-transparent" />
            
            {/* Dynamic Background Elements */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary-red/5 blur-[150px] rounded-full -z-10 animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-red-900/5 blur-[120px] rounded-full -z-10" />

            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                
                {/* Top Section: Hero Statement */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-24 items-end">
                    <div className="flex flex-col gap-8">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary-red flex items-center justify-center shadow-[0_0_25px_rgba(229,9,20,0.4)]">
                                <Film size={22} className="text-white" />
                            </div>
                            <span className="text-sm font-black uppercase tracking-[0.4em] text-primary-red">
                                The Future of Cinema
                            </span>
                        </div>
                        <h2 className="text-5xl md:text-6xl font-black text-white leading-tight tracking-tighter">
                            Ready for your next <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-red to-red-400">
                                adventure?
                            </span>
                        </h2>
                    </div>
                    
                    <div className="flex flex-col gap-8">
                        <p className="text-text-secondary text-xl font-medium leading-relaxed">
                            Join thousands of movie enthusiasts and start your cinematic journey today with <span className="text-white font-bold italic">san project</span>.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <motion.button 
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-4 bg-primary-red text-white rounded-2xl font-black uppercase tracking-widest text-xs flex items-center gap-3 shadow-xl shadow-primary-red/20"
                            >
                                Get Started <ArrowRight size={16} />
                            </motion.button>
                            <div className="flex items-center gap-2">
                                {socialLinks.map((social) => (
                                    <motion.a
                                        key={social.label}
                                        href={social.href}
                                        whileHover={{ y: -5, backgroundColor: 'rgba(255,255,255,0.1)' }}
                                        className="w-12 h-12 flex items-center justify-center rounded-2xl border border-white/5 bg-white/5 text-white transition-all"
                                    >
                                        <social.icon size={20} />
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Middle Section: Links Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 py-16 border-y border-white/5">
                    <div className="col-span-2 flex flex-col gap-8">
                        <div className="flex flex-col -space-y-1">
                            <span className="text-4xl brand-font font-black tracking-tighter text-white">
                                SAN <span className="text-primary-red italic">PROJECT</span>
                            </span>
                            <span className="text-xs font-bold tracking-[0.5em] text-text-muted uppercase">
                                Cinematic Experience
                            </span>
                        </div>
                        <p className="text-text-muted max-w-xs text-sm leading-relaxed">
                            Crafting high-end digital experiences for the modern movie enthusiast. Explore the void of cinema.
                        </p>
                    </div>

                    {footerLinks.map((section) => (
                        <div key={section.title} className="flex flex-col gap-6">
                            <h3 className="text-white font-black text-xs uppercase tracking-[0.2em]">
                                {section.title}
                            </h3>
                            <ul className="flex flex-col gap-4">
                                {section.links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-text-muted hover:text-white transition-all duration-300 text-sm font-bold flex items-center group"
                                        >
                                            <ChevronRight size={14} className="mr-0 w-0 opacity-0 group-hover:mr-2 group-hover:w-3 group-hover:opacity-100 text-primary-red transition-all" />
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Section: Copyright & Meta */}
                <div className="pt-12 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-text-muted text-xs font-bold uppercase tracking-widest">
                        <span>© {new Date().getFullYear()} san project</span>
                        <div className="hidden md:block w-1 h-1 bg-white/20 rounded-full" />
                        <span className="text-white/40 italic">All Rights Reserved</span>
                    </div>
                    
                    <div className="flex items-center gap-6">
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted px-3 py-1 bg-white/5 rounded-full border border-white/5">
                            Status: <span className="text-green-500">Live</span>
                        </span>
                        <div className="w-10 h-[1px] bg-white/10" />
                        <span className="text-[10px] font-black text-text-muted">Built with Excellence</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
