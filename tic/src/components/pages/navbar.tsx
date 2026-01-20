"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);

            if (pathname === '/') {
                const sections = ['accueil', 'services'];
                const scrollPosition = window.scrollY + 100;

                let currentSection = '';
                for (const section of sections) {
                    const element = document.getElementById(section);
                    if (element) {
                        const top = element.offsetTop;
                        const height = element.offsetHeight;
                        if (scrollPosition >= top && scrollPosition < top + height) {
                            currentSection = section;
                        }
                    }
                }
                setActiveSection(currentSection);
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Initial check
        return () => window.removeEventListener('scroll', handleScroll);
    }, [pathname]);

    interface NavLink {
        name: string;
        href: string;
        id: string;
        path: string;
    }

    const navLinks: NavLink[] = [
        { name: 'Accueil', href: '/', id: 'accueil', path: '/' },
        { name: 'Services', href: '/#services', id: 'services', path: '/' },
        { name: 'À propos', href: '/apropos', id: 'apropos', path: '/apropos' },
        { name: 'Contact', href: '/contact', id: 'contact', path: '/contact' }
    ];

    const isLinkActive = (link: NavLink) => {
        if (pathname === link.path) {
            if (link.path === '/') {
                return activeSection === link.id || (link.id === 'accueil' && activeSection === '');
            }
            return true;
        }
        return false;
    };

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled || pathname !== '/' || mobileMenuOpen ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2 group cursor-pointer">
                        <Image src="/logo.png" alt="logo" width={240} height={60} className='w-60 h-auto' priority />
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center bg-slate-900/5 backdrop-blur-sm px-2 py-1 rounded-2xl border border-white/10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`px-5 py-2 rounded-xl text-sm font-bold transition-all relative group ${isLinkActive(link)
                                    ? (scrolled || pathname !== '/' ? 'text-blue-600 bg-blue-50' : 'text-blue-400 bg-white/10')
                                    : (scrolled || pathname !== '/' ? 'text-slate-700 hover:text-blue-600' : 'text-white/80 hover:text-white')
                                    }`}
                            >
                                {link.name}
                                {isLinkActive(link) && (
                                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-current rounded-full"></span>
                                )}
                            </Link>
                        ))}
                        <Link
                            href="/contact"
                            className="ml-4 px-6 py-2 bg-[#FF6A2D] text-white rounded-xl text-sm font-bold hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-1 active:translate-y-0"
                        >
                            Démarrer →
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className={`md:hidden p-2 rounded-xl transition-colors ${scrolled || pathname !== '/' || mobileMenuOpen ? 'text-slate-900 hover:bg-slate-100' : 'text-white hover:bg-white/10'}`}
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`fixed inset-0 bg-white backdrop-blur-md z-40 transition-opacity duration-300 md:hidden ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={() => setMobileMenuOpen(false)}>
                <div className={`absolute top-0 right-0 h-full w-4/5 max-w-sm bg-white shadow-2xl p-8 transform transition-transform duration-500 ease-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`} onClick={e => e.stopPropagation()}>
                    <div className="flex justify-between items-center mb-12">
                        <span className="text-2xl font-bold text-slate-900">Navigation</span>
                        <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-slate-500"><X /></button>
                    </div>
                    <div className="flex flex-col space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`px-6 py-4 rounded-2xl text-xl font-bold transition-all flex justify-between items-center group ${isLinkActive(link) ? 'bg-[#0a75c0ff]/10 text-[#0a75c0ff]' : 'text-slate-800 hover:bg-slate-50'
                                    }`}
                            >
                                {link.name}
                                <span className={isLinkActive(link) ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-2 transition-all'}>→</span>
                            </Link>
                        ))}
                    </div>
                    <div className="mt-12">
                        <Link
                            href="/contact"
                            onClick={() => setMobileMenuOpen(false)}
                            className="w-full block py-4 bg-[#0a75c0ff] text-white text-center rounded-2xl font-bold text-lg shadow-xl shadow-blue-600/20 active:scale-95 transition-all"
                        >
                            Parlons de votre projet
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
