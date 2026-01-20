"use client";

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        subject: 'Développement Web & Mobile',
        message: ''
    });

    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMessage('');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (data.success) {
                setStatus('success');
                setFormData({
                    fullName: '',
                    email: '',
                    subject: 'Développement Web & Mobile',
                    message: ''
                });
                // Reset status after 5 seconds
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                throw new Error(data.error || "Une erreur est survenue lors de l'envoi.");
            }
        } catch (error: unknown) {
            console.error("Erreur:", error);
            setStatus('error');
            const errorMessage = error instanceof Error ? error.message : "Une erreur est survenue.";
            setErrorMessage(errorMessage);
        }
    };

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
                                Donnons vie à vos <span className="text-[#0a75c0ff]">Idées</span>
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
                                    color: "bg-[#0a75c0ff]/10 text-[#0a75c0ff]"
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
                        {status === 'success' ? (
                            <div className="py-12 flex flex-col items-center text-center space-y-6">
                                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-500">
                                    <CheckCircle2 size={48} />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-bold text-white">Message Envoyé !</h3>
                                    <p className="text-slate-400">Merci de nous avoir contactés. Nous vous répondrons dans les plus brefs délais.</p>
                                </div>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="text-blue-500 font-bold hover:underline"
                                >
                                    Envoyer un autre message
                                </button>
                            </div>
                        ) : (
                            <form className="space-y-6" onSubmit={handleSubmit}>
                                {status === 'error' && (
                                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-500 text-sm">
                                        <AlertCircle size={20} />
                                        <p>{errorMessage}</p>
                                    </div>
                                )}

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-400 ml-1">Nom complet</label>
                                        <input
                                            required
                                            type="text"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            placeholder="Jean Dupont"
                                            className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-600 font-medium"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-400 ml-1">Email</label>
                                        <input
                                            required
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="jean@example.com"
                                            className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-600 font-medium"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-400 ml-1">Sujet</label>
                                    <div className="relative">
                                        <select
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-all font-medium appearance-none cursor-pointer"
                                        >
                                            <option>Développement Web & Mobile</option>
                                            <option>Marketing Digital</option>
                                            <option>Design Graphique</option>
                                            <option>Fabrication 3D</option>
                                            <option>Autre Projet</option>
                                        </select>
                                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-400 ml-1">Votre Message</label>
                                    <textarea
                                        required
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={4}
                                        placeholder="Dites-nous en plus sur votre projet..."
                                        className="w-full bg-slate-900/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-600 font-medium resize-none"
                                    ></textarea>
                                </div>
                                <button
                                    disabled={status === 'loading'}
                                    className="w-full bg-transparent hover:bg-[#00FF00] hover:text-blue-900 border border-[#00FF00] disabled:opacity-50 disabled:cursor-not-allowed text-[#00FF00] font-bold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all hover:gap-5 shadow-lg shadow-blue-600/20 active:scale-[0.98]"
                                >
                                    {status === 'loading' ? (
                                        <>Envoi en cours... <Loader2 size={20} className="animate-spin" /></>
                                    ) : (
                                        <>Envoyer le Message <Send size={20} /></>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
