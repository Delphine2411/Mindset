"use client";

import React from 'react';
import {
    Search,
    Palette,
    Code2,
    ShieldCheck,
    Send,
    ArrowRight
} from 'lucide-react';

const steps = [
    {
        icon: Search,
        title: "Analyse & Conseil",
        description: "Nous échangeons sur vos objectifs pour définir une stratégie numérique sur mesure.",
        color: "#0a75c0ff"
    },
    {
        icon: Palette,
        title: "Design UI/UX",
        description: "Création d'interfaces élégantes et intuitives centrées sur l'expérience utilisateur.",
        color: "#FF6A2D"
    },
    {
        icon: Code2,
        title: "Développement",
        description: "Intégration et programmation avec les technologies les plus performantes du marché.",
        color: "#00FF00"
    },
    {
        icon: ShieldCheck,
        title: "Contrôle Qualité",
        description: "Tests rigoureux pour garantir une performance optimale et une sécurité sans faille.",
        color: "#D3D3D3"
    },
    {
        icon: Send,
        title: "Déploiement",
        description: "Mise en production, accompagnement et suivi pour assurer le succès de votre projet.",
        color: "#0a75c0ff"
    }
];

const Process = () => {
    const sectionRef = React.useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = React.useState(false);

    React.useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="py-24 px-4 lg:px-10 bg-white relative overflow-hidden"
        >
            <div className="max-w-7xl mx-auto">
                <div className={`text-center mb-20 space-y-4 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-[#0a75c0ff] font-bold text-sm tracking-widest uppercase mb-4">
                        Méthodologie
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                        Notre processus de <span className="text-[#0a75c0ff]">Création</span>
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        De la conception à la réalisation, nous suivons une approche structurée pour garantir l&apos;excellence technique et fonctionnelle.
                    </p>
                </div>

                <div className="relative">
                    {/* Connection Line (Desktop) */}
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 hidden lg:block"></div>

                    <div className="grid lg:grid-cols-5 gap-8 relative z-10">
                        {steps.map((step, idx) => (
                            <div
                                key={idx}
                                className={`group relative ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}
                                style={{ animationDelay: `${idx * 0.15}s` }}
                            >
                                <div className="flex flex-col items-center text-center space-y-6">
                                    {/* Circle Icon */}
                                    <div
                                        className="w-20 h-20 rounded-3xl flex items-center justify-center relative transition-all duration-500 group-hover:scale-110 shadow-xl text-white"
                                        style={{
                                            backgroundColor: step.color === 'blue' ? '#2563eb' : step.color,
                                            boxShadow: `0 20px 25px -5px ${step.color === 'blue' ? 'rgba(37, 99, 235, 0.2)' : 'rgba(0, 0, 0, 0.1)'}`
                                        }}
                                    >
                                        <step.icon size={32} />

                                        {/* Step Number */}
                                        <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white text-slate-900 border-2 border-slate-100 flex items-center justify-center font-black text-xs shadow-md">
                                            0{idx + 1}
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="space-y-3 px-4">
                                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                            {step.title}
                                        </h3>
                                        <p className="text-sm text-slate-500 leading-relaxed font-medium">
                                            {step.description}
                                        </p>
                                    </div>

                                    {/* Desktop Arrow (between items) */}
                                    {idx < steps.length - 1 && (
                                        <div className="absolute top-10 -right-4 hidden lg:block text-slate-200 group-hover:text-blue-200 transition-colors">
                                            <ArrowRight size={20} />
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-50/50 rounded-full blur-[120px] -z-10 -translate-x-1/2 translate-y-1/2"></div>

            <style jsx global>{`
                @keyframes fade-up {
                    from { opacity: 0; transform: translateY(40px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-up {
                    opacity: 0;
                    animation: fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
            `}</style>
        </section>
    );
};

export default Process;
