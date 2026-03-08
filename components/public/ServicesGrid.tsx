"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { services } from "@/lib/dummy-data/services";
import type { Service } from "@/lib/dummy-data/services";
import { ChevronDown, ChevronUp } from "lucide-react";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
        },
    },
};

const ServiceCard = ({ service }: { service: Service }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <motion.div
            variants={cardVariants}
            className="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-green-100 transition-all duration-500 overflow-hidden flex flex-col h-full relative"
        >
            {/* Main Link Wrapper - Card remains clickable except for the 'See More' button area if specific behavior is needed */}
            <Link href={`/services/${service.slug}`} className="absolute inset-0 z-10" />

            {/* Image Container */}
            <div className="relative h-56 w-full overflow-hidden">
                <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-80" />

                {/* Icon Badge */}
                <div className="absolute bottom-4 left-4 w-10 h-10 bg-white/90 backdrop-blur rounded-xl flex items-center justify-center text-xl shadow-xl border border-white/50 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                    <span role="img" aria-hidden="true">
                        {service.icon}
                    </span>
                </div>

                {service.popular && (
                    <span className="absolute top-4 right-4 bg-green-600 text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-lg border border-green-400/50">
                        Popular
                    </span>
                )}
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-bold text-slate-900 text-lg mb-2 group-hover:text-green-600 transition-colors line-clamp-1">
                    {service.title}
                </h3>

                <div className="relative z-20">
                    <p className={`text-slate-500 text-xs leading-relaxed mb-2 transition-all duration-300 ${isExpanded ? "" : "line-clamp-3"}`}>
                        {service.description}
                    </p>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setIsExpanded(!isExpanded);
                        }}
                        className="text-green-600 font-bold text-[9px] uppercase tracking-wider flex items-center gap-1 hover:text-green-700 transition-colors mb-4"
                    >
                        {isExpanded ? (
                            <>See Less <ChevronUp size={12} /></>
                        ) : (
                            <>See More <ChevronDown size={12} /></>
                        )}
                    </button>
                </div>

                <div className="mt-auto flex justify-between items-center pt-4 border-t border-slate-50">
                    <div className="flex flex-col">
                        <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold mb-0.5">Pricing From</span>
                        <span className="text-green-600 font-bold text-base">
                            {service.price.split('–')[0]}
                        </span>
                    </div>
                    <span className="text-slate-500 text-[9px] font-bold uppercase tracking-widest bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                        {service.duration}
                    </span>
                </div>
            </div>
        </motion.div>
    );
};

export default function ServicesGrid() {
    return (
        <section className="bg-slate-50 overflow-hidden" id="services">
            <div className="max-w-6xl mx-auto px-4 py-12 md:py-24 lg:py-32">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-8"
                >
                    <span className="section-tag bg-green-100 text-green-700 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest">Our Services</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-6 mb-6">Everything Your Smile Needs</h2>
                    <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                        From routine cleanings to complete smile transformations, we offer
                        comprehensive dental care under one roof.
                    </p>
                </motion.div>

                {/* Services Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {services.slice(0, 8).map((service: Service) => (
                        <ServiceCard key={service.id} service={service} />
                    ))}
                </motion.div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-16 text-center"
                >
                    <p className="text-slate-500 font-medium mb-6">
                        Don&apos;t see what you need? We offer many more treatments.
                    </p>
                    <Link
                        href="/services"
                        className="inline-flex items-center gap-2 border-2 border-slate-200 text-slate-600 px-8 py-4 rounded-2xl font-bold hover:border-green-600 hover:text-green-600 transition-all duration-300 hover:bg-green-50/50 shadow-sm active:scale-95"
                    >
                        View All Services <span className="text-lg">→</span>
                    </Link>
                </motion.div>

            </div>
        </section>
    );
}
