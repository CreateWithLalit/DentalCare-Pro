"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/dummy-data/testimonials";
import type { Testimonial } from "@/lib/dummy-data/testimonials";
import { motion } from "framer-motion";

export default function TestimonialsCarousel() {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        align: "start",
        loop: true,
        skipSnaps: false,
        dragFree: true
    });

    const [selectedIndex, setSelectedIndex] = useState(0);
    const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

    const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
    const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi, setSelectedIndex]);

    useEffect(() => {
        if (!emblaApi) return;
        onSelect();
        setScrollSnaps(emblaApi.scrollSnapList());
        emblaApi.on("select", onSelect);
        emblaApi.on("reInit", onSelect);
    }, [emblaApi, setScrollSnaps, onSelect]);

    return (
        <section className="bg-white overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 py-24 lg:py-32">

                {/* Section Header */}
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="section-tag bg-green-50 text-green-700 px-5 py-2 rounded-full font-bold text-xs uppercase tracking-widest"
                    >
                        Success Stories
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-slate-900 mt-8"
                    >
                        What Our Patients Say
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-slate-500 mt-6 max-w-2xl mx-auto leading-relaxed"
                    >
                        Discover why thousands of families trust DentalCare Pro for their
                        smile transformations and lifelong dental health.
                    </motion.p>
                </div>

                {/* Embla Viewport */}
                <div className="relative group">
                    <div className="overflow-hidden" ref={emblaRef}>
                        <div className="flex -ml-6">
                            {testimonials.map((review) => (
                                <div key={review.id} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-6 py-4">
                                    <TestimonialCard review={review} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Buttons (Desktop Only Show on Hover) */}
                    <button
                        onClick={scrollPrev}
                        className="absolute top-1/2 -left-6 lg:-left-12 -translate-y-1/2 w-12 h-12 rounded-2xl bg-white shadow-2xl border border-slate-100 flex items-center justify-center text-slate-400 hover:text-green-600 hover:border-green-100 transition-all duration-300 opacity-0 group-hover:opacity-100 hidden lg:flex"
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                        onClick={scrollNext}
                        className="absolute top-1/2 -right-6 lg:-right-12 -translate-y-1/2 w-12 h-12 rounded-2xl bg-white shadow-2xl border border-slate-100 flex items-center justify-center text-slate-400 hover:text-green-600 hover:border-green-100 transition-all duration-300 opacity-0 group-hover:opacity-100 hidden lg:flex"
                        aria-label="Next testimonial"
                    >
                        <ChevronRight className="w-6 h-6" />
                    </button>
                </div>

                {/* Mobile Navigation / Progress */}
                <div className="mt-16 flex flex-col items-center gap-8">
                    {/* Dot Indicators */}
                    <div className="flex justify-center gap-3">
                        {scrollSnaps.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => scrollTo(index)}
                                className={`h-2.5 rounded-full transition-all duration-500 ${index === selectedIndex
                                    ? "bg-green-600 w-10 shadow-lg shadow-green-100"
                                    : "bg-slate-200 w-2.5 hover:bg-slate-300"
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>

                    {/* Mobile Only Nav Buttons */}
                    <div className="flex gap-4 lg:hidden">
                        <button
                            onClick={scrollPrev}
                            className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-600 active:scale-95 transition-transform"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={scrollNext}
                            className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-600 active:scale-95 transition-transform"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
}

function TestimonialCard({ review }: { review: Testimonial }) {
    return (
        <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 h-full flex flex-col relative group">
            {/* Quote Icon Background */}
            <div className="absolute top-8 right-8 text-slate-50 opacity-10 transition-opacity group-hover:opacity-20">
                <Quote size={80} fill="currentColor" />
            </div>

            {/* Star Rating */}
            <div className="flex gap-1 mb-8">
                {Array.from({ length: review.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">⭐</span>
                ))}
            </div>

            {/* Review Text */}
            <p className="text-slate-600 text-[17px] leading-[1.8] mb-10 italic flex-1 relative z-10">
                &ldquo;{review.review}&rdquo;
            </p>

            {/* Author Info */}
            <div className="flex items-center gap-5 pt-8 border-t border-slate-50">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white font-black text-lg shadow-lg shadow-green-100 uppercase">
                    {review.avatar}
                </div>
                <div>
                    <h4 className="font-bold text-slate-900 text-lg leading-tight">{review.name}</h4>
                    <p className="text-green-600 font-bold text-xs uppercase tracking-widest mt-1.5">{review.treatment}</p>
                    <p className="text-slate-400 text-xs font-medium mt-1">{review.location}</p>
                </div>
            </div>
        </div>
    );
}
