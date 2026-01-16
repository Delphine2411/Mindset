"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight, Smartphone, Sparkles, Globe, Code } from 'lucide-react';
import Navbar from '../navbar';
import Services from '../services/service';
import Footer from '../footer';

interface FloatingLogoProps {
    onComplete: () => void;
}

interface Particle {
    x: number;
    y: number;
    size: number;
    speedX: number;
    speedY: number;
    opacity: number;
}

const FloatingLogo: React.FC<FloatingLogoProps> = ({ onComplete }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [fadeOut, setFadeOut] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        let animationId: number;
        let rotation = 0;
        let scale = 0;
        let opacity = 0;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles: Particle[] = [];
        for (let i = 0; i < 50; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5
            });
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Particules de fond
            particles.forEach(p => {
                ctx.fillStyle = `rgba(59, 130, 246, ${p.opacity})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();

                p.x += p.speedX;
                p.y += p.speedY;

                if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
                if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
            });

            // Animation de la feuille
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;

            ctx.save();
            ctx.translate(centerX, centerY);
            ctx.rotate(rotation);
            ctx.scale(scale, scale);
            ctx.globalAlpha = opacity;

            // Dessin de la feuille
            ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
            ctx.strokeStyle = '#3b82f6';
            ctx.lineWidth = 3;
            ctx.shadowColor = 'rgba(59, 130, 246, 0.5)';
            ctx.shadowBlur = 20;

            ctx.beginPath();
            ctx.moveTo(0, -150);
            ctx.bezierCurveTo(60, -120, 80, -60, 80, 0);
            ctx.bezierCurveTo(80, 60, 60, 120, 0, 150);
            ctx.bezierCurveTo(-60, 120, -80, 60, -80, 0);
            ctx.bezierCurveTo(-80, -60, -60, -120, 0, -150);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Nervure centrale
            ctx.strokeStyle = '#3b82f6';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, -150);
            ctx.lineTo(0, 150);
            ctx.stroke();

            ctx.restore();

            // Animation des valeurs
            if (scale < 1) {
                scale += 0.01;
                opacity += 0.02;
            }
            rotation += 0.005;

            if (scale >= 1 && !fadeOut) {
                setTimeout(() => setFadeOut(true), 2000);
            }

            if (fadeOut) {
                opacity -= 0.03;
                if (opacity <= 0) {
                    cancelAnimationFrame(animationId);
                    onComplete();
                    return;
                }
            }

            animationId = requestAnimationFrame(animate);
        };

        animate();

        return () => cancelAnimationFrame(animationId);
    }, [fadeOut, onComplete]);

    return (
        <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center z-50">
            <canvas ref={canvasRef} className="absolute inset-0" />
            <div className="relative z-10 text-center" style={{ opacity: fadeOut ? 0 : 1, transition: 'opacity 0.5s' }}>
                <div className="text-6xl font-bold text-white mb-4 tracking-wider">
                    <img src="/logo.png" alt="" className='w-full' />
                </div>
                <p className="text-xl text-blue-200 italic">« L’innovation digitale au service de votre performance. »</p>
            </div>
        </div>
    );
};

const TechSchema = () => {
    return (
        <div className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
            {/* Main Glow Background */}
            <div className="absolute w-[80%] h-[80%] bg-blue-500/10 rounded-full blur-[100px] animate-pulse"></div>

            {/* Web Mesh Network */}
            <svg className="absolute inset-0 w-full h-full opacity-40 pointer-events-none" viewBox="0 0 400 400">
                <defs>
                    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                        <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path d="M50,100 L200,50 L350,100 L350,300 L200,350 L50,300 Z" fill="none" stroke="url(#lineGrad)" strokeWidth="0.5" className="animate-[dash_10s_linear_infinite]" strokeDasharray="10 5" />
                <line x1="50" y1="100" x2="350" y2="300" stroke="url(#lineGrad)" strokeWidth="0.5" opacity="1.5" />
                <line x1="350" y1="100" x2="50" y2="300" stroke="url(#lineGrad)" strokeWidth="0.5" opacity="1.5" />
            </svg>

            {/* Orbital Rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="absolute w-[420px] h-[420px] border border-blue-500/20 rounded-full border-dashed animate-[spin_30s_linear_infinite]"></div>
                <div className="absolute w-[350px] h-[350px] border border-cyan-500/20 rounded-full animate-[spin_20s_linear_infinite_reverse]"></div>
            </div>

            {/* Floating Code Tags */}
            <div className="absolute inset-0 pointer-events-none font-mono text-blue-400/60 text-sm">
                <div className="absolute top-[10%] left-[20%] animate-float shadow-sm px-2 py-1 bg-white/5 rounded-md border border-white/10">{"</div>"}</div>
                <div className="absolute top-[20%] right-[15%] animate-float-delayed px-2 py-1 bg-white/5 rounded-md border border-white/10">{"</>"}</div>
                <div className="absolute bottom-[25%] left-[15%] animate-float px-2 py-1 bg-white/5 rounded-md border border-white/10">{"<>"}</div>
            </div>

            {/* Floating Icons (Web & Code) */}
            <div className="absolute top-[15%] right-[25%] animate-bounce-slow pointer-events-none">
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl">
                    <Globe className="w-8 h-8 text-cyan-400" />
                </div>
            </div>
            <div className="absolute bottom-[20%] right-[20%] animate-float-delayed pointer-events-none">
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl">
                    <Code className="w-8 h-8 text-blue-400" />
                </div>
            </div>

            {/* Floating Data Nodes */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1.5 h-1.5 bg-blue-400 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]"
                        style={{
                            top: `${15 + i * 15}%`,
                            left: `${10 + (i % 4) * 25}%`,
                            animation: `float ${4 + i}s ease-in-out infinite alternate`,
                            animationDelay: `${i * 0.7}s`
                        }}
                    ></div>
                ))}
            </div>

            {/* Central Device Container */}
            <div className="relative z-10 group">
                <div className="w-64 h-70 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-[3rem] backdrop-blur-xl border border-white/20 shadow-[0_0_50px_rgba(59,130,246,0.15)] flex items-center justify-center overflow-hidden transition-all duration-700 hover:scale-105 hover:border-blue-400/40">
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                    <div className="relative animate-bounce-slow">
                        <Smartphone className="w-32 h-32 text-blue-300 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                        <div className="absolute -top-4 -right-4 bg-white/10 backdrop-blur-md p-2 rounded-xl border border-white/20">
                            <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
                        </div>
                        <div className="absolute -bottom-4 -left-4 bg-white/10 backdrop-blur-md p-2 rounded-xl border border-white/20">
                            <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
                        </div>
                    </div>

                    <div className="absolute left-0 right-0 h-[2px] bg-white blur-[1px] top-0 animate-[scan_4s_linear_infinite]"></div>
                </div>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 h-4 bg-blue-900/40 blur-xl rounded-full"></div>
            </div>

            <style jsx global>{`
                @keyframes float {
                    0% { transform: translate(0, 0); opacity: 0.5; }
                    100% { transform: translate(15px, -15px); opacity: 0.9; }
                }
                .animate-float {
                    animation: float 5s ease-in-out infinite alternate;
                }
                .animate-float-delayed {
                    animation: float 7s ease-in-out infinite alternate-reverse;
                    animation-delay: 2s;
                }
                @keyframes scan {
                    0% { top: 0%; opacity: 0; }
                    10% { opacity: 0.8; }
                    90% { opacity: 0.8; }
                    100% { top: 100%; opacity: 0; }
                }
                @keyframes dash {
                    to { stroke-dashoffset: 100; }
                }
                .animate-bounce-slow {
                    animation: bounce-slow 4s ease-in-out infinite;
                }
                @keyframes bounce-slow {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-12px); }
                }
            `}</style>
        </div>
    );
};

const Portfolio = () => {
    const [showIntro, setShowIntro] = useState(true);

    if (showIntro) {
        return <FloatingLogo onComplete={() => setShowIntro(false)} />;
    }

    return (
        <div className="min-h-screen bg-slate-50 ">
            <Navbar />

            {/* Hero Section */}
            <section id="accueil" className="pt-32 pb-20 lg:px-10 px-4 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white mx-auto ">
                <div className="max-w-7xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-blue-300 font-bold text-sm tracking-widest uppercase animate-fade-up">
                        <Sparkles size={16} /> Innovation & Qualité
                    </div>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h1 className="text-5xl md:text-6xl font-bold leading-tight animate-fade-up" style={{ animationDelay: '0.1s' }}>
                                Transformez votre <span className="text-blue-400">vision digitale</span> en réalité
                            </h1>
                            <p className="text-xl text-blue-100 animate-fade-up" style={{ animationDelay: '0.2s' }}>
                                Expertise en développement web, mobile et accompagnement numérique pour votre réussite
                            </p>
                            <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
                                <a href="#services" className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center gap-2">
                                    Nos services <ChevronRight className="w-5 h-5" />
                                </a>
                                <a href="/contact" className="border-2 border-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg font-semibold transition-all">
                                    Contactez-nous
                                </a>
                            </div>
                        </div>
                        <div className="relative animate-fade-in-right" style={{ animationDelay: '0.4s' }}>
                            <TechSchema />
                        </div>
                    </div>
                </div>
                <style jsx global>{`
                    @keyframes fade-up {
                        from { opacity: 0; transform: translateY(30px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    @keyframes fade-in-right {
                        from { opacity: 0; transform: translateX(40px); }
                        to { opacity: 1; transform: translateX(0); }
                    }
                    .animate-fade-up {
                        opacity: 0;
                        animation: fade-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    }
                    .animate-fade-in-right {
                        opacity: 0;
                        animation: fade-in-right 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    }
                `}</style>
            </section>

            <Services />
            <Footer />
        </div>
    );
};

export default Portfolio;