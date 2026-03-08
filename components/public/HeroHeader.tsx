"use client";

import { motion } from "framer-motion";
import { Star, Shield, Award } from "lucide-react";

const HeroHeader = () => {
    return (
        <section className="relative overflow-hidden mb-6">
            {/* Background decoration */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 right-0 w-80 h-80 bg-green-500/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-100/20 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 py-8 lg:py-12">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-12 text-center lg:text-left">
                    {/* Left */}
                    <motion.div
                        className="flex-1 max-w-xl"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-green-700 text-[10px] font-bold uppercase tracking-widest mb-4 mx-auto lg:mx-0">
                            <Shield size={12} />
                            Gentle-Tech™ Diagnostics
                        </div>
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 leading-tight mb-4">
                            Precision Care,{" "}
                            <span className="text-green-600">Scheduled</span> at Your
                            Convenience
                        </h1>
                        <p className="text-base text-slate-500 leading-relaxed max-w-md mx-auto lg:mx-0">
                            Experience next-generation dental care with AI-powered diagnostics,
                            gentle procedures, and a smooth booking experience.
                        </p>
                    </motion.div>

                    {/* Right - Trust Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <div className="bg-white/80 backdrop-blur-md border border-slate-100 shadow-xl shadow-slate-200/40 rounded-[2rem] p-6 text-center min-w-[280px]">
                            <div className="flex justify-center gap-1 mb-2">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={16}
                                        className="fill-yellow-400 text-yellow-400"
                                    />
                                ))}
                            </div>
                            <div className="text-3xl font-bold text-slate-900 mb-1">4.9/5</div>
                            <p className="text-xs text-slate-400 mb-4 font-medium uppercase tracking-wide">
                                1,200+ patient reviews
                            </p>
                            <div className="flex items-center justify-center gap-2 text-[10px] text-green-600 font-bold py-1.5 px-3 bg-green-50 rounded-lg">
                                <Award size={12} />
                                TOP CLINIC 2025
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default HeroHeader;
