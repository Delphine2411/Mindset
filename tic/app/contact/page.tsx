"use client";

import React from 'react';
import Navbar from '@/src/components/pages/navbar';
import Contact from '@/src/components/pages/contact';
import Footer from '@/src/components/pages/footer';

export default function ContactPage() {
    return (
        <main className="min-h-screen pt-20">
            <Navbar />
            <Contact />
            <Footer />
        </main>
    );
}
