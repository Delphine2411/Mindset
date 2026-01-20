"use client";

import React from 'react';
import Image from 'next/image';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

const Footer = () => {

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 px-4 mt-auto">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <div className="flex items-center space-x-2">
                            <Image src="/logoblanc.png" alt="Mindset TIC Logo" width={150} height={40} className="w-auto h-10" />
                        </div>
                        <p className="text-slate-400 max-w-xs mx-auto md:mx-0">
                            &quot;L&apos;innovation digitale au service de votre performance.&quot;
                        </p>
                        {/* <div className="flex space-x-4">
                            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>*/}
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">Navigation</h4>
                        <ul className="space-y-4 font-medium">
                            {[
                                { name: 'Accueil', href: '/' },
                                { name: 'Services', href: '/#services' },
                                { name: 'À propos', href: '/apropos' },
                                { name: 'Contact', href: '/contact' }
                            ].map((item) => (
                                <li key={item.name}>
                                    <a href={item.href} className="hover:text-blue-400 transition-colors flex items-center gap-2 group text-slate-400">
                                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">Services</h4>
                        <ul className="space-y-4 text-slate-400 font-medium">
                            <li>Digital Marketing</li>
                            <li>Web Development</li>
                            <li>Graphic Design</li>
                            <li>3D Fabrication</li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">Contact</h4>
                        <div className="space-y-4">
                            <a href="tel:+2290140341969" className="flex items-center gap-4 hover:text-blue-400 transition-colors group">
                                <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-blue-600/20">
                                    <Phone size={18} className="text-blue-500" />
                                </div>
                                <span>+229 01 40 34 19 69</span>
                            </a>
                            <a href="mailto:mindsettic25@gmail.com" className="flex items-center gap-4 hover:text-blue-400 transition-colors group">
                                <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-blue-600/20">
                                    <Mail size={18} className="text-blue-500" />
                                </div>
                                <span className="break-all text-sm">mindsettic25@gmail.com</span>
                            </a>
                            <div className="flex items-center gap-4 group">
                                <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-blue-600/20">
                                    <MapPin size={18} className="text-blue-500" />
                                </div>
                                <span>Cotonou, Bénin</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-slate-500 text-sm font-medium">
                        &copy; {new Date().getFullYear()} MindSet TIC. Tous droits réservés.
                    </p>
                    <button
                        onClick={scrollToTop}
                        className="p-3 bg-[#0a75c0ff] text-white rounded-full hover:bg-[#0a75c0ff] shadow-lg hover:shadow-blue-500/20 transition-all active:scale-95 group"
                    >
                        <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
