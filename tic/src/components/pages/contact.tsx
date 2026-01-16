"use client";

import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 px-4 bg-slate-900 overflow-hidden relative">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -mr-64 -mt-64"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] -ml-64 -mb-64"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Side: Text and Infos */}
                    <div className="space-y-12">
                        <div className="space-y-6">
                            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                                Donnons vie à vos <span className="text-blue-500">Idées</span>
                            </h2>
                            <p className="text-xl text-slate-400 leading-relaxed max-w-lg">
                                Que vous ayez un projet précis ou juste une idée, notre équipe est là
                                pour vous accompagner dans votre transformation digitale.
                            </p>
                        </div>

                        <div className="grid gap-8">
                            {[
                                {
                                    icon: Phone,
                                    label: "Téléphone",
                                    value: "+229 01 40 34 19 69",
                                    href: "tel:+2290140341969",
                                    color: "bg-green-500/10 text-green-500"
                                },
                                {
                                    icon: Mail,
                                    label: "Email",
                                    value: "mindsettic25@gmail.com",
                                    href: "mailto:mindsettic25@gmail.com",
                                    color: "bg-blue-500/10 text-blue-500"
                                },
                                {
                                    icon: MapPin,
                                    label: "Localisation",
                                    value: "Cotonou, Bénin",
                                    color: "bg-purple-500/10 text-purple-500"
                                }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-6 group">
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                                        <item.icon size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">{item.label}</p>
                                        {item.href ? (
                                            <a href={item.href} className="text-lg font-bold text-white hover:text-blue-400 transition-colors uppercase tracking-tight">
                                                {item.value}
                                            </a>
                                        ) : (
                                            <p className="text-lg font-bold text-white uppercase tracking-tight">{item.value}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <div className="bg-slate-800/50 backdrop-blur-xl p-8 md:p-12 rounded-[2.5rem] border border-white/5 shadow-2xl">
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-400 ml-1">Nom complet</label>
                                    <input
                                        type="text"
                                        placeholder="Jean Dupont"
                                        className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-600 font-medium"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-400 ml-1">Email</label>
                                    <input
                                        type="email"
                                        placeholder="jean@example.com"
                                        className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-600 font-medium"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-400 ml-1">Sujet</label>
                                <select className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-all font-medium appearance-none">
                                    <option>Développement Web & Mobile</option>
                                    <option>Marketing Digital</option>
                                    <option>Design Graphique</option>
                                    <option>Fabrication 3D</option>
                                    <option>Autre Projet</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-400 ml-1">Votre Message</label>
                                <textarea
                                    rows={4}
                                    placeholder="Dites-nous en plus sur votre projet..."
                                    className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-600 font-medium resize-none"
                                ></textarea>
                            </div>
                            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all hover:gap-5 shadow-lg shadow-blue-600/20 active:scale-[0.98]">
                                Envoyer le Message <Send size={20} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
