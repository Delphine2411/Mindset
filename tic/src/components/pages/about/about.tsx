"use client";

import React from 'react';
import Image from 'next/image';
import {
    Briefcase,
    Users,
    ExternalLink,
    CheckCircle2,
    Github,
    Linkedin,
    Globe,
    Rocket,
    Trophy,
    Palette
} from 'lucide-react';

import Process from './process';

const About = () => {
    const teamRef = React.useRef<HTMLElement>(null);
    const achievementsRef = React.useRef<HTMLElement>(null);
    const [teamVisible, setTeamVisible] = React.useState(false);
    const [achievementsVisible, setAchievementsVisible] = React.useState(false);

    React.useEffect(() => {
        const teamObserver = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setTeamVisible(true);
                teamObserver.unobserve(entry.target);
            }
        }, { threshold: 0.1 });

        const achievementsObserver = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setAchievementsVisible(true);
                achievementsObserver.unobserve(entry.target);
            }
        }, { threshold: 0.1 });

        if (teamRef.current) teamObserver.observe(teamRef.current);
        if (achievementsRef.current) achievementsObserver.observe(achievementsRef.current);

        return () => {
            teamObserver.disconnect();
            achievementsObserver.disconnect();
        };
    }, []);

    const teamMembers = [
        {
            name: "Frank Tinongbe",
            role: "Chef d’équipe & Lead Tech",
            image: "/franck.jpeg",
            bio: "Expert en développement web et mobile, passionné par l'innovation sociale.",
            social: { linkedin: "https://www.linkedin.com/in/frank-k-tinongbe-331a05171?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", github: "#" }
        },
        {
            name: "Hervé SAMSON",
            role: "UI/UX Designer",
            image: "/herve.jpeg",
            bio: "Spécialiste en conception d'interfaces modernes et intuitives.",
            social: { linkedin: "#" }
        },
        {
            name: "Juliana ZADOGLI",
            role: "Marketing Digital",
            image: "/juli.jpeg",
            bio: "Stratège en communication et acquisition d'audience.",
            social: { linkedin: "#" }
        },
        {
            name: "Soulemane TAKPARA",
            role: "Développeur backend",
            image: "/soule.jpeg",
            bio: "Développeur backend, passionné par l'innovation sociale.",
            social: { linkedin: "#" }
        },
        {
            name: "Delphine KPANKPAN",
            role: "Développeuse Web et Mobile",
            image: "/delphine1.jpeg",
            bio: "J’accorde une importance particulière à la compréhension des besoins métiers afin de proposer des produits innovants et à forte valeur ajoutée.",
            social: { linkedin: "https://www.linkedin.com/in/delphine-kpankpan" }
        }
    ];

    const achievements = [
        {
            title: "Aga",
            category: "Portfolio",
            description: "Site web de presentation personnelle ",
            tags: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
            icon: Palette,
            link: "https://aga-l8lv.vercel.app/"
        },
        {
            title: "GEYRIS",
            category: "Application Web",
            description: "Logiciel de gestion de stock qui permet de suivre en temps réel les produits et leurs mouvements (entrées, sorties, transferts), afin d’assurer un contrôle fiable, simple et sécurisé des stocks",
            tags: ["React", "Python"],
            icon: Globe,
            link: "https://www.geyris.com"
        },
        {
            title: "skmarque",
            category: "Site E-commerce",
            description: "skmarque est un site e-commerce qui met en valeur les perles, ce site  conçu pour permettre aux utilisateurs de choisir et de commander les perles de leur choix",
            tags: [" WordPress", "Wix"],
            icon: Rocket,
            link: "https://soulemaneecom.dclic-pk.com/#Boutique"
        },
        {
            title: "OREMI-CONSULTING",
            category: "Site Web",
            description: "La plateforme assure la présentation des services comptables, des offres de formation, des modalités d’accompagnement ainsi que des informations institutionnelles du cabinet.",
            tags: ["React", "Node.js", "MongoDB", "Wix"],
            icon: Palette,
            link: "https://oremiconsulting.wixsite.com/oremiconsultingroupe"
        }
    ];

    return (
        <div className="bg-white">
            {/* Section Bio Frank (Existing) */}
            {/* Section Hero restylée */}
            <section id="apropos" className="py-24 px-4 lg:px-10 overflow-hidden bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-10 animate-fade-in-left">
                            <div className="space-y-6">
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-bold text-sm tracking-widest uppercase">
                                    <Globe size={16} /> Notre Histoire
                                </div>
                                <h1 className="text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.05]">
                                    L&apos;innovation comme <span className="text-[#0a75c0ff]">ADN</span>, la qualité comme <span className="text-slate-400">Standard</span>
                                </h1>
                                <p className="text-xl text-gray-500 leading-relaxed max-w-xl">
                                    MindSet TIC est née de la volonté d&apos;accompagner les acteurs locaux dans leur transition numérique.
                                    Nous transformons des idées complexes en solutions digitales intuitives.
                                </p>
                            </div>

                            {/* Expert Profile Card */}
                            <div className="flex items-center gap-6 p-6 bg-slate-900 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-700/20 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-blue-700/40 transition-colors shrink-0"></div>
                                <div className="relative w-20 h-20 flex-shrink-0">
                                    <Image
                                        src="/franck.jpeg"
                                        width={80}
                                        height={80}
                                        className="w-full h-full object-cover rounded-2xl border-2 border-white/20"
                                        alt="Frank Tinongbe"
                                    />
                                    <div className="absolute -bottom-1 -right-1 bg-[#0a75c0ff] p-1.5 rounded-lg border-2 border-slate-900">
                                        <CheckCircle2 size={12} />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-xl font-bold flex items-center gap-2 underline decoration-blue-500/30">
                                        Frank Tinongbe <span className="text-[10px] font-bold text-blue-500 px-2 py-0.5 bg-blue-400/10 rounded-full uppercase tracking-tighter decoration-none">Lead Tech</span>
                                    </h3>
                                    <p className="text-sm text-slate-400 italic leading-tight text-balance">
                                        &quot;Nous ne créons pas seulement des applications, nous bâtissons l&apos;avenir numérique du Bénin.&quot;
                                    </p>
                                </div>
                            </div>


                        </div>

                        <div className="relative animate-fade-in-right">
                            <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] border-8 border-white group bg-slate-100">
                                <Image src="/equi.png" alt="MindSet Team" width={600} height={400} className="w-full h-auto object-cover transform transition-transform duration-1000 group-hover:scale-105" />

                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                            <div className="grid sm:grid-cols-2 gap-8 pt-4 lg:pt-15">
                                <div className="flex items-start gap-4 p-4 rounded-3xl hover:bg-slate-50 transition-all group">
                                    <div className="p-3 bg-[#0a75c0ff] rounded-2xl text-white group-hover:scale-110 transition-transform">
                                        <Users className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Engagement</h4>
                                        <p className="text-sm text-slate-600 font-medium italic">Valorisation locale</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-4 rounded-3xl hover:bg-slate-50 transition-all group">
                                    <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600 group-hover:scale-110 transition-transform">
                                        <Briefcase className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Expertise</h4>
                                        <p className="text-sm text-slate-600 font-medium italic">Solutions sur mesure</p>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative background gradients */}
                            <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#0a75c0ff]/5 rounded-full blur-3xl animate-pulse"></div>
                            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-[#0a75c0ff]/5 rounded-full blur-3xl animate-pulse"></div>

                            {/* Stat Badge flottant */}
                            <div className="absolute -top-8 right-8 bg-white p-6 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-slate-50 flex items-center gap-5 animate-bounce-slow z-20 scale-90 md:scale-100">
                                <div className="w-14 h-14 bg-[#0a75c0ff] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#0a75c0ff]/20">
                                    <Trophy size={28} />
                                </div>
                                <div>
                                    <div className="text-3xl font-black text-slate-900 leading-none tracking-tighter">04+</div>
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Projets Fins</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <style jsx global>{`
                    @keyframes fade-in-left {
                        from { opacity: 0; transform: translateX(-40px); }
                        to { opacity: 1; transform: translateX(0); }
                    }
                    @keyframes fade-in-right {
                        from { opacity: 0; transform: translateX(40px); }
                        to { opacity: 1; transform: translateX(0); }
                    }
                    .animate-fade-in-left {
                        animation: fade-in-left 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    }
                    .animate-fade-in-right {
                        animation: fade-in-right 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    }
                    .animate-bounce-slow {
                        animation: bounce-slow 5s ease-in-out infinite;
                    }
                    @keyframes bounce-slow {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-20px); }
                    }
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

            {/* Section Processus */}
            <Process />

            {/* Section Notre Équipe */}
            <section ref={teamRef} className="py-24 px-4 lg:px-10 bg-slate-50">
                <div className="max-w-7xl mx-auto">
                    <div className={`text-center mb-16 space-y-4 ${teamVisible ? 'animate-fade-up' : 'opacity-0'}`}>
                        <h2 className="text-4xl font-bold text-slate-900">Notre <span className="text-[#0a75c0ff]">Équipe</span></h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Une synergie de talents passionnés et engagés pour la réussite de vos projets numériques.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {teamMembers.map((member, idx) => (
                            <div
                                key={idx}
                                className={`bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl hover:shadow-2xl transition-all group overflow-hidden relative ${teamVisible ? 'animate-fade-up' : 'opacity-0'}`}
                                style={{ animationDelay: `${idx * 0.15}s` }}
                            >
                                <div className="flex flex-col items-center text-center space-y-6">
                                    <div className="relative">
                                        <Image
                                            src={member.image}
                                            alt={member.name}
                                            width={128}
                                            height={128}
                                            className="w-32 h-32 rounded-3xl object-cover shadow-lg group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute -bottom-2 -right-2 bg-[#0a75c0ff] text-white p-2 rounded-xl">
                                            <CheckCircle2 size={16} />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-2xl font-bold text-slate-900">{member.name}</h3>
                                        <p className="text-[#0a75c0ff] font-bold uppercase tracking-widest text-xs">{member.role}</p>
                                    </div>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        {member.bio}
                                    </p>
                                    <div className="flex gap-4">
                                        {member.social.linkedin && (
                                            <a href={member.social.linkedin} className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-blue-700 transition-colors">
                                                <Linkedin size={20} />
                                            </a>
                                        )}
                                        {member.social.github && (
                                            <a href={member.social.github} className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-slate-900 transition-colors">
                                                <Github size={20} />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section Nos Réalisations */}
            <section ref={achievementsRef} className="py-24 px-4 lg:px-10 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className={`flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 ${achievementsVisible ? 'animate-fade-up' : 'opacity-0'}`}>
                        <div className="space-y-4">
                            <h2 className="text-4xl font-bold text-slate-900">Nos <span className="text-[#0a75c0ff]">Réalisations</span></h2>
                            <p className="text-lg text-slate-600 max-w-xl">
                                Découvrez comment nous transformons les défis technologiques en solutions concrètes et performantes.
                            </p>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-center gap-4">
                            <div className="p-3 bg-[#0a75c0ff] text-white rounded-xl">
                                <Trophy size={20} />
                            </div>
                            <div>
                                <div className="text-lg font-bold text-slate-800">04+ Projets</div>
                                <div className="text-sm text-slate-600 italic">Livrés avec succès</div>
                            </div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {achievements.map((item, idx) => (
                            <div
                                key={idx}
                                className={`group relative bg-slate-900 rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-2xl ${achievementsVisible ? 'animate-fade-up' : 'opacity-0'}`}
                                style={{ animationDelay: `${idx * 0.15}s` }}
                            >
                                {/* Decor backdrop - High visibility neon effects */}
                                <div className="absolute inset-0 z-0 overflow-hidden">
                                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-600/40 rounded-full blur-[100px] group-hover:scale-110 transition-transform duration-700"></div>
                                    <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-700/40 rounded-full blur-[100px] group-hover:scale-110 transition-transform duration-700"></div>
                                </div>

                                {/* Layered Gradient for depth */}
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10"></div>

                                <div className="absolute inset-x-8 bottom-8 z-20 space-y-4">
                                    <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-blue-400 border border-white/10 group-hover:scale-110 transition-transform">
                                        <item.icon size={24} />
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-blue-400 font-bold uppercase tracking-widest text-[10px]">{item.category}</p>
                                        <h3 className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">{item.title}</h3>
                                    </div>
                                    <p className="text-slate-400 text-sm leading-relaxed line-clamp-2 italic">
                                        {item.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {item.tags.map((tag, tIdx) => (
                                            <span key={tIdx} className="px-3 py-1 bg-white/5 backdrop-blur-sm rounded-full text-[10px] text-white/60 border border-white/10">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <a
                                        href={item.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-white font-bold pt-4 group/btn hover:text-blue-400 transition-colors w-fit"
                                    >
                                        Voir le projet <ExternalLink size={14} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
