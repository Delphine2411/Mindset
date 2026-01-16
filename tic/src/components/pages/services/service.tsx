"use client";

import React from 'react';
import {
    Code,
    TrendingUp,
    Palette,
    Printer,
    ChevronRight,
    Cpu,
    Camera as CameraIcon
} from 'lucide-react';

interface ServiceCardProps {
    icon: React.ElementType;
    title: string;
    description: string;
    items?: string[];
    colorClass: string;
    index: number;
    isVisible: boolean;
}

const ServiceCard = ({ icon: Icon, title, description, items, colorClass, index, isVisible }: ServiceCardProps) => (
    <div
        className={`p-8 bg-white rounded-3xl border border-slate-100 shadow-xl hover:shadow-2xl transition-all duration-500 group relative overflow-hidden flex flex-col h-full ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}
        style={{ animationDelay: `${index * 0.1}s` }}
    >
        <div className={`absolute top-0 right-0 w-32 h-32 ${colorClass} opacity-0 group-hover:opacity-10 transition-opacity blur-3xl`}></div>

        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${colorClass.replace('bg-', 'bg-opacity-10 text-')}`}>
            <Icon className="w-8 h-8" />
        </div>

        <h3 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-blue-600 transition-colors">{title}</h3>
        <p className="text-slate-600 mb-6 leading-relaxed flex-grow">{description}</p>

        {items && items.length > 0 && (
            <div className="space-y-3 mb-8">
                {items.map((item: string, idx: number) => (
                    <div key={idx} className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                        {item}
                    </div>
                ))}
            </div>
        )}

        <button className="flex items-center gap-2 text-blue-600 font-bold group/btn hover:gap-3 transition-all">
            En savoir plus <ChevronRight className="w-4 h-4" />
        </button>
    </div>
);

const Services = () => {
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

    const serviceCategories = [
        {
            icon: Palette,
            title: "Graphisme & Design",
            description: "Créez une identité qui marque les esprits. Du concept à la création, nous sublimons votre image.",
            items: [
                "Logos et chartes graphiques",
                "Affiches, flyers et brochures",
                "Design pour réseaux sociaux"
            ],
            colorClass: "bg-purple-600"
        },
        {
            icon: Code,
            title: "Dév Web & Mobile",
            description: "Des sites web performants et des applications sur mesure pour votre présence digitale.",
            items: [
                "Sites vitrine et e-commerce",
                "Applications mobiles natives/hybrides",
                "Maintenance et refonte de sites"
            ],
            colorClass: "bg-blue-600"
        },
        {
            icon: Cpu,
            title: "Maintenance Informatique",
            description: "Support technique complet et optimisation de vos infrastructures numériques.",
            items: [
                "Dépannage système et réseau",
                "Sécurisation des données",
                "Conseil en équipement"
            ],
            colorClass: "bg-slate-600"
        },
        {
            icon: TrendingUp,
            title: "Marketing Digital",
            description: "Faites décoller votre activité en ligne avec des stratégies marketing sur mesure.",
            items: [
                "Gestion des réseaux sociaux",
                "Campagnes publicitaires (Ads)",
                "Emailing et SEO local"
            ],
            colorClass: "bg-green-600"
        },
        {
            icon: Printer,
            title: "Fabrication 3D",
            description: "De l'idée à l'objet, innovez avec l'impression 3D et la fabrication numérique.",
            items: [
                "Modélisation 3D avancée",
                "Gravure et découpe laser",
                "Goodies personnalisés"
            ],
            colorClass: "bg-orange-600"
        },
        {
            icon: CameraIcon,
            title: "Photo & Évènementiel",
            description: "Capturez vos moments forts avec une couverture évènementielle professionnelle.",
            items: [
                "Reportage photo entreprise",
                "Captation vidéo",
                "Post-production studio"
            ],
            colorClass: "bg-pink-600"
        }
    ];

    return (
        <section
            id="services"
            ref={sectionRef}
            className="py-24 px-4 lg:px-10 bg-slate-50"
        >
            <div className="max-w-7xl mx-auto">
                <div className={`text-center mb-16 space-y-4 ${isVisible ? 'animate-fade-up' : 'opacity-0'}`}>
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
                        Nos <span className="text-blue-600">Expertises</span>
                    </h2>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        MindSet TIC est votre partenaire digital à 360° pour transformer vos idées en réalité numérique.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {serviceCategories.map((cat, index) => (
                        <ServiceCard key={index} {...cat} index={index} isVisible={isVisible} />
                    ))}
                </div>

                <div className="mt-20 p-12 bg-blue-900 rounded-[3rem] text-center text-white relative overflow-hidden group shadow-2xl">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/20 to-transparent"></div>
                    <div className="relative z-10 space-y-6">
                        <h3 className="text-3xl font-bold">Passez au digital, contactez-nous !</h3>
                        <p className="text-blue-100/80 max-w-xl mx-auto text-lg">
                            Transformez vos idées en réalité numérique dès aujourd&apos;hui.
                        </p>
                        <a href="#contact" className="inline-block bg-white text-blue-900 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-blue-50 hover:scale-105 transition-all shadow-lg active:scale-95">
                            Démarrer mon projet
                        </a>
                    </div>
                </div>
            </div>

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

export default Services;
