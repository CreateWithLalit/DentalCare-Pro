"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";

const stats = [
    { number: "5,000+", label: "Smiles Restored" },
    { number: "98%", label: "Patient Comfort Rate" },
    { number: "24/7", label: "Emergency Slots" },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
        },
    },
};

const imageVariants = {
    hidden: { opacity: 0, scale: 0.95, x: 20 },
    visible: {
        opacity: 1,
        scale: 1,
        x: 0,
        transition: {
            duration: 1.2,
        },
    },
};

export default function HeroSection() {
    return (
        <section className="bg-white min-h-[80vh] md:min-h-[90vh] flex items-center overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 pt-24 pb-12 md:py-16 lg:py-24 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* ── Left Column ───────────────────────────────────────────── */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="relative z-10 text-center lg:text-left"
                    >
                        {/* Trust Tag */}
                        <motion.span
                            variants={itemVariants}
                            className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-sm font-bold px-5 py-2.5 rounded-full mb-8"
                        >
                            🦷 Advanced Precision Care for Every Smile
                        </motion.span>

                        {/* Heading */}
                        <motion.h1
                            variants={itemVariants}
                            className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6 tracking-tight"
                        >
                            Transform Anxiety <br /> Into <span className="text-green-600 relative">
                                Confidence
                                <svg className="absolute -bottom-2 left-0 w-full" width="100%" height="8" viewBox="0 0 100 8" preserveAspectRatio="none">
                                    <path d="M0 6C20 2 40 2 60 4C80 6 100 4 100 2" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" fill="transparent" />
                                </svg>
                            </span>
                        </motion.h1>

                        {/* Sub-heading */}
                        <motion.p
                            variants={itemVariants}
                            className="text-lg text-slate-500 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium"
                        >
                            Our state-of-the-art clinic in Noida uses laser-guided diagnostics
                            and sedation options for painless visits. Led by specialists with
                            15+ years of experience.
                        </motion.p>

                        {/* Stats Row */}
                        <motion.div
                            variants={itemVariants}
                            className="flex justify-center lg:justify-start gap-10 mb-12"
                        >
                            {stats.map((stat) => (
                                <div key={stat.label} className="group cursor-default">
                                    <p className="text-3xl font-extrabold text-slate-900 group-hover:text-green-600 transition-colors">
                                        {stat.number}
                                    </p>
                                    <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mt-1.5">{stat.label}</p>
                                </div>
                            ))}
                        </motion.div>

                        {/* CTA Buttons */}
                        <motion.div
                            variants={itemVariants}
                            className="flex flex-wrap justify-center lg:justify-start gap-5"
                        >
                            <Link
                                href="/booking"
                                className="bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-base hover:bg-green-500 transition-all duration-300 shadow-xl shadow-green-200 hover:-translate-y-1 active:scale-95"
                            >
                                Book Your Visit Now
                            </Link>
                            <Link
                                href="/services"
                                className="border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-bold text-base hover:border-green-600 hover:text-green-600 transition-all duration-300 hover:bg-green-50/50"
                            >
                                View Patient Stories
                            </Link>
                        </motion.div>
                    </motion.div>

                    {/* ── Right Column ──────────────────────────────────────────── */}
                    <motion.div
                        variants={imageVariants}
                        initial="hidden"
                        animate="visible"
                        className="relative w-full h-[400px] md:h-[500px] lg:h-[550px]"
                    >
                        {/* Background Decor */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-green-100 rounded-full blur-3xl opacity-50" />
                        <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-blue-50 rounded-full blur-3xl opacity-50" />

                        {/* Image Container */}
                        <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200 border-8 border-white group">
                            <Image
                                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop"
                                alt="Professional dental care at DentalCare Pro"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-1000"
                                priority
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/20 via-transparent to-transparent opacity-60" />
                        </div>

                        {/* Floating Card 1 — Bottom Left */}
                        <motion.div
                            initial={{ opacity: 0, x: -30, y: 30 }}
                            animate={{ opacity: 1, x: 0, y: 0 }}
                            transition={{ delay: 1, duration: 0.8 }}
                            className="absolute -bottom-6 -left-6 bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 z-10 max-w-[220px]"
                        >
                            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600 mb-4">
                                <Zap className="w-6 h-6" />
                            </div>
                            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">
                                Priority Access
                            </p>
                            <p className="text-sm font-bold text-slate-800 leading-snug">Emergency Slots available for same-day care.</p>
                            <Link
                                href="/booking"
                                className="text-green-600 text-xs font-bold mt-4 flex items-center gap-1 group"
                            >
                                Book Now <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </Link>
                        </motion.div>

                        {/* Floating Card 2 — Top Right */}
                        <motion.div
                            initial={{ opacity: 0, x: 30, y: -30 }}
                            animate={{ opacity: 1, x: 0, y: 0 }}
                            transition={{ delay: 1.2, duration: 0.8 }}
                            className="absolute -top-6 -right-6 bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 z-10"
                        >
                            <div className="flex gap-0.5 mb-2">
                                {[1, 2, 3, 4, 5].map(i => <span key={i} className="text-yellow-400 text-xs">⭐</span>)}
                            </div>
                            <p className="text-lg font-extrabold text-slate-900">4.9/5 Rating</p>
                            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1">1,200+ Reviews</p>
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}