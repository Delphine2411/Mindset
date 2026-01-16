"use client";

import React from 'react';
import Navbar from '@/src/components/pages/navbar';
import About from '@/src/components/pages/about/about';
import Footer from '@/src/components/pages/footer';

export default function AproposPage() {
    return (
        <main className="min-h-screen pt-20">
            <Navbar />
            <About />
            <Footer />
        </main>
    );
}
